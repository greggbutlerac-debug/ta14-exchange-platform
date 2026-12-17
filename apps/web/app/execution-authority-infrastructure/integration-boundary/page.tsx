import Link from 'next/link';
const before=[
['SENSORS / RECORDS','Measurements, events, documents and native evidence sources.'],
['BIM / DIGITAL TWIN / CMMS','Asset, space, equipment, work-order and relationship context.'],
['IDENTITY / IAM / TRUST','Who or what is acting, asserted role, credential and delegation.'],
['BMS / PLC / CONTROLS','Native automation, sequences, command paths and actuators.'],
['AI / ANALYTICS / AGENTS','Recommendations, calculations, classifications and proposed actions.'],
['POLICY / LAW / PROCEDURE','Native limits, competent authority, operating rules and consequence conditions.'],
];
const checks=[
['REALITY','What is true now?'],
['RECORD','What evidence represents that reality?'],
['CONTINUITY','Is the evidence still current through the decision interval?'],
['ADMISSIBILITY','What does that evidence actually support?'],
['BINDING','Is evidence + identity + authority explicitly bound to this asset, action and context?'],
['COMMIT','What exact state is frozen immediately before consequence?'],
];
const outcomes=[
['ALLOW','The exact consequence is supported by current admissible evidence and bounded authority.'],
['HOLD','A predicate may be valid but must be revalidated before execution.'],
['DENY','The proposed consequence is outside established evidence, scope or authority.'],
['ESCALATE','The architecture cannot establish a sufficient determination and routes the unresolved boundary.'],
];
export const metadata={title:'TA-14 Integration Boundary | What TA-14 Bolts On To',description:'Canonical TA-14 integration boundary: what remains native, what TA-14 inspects before consequential execution, what it can refuse, and what returns to the record.'};
export default function Page(){return <main className="p"><div className="s">
<nav><Link className="brand" href="/"><b>TA-14</b> AUTHORITY</Link><Link href="/global-institutional-engagement/fire-chief-electrical-shutoff">EXECUTION SANDBOX</Link><Link href="/global-institutional-engagement">INSTITUTIONAL WORLD</Link></nav>
<section className="integrationHero" aria-label="TA-14 integration boundary introduction">
 <img src="/TA-14%20AuthorityGate%20Integration%20Architecture.png" alt="Illustration of a TA-14 AuthorityGate integration architecture and governing boundary." className="integrationHeroImage" fetchPriority="high" />
 <div className="integrationHeroPanel">
  <p className="integrationHeroEyebrow">TA-14 AUTHORITYGATE™ / ADMISSIBLE EXECUTION ARCHITECTURE</p>
  <h1>THE INTEGRATION BOUNDARY</h1>
  <p className="integrationHeroClaim">TA-14 Does Not Replace the System.<br/><strong>It Governs the Consequence.</strong></p>
  <p className="integrationHeroSub">Intelligence proposes. Authority determines. The destination enforces.</p>
  <div className="integrationHeroActions">
   <a href="#integration-architecture">Explore the Integration Architecture ↓</a>
   <Link href="/worlds/authoritygate/citadel">← Return to the Citadel</Link>
  </div>
  <p className="integrationHeroRule">NO ADMISSIBLE EVIDENCE. NO ADMISSIBLE EXECUTION.</p>
 </div>
</section>
<header className="integrationIntro"><p className="eye">CANONICAL INTEGRATION BOUNDARY · THE GOVERNING SEAM</p><h2>Where the governed execution boundary sits.</h2><p className="lead">TA-14 is an execution-governance layer between systems that know, calculate, recommend, authorize or command and the consequential action those systems are about to cause. Native infrastructure remains native. TA-14 tests whether the evidence and authority supporting the exact consequence remain admissible at commit and execution.</p></header>
<section><p className="eye">01 · WHAT EXISTS BEFORE TA-14</p><h2>Keep the systems already doing their jobs.</h2><p className="copy">TA-14 is not a replacement BMS, BIM, CMMS, identity provider, sensor network, AI model, workflow engine or statutory authority. Those systems provide native facts, context, identity, policy, recommendations and command capability.</p><div className="grid three">{before.map(([a,b])=><article key={a}><b>{a}</b><p>{b}</p></article>)}</div></section>
<section id="integration-architecture" className="band"><div className="in"><p className="eye">02 · WHERE TA-14 SITS</p><h2>Between proposed consequence and physical or institutional execution.</h2><div className="rail"><div><b>NATIVE SYSTEMS</b><p>observe · calculate · recommend · request · command</p></div><span>→</span><div className="gate"><b>TA-14 EXECUTION BOUNDARY</b><p>evidence · continuity · admissibility · binding · authority · changed context · commit</p></div><span>→</span><div><b>CONSEQUENCE</b><p>actuator · work order · transaction · intervention · institutional action</p></div></div><div className="callout"><b>THE SEAM</b><p>A system can be semantically correct, technically interoperable, authenticated and capable of issuing a command while still leaving unanswered whether that command is authorized to execute against the current reality.</p></div></div></section>
<section><p className="eye">03 · WHAT TA-14 INSPECTS</p><h2>The execution predicate must survive all the way to commit.</h2><div className="checks">{checks.map(([a,b],i)=><article key={a}><span>{String(i+1).padStart(2,'0')}</span><div><b>{a}</b><p>{b}</p></div></article>)}</div><div className="flow">REALITY → RECORD → CONTINUITY → ADMISSIBILITY → BINDING → COMMIT → EXECUTION → OUTCOME</div></section>
<section className="band"><div className="in"><p className="eye">04 · WHAT TA-14 CAN STOP</p><h2>Absence of refusal cannot silently become permission.</h2><div className="grid four">{outcomes.map(([a,b])=><article key={a}><b>{a}</b><p>{b}</p></article>)}</div><div className="counter"><b>COUNTERFACTUAL</b><p>If a material condition changes after an action is authorized but before it executes, what would the native system do if nobody and nothing explicitly said HOLD? TA-14 requires that changed reality be evaluated before prior authority is trusted again.</p></div></div></section>
<section><p className="eye">05 · WHAT TA-14 HANDS BACK</p><h2>Execution is not the end of the record.</h2><div className="grid three"><article><b>DETERMINATION RECORD</b><p>What was ALLOW / HOLD / DENY / ESCALATE, based on which evidence and authority state.</p></article><article><b>EXECUTION + OUTCOME</b><p>What actually executed, what physically or institutionally happened, and whether the expected outcome was established.</p></article><article><b>NEW CHAIN AFTER OUTCOME</b><p>Artifact closure bounds the prior claim. A later action requires current reality and revalidation rather than silently inheriting old permission.</p></article></div></section>
<section><p className="eye">06 · ONE-SENTENCE INTEGRATION TEST</p><div className="big">Your existing systems may establish <em>what can be done.</em><br/>TA-14 establishes whether the evidence and authority permit <em>this exact consequence to execute now.</em></div><div className="links"><Link href="/global-institutional-engagement/fire-chief-electrical-shutoff">OPEN FIRE CHIEF / ELECTRICAL SHUTOFF SANDBOX →</Link><Link href="/global-institutional-engagement">OPEN INSTITUTIONAL EXAMINATION WORLD →</Link></div></section>
<footer>TA-14 AUTHORITY · EXECUTION AUTHORITY INFRASTRUCTURE<br/>CANONICAL INTEGRATION BOUNDARY · PUBLIC TECHNICAL SURFACE</footer>
</div><style>{`
.integrationHero{position:relative;isolation:isolate;min-height:min(850px,calc(100svh - 76px));display:flex;align-items:flex-end;overflow:hidden;background:#06121c;margin:0 calc(50% - 50vw)}
.integrationHeroImage{position:absolute;inset:0;z-index:-2;width:100%;height:100%;object-fit:cover;object-position:center}
.integrationHero:before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(2,13,23,.79),rgba(2,13,23,.24) 64%,rgba(2,13,23,.08)),linear-gradient(0deg,#06121cc9,transparent 70%);pointer-events:none}
.integrationHeroPanel{margin:clamp(22px,5vw,85px) clamp(20px,6vw,95px);padding:clamp(20px,3vw,40px);max-width:875px;background:linear-gradient(115deg,rgba(4,21,34,.91),rgba(4,21,34,.72));border:1px solid #dbb36a;border-radius:16px;backdrop-filter:blur(8px);box-shadow:0 20px 48px #0008}
.integrationHeroEyebrow{font-size:12px;font-weight:800;letter-spacing:2px;color:#f1c777}
.integrationHero h1{font-size:clamp(28px,3.8vw,56px);letter-spacing:.025em;line-height:1.08;margin:12px 0 18px;color:#fff2dc}
.integrationHeroClaim{font-size:clamp(20px,2.4vw,34px);line-height:1.25;font-weight:800;margin:0 0 13px;color:#f7f8f9}
.integrationHeroClaim strong{color:#ffd080}
.integrationHeroSub{font-size:clamp(15px,1.25vw,19px);line-height:1.5;color:#e3edf1;margin:12px 0 24px}
.integrationHeroActions{display:flex;flex-wrap:wrap;gap:12px}
.integrationHeroActions a{display:inline-flex;justify-content:center;align-items:center;padding:14px 19px;border:1px solid #e9ba62;border-radius:8px;color:#ffedc9;text-decoration:none;font-size:13px;letter-spacing:.025em;font-weight:800;min-height:48px;background:#0b2b42e8}
.integrationHeroActions a:first-child{background:linear-gradient(110deg,#ffe5ae,#d9a64c);color:#06121c}
.integrationHeroActions a:hover,.integrationHeroActions a:focus-visible{outline:2px solid white;outline-offset:3px;background:#1f4f6b;color:white}
.integrationHeroRule{font-size:clamp(11px,1.2vw,15px);letter-spacing:1.2px;font-weight:900;margin:22px 0 0;color:#ffdf9e}
.integrationIntro{padding:60px 0 55px}
#integration-architecture{scroll-margin-top:20px}
@media(max-width:650px){.integrationHero{min-height:85svh}.integrationHeroImage{object-position:50% center}.integrationHeroPanel{margin:14px;padding:19px}.integrationHero h1{letter-spacing:0}.integrationHeroActions a{flex:1 1 100%}.integrationHeroRule{line-height:1.6}}
*{box-sizing:border-box}.p{min-height:100vh;background:radial-gradient(circle at 10% 0%,#173348,transparent 28%),radial-gradient(circle at 90% 5%,#2c2514,transparent 25%),#050d14;color:#eef5f8;font-family:Arial,sans-serif}.s,.in{max-width:1200px;margin:auto;padding:0 28px}nav{height:76px;display:flex;align-items:center;gap:26px;border-bottom:1px solid #263c4a}nav a{color:#b8c8d1;text-decoration:none;font-size:10px;letter-spacing:1.2px;font-weight:800}.brand{margin-right:auto;font-size:15px!important}.brand b,.eye,article b,.checks span{color:#e9ba62}header{padding:88px 0 70px}.eye{font-size:10px;letter-spacing:2px;font-weight:900}h1{font-size:clamp(48px,7vw,84px);line-height:.98;letter-spacing:-3px;margin:16px 0 28px}h1 em,.big em{color:#e9ba62;font-style:normal}.lead,.copy{max-width:980px;color:#b4c4cd;font-size:19px;line-height:1.7}.principle{margin-top:32px;padding:20px;border-left:4px solid #e9ba62;background:#101820;font-weight:900;letter-spacing:2px}section{padding:70px 0;border-top:1px solid #203440}h2{font-size:clamp(32px,4.6vw,54px);max-width:930px}.grid{display:grid;gap:14px;margin-top:30px}.three{grid-template-columns:repeat(3,1fr)}.four{grid-template-columns:repeat(4,1fr)}article{background:#09151e;border:1px solid #294352;padding:23px}article b{font-size:11px;letter-spacing:1px}article p{color:#9fb2bd;line-height:1.6}.band{margin-left:calc(50% - 50vw);margin-right:calc(50% - 50vw);background:#08131b}.rail{display:grid;grid-template-columns:1fr auto 1.25fr auto 1fr;align-items:stretch;gap:12px;margin-top:32px}.rail>div{padding:25px;border:1px solid #345064;background:#0a1822}.rail>span{align-self:center;color:#e9ba62;font-size:30px}.rail b{color:#e9ba62}.rail p{color:#aabac3}.rail .gate{border:2px solid #e9ba62}.callout,.counter{margin-top:24px;padding:25px;border-left:4px solid #e9ba62;background:#15160f}.callout b,.counter b{color:#e9ba62}.callout p,.counter p{font-size:19px;line-height:1.6;color:#d5cdbb}.checks{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:30px}.checks article{display:grid;grid-template-columns:42px 1fr;gap:10px}.checks p{margin-bottom:0}.flow{margin-top:22px;padding:22px;border:1px solid #345064;text-align:center;color:#e9ba62;font-weight:900;line-height:1.7}.big{font-size:clamp(28px,4.5vw,50px);font-family:Georgia,serif;line-height:1.3;margin:28px 0}.links{display:flex;gap:14px;flex-wrap:wrap}.links a{padding:15px 18px;border:1px solid #e9ba62;color:#e9ba62;text-decoration:none;font-size:10px;font-weight:900}footer{padding:48px 0 70px;color:#728895;font-size:10px;line-height:1.8;letter-spacing:1.2px}@media(max-width:850px){.three,.four,.checks{grid-template-columns:1fr 1fr}.rail{grid-template-columns:1fr}.rail>span{transform:rotate(90deg);justify-self:center}}@media(max-width:600px){.s,.in{padding:0 18px}.three,.four,.checks{grid-template-columns:1fr}h1{letter-spacing:-1px}nav{height:auto;padding:18px 0;flex-wrap:wrap}}
`}</style></main>}
