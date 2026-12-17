import type { Metadata } from "next";
import Link from "next/link";
import PartnerRevenueCalculator from "./partner-revenue-calculator";

export const metadata: Metadata = {
  title: "AuthorityGate Partner Program | TA-14",
  description: "Explore an independent execution governance partnership for monitoring, AI, automation and digital twin providers.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/authoritygate-partner-program" },
};

const illustration = (name: string) => "/" + encodeURIComponent(name);
const exhibits: {name:string;image?:string;lesson:string}[] = [
  { name: "The Partnership Opportunity", image: "TA-14 AuthorityGate Partnership Platform.png", lesson: "Your intelligence and customers remain yours. Independently govern consequential execution." },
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
  { name: "The 60-Day Free Evaluation", image: "TA-14 AuthorityGate_ 60-Day Evaluation.png", lesson: "Proposed waiver of software licensing for 60 days in one agreed controlled test environment; engineering and infrastructure separately scoped." },
  { name: "Transparent Pricing & Licensing", image: "TA-14 AuthorityGate Pricing Infographic.png", lesson: "Provisional partner pricing for discussion; no production license or unlimited support is implied." },
  { name: "From Integration to Commercial Deployment", image: "TA-14 AuthorityGate_ From Integration to Deployment.png", lesson: "Demonstration qualification is not production readiness. Live deployment needs independent safety, security, uptime and performance qualification." },
  { name: "Become a Global TA-14 Partner", image: "TA-14 Global Partnership Infographic.png", lesson: "Begin with a scoped use case and written terms, then expand only after evidence supports deployment." },
];
const scopeRequest = "mailto:ta14admissibleexecution@gmail.com?subject=" + encodeURIComponent("AuthorityGate Partner Program — written scope request") + "&body=" + encodeURIComponent("Hello TA-14,\n\nPlease send the written partnership scope process.\n\nOrganization:\nProposed execution use case:\nIntelligence platform / integration:\nExpected customer or site scope:\nPreferred contact:\n\n");
const prices = [
 ["Discovery", "Free", "Architecture overview, relevant demos and initial feasibility discussion."],
 ["60-day evaluation", "$0 software license", "One scoped controlled test; custom engineering, hosting, hardware and travel extra."],
 ["Technology partner", "$249 / month proposed", "Development access and scoped partner support; contractual terms required."],
 ["Commercial partner", "$499 / month proposed", "Commercial partnership framework; site licensing and production rights priced separately."],
 ["Enterprise / OEM", "By quotation", "Portfolio, manufacturer and bespoke integrations subject to negotiated scope."],
];
export default function AuthorityGatePartnerProgram() {
 return <main className="agp">
 <style>{`
.agp{min-height:100vh;background:#06101d;color:#eaf6ff;font-family:Inter,system-ui,sans-serif;line-height:1.55}.agp *{box-sizing:border-box}.agp a{color:inherit}.agp .wrap{max-width:1150px;margin:0 auto;padding:0 24px}
.agp header{background:radial-gradient(ellipse at 75% 0%,#173c58,#06101d 65%);padding:22px 0 56px}
.agp nav{display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap;margin-bottom:48px}.agp nav a{text-decoration:none}.agp .eyebrow{letter-spacing:.17em;text-transform:uppercase;font-size:12px;font-weight:800;color:#edc46c}
.agp h1{font-size:clamp(39px,5.5vw,73px);line-height:1.07;letter-spacing:-.045em;max-width:1030px;margin:14px 0}.agp h2{font-size:clamp(27px,3.4vw,42px);line-height:1.17;letter-spacing:-.02em}
.agp p{color:#c4d6e5;max-width:850px}.agp .lead{font-size:clamp(18px,2vw,22px)}.agp .cta{display:flex;flex-wrap:wrap;gap:12px;margin:26px 0}
.agp .button{display:inline-block;max-width:100%;overflow-wrap:anywhere;padding:12px 18px;border-radius:9px;text-decoration:none;background:#f0c76e;color:#0a1826;font-weight:800}.agp .button.alt{border:1px solid #68879d;color:#eaf6ff;background:transparent}
.agp img{width:100%;height:auto;display:block;border-radius:13px;border:1px solid #3a5b75}.agp section{padding:54px 0}.agp section:nth-of-type(odd){background:#0b1c2b}
.agp .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:15px}.agp .card{min-width:0;overflow-wrap:anywhere;padding:22px;background:#10283b;border:1px solid #355872;border-radius:12px}.agp .card h3{margin:0 0 10px;font-size:20px}
.agp .exhibit{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(200px,.85fr);align-items:center;gap:24px;padding:25px 0;border-bottom:1px solid #29465a}
.agp .exhibit h3{font-size:clamp(21px,2.3vw,28px);margin:6px 0}.agp .exhibit .num{color:#efc76d;font-weight:900;letter-spacing:.15em}.agp .missing{aspect-ratio:16/9;border:1px dashed #638098;border-radius:13px;display:grid;place-items:center;padding:24px;text-align:center;color:#bbcddd;background:#0f2637}
.agp .price{font-size:25px;font-weight:900;color:#f3cd78}.agp .small{font-size:12px;color:#a9bdcb}.agp .agp-range-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:18px;margin:22px 0}
.agp .agp-range-grid label{min-width:0;display:flex;flex-direction:column;gap:8px}.agp input[type=range]{accent-color:#eac16a;width:100%}.agp .agp-results{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:14px;margin:23px 0}
.agp .agp-results div{min-width:0;overflow-wrap:anywhere;background:#10283c;border:1px solid #31566e;border-radius:10px;padding:17px}.agp .agp-results span{display:block;font-size:13px;color:#a6c1d1}.agp .agp-results strong{display:block;color:#f3ca78;font-size:23px;margin-top:7px}
.agp footer{padding:35px 0;border-top:1px solid #29475a}.agp footer p{font-size:12px}@media(max-width:760px){.agp .wrap{padding:0 16px}.agp h1{font-size:clamp(31px,8.6vw,46px);overflow-wrap:anywhere}.agp .exhibit{grid-template-columns:minmax(0,1fr);gap:15px}.agp section{padding:38px 0}.agp nav{align-items:flex-start;margin-bottom:30px}.agp .cta .button{flex:1 1 100%;text-align:center}.agp .agp-results strong{font-size:22px}}
`}</style>
 <header><div className="wrap">
 <nav><Link href="/start"><strong>TA-14 EXCHANGE</strong></Link><Link href="/professional-services">Professional services</Link></nav>
 <div className="eyebrow">AuthorityGate · Partner Program · Review draft v0.2</div>
 <h1>Your intelligence. Independent execution governance. A new offering for your customers.</h1>
 <p className="lead">For monitoring companies, AI developers, digital twin providers and automation manufacturers: keep your intelligence while adding an independent decision boundary for consequential actions.</p>
 <div className="cta"><a className="button" href="#contact">Explore a partnership</a><a className="button alt" href="#illustrations">Explore the architecture</a><a className="button alt" href="#pricing">Review proposed pricing</a><a className="button alt" href={illustration("TA14_AuthorityGate_Illustrated_Partner_Prospectus_v0.2_REVIEW.pdf")} download>Download illustrated prospectus (PDF)</a></div>
 <img src={illustration("TA-14 AuthorityGate Partnership Platform.png")} alt="TA-14 AuthorityGate partner program conceptual illustration" />
 <p className="small">Illustrative design. The artwork does not establish production qualification or independently measured outcomes.</p>
 </div></header>
 <section><div className="wrap"><div className="eyebrow">The complementary model</div><h2>Intelligence proposes. Independent authority governs execution.</h2>
 <div className="grid"><div className="card"><h3>Your platform</h3><p>Observes, detects, measures, models, recommends and optimizes.</p></div><div className="card"><h3>TA-14 AuthorityGate</h3><p>Evaluates admissible evidence, applicable authority and established standing at the destination execution boundary.</p></div><div className="card"><h3>Your customer</h3><p>Can gain governed execution records and accountability within a properly qualified integration.</p></div></div></div></section>
 <section id="illustrations"><div className="wrap"><div className="eyebrow">Fifteen exhibits</div><h2>A complete guided commercial and technical explanation</h2><p>These illustrations are conceptual. Detailed claims and product capability must be confirmed from live software and integration evidence.</p>
 {exhibits.map((e,i)=><article className="exhibit" key={e.name}><div>{e.image?<img loading="lazy" src={illustration(e.image)} alt={`Conceptual illustration: ${e.name}`}/>:<div className="missing">Approved artwork pending verification for {e.name}</div>}</div><div><div className="num">EXHIBIT {String(i+1).padStart(2,"0")}</div><h3>{e.name}</h3><p>{e.lesson}</p></div></article>)}
 </div></section>
 <section><div className="wrap"><PartnerRevenueCalculator /></div></section>
 <section id="pricing"><div className="wrap"><div className="eyebrow">Provisional commercial framework</div><h2>Easy to evaluate. Commercially scalable.</h2><p>The prices below are suggested, nonbinding terms for internal review; no published rate, licensing entitlement or guaranteed result is established.</p>
 <div className="grid">{prices.map(([name,cost,desc])=><div className="card" key={name}><h3>{name}</h3><div className="price">{cost}</div><p>{desc}</p></div>)}</div><p className="small">Illustrative per-site wholesale pricing in the calculator is not an approved universal rate. Production and resale rights require a signed agreement.</p></div></section>
 <section><div className="wrap"><div className="eyebrow">60-day evaluation · Proposed</div><h2>Test a bounded integration without software licensing fees.</h2><p>TA-14 proposes a 60-day waiver of software license fees after an agreed evaluation environment becomes operational. The written evaluation scope would define work, exclusions, success criteria and deployment boundaries. Custom engineering, infrastructure, equipment and travel may incur charges.</p>
 <div className="grid"><div className="card"><h3>Define</h3><p>Agree on one proposed execution use case, the evidence source, applicable authority and intended enforcement point.</p></div><div className="card"><h3>Evaluate</h3><p>Run controlled demonstrations, including denied, held, revoked or interrupted actions.</p></div><div className="card"><h3>Decide</h3><p>Review evidence, outstanding obligations, integrations and costs before a separate production qualification process.</p></div></div></div></section>
 <section id="contact"><div className="wrap"><div className="eyebrow">Next step</div><h2>Show us one action your system proposes.</h2><p>We can evaluate the integration architecture and prepare a written scope. Production capabilities, safety assurances and outcomes are not implied by the demonstration environment.</p>
 <div className="cta"><a className="button" href={scopeRequest}>Request a written scope by email</a><Link className="button alt" href="/professional-services">View professional services</Link></div>
 <div className="cta"><a className="button alt" href={illustration("TA14_AuthorityGate_Illustrated_Partner_Prospectus_v0.2_REVIEW.pdf")} download>Download review prospectus (PDF)</a></div><p className="small">The scope request opens your email application with a draft; review and send it yourself. Automatic email delivery is not configured. The illustrated prospectus is a review edition, not an approved commercial offer.</p>
 </div></section>
 <footer><div className="wrap">TA-14 Authority Governance Institution · AuthorityGate Partner Program · Draft v0.2<p>Preview-only. Not an approved commercial offer, certification, legal opinion, or claim of production readiness.</p></div></footer>
 </main>;
}
