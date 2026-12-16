import {NextRequest,NextResponse} from 'next/server';
import {createClient} from '@supabase/supabase-js';
import {createClient as sessionClient} from '@/lib/supabase/server';

export const runtime='nodejs';
export const dynamic='force-dynamic';
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const PUBLIC_ID=/^GEGER-[0-9A-F]{32}$/;
const CASE_FIELDS='id,examination_id,organization,representative,scope,claim,protocol,state,owner_id,reviewer_id,reviewer_name,reviewer_affiliation,conflict_declaration,protocol_agreed,publication_basis,created_at,updated_at';
const EVIDENCE_FIELDS='id,title,provenance,filename,sha256,submitted_at';
const VERSION_FIELDS='examination_id,version,prior_version,snapshot,published_at';
const ACTIONS=new Set(['request','invite','link_participant','accept','declined','no_response','assign','start','evidence','response','draft','publish','publish_status']);
const json=(body:unknown,status=200)=>NextResponse.json(body,{status,headers:{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}});
function enabled(){
  if(process.env.WORLD08_REGISTRY_ENABLED!=='true')return false;
  if(process.env.VERCEL_ENV==='production')return true;
  // Preview and local runtime require an explicitly designated separate test project.
  const url=process.env.NEXT_PUBLIC_SUPABASE_URL?.trim(),test=process.env.WORLD08_REGISTRY_TEST_URL?.trim();
  return !!url&&url===test&&new URL(url).hostname!=='llzzalyiuqwyfeefdrto.supabase.co';
}
const disabled=()=>json({error:'Online examination operations are not activated. Contact TA-14 to arrange scoped intake. No examination status can be inferred.'},503);
function database(){
  const url=process.env.NEXT_PUBLIC_SUPABASE_URL?.trim(), key=process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if(!url||!key)throw new Error('Registry server unavailable');
  return createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
}
async function authenticated(){
  const client=await sessionClient();
  const {data:{user},error}=await client.auth.getUser();
  return error||!user||user.is_anonymous?null:user;
}
async function role(db:ReturnType<typeof database>,id:string){
  const {data,error}=await db.from('world08_roles').select('role,public_name,affiliation').eq('user_id',id).eq('active',true).maybeSingle();
  if(error)throw error;
  return data;
}
function allowed(c:{owner_id:string|null;reviewer_id:string|null},id:string,r:string|undefined){
  return r==='registrar'||c.owner_id===id||(r==='external_reviewer'&&c.reviewer_id===id);
}
async function boundedJson(req:NextRequest){
  if(!req.body)throw new Error('Missing body');
  const reader=req.body.getReader();const chunks:Uint8Array[]=[];let size=0;
  while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>800000){await reader.cancel();throw new Error('Payload too large');}chunks.push(value);}
  return JSON.parse(Buffer.concat(chunks).toString('utf8')) as unknown;
}
export async function GET(req:NextRequest){
 try{
   if(!enabled())return disabled();
   const q=req.nextUrl.searchParams, mode=q.get('mode')||'public', id=q.get('id')||'';
   const db=database();
   if(mode==='public'){
     if(id){
       if(!PUBLIC_ID.test(id))return json({error:'Invalid examination ID.'},400);
       const {data,error}=await db.from('world08_publications').select(VERSION_FIELDS).eq('examination_id',id).order('version',{ascending:false});
       if(error)throw error;if(!data?.length)return json({error:'No public record found.'},404);
       return json({versions:data});
     }
     const search=(q.get('search')||'').slice(0,120),offset=Math.max(0,Math.min(100000,Number(q.get('offset'))||0));
     const {data,error}=await db.rpc('world08_list',{p_search:search,p_offset:Math.floor(offset)});
     if(error)throw error;
     return json({records:(data||[]).slice(0,25),hasMore:(data||[]).length>25});
   }
   if(mode!=='workspace'&&mode!=='download')return json({error:'Unknown mode.'},400);
   const user=await authenticated();if(!user)return json({error:'Sign in to your Exchange account.'},401);
   const membership=await role(db,user.id),r=membership?.role;
   if(id&&!UUID.test(id))return json({error:'Invalid case ID.'},400);
   if(mode==='download'){
     const evidenceId=q.get('evidence')||'';
     if(!id||!UUID.test(evidenceId))return json({error:'Invalid evidence reference.'},400);
     const {data:c,error:ce}=await db.from('world08_cases').select('owner_id,reviewer_id').eq('id',id).maybeSingle();
     if(ce)throw ce;if(!c||!allowed(c,user.id,r))return json({error:'Evidence not found.'},404);
     const {data:e,error:ee}=await db.from('world08_evidence').select('bytes').eq('id',evidenceId).eq('case_id',id).maybeSingle();
     if(ee)throw ee;if(!e)return json({error:'Evidence not found.'},404);
     if(typeof e.bytes!=='string'||!/^\\x[0-9a-f]+$/i.test(e.bytes))throw new Error('Evidence encoding unavailable');
     const bytes=Buffer.from(e.bytes.slice(2),'hex');
     return new NextResponse(new Uint8Array(bytes),{headers:{'Content-Type':'application/octet-stream','Content-Disposition':`attachment; filename="evidence-${evidenceId}.bin"`,'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'"}});
   }
   if(id){
     const {data:c,error:ce}=await db.from('world08_cases').select(CASE_FIELDS).eq('id',id).maybeSingle();
     if(ce)throw ce;if(!c||!allowed(c,user.id,r))return json({error:'Case not found.'},404);
     const privileged=r==='registrar'||(r==='external_reviewer'&&c.reviewer_id===user.id);
     const [ev,events,versions]=await Promise.all([
       db.from('world08_evidence').select(EVIDENCE_FIELDS).eq('case_id',id).order('submitted_at',{ascending:true}),
       db.from('world08_events').select('id,action,payload,created_at').eq('case_id',id).order('id',{ascending:false}).limit(200),
       db.from('world08_publications').select(VERSION_FIELDS).eq('case_id',id).order('version',{ascending:false})
     ]);
     if(ev.error||events.error||versions.error)throw new Error('Case data unavailable');
     const visibleEvents=privileged?events.data:(events.data||[]).filter(x=>!['draft','assign','link_participant'].includes(x.action)).map(x=>({id:x.id,action:x.action,created_at:x.created_at,payload:x.action==='response'||x.action==='evidence'?x.payload:{}}));
     const {owner_id,reviewer_id,publication_basis,...safeCase}=c;
     return json({case:{...safeCase,owned:owner_id===user.id,assigned:reviewer_id===user.id,reviewer_id:privileged?reviewer_id:undefined,owner_id:privileged?owner_id:undefined,publication_basis:privileged?publication_basis:undefined},evidence:ev.data,events:visibleEvents,versions:versions.data,role:r||'participant'});
   }
   const offset=Math.max(0,Math.min(100000,Math.floor(Number(q.get('offset'))||0)));
   let query=db.from('world08_cases').select('id,examination_id,organization,scope,state,created_at,updated_at').order('updated_at',{ascending:false}).range(offset,offset+49);
   if(r==='external_reviewer')query=query.or(`owner_id.eq.${user.id},reviewer_id.eq.${user.id}`);
   else if(r!=='registrar')query=query.eq('owner_id',user.id);
   const {data,error}=await query;if(error)throw error;
   const roster=r==='registrar'?await db.from('world08_roles').select('user_id,public_name,affiliation').eq('role','external_reviewer').eq('active',true).order('public_name'):null;
   if(roster?.error)throw roster.error;
   return json({cases:data||[],role:r||'participant',reviewers:roster?.data||[],hasMore:(data||[]).length===50});
 }catch(e){console.error('World 08 read failure',e instanceof Error?e.message:'database error');return json({error:'Registry storage or authentication is unavailable. No record status can be inferred.'},503);}
}
export async function POST(req:NextRequest){
 try{
   if(!enabled())return disabled();
   if(req.headers.get('origin')!==req.nextUrl.origin&&req.headers.get('origin')!==`https://${req.headers.get('host')}`)return json({error:'Cross-origin submission blocked.'},403);
   if(!(req.headers.get('content-type')||'').toLowerCase().startsWith('application/json'))return json({error:'Expected JSON.'},415);
   const user=await authenticated();if(!user)return json({error:'Authentication required.'},401);
   let raw:unknown;try{raw=await boundedJson(req);}catch{return json({error:'Invalid or oversized submission.'},400);}
   if(!raw||typeof raw!=='object'||Array.isArray(raw))return json({error:'Invalid request.'},400);
   const {action,caseId,payload}=raw as Record<string,unknown>;
   if(typeof action!=='string'||!ACTIONS.has(action)||(!['request','invite'].includes(action)&&(typeof caseId!=='string'||!UUID.test(caseId)))||!payload||typeof payload!=='object'||Array.isArray(payload))return json({error:'Invalid action or case.'},400);
   if(action==='evidence'){
     const p=payload as Record<string,unknown>;
     if(typeof p.base64!=='string'||p.base64.length>699052||!/^[A-Za-z0-9+/]+={0,2}$/.test(p.base64))return json({error:'Evidence file must be 1–512 KiB.'},400);
     const bytes=Buffer.from(p.base64,'base64');if(bytes.length<1||bytes.length>524288||bytes.toString('base64')!==p.base64)return json({error:'Invalid evidence bytes.'},400);
   }
   const db=database();
   if(action==='link_participant'){
     const r=await role(db,user.id);if(r?.role!=='registrar')return json({error:'Registrar authorization required.'},403);
     const participant=(payload as Record<string,unknown>).participantId;
     if(typeof participant!=='string'||!UUID.test(participant))return json({error:'A verified account UUID is required.'},400);
     const {data:account,error:accountError}=await db.auth.admin.getUserById(participant);
     if(accountError||!account?.user||account.user.is_anonymous)return json({error:'A verified Exchange account is required.'},409);
   }
   const {data,error}=await db.rpc('world08_mutate',{p_actor:user.id,p_action:action,p_case:typeof caseId==='string'?caseId:null,p:payload});
   if(error){
     if(error.code==='42501')return json({error:'This transition is not authorized for your role or case state.'},403);
     if(error.code==='P0002')return json({error:'Case not found.'},404);
     if(['22023','22P02','23514','22007','22008','P0001'].includes(error.code))return json({error:'The requested transition was rejected. Check the required fields, role, evidence, and current revision.'},409);
     console.error('World 08 mutation failure',error.code);return json({error:'Storage unavailable; no save is confirmed. Refresh before retrying.'},503);
   }
   return json(data);
 }catch(e){console.error('World 08 mutation failure',e instanceof Error?e.message:'database error');return json({error:'Registry unavailable; no save is confirmed.'},503);}
}
