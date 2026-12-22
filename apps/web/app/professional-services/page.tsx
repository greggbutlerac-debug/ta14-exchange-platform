import Link from 'next/link';
import type { Metadata } from 'next';
import { offers } from './offers';
import { InquiryForm } from './inquiry-form';
import { inquiryHref } from './inquiry-model';
import { inquiryConfig, inquiryEnabled } from './inquiry-delivery';
import styles from './showroom.module.css';

export const metadata: Metadata = {
  title: 'Professional Services | AI Execution Authority & Building Automation Governance',
  description: 'Request custom technical showrooms, independent AI execution authority and building automation reviews, environmental integrity examinations, private education and technical integration. Written paid scopes from $750.',
  alternates: { canonical: '/professional-services' },
  openGraph: { title: 'TA-14 Professional Services', description: 'Defined engagements. Clear boundaries. Evidence-led findings.', url: '/professional-services', type: 'website' },
};

const base = '/professional-services/';
const pdf = base + 'ta14-professional-engagement-guide.pdf';
const pathways = [
  ['Custom technical showroom', 'Explain complex systems through visual exhibits.', 'Individually quoted', 'showrooms'],
  ['AI execution governance', 'Examine whether one proposed action may proceed.', '$1,500', 'ai'],
  ['Building automation', 'Assess a defined monitoring-to-action pathway.', 'From $1,500', 'building'],
  ['Environmental integrity', 'Examine evidence, continuity and proof boundaries.', 'Individually quoted', 'governance'],
  ['Institutional education', 'Develop a private, subject-specific teaching experience.', 'From $750', 'teaching'],
  ['Technical integration', 'Discuss execution boundaries and interoperability.', 'Individually quoted', 'governance'],
];

function Art({ name, alt }: { name: string; alt: string }) {
  return <img className={styles.art} src={base + name + '.webp'} alt={alt} width={1672} height={name === 'process' ? 527 : 941} loading="lazy" decoding="async" />;
}

export default function ProfessionalServicesPage() {
  return <main className={styles.page}>
    <div className={styles.shell}>
      <header className={styles.header}>
        <Link href="/">TA-14 AUTHORITY GOVERNANCE INSTITUTION</Link>
        <Link href="/start">Explore the Exchange →</Link>
      </header>
      <section className={styles.hero} aria-labelledby="welcome-title">
        <div className={styles.heroText}>
          <p className={styles.eyebrow}>PROFESSIONAL SERVICES</p>
          <h1 id="welcome-title">What can we build together?</h1>
          <p>Bring us a technical idea, a teaching challenge, or a consequential decision that needs independent examination.</p>
          <p className={styles.statement}>Defined engagements. Clear boundaries. Evidence-led findings.</p>
          <div className={styles.actions}><a className={styles.primary} href="#inquiry">Request a written scope</a><a className={styles.secondary} href={pdf} download>Download the engagement guide (PDF)</a></div>
        </div>
        <img src={base + 'welcome.webp'} className={styles.heroArt} alt="TA-14 professional engagement showroom entrance" width={1672} height={941} fetchPriority="high" />
      </section>
      <nav className={styles.navigation} aria-label="Professional services sections">
        <a href="#pathways">Services</a><a href="#showrooms">Showrooms</a><a href="#governance">Governance</a><a href="#deliverables">Deliverables</a><a href="#process">Process</a><a href="#pricing">Pricing</a><a href="#inquiry">Get started</a>
      </nav>
      <section id="pathways" className={styles.section}>
        <div className={styles.sectionIntro}><div><p className={styles.eyebrow}>CHOOSE YOUR OBJECTIVE</p><h2>Start with what you need.</h2><p>Choose an engagement pathway or describe your situation. We will confirm fit and boundaries in writing.</p></div><Art name="objectives" alt="Professional engagement objectives and paths" /></div>
        <div className={styles.cards}>{pathways.map(([title, description, price, target]) => <a key={title} href={'#' + target} className={styles.card}><h3>{title}</h3><p>{description}</p><strong>{price}</strong><span>Explore pathway →</span></a>)}</div>
      </section>
      <section id="showrooms" className={styles.section}>
        <div className={styles.split}><Art name="showrooms" alt="Immersive technical education showroom" /><div><p className={styles.eyebrow}>CUSTOM DIGITAL SHOWROOMS</p><h2>Your expertise. Brought to life.</h2><p>Make complex technical ideas understandable and examinable through a custom visual teaching experience.</p><ul><li>Start with agreed technical material, diagrams and audience needs.</li><li>Build an exhibit sequence, illustrations and optional interactive scenarios.</li><li>Review technical boundaries, corrections, access and delivery format.</li></ul><p>Custom showrooms are individually scoped. No predetermined findings or implied certification.</p><a className={styles.primary} href={inquiryHref('showrooms')}>Discuss a custom showroom →</a></div></div>
      </section>
      <section id="governance" className={styles.section}>
        <div className={styles.split}><div><p className={styles.eyebrow}>CONSEQUENCE GOVERNANCE</p><h2>Capability is not authority.</h2><p>Examine the boundary between an intelligent recommendation and a permitted action.</p><ol><li>Identify the proposed action, affected system and evidence.</li><li>Examine Admissible Evidence, Applicable Authority and Established Standing.</li><li>Define the execution boundary and examine independently observed outcomes separately.</li></ol><p>Environmental integrity and integration engagements are individually scoped.</p><div className={styles.actions}><a className={styles.secondary} href={inquiryHref('environmental')}>Request environmental examination →</a><a className={styles.secondary} href={inquiryHref('integration')}>Discuss technical integration →</a></div></div><Art name="governance" alt="Governance architecture from evidence to execution and outcome" /></div>
        <div className={styles.note}><h3>Example: a building automation action</h3><p>A controller proposes a ventilation adjustment. Examine evidence quality, baseline conditions and authority. If required evidence is missing, the review can return HOLD. If separately authorized and executed, compare observed results with the defined outcome window. This illustrative example establishes no claim of actual execution or occupant protection.</p></div>
      </section>
      <section id="deliverables" className={styles.section}>
        <div className={styles.split}><Art name="deliverables" alt="Documentation and digital professional deliverables" /><div><p className={styles.eyebrow}>DELIVERABLES</p><h2>More than a presentation.</h2><ul><li><strong>Technical documentation:</strong> written examination, prospectus or illustrated teaching document.</li><li><strong>Digital experiences:</strong> showroom, exhibit series or demonstration scenario.</li><li><strong>Optional media:</strong> narration, interactive learning activities or evidence record examples.</li></ul><p>Each deliverable is included only when specified in the written scope.</p></div></div>
      </section>
      <section id="process" className={styles.section}>
        <p className={styles.eyebrow}>THE ENGAGEMENT PROCESS</p><h2>From your idea to reality.</h2><Art name="process" alt="Five-step professional engagement process" />
        <ol className={styles.steps}>{[['Inquiry','Describe the need.'],['Scope','Agree on terms.'],['Develop','Build or examine.'],['Review','Check and correct.'],['Deliver','Receive the agreed work.']].map(([name,desc]) => <li key={name}><strong>{name}</strong><span>{desc}</span></li>)}</ol>
        <p>Work begins only after written agreement on scope, delivery and payment arrangements.</p>
      </section>
      <section id="pricing" className={styles.section}>
        <p className={styles.eyebrow}>DEFINED PROFESSIONAL OFFERS</p><h2>Clear starting prices. Written scope.</h2><p>Advertised entry scopes are not automatic charges; final fees are confirmed in writing.</p>
        <div className={styles.cards}>{offers.map(offer => <article key={offer.id} id={offer.id} className={styles.card}>
          <p className={styles.eyebrow}>{offer.tag}</p><h3>{offer.name}</h3><strong className={styles.price}>{offer.price}</strong><p>{offer.description}</p><h4>Proposed scope</h4><ul>{offer.scope.map(item => <li key={item}>{item}</li>)}</ul><p><strong>Boundary:</strong> {offer.exclusions}</p>
          <a href={inquiryHref(offer.id)} className={styles.primary}>Request a written scope →</a>
        </article>)}</div>
        <div className={styles.note}><h3>What a review can establish</h3><p>Evidence admissibility, applicable authority and standing, a bounded ALLOW / HOLD / DENY / ESCALATE determination, findings and unresolved conditions. A review is not a legal opinion, compliance guarantee, certification, penetration test or grant of operational authority. Field inspection, licensed professionals and jurisdictional approvals remain separate. Payment never purchases a favorable result.</p></div>
      </section>
      <section id="inquiry" className={styles.section}>
        <div className={styles.split}><div><Art name="get-started" alt="Welcoming professional engagement station" /><p className={styles.eyebrow}>START A CONVERSATION</p><h2>Let’s get started.</h2><p>Tell us about your organization, proposed action or subject. We’ll confirm fit, boundaries, deliverables, pricing and payment terms before work begins.</p><a className={styles.secondary} href={pdf} download>Download the complete 10-page guide (PDF)</a></div><InquiryForm directEnabled={inquiryEnabled(inquiryConfig())} /></div>
      </section>
      <footer className={styles.footer}><h2>Explore related pathways</h2><div className={styles.related}>
        <Link href="/ai-governance/ai-agent-executed-without-authority">AI agent executed without authority</Link><Link href="/ai-governance/prove-ai-agent-action-was-authorized">Proving AI action authorization</Link><Link href="/ai-governance/ai-agent-audit-trail">AI agent audit trails</Link><Link href="/eu-ai-act/commercial">EU AI Act readiness</Link><Link href="/commercial">Commercial examinations</Link><Link href="/work-with-ta14">Advisory and institutional pilots</Link><Link href="/transparent-air">Transparent Air HVAC field services</Link><Link href="/pricing">Entry examination and institutional pricing</Link>
      </div></footer>
    </div>
  </main>;
}
