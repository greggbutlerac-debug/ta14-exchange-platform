import Link from 'next/link';
import type { Metadata } from 'next';
import Registry from './registry';
import './world08.css';

export const metadata: Metadata = {
 title:'Global Open Indoor Air Quality Governance | TA-14 World 08',
 description:'Global Environmental Governance Examination Registry, scope, evidence, public findings and institutional accountability.',
 alternates:{canonical:'/worlds/global-open-indoor-air-quality-governance'}
};
const sections=[
 ['challenge','World overview','Overview'],['registry','Examination registry','Records'],['participate','Request examination','Intake'],
 ['evidence','Submit evidence','Evidence'],['findings','Public findings','Findings'],['accountability','Institutional accountability','Accountability'],
 ['requirements','Examination protocol','Protocol'],['review','Reviewer workspace','Review'],['resources','Research & education','Research']
];
const requirements = [
 'Define the proposed consequence, affected population and operating context.',
 'Establish attributable measurements, calibration, coverage, uncertainty and continuity.',
 'Establish admissible evidence for the specific decision.',
 'Identify applicable authority and established standing at execution.',
 'Demonstrate the independent ALLOW, HOLD, DENY or ESCALATE boundary; the governance layer does not operate equipment.',
 'Preserve actual execution, partial execution or non-execution and independently verify physical outcomes.',
 'Document unresolved obligations, corrective actions and subsequent verification.'
];
const resources = [
 ['/indoor-air-governance','Eight narrated lessons and technical reference'],
 ['/environmental-integrity-governance','Environmental Integrity Governance'],
 ['/environmental-records','Atmospheric and Environmental Records'],
 ['/foundation/public-corpus','Public technical corpus'],
 ['/showrooms/uk-school-air','Interactive school-air examination']
];
export default function World08(){
return <div className="w08">
 <aside className="w08-side">
   <Link href="/" className="w08-brand"><span>TA-14</span><strong>World 08<small>Environmental governance</small></strong></Link>
   <nav aria-label="World 08 navigation">{sections.map(([id,label,short])=><a key={id} href={'#'+id} className={id==='registry'?'w08-primary-link':''}><span aria-hidden="true">{short.slice(0,2).toUpperCase()}</span>{label}</a>)}</nav>
   <Link className="w08-exit" href="/">← Exchange front door</Link>
 </aside>
 <main className="w08-main">
   <header id="challenge" className="w08-hero">
     <figure className="w08-entrance"><img src="/Global%20Indoor%20Air%20Quality%20Command%20Center.png" alt="Global Open Indoor Air Quality Governance: preserved environmental evidence, accountable decisions, authorized interventions, verified outcomes" /></figure>
     <div className="w08-hero-copy">
       <p className="w08-eyebrow">TA-14 AUTHORITY GOVERNANCE INSTITUTION</p>
       <h1>Global Open Indoor Air Quality Governance</h1>
       <p>From monitoring environmental conditions to demonstrable human protection.</p>
       <div className="w08-actions"><a className="w08-button" href="#registry">Explore examination records</a><a className="w08-button secondary" href="#participate">Request examination</a></div>
     </div>
   </header>
   <div className="w08-content">
    <section className="w08-intro"><h2>Global challenge</h2><p>We invite air quality organizations, researchers, standards bodies, technology providers and environmental authorities to demonstrate their capabilities under independent examination. Indoor and outdoor conditions are considered together where relevant. Monitoring is not proof of protection.</p></section>
    <Registry />
    <section id="requirements" className="w08-section"><p className="w08-eyebrow">Examination protocol · proposed v0.1</p><h2>What must be established</h2><ol className="w08-requirements">{requirements.map(r=><li key={r}>{r}</li>)}</ol><p>Criteria must be agreed and published before formal examination; local law, professional responsibilities and context apply.</p></section>
    <section id="independence" className="w08-section"><h2>Independent examination</h2><p>Reviewers must disclose conflicts and be independent of the capability being examined. TA-14 is subject to the same criteria, with external reviewers and no self-certification. No predetermined conclusions or preferential treatment. Participation does not imply endorsement. Independent status must be verified by the institution before reviewer accounts are authorized.</p></section>
    <section id="protection" className="w08-section"><h2>Environmental protection</h2><p>Examine prevention, mitigation, exposure context, actual intervention outcomes and continuing accountability separately from sensing and reporting. Do not infer health protection from a dashboard or an authorization decision alone.</p></section>
    <section id="resources" className="w08-section"><h2>Research, education and interactive showrooms</h2><div className="w08-resource-grid">{resources.map(([href,title])=><Link key={href} href={href}>{title} <span>→</span></Link>)}</div></section>
    <footer>Proposed independent examination program · No certification, regulatory endorsement or live equipment control. <Link href="/connect">Institutional contact</Link></footer>
   </div>
 </main>
</div>
}
