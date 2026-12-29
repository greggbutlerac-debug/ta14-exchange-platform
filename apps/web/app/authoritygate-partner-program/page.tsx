import type { Metadata } from "next";
import Link from "next/link";
import PartnerRevenueCalculator from "./partner-revenue-calculator";
import PartnerSamantha from "./partner-samantha";

export const metadata: Metadata = {
  title: "AuthorityGate Partner Program | TA-14",
  description: "Explore an independent execution governance partnership for monitoring, AI, automation and digital twin providers.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/authoritygate-partner-program" },
};

const illustration = (name: string) => "/" + encodeURIComponent(name);
const exhibits: {name:string;image?:string;lesson:string}[] = [
  { name: "The Partnership Opportunity", image: "TA-14 AuthorityGate Partnership Platform.png", lesson: "Keep your existing intelligence and customer relationships, subject to written terms. Evaluate independent execution governance." },
  { name: "Two Complementary Architectures", image: "Complementary Architectures, Governed Execution.png", lesson: "Intelligence proposes actions; an independent execution authority evaluates whether they may proceed." },
  { name: "The Protected Execution Boundary", image: "The Protected Execution Boundary.png", lesson: "A model recommendation is not itself authorization. The receiving destination must independently enforce decisions." },
  { name: "Why Independence Matters", image: "Why Independent Governance Matters.png", lesson: "Intelligent systems should not grant themselves authority over consequential actions." },
  { name: "Governance at Machine Speed", image: "Governance at Machine Speed (2).png", lesson: "Governance can be automated, but latency and throughput must be established by measured tests rather than assumptions." },
  { name: "What Your Customers Gain", image: "TA-14 AuthorityGate_ Verified Outcomes.png", lesson: "Customers can receive more accountable execution records; verified environmental gains require independent measurement." },
  { name: "Air Monitoring to Governed Intervention", image: "Air Monitoring to Verified Action.png", lesson: "Environmental intelligence can propose a change, while AuthorityGate independently evaluates the action at the execution boundary." },
  { name: "AI, Digital Twins & Intelligent Infrastructure", image: "AuthorityGate_ Governed Intelligence in Action.png", lesson: "Intelligent planning and independent execution authority remain distinct, even when integrated." },
  { name: "AuthorityGate in Action", image: "AuthorityGate_ From Request to Verified Outcome.png", lesson: "A conceptual example only. Use the software demonstrations to examine actual governance decisions on simulated equipment." },
  { name: "Technical Integration Architecture", image: "TA-14 AuthorityGate Integration Architecture.png", lesson: "Identify the action, evidence, applicable authority, standing, recipient and independent verification requirements." },
  { name: "Your Recurring Revenue Opportunity", image: "AuthorityGate Recurring Revenue Blueprint.png", lesson: "Explore new commercial offers for your customers. Revenue and market uptake are not guaranteed." },
  { name: "60-Day Software License-Free Evaluation", image: "TA-14 AuthorityGate_ 60-Day Evaluation.png", lesson: "Proposed waiver of software licensing for 60 days in one agreed controlled test environment; engineering and infrastructure separately scoped." },
  { name: "Transparent Pricing & Licensing", image: "TA-14 AuthorityGate Pricing Infographic.png", lesson: "Provisional partner pricing for discussion; no production license or unlimited support is implied." },
  { name: "From Integration to Commercial Deployment", image: "TA-14 AuthorityGate_ From Integration to Deployment.png", lesson: "Demonstration qualification is not production readiness. Live deployment needs independent safety, security, uptime and performance qualification." },
  { name: "Become a Global TA-14 Partner", image: "TA-14 Global Partnership Infographic.png", lesson: "Begin with a scoped use case and written terms, then expand only after evidence supports deployment." },
];
const guide = [
  [
    "Welcome to the AuthorityGate partner showroom. Your existing platform already has value: it observes, predicts, recommends and may control equipment. TA-14 proposes a complementary layer that independently evaluates whether a consequential action may proceed. The relationship is designed to preserve each partner's established technology and customer relationships, subject to written agreements. We are exploring a business architecture, not claiming a qualified deployment.",
    "We will separate intelligence from independent execution authority."
  ],
  [
    "On one side is your intelligence architecture. It interprets conditions and proposes an action. On the other is the AuthorityGate execution architecture. It examines admissible evidence, applicable authority and established standing for that exact action. Neither the sophistication of an AI model nor the accuracy of its prediction establishes permission. A properly integrated destination independently enforces the governing decision.",
    "We will examine the boundary between a recommendation and an actual executed consequence."
  ],
  [
    "The protected execution boundary is where a proposal becomes eligible, or fails to become eligible, to act. A proposed action must identify the destination and its relevant conditions. AuthorityGate evaluates the applicable evidence and authority and issues ALLOW, HOLD, DENY or ESCALATE within its supported scope. The destination must enforce the current decision independently. A command path that can bypass the boundary is not governed execution.",
    "We will explore why the intelligence system cannot simply authorize itself."
  ],
  [
    "Independent governance preserves the distinction between technical capability and legitimate permission. A model may be confident, accurate and fast, yet still lack authority for a particular action. A separate authority decision and destination-side enforcement prevent a proposal from becoming its own authorization. Independence must be established through the actual architecture, its controls and evidence, rather than asserted in a diagram.",
    "We will examine how independent decisions can operate at machine speed without assuming performance."
  ],
  [
    "Automated governance can evaluate a proposed action rapidly, but speed is never a substitute for authority. Evaluate latency, throughput, failure behavior, time integrity and changed conditions in the intended environment. Governance must preserve the ability to hold, refuse or escalate when predicates are not established. The illustration describes the objective; actual performance figures require reproducible measurements on the qualified baseline.",
    "We will look at the value this can provide to customers when the integration is properly qualified."
  ],
  [
    "A governed integration can help customers reconstruct what was proposed, why it was allowed or refused, what was executed and what remains unresolved. Environmental improvement or financial savings cannot be inferred merely because a decision was logged. Independent outcome measurement is required to establish whether the actual protection or performance objective was achieved. Accountability must include negative and unestablished outcomes.",
    "We will apply these principles to an environmental monitoring and intervention example."
  ],
  [
    "Imagine a sensor reporting elevated carbon dioxide or a particulate matter excursion. The monitoring platform identifies a condition and may recommend more ventilation or filtration. AuthorityGate independently examines whether the proposed intervention is admissible and authorized in the current context. The executed change and independently examined atmospheric outcome are distinct records. Sensors, command eligibility and verified protection are not interchangeable.",
    "We will move beyond monitoring into AI agents, digital twins and connected infrastructure."
  ],
  [
    "A digital twin may represent a building, an AI agent may optimize its operation, and an automation controller may be capable of changing equipment. Each architecture has a separate job. The governance boundary evaluates the specific proposed consequence and establishes whether it may proceed. A simulation can demonstrate useful behavior but does not by itself establish that a real physical deployment is safe or authorized.",
    "We will trace a single proposed action through an illustrative governed workflow."
  ],
  [
    "Follow a request from proposal to evaluation, determination and protected execution. A valid ALLOW is not the same thing as a verified outcome, and HOLD, DENY or ESCALATE must remain visible. Any material change may invalidate earlier eligibility and require reevaluation. Use controlled AuthorityGate demonstrations to examine actual decision behavior on simulated equipment; this illustration alone does not establish production readiness.",
    "We will examine what a partner needs to define in the technical integration."
  ],
  [
    "An integration starts by identifying the exact action, evidence source, relevant authority, standing, recipient and consequences. Define the interface, destination enforcement point, time and replay protections, changed-condition handling, interruptions and verification obligations. Named transports or protocols are candidate integration technologies, not universal compatibility claims. The actual implementation must be scoped and tested for its environment.",
    "We will examine possible recurring revenue using transparent, adjustable assumptions."
  ],
  [
    "A partner may choose to bundle a qualified governance capability into its own customer offering. The illustrated example assumes one hundred sites, a one hundred ninety-nine dollar monthly retail fee, a forty-nine dollar monthly site licensing fee and a four hundred ninety-nine dollar base partner fee. These are proposed illustrative figures, not binding prices or guaranteed demand. The calculator below lets you change every assumption and excludes other operational expenses.",
    "We will explore the proposed sixty-day evaluation and what it does and does not include."
  ],
  [
    "The proposed sixty-day evaluation begins when the agreed controlled environment is operational. Software licensing fees would be waived for the agreed evaluation period, not all costs. Engineering, hosting, hardware, travel and production rights may be separately scoped. Define a use case, success criteria, controls, evidence and termination process in writing before testing begins. No automatic paid conversion is implied.",
    "We will distinguish the proposed partner subscription tiers from site licensing and production rights."
  ],
  [
    "Discovery is proposed without charge. Technology and commercial partner access are proposed at different monthly levels, with enterprise and manufacturer arrangements quoted individually. Site licensing, engineering, production and resale rights require a written agreement. The program's example figures are designed to enable discussion, not to establish approved prices. Review the actual costs and obligations before making a commercial commitment.",
    "We will examine the qualification path from evaluation to a possible commercial deployment."
  ],
  [
    "A controlled evaluation is the beginning of an examination, not a production approval. Before deployment, establish safety and security responsibilities, operational support, failure behavior, uptime and performance, evidence retention, and independent outcome verification. Resolve material findings and agree on scope and responsibility. Changes and incidents must remain accountable throughout the lifecycle.",
    "We will conclude by identifying how a prospective partner can begin a scoped collaboration."
  ],
  [
    "The global partnership opportunity begins with a specific proposed consequential action. Together, prospective partners can examine where independent execution authority would add value, establish the evidence and interfaces needed, and determine whether a controlled evaluation is justified. Expansion should follow demonstrated results and written commercial terms, not assumed capabilities. Your next step is to explore the calculator, review the prospectus and request a written scope.",
    "Now apply the lessons in the interactive partner revenue calculator, review the proposed commercial framework and explore the sixty-day evaluation."
  ]
] as const;
const scopeRequest = "mailto:ta14admissibleexecution@gmail.com?subject=" + encodeURIComponent("AuthorityGate Partner Program — written scope request") + "&body=" + encodeURIComponent("Hello TA-14,\n\nPlease send the written partnership scope process.\n\nOrganization:\nProposed execution use case:\nIntelligence platform / integration:\nExpected customer or site scope:\nPreferred contact:\n\n");
const prices = [
 ["Discovery", "Free", "One introductory architecture and feasibility discussion with relevant controlled demonstrations; no custom development or production access."],
 ["60-day evaluation", "$0 software license", "One agreed non-production use case and test environment. Software license fees only are waived; engineering, infrastructure and support beyond the agreed scope are separately quoted."],
 ["Technology partner", "$249 / month proposed", "Proposed access to a supported evaluation package and defined technical support, subject to availability, written scope and acceptance. No source-code rights, unlimited support or production entitlement."],
 ["Commercial partner", "$499 / month proposed", "Proposed commercial relationship and defined partner support. Site licenses, resale rights and production deployment require separate written approval, qualification and pricing."],
 ["Enterprise / OEM", "By quotation", "Portfolio, manufacturer and bespoke integrations subject to negotiated scope, capacity, operational risk and commercial terms."],
];
export default function AuthorityGatePartnerProgram() {
 return <main className="agp">
 <style>{`
.agp{--gutter:clamp(20px,4vw,78px);min-height:100vh;background:#06101d;color:#eaf6ff;font-family:Inter,system-ui,sans-serif;line-height:1.55}.agp *{box-sizing:border-box}.agp a{color:inherit}.agp .wrap{width:100%;max-width:none;margin:0;padding:0 var(--gutter)}
.agp header{background:radial-gradient(ellipse at 75% 0%,#173c58,#06101d 65%);padding:22px 0 28px}
.agp nav{display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap;margin-bottom:48px}.agp nav a{text-decoration:none}.agp .eyebrow{letter-spacing:.17em;text-transform:uppercase;font-size:12px;font-weight:800;color:#edc46c}
.agp h1{font-size:clamp(39px,5.5vw,73px);line-height:1.07;letter-spacing:-.045em;max-width:1420px;margin:14px 0}.agp h2{font-size:clamp(27px,3.4vw,42px);line-height:1.17;letter-spacing:-.02em}
.agp p{color:#c4d6e5;max-width:1100px}.agp .lead{font-size:clamp(18px,2vw,22px);max-width:1120px}.agp .cta{display:flex;flex-wrap:wrap;gap:12px;margin:26px 0}
.agp .button{display:inline-block;max-width:100%;overflow-wrap:anywhere;padding:12px 18px;border-radius:9px;text-decoration:none;background:#f0c76e;color:#0a1826;font-weight:800}.agp .button.alt{border:1px solid #68879d;color:#eaf6ff;background:transparent}
.agp img{width:100%;height:auto;display:block;border-radius:13px;border:1px solid #3a5b75}.agp section{padding:54px 0}.agp section:nth-of-type(odd){background:#0b1c2b}
.agp .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:15px}.agp .card{min-width:0;overflow-wrap:anywhere;padding:22px;background:#10283b;border:1px solid #355872;border-radius:12px}.agp .card h3{margin:0 0 10px;font-size:20px}
.agp #illustrations{padding:0;background:#06101d}.agp .exhibit{display:block;width:100%;margin:0;padding:0;background:#06101d;border-bottom:1px solid #29465a}.agp .exhibit-image{margin:0;width:100%;background:#081522}.agp .exhibit-image img{width:100%;height:auto;aspect-ratio:auto 16/9;display:block;border:0;border-radius:0}.agp .exhibit-content{width:100%;margin:0;padding:0;background:linear-gradient(125deg,#0c2132,#071523 75%)}.agp .exhibit-title{display:flex;align-items:baseline;flex-wrap:wrap;gap:12px 24px;padding:24px var(--gutter) 20px;border-bottom:1px solid #28465b}.agp .exhibit-title .num{flex-shrink:0;font-size:13px}.agp .exhibit-content h3{font-size:clamp(27px,3.4vw,46px);line-height:1.15;margin:0;letter-spacing:-.025em}.agp .agp-guide{width:100%;margin:0;padding:0;border:0;border-radius:0}.agp .agp-narration-row{display:grid;grid-template-columns:minmax(220px,.72fr) minmax(0,2.28fr);gap:clamp(24px,4vw,74px);align-items:start;padding:30px var(--gutter) 34px}.agp .agp-guide-heading{min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:15px;padding-top:5px}.agp .agp-guide-heading .eyebrow{color:#8bd9ed;letter-spacing:.12em}.agp .agp-guide-controls{display:flex;flex-wrap:wrap;gap:10px}.agp .agp-guide-controls button{min-height:46px;padding:11px 20px;background:#143d50;border:1px solid #70c9dc;border-radius:7px;color:#f2fbff;font-size:15px;font-weight:800;cursor:pointer}.agp .agp-guide-controls button:first-child{background:#f0c76e;color:#0a1826;border-color:#f0c76e}.agp .agp-guide-controls button:disabled{opacity:.45;cursor:not-allowed}.agp .agp-guide-controls button:focus-visible{outline:3px solid #f1c26b;outline-offset:4px}.agp .agp-voice-status{font-size:12px;color:#b5c9d5;margin:0;overflow-wrap:anywhere}.agp .agp-transcript{font-size:clamp(18px,1.65vw,22px);line-height:1.68;max-width:none;margin:0;min-width:0;color:#e0ebf3}.agp .agp-learning{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:0;background:#091d2b;border-block:1px solid #28465b;margin:0;width:100%}.agp .agp-learning>div{min-width:0;padding:25px var(--gutter) 29px;background:#102838}.agp .agp-learning>div+div{border-left:1px solid #375368;background:#0a1d2c}.agp .agp-learning>div:first-child .eyebrow{color:#8bd9ed}.agp .agp-learning p{font-size:clamp(16px,1.35vw,19px);margin:10px 0 0;line-height:1.55;max-width:none;color:#dce8ee}
.agp .exhibit .num{color:#efc76d;font-weight:900;letter-spacing:.15em}.agp .missing{aspect-ratio:16/9;border:1px dashed #638098;border-radius:13px;display:grid;place-items:center;padding:24px;text-align:center;color:#bbcddd;background:#0f2637}
.agp .price{font-size:25px;font-weight:900;color:#f3cd78}.agp .small{font-size:12px;color:#a9bdcb}.agp .agp-range-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:18px;margin:22px 0}
.agp .agp-range-grid label{min-width:0;display:flex;flex-direction:column;gap:8px}.agp input[type=range]{accent-color:#eac16a;width:100%}.agp .agp-results{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:14px;margin:23px 0}
.agp .agp-results div{min-width:0;overflow-wrap:anywhere;background:#10283c;border:1px solid #31566e;border-radius:10px;padding:17px}.agp .agp-results span{display:block;font-size:13px;color:#a6c1d1}.agp .agp-results strong{display:block;color:#f3ca78;font-size:23px;margin-top:7px}
.agp footer{padding:35px 0;border-top:1px solid #29475a}.agp footer p{font-size:12px}@media(max-width:760px){.agp{--gutter:18px}.agp .wrap{padding:0 var(--gutter)}.agp h1{font-size:clamp(31px,8.6vw,46px);overflow-wrap:anywhere}.agp .exhibit-title{padding:20px var(--gutter) 16px;gap:6px 15px}.agp .exhibit-title .num{width:100%}.agp .agp-narration-row{grid-template-columns:minmax(0,1fr);gap:18px;padding:20px var(--gutter) 24px}.agp .agp-guide-heading{gap:10px}.agp .agp-transcript{font-size:17px;line-height:1.65}.agp .agp-learning{grid-template-columns:minmax(0,1fr)}.agp .agp-learning>div{padding:18px var(--gutter)}.agp .agp-learning>div+div{border-left:0;border-top:1px solid #375368}.agp .agp-guide-controls{width:100%}.agp .agp-guide-controls button{flex:1}.agp section{padding:38px 0}.agp nav{align-items:flex-start;margin-bottom:30px}.agp .cta .button{flex:1 1 100%;text-align:center}.agp .agp-results strong{font-size:22px}}
`}</style>
 <header><div className="wrap">
 <nav><Link href="/start"><strong>TA-14 EXCHANGE</strong></Link><Link href="/professional-services">Professional services</Link></nav>
 <div className="eyebrow">AuthorityGate · Partner Program · Review draft v0.5</div>
 <h1>Your intelligence. Independent execution governance. A new offering for your customers.</h1>
 <p className="lead">For monitoring companies, AI developers, digital twin providers and automation manufacturers: keep your intelligence while adding an independent decision boundary for consequential actions.</p>
 <div className="cta"><a className="button" href="#contact">Explore a partnership</a><a className="button alt" href="#illustrations">Explore the architecture</a><a className="button alt" href="#pricing">Review proposed pricing</a><a className="button alt" href={illustration("TA14_AuthorityGate_Illustrated_Partner_Prospectus_v0.2_REVIEW.pdf")} download>Download illustrated prospectus (PDF)</a></div>
 <p className="small">Follow the fifteen guided exhibits below. The artwork and original review prospectus are conceptual; neither establishes production qualification or independently measured outcomes. The v0.5 commercial scope below clarifies the earlier illustrations and review prospectus.</p>
 </div></header>
 <section id="illustrations" aria-label="Fifteen guided AuthorityGate partner exhibits">
 {exhibits.map((e,i)=><article id={`exhibit-${i+1}`} className="exhibit" key={e.name}><figure className="exhibit-image">{e.image?<img loading={i===0?"eager":"lazy"} fetchPriority={i===0?"high":"auto"} src={illustration(e.image)} alt={`Conceptual illustration: ${e.name}`}/>:<div className="missing">Approved artwork pending verification for {e.name}</div>}</figure><div className="exhibit-content"><div className="exhibit-title"><div className="num">EXHIBIT {String(i+1).padStart(2,"0")} / 15</div><h3>{e.name}</h3></div><PartnerSamantha title={e.name} narration={guide[i]?.[0] ?? e.lesson} learned={e.lesson} next={guide[i]?.[1] ?? "Continue to the partner calculator and evaluation framework."}/></div></article>)}
 </section>
 <section><div className="wrap"><div className="eyebrow">The complementary model</div><h2>Intelligence proposes. Independent authority governs execution.</h2>
 <div className="grid"><div className="card"><h3>Your platform</h3><p>Observes, detects, measures, models, recommends and optimizes.</p></div><div className="card"><h3>TA-14 AuthorityGate</h3><p>Evaluates admissible evidence, applicable authority and established standing at the destination execution boundary.</p></div><div className="card"><h3>Your customer</h3><p>Can gain governed execution records and accountability within a properly qualified integration.</p></div></div></div></section>
 <section><div className="wrap"><PartnerRevenueCalculator /></div></section>
 <section id="readiness"><div className="wrap"><div className="eyebrow">Delivery boundaries</div><h2>What can be evaluated today — and what requires qualification.</h2><div className="grid"><div className="card"><h3>Available for discussion now</h3><p>Architecture reviews, controlled software demonstrations and requirements scoping. Demonstration results apply only to the tested environment and do not establish physical outcomes.</p></div><div className="card"><h3>Scoped evaluation · conditional</h3><p>A separately agreed non-production integration requires a supported baseline, identified interface and protected destination, technical capacity, written acceptance criteria and evidence of the agreed controls. Custom adapters and partner environments cannot be assumed ready.</p></div><div className="card"><h3>Commercial production · not yet offered as ready</h3><p>Live consequential control, unrestricted multi-site deployment, production resale, guaranteed latency or uptime, and independently verified physical outcomes require separate qualification and signed agreements. Existing equipment safety and emergency protections must remain effective.</p></div></div></div></section>
 <section id="pricing"><div className="wrap"><div className="eyebrow">Provisional commercial framework</div><h2>Easy to evaluate. Commercially scalable.</h2><p>The prices below are proposed introductory, nonbinding terms in USD for internal review. They are not approved production rates, a licensing entitlement, a service-level commitment or a guaranteed result.</p>
 <div className="grid">{prices.map(([name,cost,desc])=><div className="card" key={name}><h3>{name}</h3><div className="price">{cost}</div><p>{desc}</p></div>)}</div><p className="small">The calculator's illustrative $49/site/month wholesale and $199/site/month retail assumptions are not approved universal rates. Define a licensed site and its asset, destination, tenant and usage limits in writing; campuses, data centers, high-volume or mission-critical systems require separate pricing. TA-14 retains its intellectual property; any license, evaluation access, resale rights, confidentiality, support limits, billing and termination terms require a signed agreement. Custom integration is separately scoped and quoted before work begins.</p></div></section>
 <section><div className="wrap"><div className="eyebrow">60-day evaluation · Proposed</div><h2>Test a bounded integration without software licensing fees.</h2><p>TA-14 proposes a 60-day waiver of software license fees beginning only when one agreed, non-production evaluation environment is operational and the written evaluation scope is accepted. This is not free engineering or a production license. Custom engineering, hosting, hardware, travel and support outside the agreed limits are separately quoted. Define acceptance criteria, responsibilities, access, data handling, termination and any paid follow-on work up front. No automatic paid conversion.</p>
 <div className="grid"><div className="card"><h3>Define</h3><p>Agree on one proposed execution use case, the evidence source, applicable authority and intended enforcement point.</p></div><div className="card"><h3>Evaluate</h3><p>Run controlled demonstrations, including denied, held, revoked or interrupted actions.</p></div><div className="card"><h3>Decide</h3><p>Review evidence, outstanding obligations, integrations and costs before a separate production qualification process.</p></div></div></div></section>
 <section id="contact"><div className="wrap"><div className="eyebrow">Next step</div><h2>Show us one action your system proposes.</h2><p>We can discuss feasibility, examine the proposed integration and prepare a written scope, subject to technical capacity and acceptance. Production capabilities, safety assurances and outcomes are not implied by the demonstration environment.</p>
 <div className="cta"><a className="button" href={scopeRequest}>Request a written scope by email</a><Link className="button alt" href="/professional-services">View professional services</Link></div>
 <div className="cta"><a className="button alt" href={illustration("TA14_AuthorityGate_Illustrated_Partner_Prospectus_v0.2_REVIEW.pdf")} download>Download review prospectus (PDF)</a></div><p className="small">The scope request opens your email application with a draft; review and send it yourself. Automatic email delivery is not configured. The illustrated prospectus is the preserved v0.2 review edition; the v0.5 scope and terms on this page clarify its illustrations. Neither is an approved commercial offer.</p>
 </div></section>
 <footer><div className="wrap">TA-14 Authority Governance Institution · AuthorityGate Partner Program · Draft v0.5<p>Preview-only. Not an approved commercial offer, certification, legal opinion, or claim of production readiness.</p></div></footer>
 </main>;
}
