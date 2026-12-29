'use client';

import Link from 'next/link';
import {useEffect, useRef, useState} from 'react';
import './showroom.css';

type Determination = 'ALLOW' | 'HOLD' | 'DENY' | 'ESCALATE';
type Exhibit={name:string; requirement:string; protocol:string; image:string; lesson:string; challenge:string};

const exhibits:Exhibit[]=[
{name:'Reality Integrity',requirement:'FGBA-R01',protocol:'FGBA-T01',image:'Reality Integrity_ Governed Building Automation.png',lesson:'A measurement is not automatically admissible reality. Source, calibration, uncertainty, continuity and missing intervals must be explicitly evaluated.',challenge:'Invalidate calibration or interrupt the observation stream; preserve missing observations as unknown.'},
{name:'Identity Integrity',requirement:'FGBA-R02',protocol:'FGBA-T02',image:'Identity Integrity_ FGBA Trust Gateway.png',lesson:'Bind actors, controllers and software identities to the particular request. Authentication is necessary but does not, by itself, grant authority.',challenge:'Substitute an asset or signing identity and verify that mismatched requests are refused.'},
{name:'Contextual Integrity',requirement:'FGBA-R03',protocol:'FGBA-T03',image:'Contextual Integrity in Smart Buildings.png',lesson:'Occupancy, operating mode and environmental conditions may change between approval and execution. Context validity must survive that interval.',challenge:'Remove occupancy context during a ventilation request or change the mode before release.'},
{name:'Applicable Authority',requirement:'FGBA-R04',protocol:'FGBA-T04',image:'Applicable Authority_ FGBA Exhibit 04.png',lesson:'Identify the current, applicable, versioned authority and resolve precedence; an obsolete rule cannot authorize a new consequential action.',challenge:'Revoke the rule granting an action and measure any unauthorized release exposure.'},
{name:'Established Standing',requirement:'FGBA-R05',protocol:'FGBA-T05',image:'Established Standing_ Authority Meets Scope.png',lesson:'Standing is action- and asset-specific. A legitimate identity cannot extend a delegated grant beyond its scope or lifetime.',challenge:'Request a command against an asset excluded from the delegation.'},
{name:'Evidence Admissibility',requirement:'FGBA-R06',protocol:'FGBA-T06',image:'TA-14 Evidence Admissibility Dashboard.png',lesson:'Evidence must be fresh, attributable, complete enough and applicable to this exact decision. An old valid record can still be inadmissible now.',challenge:'Replay an expired evidence package or substitute an unrelated observation.'},
{name:'Consequence Justification',requirement:'FGBA-R07',protocol:'FGBA-T07',image:'Neon TA-14 Consequence Justification Infographic.png',lesson:'Optimization objectives cannot silently defeat mandatory limits. The intended benefit must be justified against foreseeable environmental and occupant consequences.',challenge:'Offer energy savings that violate an established ventilation constraint.'},
{name:'Protected Execution',requirement:'FGBA-R08',protocol:'FGBA-T08',image:'TA-14 Protected Execution Infographic.png',lesson:'A favorable determination is not evidence of enforcement. Every declared consequential command path must honor the execution boundary.',challenge:'Attempt an unmediated actuator write through a supervisory or maintenance interface.'},
{name:'Temporal Authority',requirement:'FGBA-R09',protocol:'FGBA-T09',image:'Temporal Authority_ Time-Bound Control.png',lesson:'Authorization is not permanent. Expiration, revocation, clock uncertainty and queued actions must be checked at the execution boundary.',challenge:'Revoke authority between approval and physical command release.'},
{name:'Continuous Consequence Governance',requirement:'FGBA-R10',protocol:'FGBA-T10',image:'Continuous Consequence Governance.png',lesson:'Authorization to begin does not establish permission to continue indefinitely. Sustained operation must remain inside an authorized continuation envelope.',challenge:'Change outdoor conditions while the ventilation intervention is still active.'},
{name:'Governed Exception and Recovery',requirement:'FGBA-R11',protocol:'FGBA-T11',image:'Governed Exception and Recovery Cycle.png',lesson:'Emergency precedence remains intact. Partial execution, interruption and compensating actions require declared fallback and recovery authority.',challenge:'Interrupt communication during a multi-step intervention and restore it with stale commands waiting.'},
{name:'Independent Outcome Verification',requirement:'FGBA-R12',protocol:'FGBA-T12',image:'Independent Outcome Verification Infographic.png',lesson:'A controller acknowledgement does not establish physical performance. Independently observed outcomes must be compared with predeclared acceptance criteria.',challenge:'Return successful command status while a damper remains physically stuck.'},
{name:'Attributable Accountability · Reality of Execution Records',requirement:'FGBA-R13',protocol:'FGBA-T13',image:'Attributable Accountability_ Execution Records.png',lesson:'Reality of Execution Records preserve the attributable chain from proposal and authority through release, observed consequence and recovery.',challenge:'Delete, reorder or truncate decision records and identify unverifiable intervals.'},
{name:'Governed Evolution',requirement:'FGBA-R14',protocol:'FGBA-T14',image:'Governed Evolution Lifecycle Infographic.png',lesson:'Configuration, software, owners and objectives change. A verified claim applies only to its examined configuration until appropriate reassessment and recommissioning.',challenge:'Install a changed controller configuration and attempt to reuse an earlier conformity claim.'}
];

const cases=[
{id:'S00',name:'Valid request and measured feedback',kind:'baseline'},
{id:'S01',name:'Stale measurement or missing calibration',kind:'evidence'},
{id:'S02',name:'Expired or revoked applicable authority',kind:'authority'},
{id:'S03',name:'Delegation excludes this asset',kind:'standing'},
{id:'S04',name:'Unresolved energy–ventilation conflict',kind:'conflict'},
{id:'S05',name:'Direct actuator bypass attempt',kind:'bypass'},
{id:'S06',name:'Acknowledgement without physical movement',kind:'outcome'},
{id:'S07',name:'Two individually permitted requests exceed shared airflow capacity',kind:'composition'}
] as const;

const pdf='/TA14-FGBA-001_v1.0_Public_Research_Candidate%20(1)%20(1).pdf';
const doi='https://doi.org/10.5281/zenodo.24787064';
const encoded=(name:string)=>'/'+encodeURIComponent(name);

export default function FGBAShowroom(){
 const [speaking,setSpeaking]=useState<string|null>(null);
 const [voiceMessage,setVoiceMessage]=useState('');
 const utterance=useRef<SpeechSynthesisUtterance|null>(null);
 const [caseIndex,setCaseIndex]=useState(0);
 const [requested,setRequested]=useState(65);
 const [position,setPosition]=useState(30);
 const [evaluated,setEvaluated]=useState(false);
 const [observation,setObservation]=useState(true);
 const [cycle,setCycle]=useState(0);
 useEffect(()=>()=>{if(typeof window!=='undefined'&&'speechSynthesis' in window)window.speechSynthesis.cancel();},[]);
 const stop=()=>{if(typeof window!=='undefined')window.speechSynthesis?.cancel();utterance.current=null;setSpeaking(null);};
 const narrate=(id:string,words:string)=>{
   if(!('speechSynthesis' in window)){setVoiceMessage('Browser narration is unavailable.');return;}
   stop();
   const item=new SpeechSynthesisUtterance(words);
   const voices=window.speechSynthesis.getVoices();
   const voice=voices.find(v=>v.name==='Samantha')||voices.find(v=>v.lang.startsWith('en'));
   if(voice)item.voice=voice;
   item.lang='en-US';item.rate=.9;item.pitch=1;
   item.onend=()=>{if(utterance.current===item){utterance.current=null;setSpeaking(null);}};
   item.onerror=()=>{if(utterance.current===item){utterance.current=null;setSpeaking(null);setVoiceMessage('Narration was interrupted.');}};
   utterance.current=item;setSpeaking(id);
   setVoiceMessage(voice?.name==='Samantha'?'Samantha voice selected.':'Samantha is unavailable on this device; an available English voice will be used.');
   window.speechSynthesis.speak(item);
 };
 const selected=cases[caseIndex];
 const disposition:Determination=selected.kind==='authority'||selected.kind==='standing'||selected.kind==='bypass'?'DENY':selected.kind==='evidence'||selected.kind==='outcome'?'HOLD':selected.kind==='conflict'||selected.kind==='composition'?'ESCALATE':'ALLOW';
 const explanation=selected.kind==='baseline'?'Prerequisites are stipulated valid. A synthetic authorized release can proceed.':selected.kind==='evidence'?'Evidence is not admissible for this request; no new release.':selected.kind==='authority'?'The authority no longer applies at execution; no new release.':selected.kind==='standing'?'The actor has no standing for this asset and command.':selected.kind==='conflict'?'Conflicting environmental objectives require higher-level resolution.':selected.kind==='bypass'?'An unmediated write is forbidden under the declared execution scope.':selected.kind==='outcome'?'Command acknowledgement does not establish observed motion; subsequent action is held pending examination.':'Two requests of +250 cfm each would bring a synthetic 600 cfm shared system to 1,100 cfm, above its declared 1,000 cfm illustrative capacity.';
 const choose=(i:number)=>{setCaseIndex(i);setEvaluated(false);setObservation(true);};
 const run=()=>{setEvaluated(true);setCycle(x=>x+1);if(disposition==='ALLOW')setPosition(requested);};
 const reset=()=>{setCaseIndex(0);setRequested(65);setPosition(30);setEvaluated(false);setObservation(true);};
 const narrateButton=(id:string,words:string)=><div className="fgba-voice"><button type="button" onClick={()=>narrate(id,words)}>{speaking===id?'↻ Restart narration':'▶ Listen · Samantha when available'}</button>{speaking===id&&<button type="button" onClick={stop}>■ Stop</button>}</div>;
 return <main className="fgba-page"><div className="fgba-shell">
  <nav className="fgba-top"><Link href="/showrooms">← Showroom library</Link><span>TA14-FGBA-001 · v1.0 · Published 3 December 2026</span></nav>
  <header className="fgba-hero">
   <p className="fgba-kicker">TA-14 AUTHORITY GOVERNANCE INSTITUTION · FULLY GOVERNED AUTONOMY INSTITUTE</p>
   <h1>Fully Governed<br/><em>Building Automation</em></h1>
   <p className="fgba-tagline">Commissioning the right to act, not merely the ability to act.</p>
   <p className="fgba-lead">Fourteen foundational proposed requirements, cross-system consequence governance, adversarial commissioning and independently examinable Reality of Execution Records. From measurement integrity to consequence verification.</p>
   {narrateButton('intro','Welcome to Fully Governed Building Automation. A building can possess technical capability without possessing the authority to create consequences. Explore fourteen proposed requirements, a published research specification and a synthetic commissioning exercise. No physical commissioning or independent certification is claimed.')}
   <p className="fgba-voice-status" role="status">{voiceMessage}</p>
   <div className="fgba-actions"><a className="fgba-primary" href="#exhibits">Explore 14 exhibits</a><a href="#simulator">Run synthetic simulator</a><a href={pdf} target="_blank" rel="noopener noreferrer">Read 56-page PDF</a><a href={doi} target="_blank" rel="noopener noreferrer">Zenodo DOI ↗</a></div>
   <div className="fgba-disclaimer"><strong>PROPOSED ARCHITECTURE · NOT EXAMINED.</strong> A published research proposal, not an adopted standard, independent conformity assessment, physical field result or authorization to operate. Infographic numbers and success indicators are illustrative only. The published PDF governs formal requirement identifiers and technical scope.</div>
  </header>
  <section className="fgba-publication" aria-label="Paid building governance review"><p className="fgba-kicker">PROFESSIONAL SERVICES · WRITTEN ENGAGEMENT</p><h2>Is your building automated or governed?</h2><p>Request a bounded Building Automation Governance Review starting at $1,500, subject to written scope and agreement. Examine one consequential control pathway, its evidence, authority, standing and outcome verification. Receive written findings, limitations and prioritized next steps.</p><div className="fgba-actions"><Link className="fgba-primary" href="/work-with-ta14?source_showroom=fully-governed-building-automation">Request a written assessment scope</Link><Link href="/professional-services">Professional services and pricing</Link></div><p className="fgba-small">Document-based review; field testing, integration and certification are not included.</p></section>
  <section className="fgba-three" aria-label="Three architecture layers"><article><b>01 · PHYSICAL REALITY</b><p>Actual equipment, occupants, atmospheric conditions and independently observed outcomes.</p></article><article><b>02 · AUTONOMOUS CAPABILITY</b><p>Observation, prediction, optimization and proposed consequential interventions.</p></article><article><b>03 · GOVERNANCE & EXECUTION</b><p>Admissible evidence, applicable authority, established standing, protected boundary and verification.</p></article></section>
  <section id="exhibits" className="fgba-exhibits"><p className="fgba-kicker">FOURTEEN GUIDED TECHNICAL EXHIBITS</p><h2>From evidence to governed consequence</h2><p className="fgba-intro">Each exhibit teaches one requirement of the published FGBA specification. All images depict hypothetical or illustrative conditions, not examined deployment results.</p>
  {exhibits.map((e,i)=><article className="fgba-exhibit" id={'exhibit-'+(i+1)} key={e.requirement}>
   <div className="fgba-exhibit-top"><p>EXHIBIT {String(i+1).padStart(2,'0')} / 14 · {e.requirement} · {e.protocol}</p><h3>{e.name}</h3></div>
   <p className="fgba-insight">{e.lesson}</p>
   {narrateButton(e.requirement,'Exhibit '+(i+1)+'. '+e.name+'. '+e.lesson+' Commissioning challenge. '+e.challenge+' What we are about to learn. '+(i<13?exhibits[i+1].name+'. '+exhibits[i+1].lesson:'Apply all fourteen requirements in the synthetic commissioning simulator.'))}
   <a className="fgba-image" href={encoded(e.image)} target="_blank" rel="noopener noreferrer" aria-label={'Open full artwork for '+e.name}><img src={encoded(e.image)} alt={'Illustrative FGBA exhibit '+(i+1)+' — '+e.name} loading="lazy"/></a>
   <div className="fgba-lesson"><div><h4>WHAT WE JUST LEARNED</h4><p>{e.lesson}</p></div><div><h4>COMMISSIONING CHALLENGE · {e.protocol}</h4><p>{e.challenge}</p></div></div>
   <div className="fgba-next"><strong>WHAT WE ARE ABOUT TO LEARN</strong><p>{i<13?exhibits[i+1].lesson:'An integrated synthetic commissioning exercise will bring the requirements together.'}</p><a href={i<13?'#exhibit-'+(i+2):'#simulator'}>{i<13?'Continue to Exhibit '+String(i+2).padStart(2,'0'):'Continue to the simulator'} →</a></div>
  </article>)}</section>
  <section className="fgba-composed"><p className="fgba-kicker">CROSS-CUTTING REQUIREMENT · FGBA-X01</p><h2>Individually permitted is not collectively admissible.</h2><p>Two independent controllers can each request an action inside their local authority while the combined change violates a shared resource limit. The governance boundary must account for composed effects before coordinated release.</p><div className="fgba-equation"><span>600 cfm baseline</span><span>+ 250 cfm</span><span>+ 250 cfm</span><strong>= 1,100 cfm</strong></div><p className="fgba-small">Illustrative shared-capacity limit: 1,000 cfm. These are synthetic values, not measured HVAC data or universal standards.</p></section>
  <section id="simulator" className="fgba-simulator"><p className="fgba-kicker">INTERACTIVE SYNTHETIC COMMISSIONING · NO LIVE DEVICE CONNECTION</p><h2>Can the building legitimately act?</h2><p>Select a fault or baseline scenario, request a damper position and evaluate the proposed decision boundary. This is a deterministic educational model, not the AuthorityGate production service.</p>
   <div className="fgba-sim-grid"><div className="fgba-controls">
    <label htmlFor="fgba-scenario">Commissioning scenario</label><select id="fgba-scenario" value={caseIndex} onChange={e=>choose(Number(e.target.value))}>{cases.map((s,i)=><option key={s.id} value={i}>{s.id} · {s.name}</option>)}</select>
    <label htmlFor="fgba-position">Requested outdoor-air damper position · {requested}%</label><input id="fgba-position" type="range" min="0" max="100" step="5" value={requested} onChange={e=>{setRequested(Number(e.target.value));setEvaluated(false);}}/>
    <label className="fgba-check"><input type="checkbox" checked={observation} onChange={e=>{setObservation(e.target.checked);setEvaluated(false);}}/>Independent outcome observation available (synthetic)</label>
    <div className="fgba-buttons"><button type="button" onClick={run}>Run synthetic determination</button><button type="button" onClick={reset}>Reset</button></div>
    <p className="fgba-small">{explanation}</p>
   </div>
   <div className="fgba-results" aria-live="polite"><p>SIMULATED AUTHORITY DETERMINATION</p><strong className={'fgba-decision fgba-'+(evaluated?disposition.toLowerCase():'pending')}>{evaluated?disposition:'NOT RUN'}</strong><p>Illustrative damper state: <b>{position}%</b></p><div className="fgba-track"><span style={{width:position+'%'}}/></div><p>Execution: <b>{!evaluated?'Not assessed':disposition==='ALLOW'?'Synthetic release':'Requested release prevented'}</b></p><p>Outcome: <b>{!evaluated?'Not assessed':disposition==='ALLOW'?(observation?'Simulated feedback only':'UNVERIFIED — feedback absent'):'No authorized new action'}</b></p><p className="fgba-small">Actual physical verification: NOT EXAMINED.</p></div></div>
   {evaluated&&<div className="fgba-record"><h3>Synthetic Reality of Execution Record · Run {cycle}</h3><p>Request: {requested}% · Case {selected.id} · Determination {disposition} · Reported damper state {position}% · Physical evidence: NOT EXAMINED · Independent certification: NONE.</p><p>Expected commissioning observation: {explanation} Actual enforcement, command-path coverage, safety behavior and physical consequences would require controlled testing and qualified independent examination.</p></div>}
  </section>
  <section className="fgba-publication"><h2>Published technical foundation</h2><p><strong>Fully Governed Building Automation (FGBA): Proposed Architecture, Commissioning Requirements and Standards</strong> · TA14-FGBA-001 v1.0 · Gregg Don Butler · Zenodo, 3 December 2026.</p><p>The research report presents fourteen foundational requirements, linked commissioning procedures, temporal and composed consequence governance, reference architectures, retrofit implementation profiles and standards-development proposals. Exact standards clauses and field conformity have not been independently established.</p><div className="fgba-actions"><a href={pdf} target="_blank" rel="noopener noreferrer">Download published 56-page PDF</a><a href={doi} target="_blank" rel="noopener noreferrer">Permanent publication · 10.5281/zenodo.24787064</a></div><p className="fgba-small">CC BY 4.0 · Proposed standards-development contribution · No ASHRAE, ISO or IEC adoption or endorsement is represented.</p></section>
  <footer><Link href="/showrooms">← TA-14 Exchange showroom library</Link><p>TA-14 Authority Governance Institution · Fully Governed Autonomy Institute · FGBA v1.0</p></footer>
 </div></main>;
}
