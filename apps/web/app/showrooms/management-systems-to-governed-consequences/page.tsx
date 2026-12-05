'use client';

import {useState} from 'react';
import SamanthaNarration from '../../components/SamanthaNarration';

const base='/showrooms/management-systems-to-governed-consequences';

const lessons=[
{
title:'The Management System Foundation',
next:'How institutional obligations become operational requirements.',
learned:'Management systems establish obligations, but do not automatically authorize individual actions.',
script:'Welcome to the TA-14 Authority Governance Institution. Management systems establish organizational responsibilities, objectives and controls. Consequence governance examines whether a specific proposed action may become real under current conditions.'
},
{
title:'Seven Management Disciplines',
next:'How different management disciplines intersect.',
learned:'Quality, environment, occupational safety, energy, assets, information security and AI management can impose simultaneous obligations.',
script:'An autonomous system may operate across seven management disciplines. Improving one objective does not automatically justify violating another. Applicable obligations must be examined together.'
},
{
title:'The Harmonized Structure',
next:'How harmonized management requirements can inform execution governance.',
learned:'A common management structure supports integration without independently granting execution authority.',
script:'The harmonized structure provides a common foundation for management system standards. TA-14 proposes a complementary execution governance architecture. This is not an ISO conformity determination or certification.'
},
{
title:'From Obligations to Authority',
next:'How obligations become enforceable execution conditions.',
learned:'Admissible evidence, applicable authority and established standing must be evaluated at the execution boundary.',
script:'A policy is not automatically an execution permission. AuthorityGate examines the proposed action against admissible evidence, applicable authority and established standing. The resulting disposition may be allow, hold, deny or escalate.'
},
{
title:'The Governed Execution Boundary',
next:'How competing obligations affect autonomous building operations.',
learned:'Missing evidence, established prohibitions and incompatible obligations require different responses.',
script:'Consider an autonomous building changing outdoor airflow. Missing occupancy evidence may require hold. An established prohibition may require deny. Conflicting mandatory obligations may require escalation. An allow determination remains bounded by its established conditions.'
},
{
title:'Continuous Consequence Governance',
next:'Why authority must remain valid as consequences accumulate.',
learned:'Permission to begin does not establish unlimited permission to continue.',
script:'Continuous operations create consequences over time. Governance must account for accumulated exposure, uncertainty, remaining authority and safe transition requirements. Previous permission cannot automatically authorize subsequent execution.'
},
{
title:'Independent Verification and Accountability',
next:'How observed outcomes inform the next right to act.',
learned:'Authorization, actual execution and independently verified outcomes are distinct records.',
script:'Reality of Execution Records preserve the distinction between a proposed action, its governance determination, actual execution and independently observed consequences. Unresolved obligations survive into subsequent governance decisions. This is the foundation of recursive consequence governance.'
}
];

export default function Showroom(){
 const [index,setIndex]=useState(0);
 const lesson=lessons[index];

 function navigate(n:number){
   if(n<0||n>=lessons.length)return;
   if('speechSynthesis' in window)window.speechSynthesis.cancel();
   setIndex(n);
 }

 return (
 <main style={{background:'#07121f',color:'#eef4fa',minHeight:'100vh',padding:'32px 20px'}}>
 <div style={{maxWidth:1400,margin:'auto'}}>
 <a href="/governance-library/management-systems" style={{color:'#d9b86c'}}>← Governance Library</a>

 <header style={{padding:'50px 0'}}>
 <p style={{color:'#d9b86c',letterSpacing:3}}>TA-14 AUTHORITY GOVERNANCE INSTITUTION</p>
 <h1 style={{fontSize:'clamp(36px,6vw,76px)',lineHeight:1.08}}>
 From Management Systems to Governed Consequences
 </h1>
 <p style={{fontSize:22,color:'#b7c9dc'}}>From organizational obligations to the governed right to act.</p>
 <p>TA14-ISO-HS-001 · Public Educational Showroom</p>
 <a href={`${base}/TA14-ISO-HS-001_v1.2_Public_Educational_Edition.pdf`} style={{color:'#d9b86c'}}>Read the research monograph →</a>
 </header>

 <nav aria-label="Exhibits" style={{display:'flex',gap:10,flexWrap:'wrap',marginBottom:24}}>
 {lessons.map((l,i)=>
 <button key={i} onClick={()=>navigate(i)}
 aria-current={index===i?'step':undefined}
 style={{padding:'12px 18px',border:'1px solid #d9b86c',borderRadius:6,background:index===i?'#d9b86c':'#102438',color:index===i?'#07121f':'white',cursor:'pointer'}}>
 {String(i+1).padStart(2,'0')}
 </button>)}
 </nav>

 <section>
 <p style={{color:'#d9b86c'}}>EXHIBIT {index+1} / 7</p>
 <h2 style={{fontSize:36}}>{lesson.title}</h2>
 <div style={{background:'#102438',padding:22,borderRadius:12,marginBottom:24}}>
 <strong>What we are about to learn</strong>
 <p>{lesson.next}</p>
 </div>

 <img src={`${base}/exhibit-${index+1}.png`}
 alt={lesson.title}
 style={{width:'100%',height:'auto',borderRadius:12}}/>

 <div style={{padding:'24px 0'}}>
 <SamanthaNarration key={index}
 lessons={lessons} lessonIndex={index}
 script={lesson.script}/>
 <details style={{marginTop:18}}>
 <summary>Narration transcript</summary>
 <p>{lesson.script}</p>
 </details>
 </div>

 <div style={{background:'#102438',padding:22,borderRadius:12}}>
 <strong>What we just learned</strong>
 <p>{lesson.learned}</p>
 </div>

 <div style={{display:'flex',justifyContent:'space-between',marginTop:28}}>
 <button disabled={index===0} onClick={()=>navigate(index-1)}>← Previous exhibit</button>
 <button disabled={index===6} onClick={()=>navigate(index+1)}>Next exhibit →</button>
 </div>
 </section>

 <footer style={{marginTop:60,borderTop:'1px solid #53677b',paddingTop:24,color:'#b7c9dc'}}>
 <h3>Research and institutional boundaries</h3>
 <p>This showroom presents a proposed educational architecture. It does not establish ISO endorsement, certification, conformity or production readiness. Illustrative scenarios are not verified operational outcomes.</p>
 <p>No admissible evidence. No admissible execution.</p>
 <a href="/governance-library/management-systems" style={{color:'#d9b86c'}}>Explore the Management Systems Governance Library →</a>
 </footer>
 </div>
 </main>
 );
}
