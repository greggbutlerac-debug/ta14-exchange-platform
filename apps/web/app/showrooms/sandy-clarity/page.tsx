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
const panel = {padding:24,border:'1px solid #426477',borderRadius:14,margin:'20px 0',background:'#102733',color:'#f1f5f7'};
export default function Page() { return <main style={{maxWidth:1100,margin:'auto',padding:'32px 20px',lineHeight:1.65}}><header><p>TA-14 AUTHORITY GOVERNANCE INSTITUTION · MICHIGAN AMBASSADOR</p><h1>Sandrea (Sandy) West · Michigan</h1><h2>Governed Enterprise Continuity — Protecting Crew, Value and Legacy</h2><p>Published with Sandrea (Sandy) West’s approval. This honorary, voluntary ambassador appointment preserves IKG’s independence and does not establish a commercial partnership or authority to bind TA-14.</p><p><a href="/TA14_MI_Ambassador_Sandrea_West_v0.3_Private_Review%20(1).pdf">Read the ten-page approved companion PDF (v0.3)</a></p><p>Eight guided exhibits. Read the introduction, explore the visual, listen to Samantha and review the lesson before moving forward.</p></header>{exhibits.map(([file,title,preview,narration,lesson],i)=><section key={file} style={{margin:'48px 0'}}><div style={panel}><p>EXHIBIT {String(i+1).padStart(2,'0')} / 08 · WHAT WE ARE ABOUT TO LEARN</p><h2>{title}</h2><p>{preview}</p></div><img src={'/'+encodeURIComponent(file)} alt={title+' — illustrative exhibit'} style={{width:'100%',height:'auto',borderRadius:12,display:'block'}}/><p>Illustrative educational material.</p><Samantha text={'Exhibit '+(i+1)+'. '+title+'. '+narration+' What we just learned: '+lesson}/><p>{narration}</p><div style={panel}><h3>What we just learned</h3><p>{lesson}</p>{i<exhibits.length-1?<><h3>Coming next</h3><p>{exhibits[i+1][1]}</p></>:<><h3>Next: Independent review challenge</h3><p>Apply evidence, authority and standing to hypothetical decisions.</p></>}</div></section>)}<section style={panel}><h2>Connect with Sandrea (Sandy) West</h2><p>Sandy Clarity · Founder, The Infinite Knowledge Group · Governed Enterprise Continuity (GEC)</p><p><a style={{color:'#8ee5ff'}} href="https://infinite-knowledge-group.lovable.app/" target="_blank" rel="noopener noreferrer">The Infinite Knowledge Group — website</a></p><p><a style={{color:'#8ee5ff'}} href="https://www.linkedin.com/in/sandrea-w-b9925a2a7" target="_blank" rel="noopener noreferrer">Sandrea (Sandy) West — LinkedIn</a></p><p><a style={{color:'#8ee5ff'}} href="https://buy.stripe.com/7sY5kCbbr6oE6AMdQwcfK09" target="_blank" rel="noopener noreferrer">$150 48-Hour Exit Readiness Diagnostic — independent paid service (external checkout)</a></p><p>External resources are independently operated. TA-14 does not sell, administer or endorse this independent service.</p></section><footer>Publication approved by Sandrea (Sandy) West.</footer></main>; }
