import type { Metadata } from 'next';
import Link from 'next/link';
import BruggeAcademyChallenge from '../brugge-research-examination/BruggeAcademyChallenge';
import '../brugge-research-examination/showroom.css';

export const metadata: Metadata = {
  title: 'From Air-Pollution Research to Accountable Action | TA-14',
  description: 'Independent public TA-14 reading list and governance questions about translating air-pollution research into accountable action. Not a clinical review or an endorsement.',
  alternates: { canonical: '/showrooms/air-pollution-accountable-action' }
};

const reading = [
  ['01', 'Community-level pollution mitigation strategies', '2015 · Environmental Justice', 'https://doi.org/10.1089/env.2015.0007', 'What installation, operation, maintenance and monitoring records would allow an independent reviewer to assess whether a selected intervention was delivered as intended?'],
  ['02', 'Communicating air-pollution information', '2019 · Journal of Health Communication', 'https://doi.org/10.1080/10810730.2019.1597949', 'Can a community-facing record show the origin, time, place, method and limitations of the measurement being communicated?'],
  ['03', 'Community engagement and political history', '2020 · BMC Public Health', 'https://doi.org/10.1186/s12889-020-09751-w', 'How can a future decision record recognize affected communities without conflating participation with decision authority?'],
  ['04', 'Research partnerships and translation into practice', '2020 · Environments', 'https://doi.org/10.3390/environments7060044', 'Which records distinguish a recommendation, an authorization, an intervention and its measured outcome?'],
  ['05', 'Evaluating environmental-health communication', '2021 · INQUIRY', 'https://doi.org/10.1177/00469580211059290', 'How would a future intervention separately document comprehension and physical performance?'],
  ['06', 'Transportation-related particulate policy', '2021 · Metropolitan Area Planning Council report', 'https://www.mapc.org/wp-content/uploads/2021/06/Particulate-Policy-062121.pdf', 'Can the record distinguish a policy proposal, an adopted requirement, actual enforcement and observed environmental results?'],
  ['07', 'Community planning and design charrettes', '2023 · Environmental Justice', 'https://doi.org/10.1089/env.2022.0001', 'Could an independent reviewer trace a resident-identified priority to a specific authorized and verified action?'],
  ['08', 'Community use of environmental research and data', '2024 · BMC Public Health', 'https://doi.org/10.1186/s12889-024-17864-9', 'What evidence would distinguish progress toward implementation from completion of an intervention and verification of its consequences?'],
  ['09', 'HEPA filtration and blood pressure', '2025 · Journal of the American College of Cardiology', 'https://doi.org/10.1016/j.jacc.2025.06.037', 'Could equipment operation, measured particulate conditions and clinical endpoints be recorded as separate observations rather than interchangeable evidence?'],
  ['10', 'HEPA filtration and cognitive outcomes', '2026 · Scientific Reports', 'https://doi.org/10.1038/s41598-026-48063-8', 'How would a record preserve the scope, limitations and uncertainty of findings, including findings that do not support an anticipated effect?'],
  ['11', 'HEPA filtration and inflammatory biomarkers', '2026 online · American Journal of Preventive Cardiology', 'https://doi.org/10.1016/j.ajpc.2026.101775', 'How can an exploratory endpoint be kept distinct from an authorized operational claim or clinical treatment claim?'],
] as const;

export default function AirPollutionAccountableAction() {
  return <main className="be-room"><div className="be-shell">
    <nav className="be-nav"><Link href="/showrooms">← ALL SHOWROOMS</Link><span>PUBLIC EDUCATIONAL OVERVIEW · DECEMBER 2026</span></nav>
    <header className="be-hero">
      <div className="be-kicker">TA-14 AUTHORITY GOVERNANCE INSTITUTION</div>
      <h1>From air-pollution research<br/><em>to accountable action.</em></h1>
      <p>Science investigates environmental conditions and intervention outcomes. TA-14 proposes a distinct governance layer for the institutions that decide, execute and account for environmental interventions.</p>
      <div className="be-actions"><a href="#service">EXAMINE A COMPLETED SERVICE</a><a href="#reading">EXPLORE THE RESEARCH READING LIST</a></div>
    </header>
    <section className="be-alert" aria-label="Scope and independence">
      <strong>INDEPENDENT TA-14 EDUCATIONAL OVERVIEW</strong>
      <p>This reading list identifies eleven publications or reports associated with Doug Brugge and coauthors. The questions below are TA-14 proposals, not conclusions of those publications. No collaboration, endorsement, authorization, peer review or validation by the researchers or their institutions is implied.</p>
      <p>This public overview is not a systematic review, clinical analysis or independent replication. The separate illustrated review master, its artwork, numerical interpretations and companion PDF remain on scientific release HOLD pending verification; they are not included in this public overview. Consult the original publications for scientific findings.</p>
    </section>
    <section id="service" className="be-lesson">
      <div className="be-step">HYPOTHETICAL OPERATIONAL EXAMPLE</div>
      <h2>What if the air purification service has already been performed?</h2>
      <p>Imagine that a building installed filtration equipment six months ago and the contractor reported the service complete. TA-14 would examine existing records without pretending that governance was enforced retroactively.</p>
      <div className="be-details">
        <section><h3>Intended action</h3><p>Identify the intervention, acceptance requirements, operating context and intended environmental consequence.</p></section>
        <section><h3>Authority and standing</h3><p>Establish who was entitled to approve, install and operate the intervention at the relevant times. Missing authorization is not reconstructed by assumption.</p></section>
        <section><h3>Actual execution</h3><p>Distinguish the work order, commissioning record, equipment operation and any independently attributable service evidence.</p></section>
        <section><h3>Observed consequence</h3><p>Consider the actual measurements, their coverage and limitations, and whether they support the specific claim. Preserve unknowns, exceptions and outstanding obligations.</p></section>
      </div>
      <p>Document what can be established, what remains unknown and what must be corrected or independently verified. A completed service is not automatically proof of its intended consequence. This fictional example is not a finding from any cited publication.</p>
    </section>
    <section id="reading" className="be-guide">
      <h2>Original research reading list</h2>
      <p>Follow each source directly. The accompanying question is an independent TA-14 examination prompt, not an assessment of the adequacy of the methods used by the researchers.</p>
      <div className="be-details">
        {reading.map(([number, title, citation, url, question]) => <section key={number}>
          <div className="be-step">EXHIBIT {number}</div><h3 style={{marginTop:12}}>{title}</h3>
          <p className="be-citation">{citation} · <a href={url} target="_blank" rel="noopener noreferrer">Read original source ↗</a></p>
          <p><strong>TA-14 question:</strong> {question}</p>
        </section>)}
      </div>
    </section>
    <section className="be-lesson" id="exhibit-12">
      <div className="be-step">EXHIBIT 12 · SEPARATE TA-14 PROPOSAL</div>
      <h2>The evidence-to-action boundary</h2>
      <p>For a future intervention, TA-14 proposes evaluating admissible evidence, applicable authority and established standing before a consequential action; preserving the resulting ALLOW, HOLD, DENY or ESCALATE determination; and separately establishing actual execution, observed consequence, unresolved obligations and subsequent verification.</p>
      <p><strong>Examination question:</strong> Could a prospectively designed comparison establish whether a governed workflow creates more complete, reproducible and reviewable operational records than ordinary service documentation?</p>
      <p>This is an unvalidated proposal in this context. None of the cited publications tested TA-14.</p>
    </section>
    <BruggeAcademyChallenge />
    <footer className="be-foot">TA-14 AUTHORITY GOVERNANCE INSTITUTION · INDEPENDENT PUBLIC EDUCATIONAL OVERVIEW · NO THIRD-PARTY ENDORSEMENT</footer>
  </div></main>;
}
