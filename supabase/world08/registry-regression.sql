-- Execute AFTER registry.sql in an isolated database or a rollback-only transaction.
-- Synthetic identifiers are used solely for test purposes, never published in production.
do $test$
declare
 owner uuid:='aaaaaaaa-aaaa-4aaa-aaaa-aaaaaaaaaaaa';
 registrar uuid:='bbbbbbbb-bbbb-4bbb-bbbb-bbbbbbbbbbbb';
 examiner uuid:='cccccccc-cccc-4ccc-cccc-cccccccccccc';
 outsider uuid:='dddddddd-dddd-4ddd-dddd-dddddddddddd';
 c uuid; invitation uuid; ev uuid; draft bigint; result jsonb; saved jsonb; n integer;
 request_payload jsonb:='{"organization":"SYNTHETIC TEST ONLY","representative":"private representative","scope":"Bounded test scope","claim":"Private claim","acknowledged":true}';
 basis jsonb:='{"publicationBasis":"Agreed scope","reference":"Test agreement","acknowledged":true}';
 publish_payload jsonb:='{"publicScope":"Bounded public test scope","publicBasis":"Verified publication agreement","reason":"Initial publication","acknowledged":true}';
 finding jsonb;
begin
 if has_table_privilege('anon','public.world08_cases','SELECT') or has_table_privilege('authenticated','public.world08_evidence','SELECT') or has_function_privilege('authenticated','public.world08_mutate(uuid,text,uuid,jsonb)','EXECUTE') or has_table_privilege('service_role','public.world08_publications','DELETE') then raise exception 'Privilege boundary failure'; end if;
 execute 'set local role service_role';
 insert into public.world08_roles(user_id,role,public_name,affiliation) values (registrar,'registrar','Synthetic registrar','Synthetic institution'),(examiner,'external_reviewer','Synthetic examiner','Independent test laboratory');
 result:=public.world08_mutate(owner,'request',null,request_payload);c:=(result->>'id')::uuid;
 if result->>'state'<>'requested' or not(result->>'examinationId'~'^GEGER-[0-9A-F]{32}$') or exists(select 1 from public.world08_publications) then raise exception 'Private request / ID failure'; end if;
 begin perform public.world08_mutate(outsider,'response',c,'{"response":"unauthorized"}'); raise exception 'Unauthorized response succeeded'; exception when insufficient_privilege then null; end;
 perform public.world08_mutate(owner,'accept',c,basis);
 begin perform public.world08_mutate(registrar,'assign',c,jsonb_build_object('reviewerId',registrar));raise exception 'Registrar self assignment succeeded';exception when invalid_parameter_value then null;end;
 begin perform public.world08_mutate(registrar,'publish_status',c,publish_payload||jsonb_build_object('expectedVersion',0,'publicReference','Synthetic accepted scope','asOf',current_date-1));raise exception 'False participation date accepted';exception when invalid_parameter_value then null;end;
 perform public.world08_mutate(registrar,'publish_status',c,publish_payload||jsonb_build_object('expectedVersion',0,'publicReference','Synthetic accepted scope','asOf',current_date));
 perform public.world08_mutate(registrar,'assign',c,jsonb_build_object('reviewerId',examiner));
 perform public.world08_mutate(examiner,'start',c,'{"conflicts":"No disqualifying conflict in synthetic test","reference":"Protocol agreed","acknowledged":true}');
 result:=public.world08_mutate(owner,'evidence',c,'{"title":"Synthetic calibration record","provenance":"Private metadata","filename":"private.txt","base64":"YWJj","acknowledged":true}');
 ev:=(result->'receipt'->>'evidenceId')::uuid;
 if result->'receipt'->>'sha256'<>'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad' then raise exception 'SHA-256 receipt failure'; end if;
 begin perform public.world08_mutate(outsider,'evidence',c,'{}');raise exception 'Cross-case evidence accepted';exception when insufficient_privilege then null;end;
 finding:=jsonb_build_object('determination','inconclusive','findings','Synthetic finding','limitations','Synthetic limitation','obligations','Recheck','publicResponse','Opportunity recorded','reason','Test finding','evidenceSummary','Redacted calibration evidence','evidenceIds',jsonb_build_array(ev));
 begin perform public.world08_mutate(owner,'draft',c,finding);raise exception 'Self review accepted';exception when insufficient_privilege then null;end;
 perform public.world08_mutate(examiner,'draft',c,finding);
 select max(id) into draft from public.world08_events where case_id=c;
 begin perform public.world08_mutate(examiner,'publish',c,publish_payload||jsonb_build_object('expectedVersion',1,'draftId',draft));raise exception 'Examiner self published';exception when insufficient_privilege then null;end;
 perform public.world08_mutate(owner,'response',c,'{"response":"Private later response"}');
 begin perform public.world08_mutate(registrar,'publish',c,publish_payload||jsonb_build_object('expectedVersion',1,'draftId',draft));raise exception 'Stale draft accepted';exception when invalid_parameter_value then null;end;
 perform public.world08_mutate(examiner,'draft',c,finding);
 select max(id) into draft from public.world08_events where case_id=c;
 perform public.world08_mutate(registrar,'publish',c,publish_payload||jsonb_build_object('expectedVersion',1,'draftId',draft));
 select snapshot into saved from public.world08_publications where case_id=c and version=2;
 if saved->>'determination'<>'inconclusive' or saved->'evidenceReferences'->0->>'sha256'<>'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad' or saved::text like '%private.txt%' or saved::text like '%private representative%' or saved::text like '%Private metadata%' or saved::text like '%YWJj%' then raise exception 'Publication redaction or reference failure';end if;
 begin perform public.world08_mutate(registrar,'publish',c,publish_payload||jsonb_build_object('expectedVersion',1,'draftId',draft));raise exception 'Duplicate stale publish accepted';exception when invalid_parameter_value then null;end;
 perform public.world08_mutate(examiner,'draft',c,finding||'{"findings":"Synthetic revised finding","reason":"Correction"}');
 select max(id) into draft from public.world08_events where case_id=c;
 perform public.world08_mutate(registrar,'publish',c,publish_payload||jsonb_build_object('expectedVersion',2,'draftId',draft));
 if not exists(select 1 from public.world08_publications where case_id=c and version=2 and snapshot=saved) or not exists(select 1 from public.world08_publications where case_id=c and version=3 and prior_version=2) then raise exception 'Revision preservation failure';end if;
 begin update public.world08_publications set snapshot='{}' where case_id=c and version=2;raise exception 'Historical rewrite unexpectedly accepted' using errcode='ZX002';exception when raise_exception or insufficient_privilege then null;end;
 result:=public.world08_mutate(registrar,'invite',null,request_payload||basis);invitation:=(result->>'id')::uuid;
 perform public.world08_mutate(registrar,'no_response',invitation,basis||jsonb_build_object('asOf',current_date));
 perform public.world08_mutate(registrar,'publish_status',invitation,publish_payload||jsonb_build_object('expectedVersion',0,'publicReference','Synthetic invitation','asOf',current_date));
 if exists(select 1 from public.world08_publications where case_id=invitation and snapshot->>'determination' is not null) or (select count(*) from public.world08_list('no_response',0))<>1 or (select count(*) from public.world08_list('findings_published',0))<>1 then raise exception 'Participation / finding separation failure';end if;
 select count(*) into n from public.world08_list('',0);if n<>2 then raise exception 'Latest-version list failure';end if;
 execute 'reset role';
 raise notice 'World 08 synthetic regression assertions passed';
end $test$;
