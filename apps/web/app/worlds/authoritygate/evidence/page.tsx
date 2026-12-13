import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'AuthorityGate | Public evidence and qualification status',
  description: 'Inspect the boundaries of AuthorityGate educational demonstrations, bounded executable examinations, product qualification, and independent review.',
};

const source='https://github.com/greggbutlerac-debug/ta14-exchange-platform/blob/main/';
const sections=[
  {title:'Educational demonstration',status:'EDUCATIONAL · SIMULATION ONLY',description:'The AuthorityGate Laboratory illustrates ALLOW, HOLD, DENY and ESCALATE. It does not invoke the AuthorityGate product, issue credentials, or operate a physical actuator. A successful browser demonstration is not a qualification result.',href:'/worlds/authoritygate/laboratory',label:'Open the educational laboratory'},
  {title:'Executable AFA × EABA challenge',status:'BOUNDED SERVER-SIDE EXAMINATION',description:'A separate public harness (TA14-AFA-EABA-SX-001 v1.2.0) challenges local standing, bypass refusal, and durable protected database effects. The server preserves receipts and compares a separate effect read with replayed results. This is not a live physical deployment or proof of AuthorityGate product qualification.',href:'/afa-eaba-operational-challenge',label:'Inspect and run the bounded challenge'},
  {title:'AuthorityGate software and qualification',status:'CORRECTIVE ACCEPTANCE PENDING',description:'AuthorityGate is a separately developed execution-governance product. Implementation and developer qualification evidence are not presently available for unrestricted public inspection. A driver-interface defect prompted corrective engineering; laboratory acceptance and independent third-party certification are distinct gates. No unrestricted production readiness is represented here.',href:'/worlds/authoritygate/vault',label:'Inspect the technical records entrance'},
  {title:'Operational deployment',status:'NO PUBLIC LIVE PRODUCT GATEWAY REPRESENTED',description:'A real deployment requires a named release, a protected destination and configuration, independent outcome evidence when applicable, and examination of bypass resistance, authority revocation and changed conditions. An educational demonstration or a bounded database examination cannot substitute for those conditions.',href:'/worlds/authoritygate/exchange',label:'Explore supervised integration'},
];

export default function AuthorityGateEvidence(){
  return <main style={{background:'#06121c',color:'#e9eef3',minHeight:'100svh',padding:'clamp(24px,5vw,72px)'}}>
    <div style={{maxWidth:1040,margin:'0 auto'}}>
      <nav aria-label="AuthorityGate evidence navigation" style={{display:'flex',gap:20,flexWrap:'wrap'}}>
        <Link href="/worlds/authoritygate" style={{color:'#ffe8b4'}}>← AuthorityGate entrance</Link>
        <Link href="/showrooms" style={{color:'#ffe8b4'}}>Showroom library</Link>
      </nav>
      <header style={{padding:'48px 0 22px'}}>
        <p style={{color:'#e7c76e',fontWeight:700}}>PUBLIC EVIDENCE INDEX · EDITION 1.0 · 12 DECEMBER 2026</p>
        <h1 style={{fontSize:'clamp(34px,5vw,62px)',lineHeight:1.12,margin:'14px 0'}}>AuthorityGate: evidence and qualification status</h1>
        <p style={{fontSize:19,lineHeight:1.7,maxWidth:850}}>Distinguish what a public visitor can examine today from what requires access to a specific software release, its qualification records and an independently scoped examination.</p>
        <p style={{color:'#e7c76e'}}>This index is a statement of evidence availability, not a product certification or a release acceptance record.</p>
      </header>
      {sections.map(section=><section key={section.title} style={{border:'1px solid #36505e',borderRadius:12,padding:'24px',margin:'18px 0',background:'#0b202d'}}>
        <p style={{color:'#e7c76e',fontSize:12,fontWeight:800}}>{section.status}</p>
        <h2 style={{margin:'8px 0',fontSize:26}}>{section.title}</h2>
        <p style={{lineHeight:1.7}}>{section.description}</p>
        <Link href={section.href} style={{color:'#89dbed',fontWeight:700}}>{section.label} →</Link>
      </section>)}
      <section style={{borderTop:'1px solid #36505e',marginTop:42,paddingTop:24}}>
        <h2>Public implementation references</h2>
        <p>A public reviewer can inspect the bounded challenge's actual server and database source. These are implementation references, not independent certification reports. The links follow the public main branch; a formal examination must bind its evidence to an exact commit and deployment.</p>
        <ul style={{lineHeight:2}}>
          <li><a href={source+'apps/web/app/api/afa-eaba-challenge/route.ts'} style={{color:'#89dbed'}}>Server-side challenge, effect observation and receipts</a></li>
          <li><a href={source+'supabase/migrations/20260920130851_ta14_afa_eaba_challenge_durable_effect_sink.sql'} style={{color:'#89dbed'}}>Database effect gate migration</a></li>
          <li><Link href="/admissible-federation-architecture" style={{color:'#89dbed'}}>AFA architecture — registered RC1</Link></li>
          <li><Link href="/execution-authority-boundary-architecture" style={{color:'#89dbed'}}>EABA architecture — registered RC1</Link></li>
        </ul>
      </section>
      <section style={{border:'1px solid #36505e',borderRadius:12,padding:24,marginTop:36}}>
        <h2>Request an independent technical examination</h2>
        <p style={{lineHeight:1.7}}>Identify the claim, exact release, destination, operating conditions, test procedure, and falsifier to be examined. A version-bound review package should preserve original results, known defects, corrective actions and remaining limitations, and separate developer evidence from independent findings. Access and scope are subject to an agreed review process; this page does not grant access to private repositories or assert that a requested review has been completed.</p>
        <Link href="/connect" style={{color:'#89dbed',fontWeight:700}}>Request a scoped technical review →</Link>
      </section>
    </div>
  </main>;
}
