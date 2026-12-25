import type { Metadata } from 'next';
import Samantha from '../evidence-governed-hvac/Samantha';
export const metadata: Metadata = { title: 'Sandrea (Sandy) West | Michigan | TA-14 Michigan Ambassador', robots: { index: true, follow: true } };
const exhibits = [
  [
    "Stewardship Beyond the Founder.png",
    "Meet Sandrea (Sandy) West",
    "Meet Sandy and distinguish her independent professional identity from the honorary ambassador role.",
    "Sandrea (Sandy) West is the founder of The Infinite Knowledge Group. She describes her approach as Governed Enterprise Continuity (GEC): helping HVAC and plumbing owners move from profitable but founder-dependent operations toward transferable enterprises. The honorary ambassador relationship does not transfer authority to bind TA-14.",
    "Professional identity, institutional standing and authority are separate."
  ],
  [
    "Michigan_ A Legacy of Enterprise.png",
    "Michigan: A Legacy of Enterprise",
    "Explore why Michigan’s industrial heritage provides a setting for enterprise stewardship.",
    "Michigan’s manufacturing heritage provides a backdrop for transferring skills, responsibilities and operational knowledge across generations. The regional designation does not imply a government appointment or exclusive territory.",
    "Regional identity can connect professionals without creating governmental or exclusive authority."
  ],
  [
    "The Infinite Knowledge Group Michigan Ambassador.png",
    "The Infinite Knowledge Group",
    "Understand the boundary between IKG and TA-14.",
    "IKG remains an independent business. Its stated approach emphasizes diagnosing founder dependency before prescribing changes to operations. Its methods, intellectual property, services and client relationships remain its own. This introduction does not create a joint commercial offering.",
    "Collaboration does not require surrendering intellectual property or professional independence."
  ],
  [
    "Stewardship and Business Succession.png",
    "Stewardship and Business Succession",
    "Consider what must survive a change in ownership.",
    "Succession is more than a transaction. Responsibilities, operational knowledge and customer service must continue when founders leave daily operations. IKG and TA-14 address distinct disciplines; neither a valuation nor a successful transition is guaranteed.",
    "Ownership transfer and operational continuity are different questions."
  ],
  [
    "Preserving Institutional Knowledge.png",
    "Preserving Institutional Knowledge",
    "Examine how records can make knowledge transferable.",
    "Records allow decisions and technical knowledge to be examined beyond the person who created them. TA-14 distinguishes evidence, authority and standing at execution, and distinguishes a recorded decision from verification of the resulting outcome.",
    "Preserved knowledge supports continuity; records of decisions alone do not prove outcomes."
  ],
  [
    "HVAC and Plumbing Exit Readiness Exhibit.png",
    "HVAC and Plumbing Exit Readiness",
    "Apply stewardship principles to technical service enterprises.",
    "Pricing, dispatch, technical approvals and payroll can depend on a founder. Documented service practices, delegated responsibilities and accessible operational knowledge can help successors understand how a service business functions. IKG addresses succession readiness for owners preparing for transition. No joint pilot, certification or demonstrated commercial outcome is claimed.",
    "Technical service continuity depends on transferable operational knowledge and clear responsibilities."
  ],
  [
    "Michigan Ambassador_ Succession Readiness.png",
    "Independent Succession Readiness Services",
    "Distinguish independent assessment services from institutional governance.",
    "Sandy describes her independent 48-Hour Exit Readiness Diagnostic as a paid assessment using eleven questions and a one-page report intended to identify founder dependency and priorities for improvement. Delivery and service terms are provider-stated, not independently verified by TA-14. It is not a formal valuation or tax opinion. IKG retains responsibility for its methods and clients; TA-14 does not sell or co-provide these services.",
    "An independent assessment is not an institutional endorsement or a guarantee."
  ],
  [
    "Michigan and Global Governance Community.png",
    "Michigan and the Global Governance Community",
    "Explore voluntary participation without transferred authority.",
    "Independent professionals can contribute to a shared educational conversation while retaining their identity. The honorary relationship is voluntary, with no mandatory time or financial obligations. Official commitments require prior authorization; any paid engagement would be separately agreed.",
    "Shared learning can coexist with independent standing and explicit authority boundaries."
  ]
];
export default function Page() {
  return (
    <main className="sandy-showroom">
      <style>{`
        .sandy-showroom {
          background: #050c18;
          color: #edf1f8;
          min-height: 100vh;
          line-height: 1.8;
        }
        .sandy-nav {
          padding: 20px 4%;
          font-size: 12px;
          letter-spacing: 2px;
          color: #e4c17b;
        }
        .sandy-artwork {
          display: block;
          width: 100%;
          height: auto;
        }
        .sandy-copy {
          max-width: 1050px;
          margin: auto;
          padding: 40px 6% 60px;
        }
        .sandy-copy h1,
        .sandy-copy h2,
        .sandy-copy h3 {
          color: #f4d698;
        }
        .sandy-copy h1 {
          font-size: clamp(30px,4vw,48px);
        }
        .sandy-copy h2 {
          font-size: clamp(25px,3vw,38px);
        }
        .sandy-copy p {
          font-size: 17px;
          color: #d4deeb;
        }
        .sandy-label {
          color: #d4af69;
          font-size: 12px;
          letter-spacing: 2px;
        }
        .sandy-lesson {
          border-top: 1px solid #92764a;
          margin-top: 30px;
          padding-top: 20px;
        }
        .sandy-showroom a {
          color: #f4d698;
          overflow-wrap: anywhere;
        }
        .sandy-exhibit {
          border-bottom: 1px solid #403a30;
        }
      `}</style>

      <nav className="sandy-nav">
        <a href="/ambassadors">
          INTERNATIONAL AMBASSADOR HALL
        </a>
        <span> / MICHIGAN</span>
      </nav>

      {exhibits.map(([file,title,preview,narration,lesson],i)=>(
        <article key={file} className="sandy-exhibit">
          <img
            className="sandy-artwork"
            src={'/'+encodeURIComponent(file)}
            alt={title+' - illustrative exhibit'}
            loading={i===0?'eager':'lazy'}
          />

          <div className="sandy-copy">

            {i===0 && (
              <header>
                <div className="sandy-label">
                  TA-14 AUTHORITY GOVERNANCE INSTITUTION
                </div>
                <h1>Sandrea (Sandy) West</h1>
                <h2>Michigan Ambassador</h2>
                <h3>Governed Enterprise Continuity — Protecting Crew, Value and Legacy</h3>
                <p>Published with Sandrea (Sandy) West’s approval. This honorary, voluntary ambassador appointment preserves IKG’s independence and does not establish a commercial partnership or authority to bind TA-14.</p>
                <p>
                  <a href="/TA14_MI_Ambassador_Sandrea_West_v0.3_Private_Review%20(1).pdf">
                    Read the ten-page approved companion PDF (v0.3)
                  </a>
                </p>
              </header>
            )}

            <div className="sandy-label">
              EXHIBIT {String(i+1).padStart(2,'0')} / 08
            </div>

            <h2>{title}</h2>
            <p>{preview}</p>

            <Samantha text={'Exhibit '+(i+1)+'. '+title+'. '+narration+' What we just learned: '+lesson}/>

            <p>{narration}</p>

            <div className="sandy-lesson">
              <h3>What we just learned</h3>
              <p>{lesson}</p>
              {i<exhibits.length-1 && (
                <>
                  <h3>Coming next</h3>
                  <p>{exhibits[i+1][1]}</p>
                </>
              )}
              <small>Illustrative educational material.</small>
            </div>
          </div>
        </article>
      ))}

      <section className="sandy-copy">
        <h2>Connect with Sandrea (Sandy) West</h2>
        <p>Sandy Clarity · Founder, The Infinite Knowledge Group · Governed Enterprise Continuity (GEC)</p>

        <p><a href="https://infinite-knowledge-group.lovable.app/" target="_blank" rel="noopener noreferrer">The Infinite Knowledge Group — website</a></p>

        <p><a href="https://www.linkedin.com/in/sandrea-w-b9925a2a7" target="_blank" rel="noopener noreferrer">Sandrea (Sandy) West — LinkedIn</a></p>

        <p><a href="https://buy.stripe.com/7sY5kCbbr6oE6AMdQwcfK09" target="_blank" rel="noopener noreferrer">$150 48-Hour Exit Readiness Diagnostic — independent paid service (external checkout)</a></p>

        <p>External resources are independently operated. TA-14 does not sell, administer or endorse this independent service.</p>

        <footer>
          <p>Publication approved by Sandrea (Sandy) West.</p>
          <a href="/ambassadors">Return to International Ambassador Hall</a>
        </footer>
      </section>
    </main>
  );
}
