import Link from 'next/link';
import {CommercialEnginePage} from '@/components/commercial-engine';
import {hvacAdmissibleDiagnosticRecord as engine} from '@/lib/commercial-offers';

export const metadata={title:'HVAC Admissible Diagnostic Record | TA-14 Academy',description:'HVAC evidence-before-intervention diagnostic record, baseline performance record, declared determination and post-intervention verification.',alternates:{canonical:'/academy/hvac/admissible-diagnostic-record'}};

const steps=[
  {number:'01',title:'Preserve the baseline',body:'Capture operating conditions, measurements, instrument identity, timestamps, context and uncertainty before equipment is altered.'},
  {number:'02',title:'Declare the determination',body:'Separate observed measurements from diagnostic interpretation. State the suspected fault, alternative causes and the evidence supporting the conclusion.'},
  {number:'03',title:'Establish admissibility',body:'Examine evidence sufficiency, technician standing, applicable authority, equipment scope and unresolved contradictions before intervention.'},
  {number:'04',title:'Govern intervention',body:'Record ALLOW, HOLD, DENY or ESCALATE and the bounded authorized action. A diagnostic conclusion alone never authorizes a change.'},
  {number:'05',title:'Verify the consequence',body:'Capture comparable post-intervention conditions, independently review outcomes where applicable and preserve unresolved obligations at closure.'},
];
const comparison=[
  {ordinary:'Readings recorded without a controlled baseline',governed:'Pre-intervention performance and instrument context preserved'},
  {ordinary:'Technician explanation may be informal',governed:'Declared determination linked to the evidence relied upon'},
  {ordinary:'Repair begins after an assumed diagnosis',governed:'Evidence, standing and applicable authority checked before intervention'},
  {ordinary:'Service ticket closed when equipment runs',governed:'Post-intervention proof compared with baseline; exceptions remain visible'},
];

export default function Page(){return <>
  <div className="hvac-diagnostic-showroom">
    <section className="diagnostic-visual" aria-label="HVAC Admissible Diagnostic Record visual explanation">
      <img src="/TA-14%20Academy%20HVAC%20Diagnostic%20Record.png" alt="TA-14 Academy HVAC technician inspecting rooftop equipment with a diagnostic tablet and five-step governed sequence, from baseline to verification" loading="eager"/>
      <p>Illustrative educational artwork. Workflow and results shown in the image are conceptual, not evidence of a real service event.</p>
    </section>
  </div>
  <CommercialEnginePage engine={engine}/>
  <div className="hvac-diagnostic-showroom diagnostic-learning">
    <section aria-labelledby="diagnostic-sequence-heading">
      <span className="diagnostic-eyebrow">TA-14 · FIELD GOVERNANCE SEQUENCE</span>
      <h2 id="diagnostic-sequence-heading">Five checkpoints between diagnosis and accountable closure.</h2>
      <p className="diagnostic-intro">Each step preserves a separate question. A good measurement does not automatically establish a diagnosis, and a good diagnosis does not independently grant authority to intervene.</p>
      <div className="diagnostic-steps">{steps.map(step=><article key={step.number}><span className="diagnostic-index">{step.number}</span><h3>{step.title}</h3><p>{step.body}</p></article>)}</div>
    </section>
    <section className="diagnostic-comparison" aria-labelledby="diagnostic-comparison-heading">
      <span className="diagnostic-eyebrow">COMPARATIVE EXAMINATION</span>
      <h2 id="diagnostic-comparison-heading">A conventional service ticket versus an admissible diagnostic record.</h2>
      <div className="diagnostic-table" role="table" aria-label="Diagnostic record comparison"><div className="diagnostic-row diagnostic-table-header" role="row"><strong role="columnheader">Conventional workflow may show</strong><strong role="columnheader">Governed record must establish</strong></div>{comparison.map(row=><div className="diagnostic-row" role="row" key={row.ordinary}><span role="cell">{row.ordinary}</span><span role="cell">{row.governed}</span></div>)}</div>
      <p className="diagnostic-caveat">Illustrative process comparison; actual record admissibility depends on validated evidence, authority, standing, scope and independent examination.</p>
    </section>
    <section className="diagnostic-endcap"><div><span className="diagnostic-eyebrow">FREE EDUCATION / PAID IMPLEMENTATION</span><h2>Learn the sequence. Implement the record.</h2><p>Technicians can explore the free Academy route. Contractors and training organizations can request a bounded implementation starting at $495, subject to written scope.</p></div><div className="diagnostic-actions"><a href={engine.ctaHref}>START CONTRACTOR IMPLEMENTATION</a><Link href="/academy/hvac">EXPLORE FREE HVAC ACADEMY</Link></div></section>
  </div>
  <style>{`
    .hvac-diagnostic-showroom{background:#030d16;color:#eefaff;font-family:Inter,ui-sans-serif,system-ui,sans-serif}
    .diagnostic-visual{max-width:1600px;margin:0 auto;padding:28px 24px 0}
    .diagnostic-visual img{display:block;width:100%;height:auto;border:1px solid rgba(75,221,255,.34);border-radius:22px;box-shadow:0 25px 90px rgba(0,0,0,.48)}
    .diagnostic-visual p{font-size:12px;color:#90a8b6;line-height:1.6;margin:12px 4px 0}
    .diagnostic-learning{padding:22px max(24px,calc((100vw - 1200px)/2)) 96px}
    .diagnostic-learning section{padding:36px 0;border-top:1px solid rgba(106,218,241,.18)}
    .diagnostic-eyebrow{color:#69e8b7;font-size:11px;font-weight:900;letter-spacing:.17em}
    .diagnostic-learning h2{font-size:clamp(1.8rem,3.6vw,3.1rem);line-height:1.1;letter-spacing:-.04em;max-width:950px;margin:12px 0 18px}
    .diagnostic-intro,.diagnostic-endcap p{color:#aec0cd;line-height:1.7;max-width:940px}
    .diagnostic-steps{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;margin-top:28px}
    .diagnostic-steps article{border:1px solid rgba(90,221,249,.22);border-radius:16px;padding:22px 18px;background:linear-gradient(165deg,#0b2530,#07131f)}
    .diagnostic-index{color:#62eec0;font-size:20px;font-weight:900}
    .diagnostic-steps h3{font-size:17px;line-height:1.25;margin:18px 0 10px}
    .diagnostic-steps p{font-size:13px;color:#a8bec9;line-height:1.65;margin:0}
    .diagnostic-table{margin-top:24px;border:1px solid rgba(120,205,226,.22);border-radius:16px;overflow:hidden}
    .diagnostic-row{display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid rgba(117,197,215,.12)}
    .diagnostic-row:last-child{border-bottom:0}
    .diagnostic-row>*{padding:18px 22px;line-height:1.5;border-right:1px solid rgba(117,197,215,.12)}
    .diagnostic-row>*:last-child{border-right:0;color:#a9ebcb}
    .diagnostic-table-header{background:#13303a;color:#f4feff}
    .diagnostic-table-header>*:last-child{color:#f4feff}
    .diagnostic-caveat{color:#95a8b7;font-size:12px;line-height:1.6}
    .diagnostic-endcap{display:flex;justify-content:space-between;gap:28px;align-items:center}
    .diagnostic-actions{display:grid;gap:12px;min-width:270px}
    .diagnostic-actions a{display:block;border:1px solid rgba(90,231,187,.45);border-radius:12px;padding:14px 16px;text-align:center;text-decoration:none;color:#061911;background:#62edb7;font-weight:900;font-size:12px}
    .diagnostic-actions a:last-child{color:#ecffff;background:transparent;border-color:rgba(90,205,231,.4)}
    @media(max-width:1050px){.diagnostic-steps{grid-template-columns:repeat(2,minmax(0,1fr))}}
    @media(max-width:680px){.diagnostic-visual{padding:14px 12px 0}.diagnostic-visual img{border-radius:12px}.diagnostic-learning{padding:16px 18px 60px}.diagnostic-steps{grid-template-columns:1fr}.diagnostic-row>*{padding:12px;font-size:12px}.diagnostic-endcap{display:block}.diagnostic-actions{margin-top:24px;min-width:0}}
  `}</style>
</>;}
