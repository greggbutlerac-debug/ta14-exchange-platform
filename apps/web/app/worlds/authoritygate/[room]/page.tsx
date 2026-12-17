import Link from 'next/link';
import { redirect } from 'next/navigation';
import AuthorityGateDemo from '../AuthorityGateDemo';

const destinations = [
 {id:'citadel',name:'THE CITADEL',title:'TA-14 AuthorityGate™',image:'/Golden%20Futuristic%20Waterfall%20Metropolis.png',description:'The authority between decision and consequence. Standalone execution-governance software designed to enforce the right to act at a protected execution boundary.',details:'Admissible Evidence · Applicable Authority · Established Standing. Execution-time verification, cryptographic authorization, action binding, revocation and governed halt.',links:[['Execution boundary architecture','/execution-authority-boundary-architecture'],['Protected execution infrastructure','/execution-authority-infrastructure'],['Public evidence and qualification status','/worlds/authoritygate/evidence']]},
 {id:'laboratory',name:'THE LABORATORY',title:'Challenge the right to execute.',image:'/Futuristic%20Earth%20Observation%20Plaza.png',description:'The Governance Qualification Laboratory examines whether governance capabilities are actually enforced. AuthorityGate enforces; the laboratory examines.',details:'Explore ALLOW, HOLD, DENY and ESCALATE, replay, bypass, revocation and interrupted execution. Educational demonstrations are not product qualification. Corrective laboratory acceptance is pending.',links:[['Governance exploration','/ai-governance'],['Execution map','/execution-map'],['Executable AFA × EABA bounded examination','/afa-eaba-operational-challenge'],['Public evidence and qualification status','/worlds/authoritygate/evidence']]},
 {id:'vault',name:'THE VAULT',title:'Evidence before claims.',image:'/Futuristic%20Eco-City%20Waterfall%20Sanctuary.png',description:'Technical architecture, cryptographic commitments, key custody, governed continuity and qualification evidence.',details:'Execution acknowledgement is not independent outcome verification. Qualification records must identify the tested release, operating conditions and residual limitations. Corrective release evidence remains under review.',links:[['Public evidence and qualification status','/worlds/authoritygate/evidence'],['Technical artifacts','/artifacts'],['Governed continuity','/showrooms/governed-continuity'],['Governance commissioning','/showrooms/governance-commissioning']]},
 {id:'exchange',name:'THE EXCHANGE',title:'Integrate AuthorityGate.',image:'/Golden%20Futuristic%20Waterfall%20Metropolis.png',description:'Intelligence proposes. AuthorityGate governs. The destination executes. Independent evidence establishes what actually happened.',details:'Explore supervised integration through documented APIs, command-line interfaces and containerized deployment. Customer-specific security, physical equipment qualification and bypass prevention require verification. Unrestricted production readiness is not represented.',links:[['Governed interoperability','/habits-ta14-interoperability'],['Institutional engagement','/global-institutional-engagement']]}
];


const citadelRooms = [
 {id:'execution-boundary',number:'01',name:'Execution Boundary',headline:'Capability Is Not Permission.',image:'/Futuristic%20City%20and%20Sunlit%20Campus%20Divide.png',alt:'A futuristic city and sunlit campus divided by a visible execution boundary.',body:'An intelligent system may propose an action, but it cannot grant itself permission. A separate authority determination, enforced at the destination, establishes whether the proposed action may proceed.',lessons:[['The proposal','Intelligence, automation and operators may request an action. Their ability to request does not establish authority.'],['The governing boundary','The destination checks applicable authority, admissible evidence and current standing before consequential execution.'],['The decision','ALLOW, HOLD, DENY and ESCALATE are distinct dispositions. A HOLD does not silently become an ALLOW.']],action:'Examine execution boundary architecture',href:'/execution-authority-boundary-architecture'},
 {id:'evidence-authority-standing',number:'02',name:'Evidence, Authority & Standing',headline:'Three Requirements. One Governing Determination.',image:'/Futuristic%20Justice%20Network%20Above%20Earth.png',alt:'A futuristic justice network spans Earth, illustrating accountable authority.',body:'Admissible Evidence, Applicable Authority and Established Standing must align with the proposed action and its execution context. These are separate determinations; confidence is not a substitute for any of them.',lessons:[['AE / Admissible Evidence','What factual record can legitimately support this specific decision, including its integrity, lineage and uncertainty?'],['AA / Applicable Authority','Which valid authority permits this kind of action, in this scope, at this destination?'],['ES / Established Standing','Does the requesting actor still hold valid standing under the conditions that apply at execution time?']],action:'Examine the governing requirements',href:'/execution-authority-boundary-architecture'},
 {id:'protected-execution',number:'03',name:'Protected Execution',headline:'The Destination Must Enforce.',image:'/Secure%20Execution%20Pipeline%20Control%20Chamber.png',alt:'A futuristic protected execution pipeline inside a secure control chamber.',body:'An advisory decision is insufficient when the execution path can bypass it. AuthorityGate is designed to make the destination enforce authorization and resist replay, stale standing, scope violations and revocation failures.',lessons:[['Bind authorization to action','A permission must correspond to the requested action and its defined execution scope.'],['Check at execution time','Temporal validity, revocation and conflicting authority must be considered at the protected boundary.'],['Preserve the halt','Denied, held or interrupted operations must not be represented as successfully executed.']],action:'Inspect protected execution infrastructure',href:'/execution-authority-infrastructure/integration-boundary'},
 {id:'consequence-governance',number:'04',name:'Consequence Governance',headline:'Execution Is Not the Outcome.',image:'/Futuristic%20Global%20Governance%20Cycle.png',alt:'A luminous global governance cycle around Earth.',body:'A valid execution decision is not proof that the intended physical or digital outcome occurred. Consequence governance separates a proposal, authorization, execution, observation and independently verified outcome.',lessons:[['What was authorized?','Preserve the authorizing record, action binding and decision context.'],['What actually occurred?','Distinguish execution acknowledgement from an independent measurement or examination of the result.'],['What remains unresolved?','Retain interruptions, uncertainty, deviations and outstanding obligations for follow-up rather than hiding them.']],action:'Review public evidence and limitations',href:'/worlds/authoritygate/evidence'}
] as const;

const citadelBase='/worlds/authoritygate/citadel';
const exhibitPath=(id:string)=>'/worlds/authoritygate/citadel-'+id;
function CitadelShell({children}:{children:React.ReactNode}) {
 return <main className="ag-citadel">
 <style>{`
 .ag-citadel{min-height:100svh;background:#06121c;color:#f6e7c9;font-family:Arial,Helvetica,sans-serif}
 .ag-citadel *{box-sizing:border-box}
 .ag-citadel a{color:inherit}
 .ag-citadel__top{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;padding:16px clamp(18px,3vw,46px);background:#081a27;border-bottom:1px solid #867353}
 .ag-citadel__top a{text-decoration:none}
 .ag-citadel__lobby{position:relative;isolation:isolate;min-height:calc(100svh - 59px);display:flex;flex-direction:column;justify-content:flex-end;overflow:hidden;background:#06121c}
 .ag-citadel__backdrop{position:absolute;inset:0;z-index:-2;width:100%;height:100%;object-fit:cover;object-position:center 42%}
 .ag-citadel__lobby:before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(2,12,24,.02) 16%,rgba(2,12,24,.14) 44%,rgba(2,12,24,.76) 72%,#06121ce8 100%);pointer-events:none}
 .ag-citadel__lobbyContent{width:100%;padding:clamp(16px,2.1vw,32px) clamp(14px,3.4vw,60px) clamp(20px,2.2vw,36px)}
 .ag-citadel__lead{text-align:center;max-width:900px;margin:0 auto clamp(14px,1.6vw,25px);padding:clamp(14px,2vw,25px);background:linear-gradient(110deg,rgba(6,21,34,.9),rgba(8,29,45,.79));border:1px solid #b08b56;border-radius:16px;box-shadow:0 12px 35px #0009;backdrop-filter:blur(7px)}
 .ag-citadel__lead h1{font-size:clamp(21px,2.2vw,34px);margin:5px 0 8px;color:#ffdfa0;text-shadow:0 2px 12px #000}
 .ag-citadel__lead p{margin:6px 0;line-height:1.5;font-size:clamp(13px,1.2vw,17px)}
 .ag-citadel__grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(8px,1.3vw,21px);max-width:1600px;margin:auto}
 .ag-citadel__card{position:relative;display:block;aspect-ratio:1.55;min-height:126px;overflow:hidden;text-decoration:none;background:#0b2230;border:1px solid #f4c36b;border-radius:11px;box-shadow:0 8px 22px #000b;transition:transform .16s,border-color .16s}
 .ag-citadel__card:hover,.ag-citadel__card:focus-visible{transform:translateY(-5px);border-color:#fff4cf;outline:2px solid #fff3bf;outline-offset:3px}
 .ag-citadel__card img{display:block;width:100%;height:100%;object-fit:cover}
 .ag-citadel__cardText{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;padding:clamp(10px,1.4vw,21px);text-align:center;background:linear-gradient(180deg,rgba(2,12,26,.04),rgba(2,12,26,.42) 37%,rgba(2,12,26,.94));text-shadow:0 2px 7px #000}
 .ag-citadel__cardText h2{margin:4px 0;font-size:clamp(16px,1.6vw,27px);line-height:1.13;color:#fff0cf}
 .ag-citadel__cardText strong{font-size:clamp(12px,1vw,15px);color:#ffda82}
 .ag-citadel__eyebrow{font-size:12px;font-weight:700;letter-spacing:.14em;color:#e7bf73;text-transform:uppercase}
 .ag-citadel__lobbyFoot{margin:14px 0 0;text-align:center;font-size:12px;color:#d5e0e4;text-shadow:0 2px 5px #000}
 @media(max-width:850px){.ag-citadel__lobby{min-height:calc(100svh - 58px)}.ag-citadel__grid{grid-template-columns:repeat(2,minmax(0,1fr))}.ag-citadel__card{aspect-ratio:1.8;min-height:110px}.ag-citadel__lobbyContent{padding:14px}.ag-citadel__lead{margin-bottom:12px}}
 @media(max-width:450px){.ag-citadel__lobby{min-height:100svh}.ag-citadel__backdrop{object-position:center top}.ag-citadel__lead p{font-size:13px}.ag-citadel__card{aspect-ratio:1.25;min-height:133px}.ag-citadel__cardText h2{font-size:16px}.ag-citadel__cardText{padding:9px}.ag-citadel__eyebrow{font-size:10px}}
 .ag-citadel__detail{max-width:1050px;margin:0 auto;padding:clamp(24px,5vw,70px) clamp(18px,3vw,36px)}
 .ag-citadel__detail h1{font-size:clamp(32px,4vw,56px);margin:12px 0}
 .ag-citadel__detail p{font-size:clamp(16px,1.5vw,20px);line-height:1.75}
 .ag-citadel__roomImage{display:block;width:100%;height:auto;max-height:75svh;object-fit:contain;background:#081a27}
 .ag-citadel__lessons{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin:34px 0}
 .ag-citadel__lesson{padding:20px;background:#0c2432;border-top:2px solid #d7b16b;border-radius:6px}
 .ag-citadel__lesson h2{font-size:20px;margin:0 0 9px}
 .ag-citadel__lesson p{font-size:16px;margin:0}
 .ag-citadel__button{display:inline-block;border:1px solid #ebc077;border-radius:8px;background:#153344;padding:14px 20px;text-decoration:none;font-weight:700}
 .ag-citadel__button:hover,.ag-citadel__button:focus-visible{background:#2b5266;outline:2px solid #ffeca5;outline-offset:3px}
 .ag-citadel__bottom{padding:24px clamp(18px,4vw,60px);border-top:1px solid #536270}
 @media(max-width:720px){.ag-citadel__lessons{grid-template-columns:1fr}.ag-citadel__top{font-size:13px}}
 `}</style>
 <header className="ag-citadel__top"><Link href="/worlds/authoritygate">← AuthorityGate</Link><strong>AUTHORITYGATE™ · THE CITADEL</strong><Link href="/worlds/authoritygate/evidence">Evidence &amp; qualification</Link></header>
 {children}
 <footer className="ag-citadel__bottom"><Link href="/worlds/authoritygate">← Return to AuthorityGate entrance</Link></footer>
 </main>;
}
function CitadelWorld() {
 return <CitadelShell>
 <section className="ag-citadel__lobby" aria-label="The Citadel grand entrance and four showrooms">
 <img className="ag-citadel__backdrop" src="/Authoritygate_%20The%20Golden%20Citadel.png" alt="The Golden Citadel, a monumental futuristic authority governance institution." fetchPriority="high" />
 <div className="ag-citadel__lobbyContent">
 <div className="ag-citadel__lead"><p className="ag-citadel__eyebrow">AuthorityGate™ / The Citadel</p><h1>Where Capability Encounters Authority.</h1><p>Four doors. Four independent examinations of what an intelligent system may do, what the destination enforces, and what evidence remains afterward.</p></div>
 <nav className="ag-citadel__grid" aria-label="Enter one of the four Citadel showrooms">
 {citadelRooms.map(r=><Link className="ag-citadel__card" href={exhibitPath(r.id)} key={r.id} aria-label={'Enter Room '+r.number+': '+r.name}>
 <img src={r.image} alt={r.alt} loading="eager"/>
 <span className="ag-citadel__cardText"><span className="ag-citadel__eyebrow">Room {r.number}</span><h2>{r.name}</h2><strong>Enter showroom →</strong></span>
 </Link>)}
 </nav>
 <p className="ag-citadel__lobbyFoot">Illustrative artwork and education, not independent software qualification or production certification. <Link href="/worlds/authoritygate/evidence">Examine public evidence and limitations →</Link></p>
 </div>
 </section>
 </CitadelShell>;
}
function CitadelExhibit({room}:{room:(typeof citadelRooms)[number]}) {
 return <CitadelShell>
 <div className="ag-citadel__detail"><Link href={citadelBase}>← The Citadel — all four showrooms</Link><p className="ag-citadel__eyebrow" style={{marginTop:30}}>Citadel / Room {room.number}</p><h1>{room.name}</h1><p style={{fontWeight:700,color:'#e7bf73'}}>{room.headline}</p></div>
 <img className="ag-citadel__roomImage" src={room.image} alt={room.alt} fetchPriority="high"/>
 <article className="ag-citadel__detail"><p>{room.body}</p><section aria-label="Three teaching points" className="ag-citadel__lessons">{room.lessons.map(([title,body])=><div className="ag-citadel__lesson" key={title}><h2>{title}</h2><p>{body}</p></div>)}</section><p style={{fontSize:14,color:'#bfcdd1'}}>Educational illustration, not independent test evidence. Refer to public qualification status for limitations and verification boundaries.</p><Link className="ag-citadel__button" href={room.href}>{room.action} →</Link><p style={{marginTop:35}}><Link href={citadelBase}>← Explore other Citadel showrooms</Link> · <Link href="/worlds/authoritygate/evidence">Qualification status</Link></p></article>
 </CitadelShell>;
}

export default async function Room({params}:{params:Promise<{room:string}>}) { const {room}=await params; if(room==='observatory') redirect('/worlds/authoritygate/laboratory'); if(room==='records') redirect('/worlds/authoritygate/vault'); if(room==='commissioning') redirect('/showrooms/governance-commissioning'); const d=destinations.find(x=>x.id===room); const exhibit=citadelRooms.find(x=>room==='citadel-'+x.id); if(exhibit) return <CitadelExhibit room={exhibit}/>; if(room==='citadel') return <CitadelWorld/>; if(!d) return <main style={{background:'#06121c',color:'#ffe8b4',minHeight:'100svh',padding:'clamp(24px,6vw,96px)'}}><h1>AuthorityGate room not found</h1><p>This room address is not in the current directory. Choose a current destination below.</p><ul>{destinations.map(item=><li key={item.id}><Link href={'/worlds/authoritygate/'+item.id} style={{color:'#ffe8b4'}}>{item.name} — {item.title}</Link></li>)}</ul><p><Link href="/worlds/authoritygate/evidence" style={{color:'#ffe8b4'}}>Public evidence and qualification status</Link></p><Link href="/worlds/authoritygate" style={{color:'#ffe8b4'}}>Return to AuthorityGate entrance</Link></main>; return <main style={{background:'#06121c',color:'#ffe8b4',minHeight:'100svh',padding:'clamp(24px,6vw,96px)'}}><Link href="/worlds/authoritygate" style={{color:'#ffe8b4'}}>← AuthorityGate entrance</Link><p>{d.name}</p><h1>{d.title}</h1><p>{d.description}</p><p>{d.details}</p>{d.links.map(([label,href])=><p key={href}><Link href={href} style={{color:'#ffe8b4'}}>{label} ↗</Link></p>)}{d.id==='laboratory'&&<>  <details id="laboratory-exhibits" style={{background:'#081b29',padding:24}}><summary style={{cursor:'pointer'}}>Open interactive demonstration and qualification exhibits</summary><AuthorityGateDemo/><section aria-labelledby="qualification-title" style={{padding:'clamp(24px,5vw,72px)',background:'#0b202d',color:'#ffe6ad'}}><p>GOVERNANCE QUALIFICATION LABORATORY</p><h2 id="qualification-title">Enforcement must survive examination.</h2><p>AuthorityGate and the Governance Qualification Laboratory are separate software products with complementary responsibilities. The laboratory challenges the protected execution boundary rather than accepting its claims at face value.</p><div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,260px),1fr))',gap:24}}>{[['01 / Establish the baseline','Identify the release, configuration, driver contract and examination environment.'],['02 / Challenge enforcement','Examine invalidated authority, replay, bypass, interrupted execution and runtime failures.'],['03 / Preserve the evidence','Retain original examination records, identify derivative evidence and document observed limitations.'],['04 / Correct and requalify','A discovered driver-interface defect prompted corrective engineering. Requalification and final acceptance are distinct obligations.']].map(([title,description])=><article key={title} style={{borderTop:'1px solid #b89a57',padding:'20px 0'}}><h3>{title}</h3><p>{description}</p></article>)}</div><p>Corrective laboratory acceptance remains pending. No independent third-party certification or unrestricted production readiness is claimed.</p><Link href="/artifacts" style={{color:'#ffe6ad'}}>Explore institutional technical records →</Link></section></details>

</>}</main> }