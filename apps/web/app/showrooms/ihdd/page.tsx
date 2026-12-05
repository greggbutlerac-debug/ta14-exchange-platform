import type { Metadata } from 'next';
import Link from 'next/link';
import Samantha from '../evidence-governed-hvac/Samantha';

export const metadata: Metadata = {
  title: 'Independent HVAC Diagnostic Determination | TA-14',
  description: 'TA14-IHDD-001 v1.1: proposed independent HVAC technical examination, evidence governance, free Academy learning and bounded enterprise pilots.',
};

const pdf = '/TA14-IHDD-001_v1.1_Enterprise_Presentation_Corrected.pdf';
const hero = '/'+encodeURIComponent('Independent HVAC Diagnostic Command Center (1).png');

type Exhibit = {title:string; image:string; before:string; body:string; learned:string; caution?:string};
const exhibits: Exhibit[] = [
  {
    title:'The HVAC Diagnostic Challenge',
    image:'HVAC Diagnostic Challenge_ Industry Problem (1).png',
    before:'Why technically difficult calls create uncertainty, repeated escalation and dependence on a few experienced people.',
    body:'Incomplete service evidence makes difficult diagnoses hard to reconstruct. A structured independent examination can identify unsupported conclusions and missing information. Reduced callbacks and avoided equipment replacements are pilot objectives to measure, not promised outcomes.',
    learned:'Independent review begins with consistent, attributable evidence rather than confidence alone.'
  },
  {
    title:'From Founder Dependency to Institutional Capability',
    image:'Founder Dependency_ HVAC Knowledge Risk (1).png',
    before:'How an owner\'s practical knowledge can become a transferable, reviewable technical process.',
    body:'Capture equipment identity, conditions and field measurements. Examine the available evidence against competing explanations. Preserve reviewer identity, findings, uncertainty and corrections. Measure continuity through evidence completeness and reconstructable case histories, not escalation counts alone.',
    learned:'A business becomes more resilient when technical reasoning can be inspected beyond one individual.'
  },
  {
    title:'TA-14 Academy — Education and Development',
    image:'TA-14 Academy_ HVAC Technician Development (1).png',
    before:'How free learning complements independent technical review without creating a licensing or competency claim.',
    body:'TA-14 Academy provides free learning resources. Technicians can study evidence requirements, practice structured observation and use examination feedback to identify learning needs. Employers remain responsible for qualification, licensing and safe field activities. Academy participation does not establish field competence.',
    learned:'Education develops capability; accountable examination tests whether a specific finding is supported.'
  },
  {
    title:'Establish the Evidence Collection Baseline',
    image:'TA-14 Evidence Collection Baseline (1).png',
    before:'Why the operating context and measurement record must be established before a proposed diagnosis.',
    body:'The draft intake groups steps 01–04 as context, 05–09 as observations and 10–14 as preservation and review. Record equipment configuration, symptoms, operating conditions, applicable measurements, instrument identity and uncertainty. These groupings are proposed intake categories, not the canonical TA-14 14-step protocol. Only appropriately qualified personnel collect measurements.',
    learned:'Evidence completeness and provenance are prerequisites to defensible review.',
    caution:'The illustrated 14-step groupings are draft intake categories, not a reproduction of the canonical 14-step protocol.'
  },
  {
    title:'Independent Diagnostic Determination',
    image:'TA-14 Independent Technical Finding (1).png',
    before:'What an independent reviewer can and cannot conclude from a submitted case.',
    body:'Each case identifies its submitter, equipment, scope, permissions and evidence sources. The reviewer examines relevance, consistency, alternative explanations and limits of remote examination, then records a supported, conditional or insufficient-evidence disposition. Referral compensation must never depend on approving a diagnosis, equipment sale or repair.',
    learned:'An insufficient-evidence finding is a legitimate determination, not a reason to invent certainty.'
  },
  {
    title:'Governed Technical Execution',
    image:'Governed Technical Execution Exhibit (1).png',
    before:'Why even a supported diagnosis does not automatically authorize an intervention.',
    body:'TA-14 Admissible Execution Architecture distinguishes Admissible Evidence, Applicable Authority and Established Standing at the execution boundary. The proposed governance decisions are ALLOW, HOLD, DENY and ESCALATE. Customer authorization, on-site qualification and safety rules remain necessary. The illustrated AuthorityGate interface is conceptual; automated enforcement is not assumed installed in a customer system.',
    learned:'Technical confidence and permission to perform work remain separate.',
    caution:'Conceptual AuthorityGate illustration only; no customer installation or production enforcement is claimed.'
  },
  {
    title:'Verify the Result, Not Just the Repair',
    image:'Exhibit 08_ Verify Measurable HVAC Performance (1).png',
    before:'How baseline and post-intervention evidence support a reviewable assessment of the outcome.',
    body:'Preserve pre-work conditions, measure after authorized work under comparable documented conditions, and independently assess remaining uncertainty. An invoice or completed work order does not prove performance. Cases without conclusive verification must preserve that limitation and any remaining obligations.',
    learned:'A recorded intervention and a verified outcome are different things.',
    caution:'The artwork\'s CO2 readings (1,240 ppm and 620 ppm) and “verified improvement” display are hypothetical illustrations, not customer measurements, validated repair results or a claim of acceptable indoor air quality.'
  },
  {
    title:'An Enterprise Pilot — From Concept to Examination',
    image:'TA-14 Enterprise Governance Ecosystem (1).png',
    before:'How HVAC companies can examine this model through a bounded pilot rather than broad promises.',
    body:'Agree the equipment and case scope, authorized reviewers, accepted evidence, service boundaries, response expectations, record stewardship and escalation rules. Evaluate intake completeness, turnaround, reviewer agreement where feasible and customer-reported usefulness. Independent introducers may operate under separate written commercial terms; honorary ambassador status does not grant agency authority or automatic compensation.',
    learned:'Commercial scale must follow demonstrated technical and operational evidence, not precede it.',
    caution:'Global expansion, benefits and depicted facilities are prospective concepts, not demonstrated customers, adoption, measured savings or validated outcomes.'
  }
];

const panel = {background:'linear-gradient(130deg,#0d2535,#0a1826)',border:'1px solid #355368',borderRadius:16,padding:'22px 26px'} as const;
const linkStyle = {color:'#f8d88a',textDecoration:'underline',textUnderlineOffset:4} as const;
export default function Page() {
  return <main style={{minHeight:'100vh',background:'radial-gradient(circle at 50% 0,#142c42 0,#06111e 54%)',color:'#edf5fa',lineHeight:1.65,padding:'24px 18px 90px'}}>
    <div style={{maxWidth:1140,margin:'0 auto'}}>
      <nav style={{display:'flex',justifyContent:'space-between',gap:12,flexWrap:'wrap'}}>
        <Link href='/showrooms' style={linkStyle}>← Showroom Library</Link>
        <Link href='/academy' style={linkStyle}>TA-14 Academy</Link>
      </nav>
      <header style={{padding:'48px 0 25px',textAlign:'center'}}>
        <p style={{color:'#dfbf73',letterSpacing:'.15em',fontSize:12,fontWeight:800}}>TA-14 AUTHORITY GOVERNANCE INSTITUTION · TA14-IHDD-001 · v1.1</p>
        <h1 style={{fontSize:'clamp(34px,5.5vw,70px)',lineHeight:1.09,margin:'12px auto',maxWidth:1050}}>Independent HVAC<br/>Diagnostic Determination</h1>
        <p style={{fontSize:'clamp(17px,2.5vw,25px)',color:'#b9d4e5',margin:'15px 0'}}>Technical intelligence without founder dependency.</p>
        <p>Enterprise technical support · free technician education · independent evidence examination</p>
        <a href={pdf} style={{...linkStyle,display:'inline-block',border:'1px solid #b8944b',padding:'12px 19px',borderRadius:10,marginTop:12}}>Read the 21-page enterprise presentation PDF (v1.1)</a>
      </header>
      <img src={hero} alt='Conceptual Independent HVAC Diagnostic Determination technical intelligence center' style={{width:'100%',height:'auto',display:'block',borderRadius:17,border:'1px solid #30597a'}}/>
      <p style={{fontSize:13,color:'#b9ccd9',margin:'15px 0 32px'}}>Conceptual artwork throughout. Not a depiction of actual facilities, customers, installed software, field tests or validated outcomes. This is a commercial concept and invitation to scope a pilot, not certification or a promise of service availability.</p>
      <section style={{...panel,marginBottom:36}}>
        <h2 style={{fontSize:29,margin:'0 0 8px'}}>The opportunity for HVAC enterprises</h2>
        <p>When a technician reaches uncertainty, a business needs a reviewable path to independent technical examination without relying exclusively on its founder or most experienced employee. TA-14 proposes to connect structured case evidence, qualified technical review, free Academy learning and documented outcome verification. Benefits must be measured in a bounded pilot rather than presumed.</p>
        <p><strong>Explore</strong> the Academy → <strong>Define</strong> a pilot → <strong>Examine</strong> authorized cases → <strong>Evaluate</strong> outcomes.</p>
        <p><Link href='/academy' style={linkStyle}>Explore free TA-14 Academy learning</Link></p>
      </section>
      <nav aria-label='Jump to exhibits' style={{display:'flex',flexWrap:'wrap',gap:10,marginBottom:42}}>
        {exhibits.map((e,i)=><a key={e.title} href={'#exhibit-'+(i+1)} style={{color:'#f3d38b',background:'#10273a',border:'1px solid #395975',borderRadius:9,padding:'9px 12px',fontSize:13}}>{String(i+1).padStart(2,'0')} · {e.title}</a>)}
      </nav>
      {exhibits.map((e,i)=><section key={e.title} id={'exhibit-'+(i+1)} style={{marginBottom:70,scrollMarginTop:25}}>
        <div style={panel}>
          <p style={{fontSize:12,color:'#e5bc6c',letterSpacing:2,fontWeight:800}}>EXHIBIT {String(i+1).padStart(2,'0')} OF 08 · WHAT WE ARE ABOUT TO LEARN</p>
          <h2 style={{fontSize:'clamp(24px,3vw,39px)',lineHeight:1.2,margin:'6px 0 12px'}}>{e.title}</h2>
          <p>{e.before}</p>
        </div>
        <img loading='lazy' src={'/'+encodeURIComponent(e.image)} alt={e.title+' — conceptual TA-14 exhibit'} style={{display:'block',width:'100%',height:'auto',borderRadius:15,marginTop:20,border:'1px solid #2f4e67'}}/>
        <p style={{color:'#b4c6d5',fontSize:13}}>Illustrative educational artwork. {e.caution??'No represented customer outcome or operational deployment.'}</p>
        <p style={{fontSize:18,maxWidth:1010,margin:'22px 0'}}>{e.body}</p>
        <Samantha text={'Exhibit '+(i+1)+'. '+e.title+'. What we are about to learn. '+e.before+' '+e.body+' '+(e.caution??'')+' What we just learned. '+e.learned}/>
        <div style={{...panel,marginTop:20}}>
          <h3 style={{margin:'0 0 6px',color:'#f1d28c'}}>What we just learned</h3><p>{e.learned}</p>
          {i<exhibits.length-1?<><h3 style={{color:'#f1d28c'}}>What we are about to learn next</h3><p>{exhibits[i+1].before}</p><a href={'#exhibit-'+(i+2)} style={linkStyle}>Continue to exhibit {String(i+2).padStart(2,'0')} →</a></>:<a href='#engagement' style={linkStyle}>Continue to enterprise pilot information →</a>}
        </div>
      </section>)}
      <section id='engagement' style={panel}>
        <h2 style={{marginTop:0}}>Explore an enterprise technical examination pilot</h2>
        <p>This proposal is for HVAC business owners, technical leads and independent commercial introducers. A prospective pilot requires agreement on qualified reviewer capacity, jurisdictional licensing, customer permissions, scope, records, liability, pricing, payment, refunds and response expectations <strong>before</strong> any paid case intake.</p>
        <p>Remote technical review does not replace a qualified on-site inspection, local safety response or customer authorization. Commercial referral or resale arrangements, if any, require separate written terms independent of the technical finding. No commercial engagement is established by honorary ambassador status.</p>
        <p><a href={pdf} style={linkStyle}>Read the controlling v1.1 PDF</a> · <Link href='/academy' style={linkStyle}>Free TA-14 Academy</Link> · <Link href='/' style={linkStyle}>TA-14 Exchange</Link></p>
        <p>Greggory Don Butler · Founder · TA-14 Authority Governance Institution</p>
      </section>
      <footer style={{marginTop:40,color:'#a8bdce',fontSize:13}}>TA14-IHDD-001 · Enterprise Presentation Edition v1.1 · December 2026. Proposed service architecture, not certification, field-validated diagnostic accuracy, or guaranteed performance. No automatic execution authority follows from a technical finding.</footer>
    </div>
  </main>;
}
