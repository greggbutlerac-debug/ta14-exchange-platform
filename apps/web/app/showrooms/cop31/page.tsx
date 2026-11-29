'use client';

import Image from 'next/image';
import Link from 'next/link';
import {useEffect, useRef, useState} from 'react';

type Decision = 'ALLOW' | 'HOLD' | 'DENY' | 'ESCALATE';
type Exhibit = {file:string;title:string;kicker:string;description:string;lesson:string;narration:string};
const exhibits:Exhibit[] = [
 {file:'The Global Commitment_ From Pledge to Proof.png',title:'The Global Commitment',kicker:'Commitment is not consequence',description:'International climate commitments establish objectives. Independently examinable records must establish what happened in the environments that people occupy.',lesson:'A commitment, report or expenditure cannot by itself establish environmental protection.',narration:'Exhibit one. The global commitment. Climate commitments are indispensable statements of intent. But a commitment is not a measurement, an implementation activity is not a demonstrated environmental improvement, and a declaration cannot stand in for independent examination of consequences.'},
 {file:'COP31_ Follow the Money.png',title:'Follow the Money',kicker:'Finance to verified result',description:'Trace each funded intervention through documented purpose, procurement, conditions of payment, responsible authority, intervention and independently examined performance.',lesson:'Disbursement and installation are milestones, not proof of protection.',narration:'Exhibit two. Follow the money. A climate-funded school retrofit may generate procurement and installation records. The governing question is whether the resulting occupied conditions were verified and whether responsibility continues when they are not.'},
 {file:'COP31_ Bridging Commitments to Consequences.png',title:'The Missing Architectural Requirements',kicker:'Bridge intention and reality',description:'A proposed bridge between environmental promises and consequences: admissible evidence, applicable authority, established standing and independent outcome verification.',lesson:'Neither a policy statement nor a dashboard can independently authorize or prove an intervention.',narration:'Exhibit three. The missing architectural requirements. An institution needs trustworthy evidence, a valid source of authority, an actor with standing, a bounded execution decision and an independent examination of the observed effect.'},
 {file:'Atmospheric Integrity Records Infographic (1).png',title:'Atmospheric Integrity Records',kicker:'AIR: attributable measurement',description:'Preserve outdoor context and indoor outcomes with instrument identity, timestamps, calibration, uncertainty, provenance, continuity and record history.',lesson:'A reading without context and integrity may not support the asserted claim.',narration:'Exhibit four. Atmospheric Integrity Records. Outdoor baseline and occupied indoor outcome are different observations. Preserve instrument provenance, timing, calibration status, uncertainty and continuity. Do not present conceptual illustrations as measured field evidence.'},
 {file:'COP31 ACA Evidence Gate.png',title:'Admissible Computation Architecture',kicker:'ACA: before calculation',description:'Examine whether evidence is eligible for a particular assessment before allowing forecasts, scores or AI recommendations to rely upon it.',lesson:'Available data are not necessarily admissible data. Computation is not execution permission.',narration:'Exhibit five. Admissible Computation Architecture. Before modeling an energy or exposure consequence, establish whether the inputs are appropriate for the claim and current circumstances. An output remains a proposition, not permission to act.'},
 {file:'COP31 Environmental Integrity Governance.png',title:'Environmental Integrity Governance',kicker:'EIG: competing objectives',description:'Examine the trade-off between energy performance, ventilation, outdoor pollution, thermal safety and occupant exposure without disguising an adverse effect within an aggregate score.',lesson:'One favorable environmental metric cannot conceal injury under another.',narration:'Exhibit six. Environmental Integrity Governance. A building may save energy while creating a ventilation or exposure problem. Governing the trade-off means recording every material objective, its uncertainty, and the authority to resolve the conflict.'},
 {file:'The Building Electrification Challenge.png',title:'The Building Electrification Challenge',kicker:'Performance beyond equipment',description:'Electrification, energy consumption, emissions claims, ventilation and thermal safety must be examined using declared system boundaries and actual operating evidence.',lesson:'Installing equipment does not establish the environmental outcome.',narration:'Exhibit seven. The building electrification challenge. Electrification can support climate objectives, but its achievement depends on boundaries, grid context, actual performance and continued protection of occupants.'},
 {file:'COP31 Classroom_ Children Deserve Protection.png',title:'Twenty-Four Children. One Classroom.',kicker:'The competing-signal examination',description:'An illustrative occupied classroom faces elevated indoor carbon dioxide, an outdoor fine-particulate episode and pressure to reduce energy demand. What action is justified?',lesson:'A governance decision must account for current evidence, authority, safety constraints and later verification.',narration:'Exhibit eight. Twenty-four children. One classroom. High indoor carbon dioxide may indicate inadequate ventilation while outdoor wildfire smoke makes increased outdoor-air intake hazardous. Energy performance is a third objective, not a substitute for protecting the children. The numbers in the simulator are synthetic.'},
 {file:'Climate-Resilient Healthcare Infographic.png',title:'Climate-Resilient Healthcare',kicker:'Protect the vulnerable',description:'A hypothetical hospital must balance clinical infection-control requirements, ventilation, extreme weather, energy resilience and patient safety.',lesson:'Environmental optimization cannot override clinical and life-safety authority.',narration:'Exhibit nine. Climate-resilient healthcare. Proposals affecting ventilation or power resilience require qualified facility and clinical authority. No illustrated patient or system is real evidence of a deployment.'},
 {file:'Authority Before Execution.png',title:'Admissible Execution Architecture',kicker:'AEA: authorization at execution',description:'Evaluate Admissible Evidence, Applicable Authority and Established Standing for a specific consequential action. Model ALLOW, HOLD, DENY or ESCALATE.',lesson:'A valid assessment does not automatically confer permission to act.',narration:'Exhibit ten. Admissible Execution Architecture. The decision boundary examines evidence, authority and standing at the moment of consequence. Allow applies only within the stated scope. Hold, deny and escalate are meaningful outcomes, not mere warning labels.'},
 {file:'AuthorityGate_ Valid Execution Boundary.png',title:'AuthorityGate',kicker:'Decision before the actuator',description:'A proposed software enforcement boundary for preventing unauthorized mediated actions, including attempts to reuse stale or revoked permission.',lesson:'A modeled enforcement path is not evidence of production fail-closed control.',narration:'Exhibit eleven. AuthorityGate. A command proposal may be technically possible but no longer permitted. Revocation, changed conditions and alternate routes must be examined before any real enforcement claim could be made. This room is not connected to an actuator.'},
 {file:'Independent Outcome Verification in the Classroom.png',title:'Independent Outcome Verification',kicker:'What changed in reality?',description:'Distinguish authorization, command release, equipment feedback, atmospheric response and independently verified improvements in occupied conditions.',lesson:'Execution is not proof of improvement; outcome claims require admissible observations and uncertainty analysis.',narration:'Exhibit twelve. Independent outcome verification. Command logs, actuator feedback and environmental measurements establish different facts. A qualified independent examiner must be able to reconstruct the intended intervention and the observed result.'},
 {file:'Governed Continuity Control Room.png',title:'Governed Continuity',kicker:'Accountability after change',description:'Track revocation, cessation of action, corrective intervention, restoration, environmental recovery and remaining accountability across personnel and contract changes.',lesson:'Stopping an action is not proof that its effects ended or that recovery occurred.',narration:'Exhibit thirteen. Governed Continuity. A command can stop while residual effects persist. Reversal may itself require new authority, and verified environmental recovery is a different claim from restored operation. Accountability must not vanish at contract termination.'},
 {file:'The Road to COP32_ Collaborative Climate Leadership.png',title:'The Road to COP32',kicker:'Invitation to independent scrutiny',description:'Invite climate institutions, funders, research laboratories, municipalities and affected communities to examine these proposed requirements in bounded, authorized studies.',lesson:'Research partnership and funded pilots require eligibility, independent review and explicit agreements; none are claimed here.',narration:'Exhibit fourteen. The road to COP32. This independent proposal invites rigorous scrutiny. The way forward is a bounded research examination with declared acceptance criteria, independent access to records, and transparent disclosure of failure as well as success.'}
];

const pdf='/' + encodeURIComponent('TA14_COP31_Governed_Consequence_v3.1 (1).pdf');
const gold='#f4c86d', muted='#c1cce1';
function decisionFor(evidence:boolean,authority:boolean,standing:boolean,outdoorPm:number,co2:number):Decision {
 if(!authority||!standing)return 'DENY';
 if(!evidence)return 'HOLD';
 if(outdoorPm>=35 && co2>=1000)return 'ESCALATE';
 if(outdoorPm>=35)return 'HOLD';
 return 'ALLOW';
}
export default function Cop31Showroom(){
 const [active,setActive]=useState(0);
 const [speaking,setSpeaking]=useState(false);
 const [evidence,setEvidence]=useState(true);
 const [authority,setAuthority]=useState(true);
 const [standing,setStanding]=useState(true);
 const [pm,setPm]=useState(85);
 const [co2,setCo2]=useState(1400);
 const [reviewed,setReviewed]=useState(false);
 const [outcome,setOutcome]=useState<'NOT EXAMINED'|'UNVERIFIED'|'SIMULATED PASS'>('NOT EXAMINED');
 const speechRef=useRef(0);
 const decision=decisionFor(evidence,authority,standing,pm,co2);
 const changeExhibit=(index:number)=>{if(typeof window!=='undefined'&&'speechSynthesis' in window)window.speechSynthesis.cancel();speechRef.current++;setSpeaking(false);setActive(index);};
 useEffect(()=>()=>{speechRef.current++;if('speechSynthesis' in window)window.speechSynthesis.cancel();},[]);
 function narrate(){if(!('speechSynthesis' in window))return;window.speechSynthesis.cancel();if(speaking){speechRef.current++;setSpeaking(false);return;}const n=++speechRef.current;const u=new SpeechSynthesisUtterance(exhibits[active].narration);u.lang='en-US';u.rate=.92;u.onend=()=>{if(n===speechRef.current)setSpeaking(false)};u.onerror=()=>{if(n===speechRef.current)setSpeaking(false)};window.speechSynthesis.speak(u);setSpeaking(true);}
 function reset(){setEvidence(true);setAuthority(true);setStanding(true);setPm(85);setCo2(1400);setReviewed(false);setOutcome('NOT EXAMINED');}
 function examine(){setReviewed(true);setOutcome(decision==='ALLOW'?'UNVERIFIED':'NOT EXAMINED');}
 const choose=(fn:()=>void)=>{fn();setReviewed(false);setOutcome('NOT EXAMINED')};
 const chip=(s:string)=> <span style={{display:'inline-block',border:'1px solid #726446',borderRadius:40,padding:'8px 13px',fontSize:12,letterSpacing:'.07em',fontWeight:800,color:gold}}>{s}</span>;
 const buttonStyle={cursor:'pointer',background:'#142d45',color:'#eff7ff',border:'1px solid #51687d',borderRadius:10,padding:'12px 17px',fontWeight:800} as const;
 return <main style={{background:'linear-gradient(160deg,#03101f,#091a32 47%,#05101e)',color:'#f1f4fa',minHeight:'100vh',fontFamily:'Arial,Helvetica,sans-serif'}}>
  <div style={{maxWidth:1280,margin:'auto',padding:'26px 20px 90px'}}>
   <nav style={{display:'flex',gap:16,justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',fontSize:13}}>
    <Link href="/showrooms" style={{color:gold}}>← All TA-14 showrooms</Link>
    <span style={{color:muted}}>INDEPENDENT COP31 ARCHITECTURAL EXAMINATION · 14 EXHIBITS</span>
   </nav>
   <header style={{padding:'62px 0 40px'}}>
    <p style={{color:gold,letterSpacing:'.24em',fontSize:12,fontWeight:900}}>TA-14 AUTHORITY GOVERNANCE INSTITUTION · PUBLIC TECHNICAL SHOWROOM</p>
    <h1 style={{fontFamily:'Georgia,serif',fontSize:'clamp(40px,6.3vw,84px)',lineHeight:1.07,margin:'18px 0 19px'}}>FROM CLIMATE COMMITMENT<br/><span style={{color:gold}}>TO GOVERNED CONSEQUENCE.</span></h1>
    <p style={{fontSize:'clamp(17px,2vw,23px)',lineHeight:1.55,color:muted,maxWidth:1000}}>An independent COP31-focused examination connecting environmental commitments, climate finance, attributable atmospheric evidence, justified execution and independently verifiable human outcomes.</p>
    <p style={{border:'1px solid #8e7543',background:'#192536',padding:19,borderRadius:12,lineHeight:1.65,fontSize:14,maxWidth:1100}}><strong style={{color:gold}}>Publication and capability boundary.</strong> This is an independent educational and proposed technical examination, not an official UNFCCC or COP partnership, negotiated outcome, accredited certification, field deployment or operational safety system. Illustrations, numerical scenarios and simulator determinations are synthetic. The linked PDF is a research examination candidate; its full conference decision/legal crosswalk and external source verification remain open.</p>
    <div style={{display:'flex',gap:12,flexWrap:'wrap',marginTop:24}}>
      <a href="#exhibits" style={{...buttonStyle,background:gold,color:'#092038',textDecoration:'none'}}>EXPLORE 14 EXHIBITS</a>
      <a href={pdf} target="_blank" rel="noopener noreferrer" style={{...buttonStyle,textDecoration:'none'}}>OPEN 50-PAGE TECHNICAL PDF</a>
      <a href="#simulation" style={{...buttonStyle,textDecoration:'none'}}>RUN GOVERNANCE EXAMINATION</a>
    </div>
   </header>
   <section id="exhibits" aria-label="Fourteen COP31 exhibits" style={{scrollMarginTop:24}}>
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'end',gap:12,flexWrap:'wrap',margin:'24px 0'}}>
     <div><p style={{fontSize:12,fontWeight:900,letterSpacing:'.18em',color:gold}}>THE EXHIBITION</p><h2 style={{fontFamily:'Georgia,serif',fontSize:'clamp(27px,4vw,46px)',margin:0}}>Fourteen architectural examinations</h2></div>{chip(String(active+1).padStart(2,'0')+' / 14')}
    </div>
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,460px),1fr))',gap:22,alignItems:'start'}}>
      <div style={{border:'1px solid #4d6176',borderRadius:16,overflow:'hidden',background:'#07121f'}}>
       <Image src={'/'+encodeURIComponent(exhibits[active].file)} alt={'COP31 exhibit '+(active+1)+': '+exhibits[active].title+' (illustrative artwork)'} width={1648} height={928} style={{display:'block',width:'100%',height:'auto'}} priority={active===0}/>
       <div style={{padding:17,display:'flex',gap:10,flexWrap:'wrap',justifyContent:'space-between'}}>
        <button style={buttonStyle} onClick={()=>changeExhibit((active+13)%14)}>← PREVIOUS</button>
        <button style={{...buttonStyle,background:gold,color:'#11243b'}} onClick={()=>changeExhibit((active+1)%14)}>NEXT EXHIBIT →</button>
       </div>
      </div>
      <article style={{background:'#0c1d31',border:'1px solid #3b5267',borderRadius:16,padding:'26px 25px'}}>
       <p style={{color:gold,fontSize:12,fontWeight:900,letterSpacing:'.16em'}}>EXHIBIT {String(active+1).padStart(2,'0')} · {exhibits[active].kicker.toUpperCase()}</p>
       <h3 style={{fontFamily:'Georgia,serif',fontSize:'clamp(25px,3vw,37px)',margin:'10px 0 16px'}}>{exhibits[active].title}</h3>
       <p style={{fontSize:17,lineHeight:1.73,color:'#d5e0ef'}}>{exhibits[active].description}</p>
       <div style={{borderLeft:'4px solid '+gold,padding:'9px 0 9px 16px',margin:'22px 0',lineHeight:1.7}}><strong style={{color:gold}}>What this establishes</strong><p style={{margin:'5px 0 0'}}>{exhibits[active].lesson}</p></div>
       <button onClick={narrate} style={buttonStyle}>{speaking?'■ STOP NARRATION':'▶ LISTEN TO EXHIBIT'}</button>
       <details style={{marginTop:18,color:muted,lineHeight:1.7}}><summary style={{cursor:'pointer',fontWeight:800}}>Read accessible narration</summary><p>{exhibits[active].narration}</p></details>
      </article>
    </div>
    <div style={{display:'flex',gap:8,flexWrap:'wrap',margin:'20px 0 55px'}}>{exhibits.map((e,i)=><button key={e.file} aria-label={'Show exhibit '+(i+1)+': '+e.title} onClick={()=>changeExhibit(i)} style={{cursor:'pointer',background:i===active?gold:'#11253a',color:i===active?'#0a1a2e':'#dce8f2',border:'1px solid #566477',borderRadius:8,minWidth:46,padding:'10px 12px',fontWeight:900}}>{String(i+1).padStart(2,'0')}</button>)}</div>
   </section>
   <section id="simulation" style={{scrollMarginTop:24,padding:'30px 25px',borderRadius:17,border:'1px solid #75613d',background:'linear-gradient(135deg,#0e2438,#0c192c)'}}>
    <p style={{color:gold,fontWeight:900,fontSize:12,letterSpacing:'.18em'}}>INTERACTIVE · SYNTHETIC EXAMINATION</p>
    <h2 style={{fontFamily:'Georgia,serif',fontSize:'clamp(28px,4vw,48px)',margin:'12px 0'}}>Twenty-four children. One classroom.</h2>
    <p style={{color:muted,lineHeight:1.7,maxWidth:1000}}>An illustrative system proposes increasing outside-air intake in response to elevated indoor CO₂. Outdoor fine-particulate conditions may conflict. Change the stipulated evidence and authorization inputs, then examine the modeled determination. This educational policy fixture does not prescribe ventilation settings or replace qualified engineering, applicable law, emergency provisions or life-safety controls.</p>
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))',gap:18,marginTop:25}}>
     <div style={{border:'1px solid #486078',borderRadius:12,padding:19}}>
      <label htmlFor="cop-co2" style={{display:'block',fontWeight:900}}>INDOOR CO₂ · {co2} ppm</label>
      <input id="cop-co2" aria-label="Synthetic indoor carbon dioxide" type="range" min="600" max="2000" step="100" value={co2} onChange={e=>choose(()=>setCo2(Number(e.target.value)))} style={{width:'100%',margin:'17px 0'}}/>
      <label htmlFor="cop-pm" style={{display:'block',fontWeight:900}}>OUTDOOR PM₂.₅ · {pm} µg/m³</label>
      <input id="cop-pm" aria-label="Synthetic outdoor fine particulate concentration" type="range" min="5" max="120" step="5" value={pm} onChange={e=>choose(()=>setPm(Number(e.target.value)))} style={{width:'100%',margin:'17px 0'}}/>
      <p style={{fontSize:12,color:muted,lineHeight:1.6}}>Thresholds in this fixture are illustrative decision branches, not health guidelines, permissible exposure limits, or commissioning setpoints.</p>
     </div>
     <div style={{border:'1px solid #486078',borderRadius:12,padding:19,display:'grid',gap:16,alignContent:'start'}}>
      <label><input type="checkbox" checked={evidence} onChange={e=>choose(()=>setEvidence(e.target.checked))}/> Current admissible evidence established</label>
      <label><input type="checkbox" checked={authority} onChange={e=>choose(()=>setAuthority(e.target.checked))}/> Applicable authority valid and not revoked</label>
      <label><input type="checkbox" checked={standing} onChange={e=>choose(()=>setStanding(e.target.checked))}/> Actor standing established</label>
      <button style={{...buttonStyle,background:gold,color:'#0b2035'}} onClick={examine}>EXAMINE BOUNDED REQUEST</button>
      <button style={buttonStyle} onClick={reset}>RESET SCENARIO</button>
     </div>
    </div>
    <div aria-live="polite" style={{border:'1px solid #9b8044',borderRadius:12,padding:20,marginTop:20}}>
     <p style={{color:muted,fontSize:12,fontWeight:900,letterSpacing:'.12em'}}>SIMULATED DETERMINATION</p>
     <h3 style={{fontSize:37,color:reviewed?(decision==='ALLOW'?'#a7f3c0':decision==='DENY'?'#ffaaaa':gold):muted,margin:'8px 0'}}>{reviewed?decision:'NOT EXAMINED'}</h3>
     <p style={{lineHeight:1.7}}>{!reviewed?'Change the conditions and run the examination.':decision==='DENY'?'An identified authority or standing requirement fails; the proposed discretionary action must not be released.':decision==='HOLD'?'Required evidence is missing or this fixture lacks a justification for the proposed increase. Hold and obtain valid evidence.':decision==='ESCALATE'?'An elevated indoor ventilation indicator conflicts with outdoor fine-particle conditions. A qualified authorized decision is required; do not automatically increase intake.':'This synthetic fixture permits only an explicitly bounded proposal. The actual airflow, exposure and environmental effect remain unverified.'}</p>
     <p style={{color:muted,fontSize:13}}>Outcome verification: <strong>{outcome}</strong>. No physical actuation, field measurement or independently validated environmental improvement occurs in this demonstration.</p>
    </div>
   </section>
   <section style={{marginTop:58,display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))',gap:15}}>
     {[
     ['01','RECONSTRUCT THE EVIDENCE','Was every source, instrument, timestamp and uncertainty available to an independent reviewer?'],
     ['02','EXAMINE LEGITIMATE AUTHORITY','Who had lawful decision authority, within which scope, at the time of execution?'],
     ['03','FOLLOW THE FUNDING','Can an examiner trace disbursement, procurement, acceptance and measured outcomes separately?'],
     ['04','EXAMINE CONTINUITY','What happens after revocation, a failed outcome, a changed operator or a terminated contract?']
     ].map(([n,h,c])=><div key={n} style={{padding:22,border:'1px solid #344e60',borderRadius:13,background:'#0b1e2f'}}><span style={{color:gold,fontWeight:900}}>{n}</span><h3 style={{fontSize:16}}>{h}</h3><p style={{lineHeight:1.65,color:muted}}>{c}</p></div>)}
   </section>
   <section style={{marginTop:58,padding:'34px 20px',borderTop:'1px solid #556175'}}>
    <h2 style={{fontFamily:'Georgia,serif',fontSize:'clamp(27px,4vw,44px)'}}>The world must move beyond declaring environmental objectives.</h2>
    <p style={{fontSize:21,color:gold,fontFamily:'Georgia,serif'}}>Environmental outcomes must be independently demonstrated, not presumed.</p>
    <p style={{color:muted,lineHeight:1.7}}>TA-14 invites independent scientific, engineering, institutional and affected-community examination of these proposed requirements. No endorsement, partnership, certification, funding award or operational deployment is implied. The PDF preserves the research status and unresolved verification tasks.</p>
    <a href={pdf} target="_blank" rel="noopener noreferrer" style={{...buttonStyle,display:'inline-block',background:gold,color:'#082038',textDecoration:'none'}}>READ THE COP31 TECHNICAL PUBLICATION</a>
   </section>
   <footer style={{borderTop:'1px solid #36465a',paddingTop:25,color:muted,fontSize:12,display:'flex',gap:10,flexWrap:'wrap',justifyContent:'space-between'}}><span>© TA-14 AUTHORITY GOVERNANCE INSTITUTION · INDEPENDENT ARCHITECTURAL EXAMINATION</span><span><a href="https://www.ta14exchange.com/" style={{color:gold}}>TA-14 EXCHANGE</a> · COP31 NOT AN OFFICIAL PARTNERSHIP</span></footer>
  </div>
 </main>;
}
