import type { Metadata } from 'next';
import Link from 'next/link';
import './executionproof.css';
import Samantha, { TeachingTransition } from './Samantha';
const narration = [["Welcome to ExecutionProof. This editorial examination introduces the distinction between a proposed action and permission to proceed. The artwork is conceptual, and the research results are author reported. Independent reproduction is outside this edition.","We have established the purpose and limits of this examination. A proposed action and permission to execute are distinct.","Next, we examine Proof Before Power and the separation between a request, authorization and downstream invocation."],["Proof Before Power describes pre-execution authorization. A technically valid request is not necessarily permitted. The payment example is hypothetical. Allow, hold and deny describe the documented educational vocabulary, not a live authorization.","We learned that a request, authorization decision and downstream invocation are distinct events.","Next, we examine signed ProofRecords and their correspondence with separate Agent Action Receipts."],["ExecutionProof and ProofRecord describe signed authorization evidence and cross-record verification. Authenticity, correspondence and conformance are separate questions. The illustrated signature is decorative, and the demonstration key is not a production trust anchor. Neither verification mode was rerun for this edition.","We learned that a cryptographic match alone does not establish legitimate real-world authority or an observed effect.","Next, we examine the author-reported experimental results, including failures and corrected retests."],["The selected ARK experiments preserve negative results as well as corrected retests. ARK 445 failed and 445 b passed. ARK 448 reports gate stop. ARK 455 failed and 455 b passed. These are author-reported verdicts, not independently reproduced results. No aggregate pass rate is claimed.","We learned why failures and corrected retests must remain visible, and why reported results differ from independent verification.","Next, we examine open research questions about current authority, enforcement, outcomes and recovery."],["The future of governed execution raises four distinct questions: current authority, effective refusal at the protected endpoint, independent observation of outcomes, and separate authorization of recovery. The artwork is aspirational and does not establish production assurance.","We learned that permission, invocation, consequence and recovery require distinct examination.","Next, review the technical reference, attribution and approval conditions. The educational challenge that follows is hypothetical and does not issue real-world authorization."]];

export const metadata: Metadata = {
  title: 'ExecutionProof™ — Private Editorial Review | TA-14 Exchange',
  description: 'Private editorial approval candidate for the ExecutionProof™ educational examination, TA14-EP-001 v0.4. Publication on HOLD.',
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

const file = (name: string) => '/' + encodeURIComponent(name);
const pdf = 'TA14-EP-001_v0.4_Private_Editorial_Approval_Candidate (1).pdf';

const exhibits = [
  {
    number: '01', label: 'ARCHITECTURAL INTENT', title: 'Proof Before Power™',
    art: 'Proof Before Power_ Execution Authorization.png',
    introduction: 'The public research describes a pre-execution authorization layer for consequential automated actions. A technically valid request is not necessarily a permitted request.',
    context: 'The payment scenario in the technical reference is hypothetical. This image is a conceptual interpretation, not an implementation schematic or a production test.',
  },
  {
    number: '02', label: 'ARCHITECTURAL DESCRIPTION', title: 'ExecutionProof™ and ProofRecord™',
    art: 'ExecutionProof and ProofRecord Exhibit 02.png',
    introduction: 'The documented research distinguishes ALLOW, HOLD and DENY, and describes signed ProofRecord evidence alongside cross-record verification against a separate Agent Action Receipts (AAR) bundle.',
    context: 'The illustrated signature is decorative. No original signed specimen was retrieved or reproduced for this editorial edition. A cryptographic match does not independently establish legitimate real-world authority or an observed downstream effect.',
  },
  {
    number: '03', label: 'AUTHOR-REPORTED RESEARCH', title: 'Experimental Evidence and Independent Verification',
    art: 'Experimental Evidence Verification Workflow、】【.png',
    introduction: 'Research evidence should retain failures as well as corrected retests. The original project scoreboard reports both, but TA-14 did not independently reproduce these results for this edition.',
    context: 'The image is conceptual. Its unchecked independent-verification item represents work not established by this editorial examination. Exact author-reported experiment identifiers and verdicts appear below.',
  },
  {
    number: '04', label: 'OPEN RESEARCH', title: 'The Future of Governed Execution',
    art: 'ExecutionProof_ Governed Futures.png',
    introduction: 'A recorded permission, a downstream invocation, a physical or digital effect and subsequent recovery are separate questions. The future-facing artwork is aspirational, not evidence of capabilities already independently demonstrated.',
    context: 'Potential benefits depicted in the illustration are research aspirations, not certified results or production-performance claims.',
  },
] as const;

const experiments = [
  ['ARK-445', 'FAIL', 'Tri-state authorization on quantum hardware'],
  ['ARK-445b', 'PASS', 'Reset-free retest'],
  ['ARK-448', 'GATE-STOP', 'Dynamical decoupling comparison'],
  ['ARK-455', 'FAIL', 'Record tampering test'],
  ['ARK-455b', 'PASS', 'Corrected tampering retest'],
] as const;

const boundaries = [
  ['CURRENT AUTHORITY', 'What establishes authority validity at the relevant moment?'],
  ['ENFORCEMENT', 'What independently establishes effective refusal at the protected endpoint?'],
  ['OUTCOME', 'Which observer can establish the resulting effect?'],
  ['RECOVERY', 'What separately authorizes correction or compensation?'],
] as const;

export default function ExecutionProofReview() {
  return <main className="epReview">
    <nav className="epNav">
      <div className="epShell epNavInner">
        <Link href="/showrooms">← TA-14 EXCHANGE / SHOWROOM LIBRARY</Link>
        <span>TA14-EP-001 · v0.4 · EDITORIAL REVIEW</span>
      </div>
    </nav>

    <header className="epHero">
      <div className="epShell">
        <p className="epEyebrow">TA-14 EXCHANGE · TECHNICAL EDUCATION</p>
        <h1>ExecutionProof™</h1>
        <p className="epTagline">Proof Before Power™</p>
        <p className="epIntro">Scientific foundations of verifiable execution authorization.</p>
        <p className="epCredit">Architecture: <strong>Derek Hone · Remnant Fieldworks Inc.</strong><br />Editorial presentation: TA-14 Authority Governance Institution</p>
        <div className="epButtons">
          <a href="#exhibits">Explore four exhibits ↓</a>
          <a href={file(pdf)} target="_blank" rel="noopener noreferrer">Technical reference · PDF v0.4 ↗</a>
        </div>
        <div className="epHold" role="note">
          <strong>PUBLICATION HOLD · PRIVATE EDITORIAL APPROVAL CANDIDATE</strong>
          <p>For owner review of technical accuracy, attribution, source eligibility and presentation. No endorsement, partnership, certification, integration, independently reproduced result or production assurance is implied. Do not publicly circulate this review link or materials before written permission from Remnant Fieldworks.</p>
        </div>
        <figure className="epHeroArt">
          <img src={file('ExecutionProof_ Portal of Authority.png')} alt="Conceptual ExecutionProof authorization gateway separating proposed action from permission to proceed" />
          <figcaption>Editorial concept artwork, not an implementation schematic.</figcaption>
        </figure>
        <Samantha label="Introduction" text={narration[0][0]} />
        <TeachingTransition learned={narration[0][1]} next={narration[0][2]} />
      </div>
    </header>

    <section className="epShell epOverview" aria-label="How to read this examination">
      <h2>What this examination establishes — and what it does not</h2>
      <div className="epOverviewGrid">
        <div><b>DOCUMENTED ARCHITECTURE</b><p>Public materials describe pre-execution permission and signed authorization/action records.</p></div>
        <div><b>AUTHOR-REPORTED RESEARCH</b><p>Selected experiment verdicts are reproduced from the public research scoreboard as reported, including negative results.</p></div>
        <div><b>INDEPENDENT VERIFICATION</b><p>Not performed for this editorial revision. A verified record match is not an independently observed consequence.</p></div>
      </div>
    </section>

    <section className="epShell epExhibits" id="exhibits" aria-label="Four illustrated exhibits">
      <div className="epSectionIntro"><p className="epEyebrow">FOUR ILLUSTRATED EXHIBITS</p><h2>Permission, proof and the boundaries of what is known.</h2></div>
      {exhibits.map((exhibit, index) => <article className="epExhibit" id={'exhibit-' + exhibit.number} key={exhibit.number}>
        <div className="epExhibitHeader">
          <p className="epEyebrow">EXHIBIT {exhibit.number} / 04 · {exhibit.label}</p>
          <h3>{exhibit.title}</h3>
          <p>{exhibit.introduction}</p>
        </div>
        <figure><img src={file(exhibit.art)} alt={exhibit.title + ': conceptual educational illustration'} loading="lazy" /><figcaption>{exhibit.context}</figcaption></figure>
        <Samantha label={exhibit.title} text={narration[index+1][0]} />

        {exhibit.number === '01' && <div className="epDetail">
          <h4>Architectural distinction</h4>
          <p>A proposed operation, an authorization decision and a downstream service invocation are distinct events. The displayed ALLOW / HOLD / DENY vocabulary reflects the documented educational description; each experiment has its own precise decision semantics.</p>
        </div>}

        {exhibit.number === '02' && <div className="epDetail">
          <h4>Three verification questions</h4>
          <p><strong>Authenticity:</strong> does a signature verify against the designated demonstration key? <strong>Correspondence:</strong> do the record and receipt refer to the same operation and parameters? <strong>Conformance:</strong> does the separate AAR verifier establish receipt conformance?</p>
          <p>The demonstration key is not a production trust anchor. The default documented cross-record command does not validate AAR signatures. Neither verification mode was rerun in v0.4.</p>
        </div>}

        {exhibit.number === '03' && <div className="epDetail">
          <h4>Selected author-reported ARK experiments</h4>
          <p>These entries come from page 5 of TA14-EP-001 v0.4. The results are not independently reproduced and do not establish general production performance.</p>
          <div className="epTableWrap"><table><thead><tr><th scope="col">Experiment</th><th scope="col">Reported verdict</th><th scope="col">Question / test</th></tr></thead><tbody>{experiments.map(([id,verdict,description])=><tr key={id}><td>{id}</td><td>{verdict}</td><td>{description}</td></tr>)}</tbody></table></div>
          <p className="epFootnote">The source notes an erratum affecting aggregate counts, so this examination makes no corpus-wide pass-rate claim. Exact protocols, hardware settings, raw observations and benchmark environments were not inspected for v0.4.</p>
        </div>}

        {exhibit.number === '04' && <div className="epDetail">
          <h4>Open research questions</h4>
          <div className="epQuestions">{boundaries.map(([title,question])=><div key={title}><b>{title}</b><p>{question}</p></div>)}</div>
          <p>The assessed documentation does not demonstrate universal production enforcement or independent outcome verification. These are research boundaries, not findings of a defect.</p>
        </div>}
        <TeachingTransition learned={narration[index+1][1]} next={narration[index+1][2]} />
      </article>)}
    </section>

    <section className="epShell epClosing">
      <p className="epEyebrow">REFERENCE AND ATTRIBUTION</p>
      <h2>Independent educational presentation. Not independent certification.</h2>
      <p>Research architecture and the marks ExecutionProof™, ProofRecord™ and Proof Before Power™ are attributed to Remnant Fieldworks Inc. This TA-14 examination uses public descriptions, selected author-reported results and educational illustrations. The original signed ProofRecord example was not retrieved; AAR is a separate project; and private examination findings are expressly excluded.</p>
      <p>Technical reference: <a href={file(pdf)} target="_blank" rel="noopener noreferrer">TA14-EP-001 v0.4 · 30 November 2026 (PDF)</a>. See its final page for source locators, unresolved attribution and publication-approval conditions.</p>
      <div className="epFinalHold">RELEASE STATUS: HOLD · EXPLICIT WRITTEN OWNER APPROVAL REQUIRED</div>
    </section>

    <footer className="epFooter"><div className="epShell"><span>TA-14 AUTHORITY GOVERNANCE INSTITUTION · TECHNICAL EDUCATION</span><span>TA14-EP-001 v0.4 · PRIVATE EDITORIAL APPROVAL CANDIDATE</span></div></footer>
  </main>;
}