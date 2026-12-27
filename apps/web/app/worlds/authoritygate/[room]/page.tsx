import Link from 'next/link';
import { redirect } from 'next/navigation';
import AuthorityGateDemo from '../AuthorityGateDemo';

const destinations = [
 {id:'citadel',name:'THE CITADEL',title:'TA-14 AuthorityGate™',image:'/Authoritygate_%20The%20Golden%20Citadel.png',description:'The authority between decision and consequence. Standalone execution-governance software designed to enforce the right to act at a protected execution boundary.',details:'Admissible Evidence · Applicable Authority · Established Standing. Execution-time verification, cryptographic authorization, action binding, revocation and governed halt.',links:[['Execution boundary architecture','/execution-authority-boundary-architecture'],['Protected execution infrastructure','/execution-authority-infrastructure'],['Public evidence and qualification status','/worlds/authoritygate/evidence']]},
 {id:'laboratory',name:'THE LABORATORY',title:'Challenge the right to execute.',image:'/AuthorityGate%20-%20The%20Laboratory.jpg',description:'The Governance Qualification Laboratory examines whether governance capabilities are actually enforced. AuthorityGate enforces; the laboratory examines.',details:'Explore ALLOW, HOLD, DENY and ESCALATE, replay, bypass, revocation and interrupted execution. Educational demonstrations are not product qualification. Corrective laboratory acceptance is pending.',links:[['Governance exploration','/ai-governance'],['Execution map','/execution-map'],['Executable AFA × EABA bounded examination','/afa-eaba-operational-challenge'],['Public evidence and qualification status','/worlds/authoritygate/evidence']]},
 {id:'vault',name:'THE VAULT',title:'Evidence before claims.',image:'/AuthorityGate%20-%20The%20Vault.jpg',description:'Technical architecture, cryptographic commitments, key custody, governed continuity and qualification evidence.',details:'Execution acknowledgement is not independent outcome verification. Qualification records must identify the tested release, operating conditions and residual limitations. Corrective release evidence remains under review.',links:[['Public evidence and qualification status','/worlds/authoritygate/evidence'],['Technical artifacts','/artifacts'],['Governed continuity','/showrooms/governed-continuity'],['Governance commissioning','/showrooms/governance-commissioning']]},
 {id:'exchange',name:'THE EXCHANGE',title:'Integrate AuthorityGate.',image:'/AuthorityGate%20-%20The%20Exchange.jpg',description:'Intelligence proposes. AuthorityGate governs. The destination executes. Independent evidence establishes what actually happened.',details:'Explore supervised integration through documented APIs, command-line interfaces and containerized deployment. Customer-specific security, physical equipment qualification and bypass prevention require verification. Unrestricted production readiness is not represented.',links:[['Governed interoperability','/habits-ta14-interoperability'],['Institutional engagement','/global-institutional-engagement']]}
];


const citadelRooms = [
 {id:'execution-boundary',number:'01',name:'Execution Boundary',headline:'Capability Is Not Permission.',image:'/Futuristic%20City%20and%20Sunlit%20Campus%20Divide.png',alt:'A futuristic city and sunlit campus divided by a visible execution boundary.',body:'An intelligent system may propose an action, but it cannot grant itself permission. A separate authority determination, enforced at the destination, establishes whether the proposed action may proceed.',lessons:[['The proposal','Intelligence, automation and operators may request an action. Their ability to request does not establish authority.'],['The governing boundary','The destination checks applicable authority, admissible evidence and current standing before consequential execution.'],['The decision','ALLOW, HOLD, DENY and ESCALATE are distinct dispositions. A HOLD does not silently become an ALLOW.']],action:'Examine execution boundary architecture',href:'/execution-authority-boundary-architecture'},
 {id:'evidence-authority-standing',number:'02',name:'Evidence, Authority & Standing',headline:'Three Requirements. One Governing Determination.',image:'/Futuristic%20Justice%20Network%20Above%20Earth.png',alt:'A futuristic justice network spans Earth, illustrating accountable authority.',body:'Admissible Evidence, Applicable Authority and Established Standing must align with the proposed action and its execution context. These are separate determinations; confidence is not a substitute for any of them.',lessons:[['AE / Admissible Evidence','What factual record can legitimately support this specific decision, including its integrity, lineage and uncertainty?'],['AA / Applicable Authority','Which valid authority permits this kind of action, in this scope, at this destination?'],['ES / Established Standing','Does the requesting actor still hold valid standing under the conditions that apply at execution time?']],action:'Examine the governing requirements',href:'/execution-authority-boundary-architecture'},
 {id:'protected-execution',number:'03',name:'Protected Execution',headline:'The Destination Must Enforce.',image:'/Secure%20Execution%20Pipeline%20Control%20Chamber.png',alt:'A futuristic protected execution pipeline inside a secure control chamber.',body:'An advisory decision is insufficient when the execution path can bypass it. AuthorityGate is designed to make the destination enforce authorization and resist replay, stale standing, scope violations and revocation failures.',lessons:[['Bind authorization to action','A permission must correspond to the requested action and its defined execution scope.'],['Check at execution time','Temporal validity, revocation and conflicting authority must be considered at the protected boundary.'],['Preserve the halt','Denied, held or interrupted operations must not be represented as successfully executed.']],action:'Inspect protected execution infrastructure',href:'/execution-authority-infrastructure/integration-boundary'},
 {id:'consequence-governance',number:'04',name:'Consequence Governance',headline:'Execution Is Not the Outcome.',image:'/Futuristic%20Global%20Governance%20Cycle.png',alt:'A luminous global governance cycle around Earth.',body:'A valid execution decision is not proof that the intended physical or digital outcome occurred. Consequence governance separates a proposal, authorization, execution, observation and independently verified outcome.',lessons:[['What was authorized?','Preserve the authorizing record, action binding and decision context.'],['What actually occurred?','Distinguish execution acknowledgement from an independent measurement or examination of the result.'],['What remains unresolved?','Retain interruptions, uncertainty, deviations and outstanding obligations for follow-up rather than hiding them.']],action:'Review public evidence and limitations',href:'/worlds/authoritygate/evidence'}
] as const;

// Room 05 is the established Integration Boundary showroom at its existing address (no duplicate entrance).
const integrationRoom={id:'integration-boundary',number:'05',name:'Integration Boundary',image:'/TA-14%20AuthorityGate%20Integration%20Architecture.png',alt:'The AuthorityGate integration architecture between existing systems and verified outcomes.',href:'/execution-authority-infrastructure/integration-boundary'} as const;

const citadelBase='/worlds/authoritygate/citadel';
const exhibitPath=(id:string)=>'/worlds/authoritygate/citadel-'+id;
function CitadelShell({children,hideHeader=false}:{children:React.ReactNode,hideHeader?:boolean}) {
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
 .ag-citadel__grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:clamp(8px,1vw,15px);max-width:1280px;margin:auto}
 .ag-citadel__card{position:relative;display:block;aspect-ratio:1.8;min-height:95px;overflow:hidden;text-decoration:none;background:#0b2230;border:1px solid #f4c36b;border-radius:11px;box-shadow:0 8px 22px #000b;transition:transform .16s,border-color .16s}
 .ag-citadel__card:hover,.ag-citadel__card:focus-visible{transform:translateY(-5px);border-color:#fff4cf;outline:2px solid #fff3bf;outline-offset:3px}
 .ag-citadel__card img{display:block;width:100%;height:100%;object-fit:cover}
 .ag-citadel__cardText{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;padding:clamp(7px,1vw,13px);text-align:center;background:linear-gradient(180deg,rgba(2,12,26,.04),rgba(2,12,26,.42) 37%,rgba(2,12,26,.94));text-shadow:0 2px 7px #000}
 .ag-citadel__cardText h2{margin:4px 0;font-size:clamp(14px,1.25vw,21px);line-height:1.13;color:#fff0cf}
 .ag-citadel__cardText strong{font-size:clamp(10px,.85vw,13px);color:#ffda82}
 .ag-citadel__eyebrow{font-size:12px;font-weight:700;letter-spacing:.14em;color:#e7bf73;text-transform:uppercase}
 .ag-citadel__lobbyFoot{margin:14px 0 0;text-align:center;font-size:12px;color:#d5e0e4;text-shadow:0 2px 5px #000}
 @media(max-width:850px){.ag-citadel__lobby{min-height:calc(100svh - 58px)}.ag-citadel__grid{grid-template-columns:repeat(2,minmax(0,1fr))}.ag-citadel__grid>:last-child:nth-child(odd){grid-column:1/-1;aspect-ratio:3.6}.ag-citadel__card{aspect-ratio:1.75;min-height:100px}.ag-citadel__lobbyContent{padding:14px}.ag-citadel__lead{margin-bottom:12px}}
 @media(max-width:450px){.ag-citadel__lobby{min-height:100svh}.ag-citadel__backdrop{object-position:center top}.ag-citadel__lead p{font-size:13px}.ag-citadel__card{aspect-ratio:1.55;min-height:105px}.ag-citadel__cardText h2{font-size:16px}.ag-citadel__cardText{padding:9px}.ag-citadel__eyebrow{font-size:10px}}
 .ag-citadel__roomHero{position:relative;isolation:isolate;min-height:min(850px,calc(100svh - 12px));background:#081a27;display:flex;align-items:flex-end;overflow:hidden}
 .ag-citadel__roomImage{position:absolute;inset:0;z-index:-2;display:block;width:100%;height:100%;object-fit:cover;object-position:center}
 .ag-citadel__roomHero:after{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(0deg,rgba(1,12,26,.82),rgba(1,12,26,.24) 38%,transparent 72%)}
 .ag-citadel__heroPanel{width:min(850px,calc(100% - 40px));margin:0 0 clamp(30px,5vw,80px) clamp(20px,6vw,95px);padding:clamp(20px,2.5vw,35px);background:linear-gradient(110deg,rgba(4,21,34,.89),rgba(4,21,34,.72));border:1px solid #cba365;border-radius:14px;box-shadow:0 15px 35px #0008;backdrop-filter:blur(7px)}
 .ag-citadel__heroPanel h1{font-size:clamp(32px,4.5vw,68px);line-height:1.06;color:#fff0ce;margin:10px 0}
 .ag-citadel__heroPanel p{font-size:clamp(16px,1.7vw,24px);margin:10px 0 22px;line-height:1.4}
 .ag-citadel__heroActions{display:flex;flex-wrap:wrap;gap:12px}
 .ag-citadel__heroActions a{display:inline-flex;align-items:center;justify-content:center;text-align:center;padding:12px 17px;border:1px solid #e6bc71;border-radius:8px;background:#103048eb;color:#fff2d5;text-decoration:none;font-weight:700;font-size:clamp(13px,1.1vw,16px);min-height:44px}
 .ag-citadel__heroActions a:first-child{background:linear-gradient(110deg,#ffe4aa,#d6a44d);color:#101e2c}
 .ag-citadel__heroActions a:hover,.ag-citadel__heroActions a:focus-visible{outline:2px solid white;outline-offset:3px;background:#29516c;color:white}
 .ag-citadel__detail section[id]{scroll-margin-top:20px}
 @media(max-width:700px){.ag-citadel__roomHero{min-height:78svh}.ag-citadel__heroPanel{margin:0 14px 18px;width:calc(100% - 28px);padding:18px}.ag-citadel__heroPanel h1{font-size:clamp(28px,7vw,45px)}.ag-citadel__roomImage{object-position:center}.ag-citadel__heroActions a{flex:1 1 42%}}

 .ag-citadel__roomNav{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding:15px clamp(18px,4vw,66px);border-bottom:1px solid #4f6370;background:#081c2b}
 .ag-citadel__roomNav a{text-decoration:none;font-size:14px;color:#f6e7c9}
 .ag-citadel__detail{max-width:1200px;margin:0 auto;padding:clamp(34px,5vw,74px) clamp(20px,4vw,50px)}
 .ag-citadel__intro{max-width:980px;margin:0 auto;text-align:center}
 .ag-citadel__intro h1{font-size:clamp(35px,5vw,72px);line-height:1.05;color:#ffe2a4;margin:15px 0}
 .ag-citadel__intro p{font-size:clamp(17px,1.5vw,22px);line-height:1.65}
 .ag-citadel__sectionTitle{font-size:clamp(25px,3vw,40px);margin:0 0 22px;color:#ffe3af}
 .ag-citadel__lessons{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin:25px 0 45px}
 .ag-citadel__lesson{padding:clamp(20px,2.4vw,32px);background:linear-gradient(145deg,#0e293b,#081823);border:1px solid #34516a;border-top:3px solid #d7b16b;border-radius:10px}
 .ag-citadel__lesson h3{font-size:clamp(18px,1.6vw,23px);margin:10px 0;color:#ffe3af}
 .ag-citadel__lesson p{font-size:16px;line-height:1.7;margin:0}
 .ag-citadel__sequence{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:26px 0 42px}
 .ag-citadel__step{padding:18px;background:#0b2634;border:1px solid #4b6b7b;border-radius:8px;min-height:145px}
 .ag-citadel__step span{display:block;font-size:12px;letter-spacing:.12em;color:#ddb973;margin-bottom:12px;font-weight:700}
 .ag-citadel__step strong{font-size:18px;line-height:1.35;display:block}
 .ag-citadel__example{margin:12px 0 45px;padding:clamp(24px,3vw,40px);border:1px solid #ad8953;border-radius:14px;background:linear-gradient(115deg,#102f40,#091b29)}
 .ag-citadel__example h2{font-size:clamp(23px,2.5vw,34px);margin:0 0 12px;color:#ffdaa0}
 .ag-citadel__example p{font-size:17px;line-height:1.75}
 .ag-citadel__example dl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;margin:24px 0 0}
 .ag-citadel__example dl div{padding:18px;border-left:3px solid #d1a765;background:#061a27}
 .ag-citadel__example dt{color:#e8c383;font-weight:700;margin-bottom:9px}
 .ag-citadel__example dd{margin:0;line-height:1.65}
 .ag-citadel__next{display:flex;align-items:center;flex-wrap:wrap;gap:16px;justify-content:space-between;padding:23px 0 0;border-top:1px solid #536270}
 .ag-citadel__fineprint{font-size:13px;line-height:1.6;color:#c4cfd1;margin:35px 0 20px}
 @media(max-width:800px){.ag-citadel__lessons{grid-template-columns:1fr}.ag-citadel__sequence{grid-template-columns:repeat(2,minmax(0,1fr))}.ag-citadel__example dl{grid-template-columns:1fr}}
 @media(max-width:480px){.ag-citadel__sequence{grid-template-columns:1fr}.ag-citadel__roomImage{aspect-ratio:4/3}.ag-citadel__roomNav{padding:12px}}
 .ag-citadel__button{display:inline-block;border:1px solid #ebc077;border-radius:8px;background:#153344;padding:14px 20px;text-decoration:none;font-weight:700}
 .ag-citadel__button:hover,.ag-citadel__button:focus-visible{background:#2b5266;outline:2px solid #ffeca5;outline-offset:3px}
 .ag-citadel__bottom{padding:24px clamp(18px,4vw,60px);border-top:1px solid #536270}
 @media(max-width:720px){.ag-citadel__lessons{grid-template-columns:1fr}.ag-citadel__top{font-size:13px}}
 `}</style>
 {!hideHeader&&<header className="ag-citadel__top"><Link href="/worlds/authoritygate">← AuthorityGate</Link><strong>AUTHORITYGATE™ · THE CITADEL</strong><Link href="/worlds/authoritygate/evidence">Evidence &amp; qualification</Link></header>}
 {children}
 <footer className="ag-citadel__bottom"><Link href="/worlds/authoritygate">← Return to AuthorityGate entrance</Link></footer>
 </main>;
}
function CitadelWorld() {
 return <CitadelShell>
 <section className="ag-citadel__lobby" aria-label="The Citadel grand entrance and five showrooms">
 <img className="ag-citadel__backdrop" src="/Authoritygate_%20The%20Golden%20Citadel.png" alt="The Golden Citadel, a monumental futuristic authority governance institution." fetchPriority="high" />
 <div className="ag-citadel__lobbyContent">
 <div className="ag-citadel__lead"><p className="ag-citadel__eyebrow">AuthorityGate™ / The Citadel</p><h1>Where Capability Encounters Authority.</h1><p>Five doors. Five independent examinations of what an intelligent system may do, what the destination enforces, what evidence remains afterward, and where AuthorityGate meets the systems it governs.</p></div>
 <nav className="ag-citadel__grid" aria-label="Enter one of the five Citadel showrooms">
 {citadelRooms.map(r=><Link className="ag-citadel__card" href={exhibitPath(r.id)} key={r.id} aria-label={'Enter Room '+r.number+': '+r.name}>
 <img src={r.image} alt={r.alt} loading="eager"/>
 <span className="ag-citadel__cardText"><span className="ag-citadel__eyebrow">Room {r.number}</span><h2>{r.name}</h2><strong>Enter showroom →</strong></span>
 </Link>)}
 <Link className="ag-citadel__card" href={integrationRoom.href} aria-label={'Enter Room '+integrationRoom.number+': '+integrationRoom.name}>
 <img src={integrationRoom.image} alt={integrationRoom.alt} loading="eager"/>
 <span className="ag-citadel__cardText"><span className="ag-citadel__eyebrow">Room {integrationRoom.number}</span><h2>{integrationRoom.name}</h2><strong>Enter showroom →</strong></span>
 </Link>
 </nav>
 <p className="ag-citadel__lobbyFoot">Illustrative artwork and education, not independent software qualification or production certification. <Link href="/worlds/authoritygate/evidence">Examine public evidence and limitations →</Link></p>
 </div>
 </section>
 </CitadelShell>;
}
const citadelScenarios:Record<string,{question:string,context:string,proposed:string,governed:string,consequence:string,steps:string[]}> = {
 'execution-boundary':{
 question:'Who may open a protected building air-handling system to an external control command?',
 context:'An optimization engine predicts energy savings and proposes changing the operating schedule of an occupied campus building.',
 proposed:'A machine-generated command requests an immediate change in a protected HVAC controller.',
 governed:'The destination verifies whether the specific action has applicable authority, admissible evidence and established standing at execution time. If a required element is absent, execution is held or denied.',
 consequence:'A recommended action is not proof of authorization. If execution happens, its measured environmental and operational outcome still requires separate evidence.',
 steps:['An intelligent system proposes','A governing authority is identified','The destination evaluates permission','Execution or halt is recorded']
 },
 'evidence-authority-standing':{
 question:'What must be established before an otherwise feasible command becomes admissible?',
 context:'A campus manager asks an autonomous control system to change a ventilation schedule while several spaces are occupied.',
 proposed:'The request includes sensor readings, an asserted operator role and a requested time window.',
 governed:'Examine whether the sensor records are admissible, the claimed authority applies to this action and the requester has standing that remains valid at execution.',
 consequence:'A timestamp or role name alone does not settle any of these three requirements. Missing or conflicting requirements require a governed disposition.',
 steps:['Examine evidence integrity','Determine applicable authority','Establish current standing','Record a bounded disposition']
 },
 'protected-execution':{
 question:'Can a stale or revoked authorization reach the equipment anyway?',
 context:'A previously permitted control command is replayed after authority has been revoked or its authorized time window has expired.',
 proposed:'An upstream application attempts to submit the earlier command again.',
 governed:'The protected destination checks the bound action, scope, temporal validity and current revocation state. A replay or invalid authority should be blocked by the enforcement boundary.',
 consequence:'The examination must distinguish a rejected request from a command that actually reached equipment. Independent device-side evidence may be required to establish the latter.',
 steps:['Bind request and authorization','Check current constraints','ALLOW or block at destination','Preserve execution evidence']
 },
 'consequence-governance':{
 question:'What if an authorized command executes but the intended result never occurs?',
 context:'A permitted cooling-system adjustment is issued to protect occupied rooms during an external heat event.',
 proposed:'The controller accepts the approved request and reports command acknowledgement.',
 governed:'Authorization, command acknowledgement, actual equipment behavior and independently verified environmental outcome are recorded as separate events.',
 consequence:'If the environment does not improve or monitoring is interrupted, the unresolved condition remains visible. A successful command response is not a verified protective result.',
 steps:['Authorize the bounded action','Observe execution and interruptions','Measure actual outcome independently','Reconcile unresolved obligations']
 }
};
function CitadelExhibit({room}:{room:(typeof citadelRooms)[number]}) {
 const example=citadelScenarios[room.id];
 const index=citadelRooms.findIndex(r=>r.id===room.id);
 const last=index===citadelRooms.length-1;
 const next=last?{name:integrationRoom.name,href:integrationRoom.href}:{name:citadelRooms[index+1].name,href:exhibitPath(citadelRooms[index+1].id)};
 return <CitadelShell hideHeader>
 <section className="ag-citadel__roomHero" aria-label={'Room '+room.number+' — '+room.name}>
 <img className="ag-citadel__roomImage" src={room.image} alt={room.alt} fetchPriority="high"/>
 <div className="ag-citadel__heroPanel">
 <span className="ag-citadel__eyebrow">AuthorityGate™ · The Citadel · Room {room.number}</span>
 <h1>{room.name}</h1>
 <p>{room.headline}</p>
 <nav className="ag-citadel__heroActions" aria-label="Room actions">
 <a href="#principles">Explore the principles ↓</a>
 <Link href={room.href}>Technical architecture ↗</Link>
 <Link href={citadelBase}>← Return to Citadel</Link>
 </nav>
 </div>
 </section>
 <nav className="ag-citadel__roomNav" aria-label="Citadel showroom navigation">
 <Link href={citadelBase}>← All five Citadel rooms</Link>
 <strong className="ag-citadel__eyebrow">AuthorityGate™ / Citadel / Room {room.number}</strong>
 <Link href="/worlds/authoritygate/evidence">Evidence &amp; limitations →</Link>
 </nav>
 <section className="ag-citadel__detail">
 <header className="ag-citadel__intro"><p className="ag-citadel__eyebrow">Inside the examination · Room {room.number}</p><h2 className="ag-citadel__sectionTitle">What must this boundary prove?</h2><p>{room.body}</p></header>
 <section id="principles" style={{marginTop:60}} aria-label="Governing questions"><h2 className="ag-citadel__sectionTitle">Three principles to examine</h2><div className="ag-citadel__lessons">{room.lessons.map(([title,body],i)=><article className="ag-citadel__lesson" key={title}><span className="ag-citadel__eyebrow">Principle 0{i+1}</span><h3>{title}</h3><p>{body}</p></article>)}</div></section>
 <section aria-label="How the governed process operates"><h2 className="ag-citadel__sectionTitle">Follow the governing sequence</h2><div className="ag-citadel__sequence">{example.steps.map((step,i)=><div className="ag-citadel__step" key={step}><span>STEP 0{i+1}</span><strong>{step}</strong></div>)}</div></section>
 <section className="ag-citadel__example" aria-labelledby="example-title"><span className="ag-citadel__eyebrow">Illustrative examination / Not a live system test</span><h2 id="example-title">{example.question}</h2><p>{example.context}</p><dl><div><dt>Proposed action</dt><dd>{example.proposed}</dd></div><div><dt>Governed determination</dt><dd>{example.governed}</dd></div><div style={{gridColumn:'1 / -1'}}><dt>Consequence and verification</dt><dd>{example.consequence}</dd></div></dl></section>
 <section aria-label="Technical follow-through"><h2 className="ag-citadel__sectionTitle">Go deeper: technical architecture and evidence</h2><p style={{fontSize:18,lineHeight:1.7,maxWidth:920}}>This showroom teaches the governing principle; it is not itself a product qualification record. Follow the technical resource to examine the architecture, then consult the public evidence index to understand demonstrated scope and unresolved limitations.</p><Link className="ag-citadel__button" href={room.href}>{room.action} →</Link><p style={{marginTop:20}}><Link href="/worlds/authoritygate/evidence">View the public evidence and qualification boundary →</Link></p></section>
 <p className="ag-citadel__fineprint">Educational illustrations and hypothetical examples do not constitute independently witnessed execution, verified environmental results, certification, or unrestricted production readiness.</p>
 <nav className="ag-citadel__next" aria-label="Continue exploring Citadel rooms"><Link href={citadelBase}>← Back to the Citadel</Link><Link className="ag-citadel__button" href={next.href}>Next: {next.name} →</Link></nav>
 </section>
 </CitadelShell>;
}

export default async function Room({params}:{params:Promise<{room:string}>}) { const {room}=await params; if(room==='observatory') redirect('/worlds/authoritygate/laboratory'); if(room==='records') redirect('/worlds/authoritygate/vault'); if(room==='commissioning') redirect('/showrooms/governance-commissioning'); const d=destinations.find(x=>x.id===room); const exhibit=citadelRooms.find(x=>room==='citadel-'+x.id); if(exhibit) return <CitadelExhibit room={exhibit}/>; if(room==='citadel') return <CitadelWorld/>; if(!d) return <main style={{background:'#06121c',color:'#ffe8b4',minHeight:'100svh',padding:'clamp(24px,6vw,96px)'}}><h1>AuthorityGate room not found</h1><p>This room address is not in the current directory. Choose a current destination below.</p><ul>{destinations.map(item=><li key={item.id}><Link href={'/worlds/authoritygate/'+item.id} style={{color:'#ffe8b4'}}>{item.name} — {item.title}</Link></li>)}</ul><p><Link href="/worlds/authoritygate/evidence" style={{color:'#ffe8b4'}}>Public evidence and qualification status</Link></p><Link href="/worlds/authoritygate" style={{color:'#ffe8b4'}}>Return to AuthorityGate entrance</Link></main>; return <CitadelShell hideHeader>
<section className="ag-destination">
<style>{`
.ag-destination .ag-citadel__lead {
  max-width:780px;
  padding:16px 24px;
  background:rgba(6,18,28,.88);
}
.ag-destination .ag-citadel__lead h1 {
  font-size:clamp(22px,2.4vw,32px);
  margin:0 0 8px;
}
.ag-destination .ag-citadel__lead p {
  margin:0;
  font-size:15px;
  line-height:1.5;
}
.ag-destination .ag-citadel__grid {
  display:flex;
  flex-wrap:wrap;
  justify-content:center;
  gap:14px;
}
.ag-destination .ag-citadel__card {
  flex:0 1 260px;
  min-width:0;
}
@media(min-width:1100px) {
  .ag-destination .ag-citadel__grid {
    width:100%;
    max-width:1380px;
    margin-left:auto;
    margin-right:auto;
    flex-wrap:nowrap;
  }
  .ag-destination .ag-citadel__card {
    flex:0 1 260px;
    min-width:0;
  }
}
@media(max-width:700px) {
  .ag-destination .ag-citadel__card {
    flex-basis:calc(50% - 8px);
  }
  .ag-destination .ag-citadel__lead {
    padding:12px 16px;
  }
}
`}</style>

<nav className="ag-citadel__top">
<Link href="/worlds/authoritygate">← AuthorityGate</Link>
<strong>AUTHORITYGATE™ · {d.name}</strong>
<Link href="/worlds/authoritygate/evidence">Evidence &amp; qualification</Link>
</nav>

<section className="ag-citadel__lobby">
<img className="ag-citadel__backdrop"
src={d.image} alt={d.name} fetchPriority="high"
style={{objectPosition:'center top'}}/>

<div className="ag-citadel__lobbyContent">
<div className="ag-citadel__lead">

<h1>{d.title}</h1>
<p>{d.description}</p>
</div>

<nav className="ag-citadel__grid"
aria-label="Explore institutional destinations">

{d.links.map(([label,href])=>{
const artwork:Record<string,string>={
'/ai-governance':'/AI%20Governance%20Interoperability%20Hub.png',
'/execution-map':'/Execution%20Boundary_%20From%20Evidence%20to%20Action.png',
'/afa-eaba-operational-challenge':'/TA-14%20Interoperability%20Examination%20Command%20Center.png',
'/worlds/authoritygate/evidence':'/Artifacts%20and%20Examination%20Records.png',
'/artifacts':'/Execution%20Artifacts%20Vault%20Interface.png',
'/showrooms/governed-continuity':'/10-continuity-next-evidence.png',
'/showrooms/governance-commissioning':'/Admissible%20Evidence%20Commissioning%20Framework.png',
'/habits-ta14-interoperability':'/Interoperability%20Systems%20Integration%20Hub.png',
'/global-institutional-engagement':'/TA-14%20Exchange_%20Many%20Jurisdictions.png'
};
return <Link className="ag-citadel__card" href={href} key={href}>
<img src={artwork[href]||d.image} alt=""/>
<span className="ag-citadel__cardText">
<h2>{label}</h2>
<strong>Enter →</strong>
</span>
</Link>;
})}

{d.id==='laboratory'&&
<a className="ag-citadel__card" href="#laboratory-exhibits">
<img src="/TA-14%20Adversarial%20Examination%20Lab.png" alt=""/>
<span className="ag-citadel__cardText">
<h2>Interactive Demonstrations</h2>
<strong>Enter simulation &rarr;</strong>
</span>
</a>}
</nav>



<p className="ag-citadel__lobbyFoot">{d.details}</p>
</div>
</section>
{d.id==='laboratory'&&<>  <details id="laboratory-exhibits" style={{background:'#081b29',padding:24}}><summary style={{cursor:'pointer'}}>Open interactive demonstration and qualification exhibits</summary><AuthorityGateDemo/><section aria-labelledby="qualification-title" style={{padding:'clamp(24px,5vw,72px)',background:'#0b202d',color:'#ffe6ad'}}><p>GOVERNANCE QUALIFICATION LABORATORY</p><h2 id="qualification-title">Enforcement must survive examination.</h2><p>AuthorityGate and the Governance Qualification Laboratory are separate software products with complementary responsibilities. The laboratory challenges the protected execution boundary rather than accepting its claims at face value.</p><div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,260px),1fr))',gap:24}}>{[['01 / Establish the baseline','Identify the release, configuration, driver contract and examination environment.'],['02 / Challenge enforcement','Examine invalidated authority, replay, bypass, interrupted execution and runtime failures.'],['03 / Preserve the evidence','Retain original examination records, identify derivative evidence and document observed limitations.'],['04 / Correct and requalify','A discovered driver-interface defect prompted corrective engineering. Requalification and final acceptance are distinct obligations.']].map(([title,description])=><article key={title} style={{borderTop:'1px solid #b89a57',padding:'20px 0'}}><h3>{title}</h3><p>{description}</p></article>)}</div><p>Corrective laboratory acceptance remains pending. No independent third-party certification or unrestricted production readiness is claimed.</p><Link href="/artifacts" style={{color:'#ffe6ad'}}>Explore institutional technical records →</Link></section></details>

</>}</section></CitadelShell>; }