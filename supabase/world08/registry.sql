-- World 08 isolated registry schema. Apply as one reviewed migration.
-- No other TA-14 tables are modified. Public records are sanitized snapshots.
create table public.world08_roles (
  user_id uuid primary key,
  role text not null check (role in ('registrar','external_reviewer')),
  public_name text not null check (length(trim(public_name)) between 2 and 160),
  affiliation text not null check (length(trim(affiliation)) between 2 and 200),
  active boolean not null default true
);
create table public.world08_cases (
  id uuid primary key default gen_random_uuid(),
  examination_id text generated always as ('GEGER-' || upper(replace(id::text,'-',''))) stored unique,
  owner_id uuid,
  organization text not null,
  representative text not null,
  scope text not null,
  claim text not null,
  protocol text not null default 'GEGER-v0.1',
  state text not null check (state in ('requested','invited','accepted','in_examination','findings_published','declined','no_response')),
  publication_basis text,
  reviewer_id uuid,
  reviewer_name text,
  reviewer_affiliation text,
  conflict_declaration text,
  protocol_agreed boolean not null default false,
  created_at timestamptz not null default clock_timestamp(),
  updated_at timestamptz not null default clock_timestamp()
);
create index world08_cases_owner on public.world08_cases(owner_id);
create index world08_cases_reviewer on public.world08_cases(reviewer_id);
create table public.world08_events (
  id bigint generated always as identity primary key,
  case_id uuid not null references public.world08_cases(id),
  actor_id uuid not null,
  action text not null,
  payload jsonb not null,
  created_at timestamptz not null default clock_timestamp()
);
create index world08_events_case on public.world08_events(case_id,id);
create index world08_events_actor on public.world08_events(actor_id,created_at);
create table public.world08_evidence (
  id uuid primary key default gen_random_uuid(),
  case_id uuid not null references public.world08_cases(id),
  actor_id uuid not null,
  title text not null,
  provenance text not null,
  filename text not null,
  bytes bytea not null check (octet_length(bytes) between 1 and 524288),
  sha256 text generated always as (encode(sha256(bytes),'hex')) stored,
  submitted_at timestamptz not null default clock_timestamp()
);
create index world08_evidence_case on public.world08_evidence(case_id);
create index world08_evidence_actor on public.world08_evidence(actor_id,submitted_at);
create table public.world08_publications (
  case_id uuid not null references public.world08_cases(id),
  examination_id text not null,
  version integer not null check (version > 0),
  prior_version integer,
  snapshot jsonb not null,
  published_at timestamptz not null default clock_timestamp(),
  primary key(case_id,version),
  foreign key(case_id,prior_version) references public.world08_publications(case_id,version),
  check ((version=1 and prior_version is null) or (version>1 and prior_version is not null and prior_version=version-1))
);
create index world08_publications_id on public.world08_publications(examination_id,version desc);
create index world08_publications_date on public.world08_publications(published_at desc);
-- Raw evidence and events are never directly readable by browser roles.
alter table public.world08_roles enable row level security;
alter table public.world08_cases enable row level security;
alter table public.world08_events enable row level security;
alter table public.world08_evidence enable row level security;
alter table public.world08_publications enable row level security;
revoke all on public.world08_roles,public.world08_cases,public.world08_events,public.world08_evidence,public.world08_publications from public,anon,authenticated,service_role;
grant select,insert,update on public.world08_roles,public.world08_cases to service_role;
grant select,insert on public.world08_events,public.world08_evidence,public.world08_publications to service_role;
grant usage,select on sequence public.world08_events_id_seq to service_role;
-- Even the service API cannot rewrite/delete evidence, event, or publication history.
create function public.world08_no_rewrite() returns trigger language plpgsql set search_path=pg_catalog as $$
begin raise exception 'World 08 preserved history cannot be rewritten'; end $$;
revoke all on function public.world08_no_rewrite() from public,anon,authenticated,service_role;
grant execute on function public.world08_no_rewrite() to service_role;
create trigger world08_events_immutable before update or delete on public.world08_events for each row execute function public.world08_no_rewrite();
create trigger world08_evidence_immutable before update or delete on public.world08_evidence for each row execute function public.world08_no_rewrite();
create trigger world08_publications_immutable before update or delete on public.world08_publications for each row execute function public.world08_no_rewrite();

create function public.world08_required(p jsonb, k text, max_len integer) returns text
language plpgsql immutable set search_path=pg_catalog as $$
declare v text := trim(p->>k);
begin
 if v is null or length(v)<1 or length(v)>max_len or jsonb_typeof(p->k)<>'string' then raise exception 'Invalid or missing field: %',k using errcode='22023'; end if;
 return v;
end $$;
revoke all on function public.world08_required(jsonb,text,integer) from public,anon,authenticated,service_role;
grant execute on function public.world08_required(jsonb,text,integer) to service_role;

-- Public listing is restricted to explicitly published, redacted snapshots only.
-- Search and paging apply after the latest version per permanent ID is selected.
create function public.world08_list(p_search text default '',p_offset integer default 0)
returns table(examination_id text,version integer,snapshot jsonb,published_at timestamptz)
language sql stable security invoker set search_path=pg_catalog as $$
 select q.examination_id,q.version,q.snapshot,q.published_at
 from (select distinct on (p.case_id) p.* from public.world08_publications p order by p.case_id,p.version desc) q
 where case when p_search in ('invited','accepted','in_examination','findings_published','declined','no_response')
 then q.snapshot->>'state'=p_search
 else left(coalesce(p_search,''),120)='' or position(lower(left(p_search,120)) in lower(q.examination_id||' '||(q.snapshot->>'organization')||' '||(q.snapshot->>'state')||' '||(q.snapshot->>'scope')))>0 end
 order by q.published_at desc,q.examination_id limit 26 offset greatest(0,least(p_offset,100000))
$$;
revoke all on function public.world08_list(text,integer) from public,anon,authenticated,service_role;
grant execute on function public.world08_list(text,integer) to service_role;

-- Service-only, transaction-scoped workflow. API passes the identity established by getUser().
-- Actor, role, state, and latest revision are checked inside the DB under a case row lock.
create function public.world08_mutate(p_actor uuid,p_action text,p_case uuid,p jsonb)
returns jsonb language plpgsql security invoker set search_path=pg_catalog as $$
declare c public.world08_cases%rowtype; r public.world08_roles%rowtype;
 latest_event public.world08_events%rowtype; reviewer public.world08_roles%rowtype;
 e public.world08_evidence%rowtype; v integer; snap jsonb; data jsonb := '{}'::jsonb;
 is_registrar boolean; is_reviewer boolean; is_owner boolean; new_state text; basis text; doc text; eid uuid;
begin
 if p_actor is null or jsonb_typeof(p) is distinct from 'object' then raise exception 'Invalid actor or payload' using errcode='22023'; end if;
 select * into r from public.world08_roles where user_id=p_actor and active;
 is_registrar := coalesce(r.role='registrar',false); is_reviewer := coalesce(r.role='external_reviewer',false);
 -- Per-identity lock bounds request and upload quotas under concurrent submissions.
 perform pg_advisory_xact_lock(hashtextextended(p_actor::text,0));
 if (select count(*) from public.world08_events where actor_id=p_actor and created_at>now()-interval '1 day')>=120 then raise exception 'Daily action limit reached' using errcode='22023'; end if;
 if p_action in ('request','invite') then
   if p_action='invite' and not is_registrar then raise exception 'Registrar required' using errcode='42501'; end if;
   if (select count(*) from public.world08_events where actor_id=p_actor and action in ('request','invite') and created_at>now()-interval '1 day')>=10 then raise exception 'Daily case limit reached' using errcode='22023'; end if;
   if p->>'acknowledged'<>'true' or p->>'acknowledged' is null then raise exception 'Terms acknowledgment required' using errcode='22023'; end if;
   if p_action='invite' then
     basis:=public.world08_required(p,'publicationBasis',2000);
     doc:=public.world08_required(p,'reference',2000);
   end if;
   insert into public.world08_cases(owner_id,organization,representative,scope,claim,state,publication_basis)
   values(case when p_action='request' then p_actor else null end,
      public.world08_required(p,'organization',200),public.world08_required(p,'representative',200),
      public.world08_required(p,'scope',4000),public.world08_required(p,'claim',4000),
      case when p_action='request' then 'requested' else 'invited' end,basis) returning * into c;
   data:=jsonb_build_object('reference',doc,'publicationBasis',basis,'acknowledged',true);
 else
   select * into c from public.world08_cases where id=p_case for update;
   if not found then raise exception 'Record not found' using errcode='P0002'; end if;
   is_owner:=coalesce(c.owner_id=p_actor,false);
   is_reviewer:=is_reviewer and coalesce(c.reviewer_id=p_actor,false);
   if not (is_owner or is_reviewer or is_registrar) then raise exception 'Case access denied' using errcode='42501'; end if;
   if p_action='link_participant' then
     if not is_registrar or c.owner_id is not null or c.state not in ('invited','no_response') then raise exception 'Participant linking not allowed' using errcode='42501'; end if;
     doc:=public.world08_required(p,'reference',2000);
     c.owner_id:=public.world08_required(p,'participantId',36)::uuid;
     if c.owner_id=p_actor or c.owner_id=c.reviewer_id then raise exception 'Conflicted participant' using errcode='22023'; end if;
     data:=jsonb_build_object('participantId',c.owner_id,'reference',doc);
   elsif p_action='accept' then
     if not (is_owner or is_registrar) or c.state not in ('requested','invited','no_response') then raise exception 'Acceptance not permitted' using errcode='42501'; end if;
     if c.owner_id is null then raise exception 'Link verified participant account first' using errcode='22023'; end if;
     if p->>'acknowledged' is distinct from 'true' then raise exception 'Agreed terms required'; end if;
     c.publication_basis:=public.world08_required(p,'publicationBasis',2000);
     c.state:='accepted';
     data:=jsonb_build_object('reference',public.world08_required(p,'reference',2000),'publicationBasis',c.publication_basis);
   elsif p_action in ('declined','no_response') then
     if not is_registrar or c.state not in ('invited','requested','no_response') then raise exception 'Participation transition not allowed' using errcode='42501'; end if;
     c.state:=p_action;
     c.publication_basis:=public.world08_required(p,'publicationBasis',2000);
     data:=jsonb_build_object('reference',public.world08_required(p,'reference',2000),'asOf',public.world08_required(p,'asOf',10)::date,'publicationBasis',c.publication_basis);
     if (data->>'asOf')::date>current_date then raise exception 'Participation observation cannot be in the future' using errcode='22023'; end if;
   elsif p_action='assign' then
     if not is_registrar or c.state<>'accepted' then raise exception 'Only accepted cases may be assigned' using errcode='42501'; end if;
     select * into reviewer from public.world08_roles where user_id=public.world08_required(p,'reviewerId',36)::uuid and active and role='external_reviewer';
     if not found or reviewer.user_id=c.owner_id or reviewer.user_id=p_actor or lower(trim(reviewer.affiliation))=lower(trim(c.organization)) then raise exception 'Independent reviewer required' using errcode='22023'; end if;
     c.reviewer_id:=reviewer.user_id; c.reviewer_name:=reviewer.public_name; c.reviewer_affiliation:=reviewer.affiliation; c.conflict_declaration:=null; c.protocol_agreed:=false;
     data:=jsonb_build_object('reviewerId',reviewer.user_id,'reviewer',reviewer.public_name,'affiliation',reviewer.affiliation);
   elsif p_action='start' then
     if not is_reviewer or is_owner or c.state<>'accepted' then raise exception 'Assigned external reviewer required' using errcode='42501'; end if;
     if p->>'acknowledged' is distinct from 'true' then raise exception 'Independence and protocol agreement required' using errcode='22023'; end if;
     c.conflict_declaration:=public.world08_required(p,'conflicts',3000);
     c.protocol_agreed:=true; c.state:='in_examination';
     data:=jsonb_build_object('conflicts',c.conflict_declaration,'protocolAgreement',public.world08_required(p,'reference',2000));
   elsif p_action='evidence' then
     if not (is_owner or is_reviewer) or c.state not in ('requested','accepted','in_examination','findings_published') then raise exception 'Evidence submission not permitted' using errcode='42501'; end if;
     if p->>'acknowledged' is distinct from 'true' then raise exception 'Evidence handling acknowledgment required' using errcode='22023'; end if;
     if (select count(*) from public.world08_evidence where actor_id=p_actor and submitted_at>now()-interval '1 day')>=20 or (select count(*) from public.world08_evidence where case_id=c.id)>=100 then raise exception 'Evidence limit reached' using errcode='22023'; end if;
     insert into public.world08_evidence(case_id,actor_id,title,provenance,filename,bytes)
     values(c.id,p_actor,public.world08_required(p,'title',200),public.world08_required(p,'provenance',4000),public.world08_required(p,'filename',200),decode(public.world08_required(p,'base64',699052),'base64')) returning * into e;
     data:=jsonb_build_object('evidenceId',e.id,'sha256',e.sha256,'title',e.title);
   elsif p_action='response' then
     if not is_owner or c.state not in ('accepted','in_examination','findings_published') then raise exception 'Participant response not permitted' using errcode='42501'; end if;
     data:=jsonb_build_object('response',public.world08_required(p,'response',12000));
   elsif p_action='draft' then
     if not is_reviewer or is_owner or not c.protocol_agreed or c.state not in ('in_examination','findings_published') then raise exception 'Assigned independent examiner required' using errcode='42501'; end if;
     if p->>'determination' is null or p->>'determination' not in ('demonstrated','not_demonstrated','not_examined','inconclusive') then raise exception 'Invalid determination' using errcode='22023'; end if;
     if jsonb_typeof(p->'evidenceIds') is distinct from 'array' or (jsonb_array_length(p->'evidenceIds')=0 and p->>'determination' in ('demonstrated','not_demonstrated')) or jsonb_array_length(p->'evidenceIds')>100 then raise exception 'Select preserved evidence references' using errcode='22023'; end if;
     for eid in select value::uuid from jsonb_array_elements_text(p->'evidenceIds') loop
       if not exists(select 1 from public.world08_evidence where id=eid and case_id=c.id) then raise exception 'Evidence does not belong to case' using errcode='22023'; end if;
     end loop;
     data:=jsonb_build_object('determination',p->>'determination','findings',public.world08_required(p,'findings',12000),'limitations',public.world08_required(p,'limitations',6000),'obligations',public.world08_required(p,'obligations',6000),'response',public.world08_required(p,'publicResponse',6000),'reason',public.world08_required(p,'reason',2000),'evidenceIds',p->'evidenceIds','evidenceSummary',public.world08_required(p,'evidenceSummary',6000));
   elsif p_action in ('publish_status','publish') then
     if not is_registrar or is_owner or c.reviewer_id=p_actor then raise exception 'Independent registrar required' using errcode='42501'; end if;
     if c.publication_basis is null or p->>'acknowledged' is distinct from 'true' then raise exception 'Publication basis and redaction approval required' using errcode='22023'; end if;
     select coalesce(max(version),0)+1 into v from public.world08_publications where case_id=c.id;
     -- Explicit optimistic concurrency prevents repeat or stale publication submissions.
     if (p->>'expectedVersion') is null or (p->>'expectedVersion')::integer<>v-1 then raise exception 'Publication version changed; refresh case' using errcode='22023'; end if;
     snap:=jsonb_build_object('organization',c.organization,'scope',public.world08_required(p,'publicScope',4000),'protocol',c.protocol,'state',c.state,'openedAt',c.created_at,'asOf',clock_timestamp(),'publicationBasis',public.world08_required(p,'publicBasis',2000),'publisher',r.public_name,'publisherAffiliation',r.affiliation,'reason',public.world08_required(p,'reason',2000));
     if p_action='publish' then
       select * into latest_event from public.world08_events where case_id=c.id order by id desc limit 1;
       if latest_event.action is distinct from 'draft' or latest_event.actor_id is distinct from c.reviewer_id or latest_event.actor_id=p_actor or not c.protocol_agreed or not exists(select 1 from public.world08_roles where user_id=c.reviewer_id and active and role='external_reviewer') then raise exception 'Current independent examiner draft required; refresh and re-review' using errcode='22023'; end if;
       if (p->>'draftId') is null or (p->>'draftId')::bigint<>latest_event.id then raise exception 'Draft changed; refresh' using errcode='22023'; end if;
       c.state:='findings_published';
       snap:=snap||jsonb_build_object('state',c.state,'reviewer',c.reviewer_name,'reviewerAffiliation',c.reviewer_affiliation,'conflicts',c.conflict_declaration,'examinedAt',latest_event.created_at,'draftReason',latest_event.payload->>'reason','determination',latest_event.payload->>'determination','findings',latest_event.payload->>'findings','limitations',latest_event.payload->>'limitations','obligations',latest_event.payload->>'obligations','response',latest_event.payload->>'response','evidenceSummary',latest_event.payload->>'evidenceSummary','evidenceReferences',(select jsonb_agg(jsonb_build_object('id',ev.id,'sha256',ev.sha256,'submittedAt',ev.submitted_at) order by ev.id) from public.world08_evidence ev where ev.case_id=c.id and ev.id in (select value::uuid from jsonb_array_elements_text(latest_event.payload->'evidenceIds'))));
     else
       if c.state not in ('invited','accepted','in_examination','declined','no_response') then raise exception 'Cannot publish participation status in current state' using errcode='22023'; end if;
       -- Never conflate an invitation / nonresponse with a finding.
       select * into latest_event from public.world08_events where case_id=c.id and action=(case c.state when 'invited' then 'invite' when 'accepted' then 'accept' when 'in_examination' then 'start' else c.state end) order by id desc limit 1;
       if not found then raise exception 'Preserved participation event required' using errcode='22023'; end if;
       if public.world08_required(p,'asOf',10)::date is distinct from (case when c.state in ('declined','no_response') then (latest_event.payload->>'asOf')::date else (latest_event.created_at at time zone 'UTC')::date end) then raise exception 'Publication observation date must match the preserved participation event' using errcode='22023'; end if;
       snap:=snap||jsonb_build_object('participationReference',public.world08_required(p,'publicReference',2000),'participationAsOf',public.world08_required(p,'asOf',10)::date,'determination',null);
     end if;
     insert into public.world08_publications(case_id,examination_id,version,prior_version,snapshot) values(c.id,c.examination_id,v,case when v>1 then v-1 else null end,snap);
     data:=jsonb_build_object('version',v,'reason',snap->>'reason');
   else raise exception 'Unknown action' using errcode='22023'; end if;
   update public.world08_cases set owner_id=c.owner_id,state=c.state,publication_basis=c.publication_basis,reviewer_id=c.reviewer_id,reviewer_name=c.reviewer_name,reviewer_affiliation=c.reviewer_affiliation,conflict_declaration=c.conflict_declaration,protocol_agreed=c.protocol_agreed,updated_at=clock_timestamp() where id=c.id;
 end if;
 insert into public.world08_events(case_id,actor_id,action,payload) values(c.id,p_actor,p_action,data);
 return jsonb_build_object('id',c.id,'examinationId',c.examination_id,'state',c.state,'receipt',data);
end $$;
revoke all on function public.world08_mutate(uuid,text,uuid,jsonb) from public,anon,authenticated,service_role;
grant execute on function public.world08_mutate(uuid,text,uuid,jsonb) to service_role;
