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
export default function Page(){return <main className="p"><header className="integration-hero">
<img className="integration-art" src="/Secure%20Execution%20Pipeline%20Control%20Chamber.png" alt="" fetchPriority="high"/>
<div className="integration-panel">
<p className="eye">TA-14 AuthorityGate™ · The Integration Boundary</p>
<h1>TA-14 does not replace the system.<br/><em>It governs the consequence.</em></h1>
<p className="integration-statement">Intelligence proposes. Authority determines. The destination enforces.</p>
<div className="principle">NO ADMISSIBLE EVIDENCE. NO ADMISSIBLE EXECUTION.</div>
<div className="integration-actions" role="group" aria-label="Integration Boundary navigation"><a href="#integration-architecture">Explore the Integration Architecture ↓</a><Link href="/worlds/authoritygate/citadel">← Return to the Citadel</Link></div>
</div></header><div className="s">
<nav><Link className="brand" href="/"><b>TA-14</b> AUTHORITY</Link><Link href="/global-institutional-engagement/fire-chief-electrical-shutoff">EXECUTION SANDBOX</Link><Link href="/global-institutional-engagement">INSTITUTIONAL WORLD</Link></nav>
<header className="integration-intro" id="integration-architecture"><p className="eye">CANONICAL INTEGRATION BOUNDARY · ADMISSIBLE EXECUTION ARCHITECTURE</p><p className="lead">TA-14 is an execution-governance layer between systems that know, calculate, recommend, authorize or command and the consequential action those systems are about to cause. Native infrastructure remains native. TA-14 tests whether the evidence and authority supporting the exact consequence remain admissible at commit and execution.</p><p className="integration-note">Conceptual artwork and architecture explanation; not evidence of a qualified customer integration or unrestricted production readiness. <Link href="/worlds/authoritygate/evidence">Review public evidence and limitations →</Link></p></header>
<section><p className="eye">01 · WHAT EXISTS BEFORE TA-14</p><h2>Keep the systems already doing their jobs.</h2><p className="copy">TA-14 is not a replacement BMS, BIM, CMMS, identity provider, sensor network, AI model, workflow engine or statutory authority. Those systems provide native facts, context, identity, policy, recommendations and command capability.</p><div className="grid three">{before.map(([a,b])=><article key={a}><b>{a}</b><p>{b}</p></article>)}</div></section>
<section className="band"><div className="in"><p className="eye">02 · WHERE TA-14 SITS</p><h2>Between proposed consequence and physical or institutional execution.</h2><div className="rail"><div><b>NATIVE SYSTEMS</b><p>observe · calculate · recommend · request · command</p></div><span>→</span><div className="gate"><b>TA-14 EXECUTION BOUNDARY</b><p>evidence · continuity · admissibility · binding · authority · changed context · commit</p></div><span>→</span><div><b>CONSEQUENCE</b><p>actuator · work order · transaction · intervention · institutional action</p></div></div><div className="callout"><b>THE SEAM</b><p>A system can be semantically correct, technically interoperable, authenticated and capable of issuing a command while still leaving unanswered whether that command is authorized to execute against the current reality.</p></div></div></section>
<section><p className="eye">03 · WHAT TA-14 INSPECTS</p><h2>The execution predicate must survive all the way to commit.</h2><div className="checks">{checks.map(([a,b],i)=><article key={a}><span>{String(i+1).padStart(2,'0')}</span><div><b>{a}</b><p>{b}</p></div></article>)}</div><div className="flow">REALITY → RECORD → CONTINUITY → ADMISSIBILITY → BINDING → COMMIT → EXECUTION → OUTCOME</div></section>
<section className="band"><div className="in"><p className="eye">04 · WHAT TA-14 CAN STOP</p><h2>Absence of refusal cannot silently become permission.</h2><div className="grid four">{outcomes.map(([a,b])=><article key={a}><b>{a}</b><p>{b}</p></article>)}</div><div className="counter"><b>COUNTERFACTUAL</b><p>If a material condition changes after an action is authorized but before it executes, what would the native system do if nobody and nothing explicitly said HOLD? TA-14 requires that changed reality be evaluated before prior authority is trusted again.</p></div></div></section>
<section><p className="eye">05 · WHAT TA-14 HANDS BACK</p><h2>Execution is not the end of the record.</h2><div className="grid three"><article><b>DETERMINATION RECORD</b><p>What was ALLOW / HOLD / DENY / ESCALATE, based on which evidence and authority state.</p></article><article><b>EXECUTION + OUTCOME</b><p>What actually executed, what physically or institutionally happened, and whether the expected outcome was established.</p></article><article><b>NEW CHAIN AFTER OUTCOME</b><p>Artifact closure bounds the prior claim. A later action requires current reality and revalidation rather than silently inheriting old permission.</p></article></div></section>
<section><p className="eye">06 · ONE-SENTENCE INTEGRATION TEST</p><div className="big">Your existing systems may establish <em>what can be done.</em><br/>TA-14 establishes whether the evidence and authority permit <em>this exact consequence to execute now.</em></div><div className="links"><Link href="/global-institutional-engagement/fire-chief-electrical-shutoff">OPEN FIRE CHIEF / ELECTRICAL SHUTOFF SANDBOX →</Link><Link href="/global-institutional-engagement">OPEN INSTITUTIONAL EXAMINATION WORLD →</Link></div></section>
<footer>TA-14 AUTHORITY · EXECUTION AUTHORITY INFRASTRUCTURE<br/>CANONICAL INTEGRATION BOUNDARY · PUBLIC TECHNICAL SURFACE</footer>
</div><style>{`
*{box-sizing:border-box}.p{min-height:100vh;background:radial-gradient(circle at 10% 0%,#173348,transparent 28%),radial-gradient(circle at 90% 5%,#2c2514,transparent 25%),#050d14;color:#eef5f8;font-family:Arial,sans-serif}.s,.in{max-width:1200px;margin:auto;padding:0 28px}nav{height:76px;display:flex;align-items:center;gap:26px;border-bottom:1px solid #263c4a}nav a{color:#b8c8d1;text-decoration:none;font-size:10px;letter-spacing:1.2px;font-weight:800}.brand{margin-right:auto;font-size:15px!important}.brand b,.eye,article b,.checks span{color:#e9ba62}header{padding:88px 0 70px}.eye{font-size:10px;letter-spacing:2px;font-weight:900}h1{font-size:clamp(48px,7vw,84px);line-height:.98;letter-spacing:-3px;margin:16px 0 28px}h1 em,.big em{color:#e9ba62;font-style:normal}.lead,.copy{max-width:980px;color:#b4c4cd;font-size:19px;line-height:1.7}.principle{margin-top:32px;padding:20px;border-left:4px solid #e9ba62;background:#101820;font-weight:900;letter-spacing:2px}section{padding:70px 0;border-top:1px solid #203440}h2{font-size:clamp(32px,4.6vw,54px);max-width:930px}.grid{display:grid;gap:14px;margin-top:30px}.three{grid-template-columns:repeat(3,1fr)}.four{grid-template-columns:repeat(4,1fr)}article{background:#09151e;border:1px solid #294352;padding:23px}article b{font-size:11px;letter-spacing:1px}article p{color:#9fb2bd;line-height:1.6}.band{margin-left:calc(50% - 50vw);margin-right:calc(50% - 50vw);background:#08131b}.rail{display:grid;grid-template-columns:1fr auto 1.25fr auto 1fr;align-items:stretch;gap:12px;margin-top:32px}.rail>div{padding:25px;border:1px solid #345064;background:#0a1822}.rail>span{align-self:center;color:#e9ba62;font-size:30px}.rail b{color:#e9ba62}.rail p{color:#aabac3}.rail .gate{border:2px solid #e9ba62}.callout,.counter{margin-top:24px;padding:25px;border-left:4px solid #e9ba62;background:#15160f}.callout b,.counter b{color:#e9ba62}.callout p,.counter p{font-size:19px;line-height:1.6;color:#d5cdbb}.checks{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:30px}.checks article{display:grid;grid-template-columns:42px 1fr;gap:10px}.checks p{margin-bottom:0}.flow{margin-top:22px;padding:22px;border:1px solid #345064;text-align:center;color:#e9ba62;font-weight:900;line-height:1.7}.big{font-size:clamp(28px,4.5vw,50px);font-family:Georgia,serif;line-height:1.3;margin:28px 0}.links{display:flex;gap:14px;flex-wrap:wrap}.links a{padding:15px 18px;border:1px solid #e9ba62;color:#e9ba62;text-decoration:none;font-size:10px;font-weight:900}footer{padding:48px 0 70px;color:#728895;font-size:10px;line-height:1.8;letter-spacing:1.2px}@media(max-width:850px){.three,.four,.checks{grid-template-columns:1fr 1fr}.rail{grid-template-columns:1fr}.rail>span{transform:rotate(90deg);justify-self:center}}@media(max-width:600px){.s,.in{padding:0 18px}.three,.four,.checks{grid-template-columns:1fr}h1{letter-spacing:-1px}nav{height:auto;padding:18px 0;flex-wrap:wrap}}

.p{overflow-x:clip}
.p .integration-hero{position:relative;isolation:isolate;display:flex;align-items:flex-end;min-height:min(850px,100svh);padding:clamp(20px,5vw,76px) clamp(14px,6vw,95px);overflow:hidden;background:#081a27}
.integration-art{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center;z-index:-2}
.p .integration-hero:after{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(0deg,#01101ad9,#01101a38 46%,transparent 75%)}
.integration-panel{width:min(100%,880px);padding:clamp(18px,2.5vw,34px);border:1px solid #cba365;border-radius:14px;background:linear-gradient(110deg,#041522eb,#041522c7);box-shadow:0 15px 35px #0008;backdrop-filter:blur(7px)}
.p .integration-panel h1{font-size:clamp(28px,4.1vw,58px);line-height:1.1;letter-spacing:-1px;margin:10px 0 14px;color:#fff0ce}
.integration-statement{font-size:clamp(16px,1.6vw,21px);line-height:1.45;margin:0 0 14px}
.p .integration-panel .principle{font-size:clamp(11px,1vw,14px);line-height:1.6;letter-spacing:1px;margin:0 0 20px;padding:12px}
.integration-actions{display:flex;flex-wrap:wrap;gap:12px}
.integration-actions a{display:inline-flex;min-height:44px;align-items:center;justify-content:center;text-align:center;padding:12px 17px;border:1px solid #e6bc71;border-radius:8px;background:#103048;color:#fff2d5;text-decoration:none;font-weight:700;font-size:14px;line-height:1.3}
.integration-actions a:first-child{background:linear-gradient(110deg,#ffe4aa,#d6a44d);color:#101e2c}
.integration-actions a:hover,.integration-actions a:focus-visible{outline:2px solid white;outline-offset:3px}
.p .integration-intro{padding:48px 0 36px;scroll-margin-top:20px}
.integration-note{max-width:980px;color:#b4c4cd;line-height:1.6;font-size:14px}
.integration-note a{color:#e9ba62}
@media(max-width:700px){.p .integration-hero{min-height:85svh;padding:160px 14px 18px}.integration-panel{padding:18px}.integration-actions a{flex:1 1 100%}.integration-art{object-position:center}.p .integration-panel h1{font-size:clamp(27px,7vw,40px)}}
`}</style></main>}
