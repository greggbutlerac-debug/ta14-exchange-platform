'use client';
import {useEffect,useRef,useState} from 'react';
import './showroom.css';

const exhibits=[
  [
    "Two worlds, one building",
    "Physical asset",
    "Conventional twin",
    "Independent authority",
    "Verified outcome",
    "A digital twin models reality. A fully governed digital twin adds an independent boundary between an intelligent proposal and an authorized physical consequence. Compare a conventional optimization loop with a governed loop; neither a prediction nor a dashboard grants permission.",
    "Representation is not authorization."
  ],
  [
    "Reality integrity",
    "Sensor reading",
    "Calibration & uncertainty",
    "Usable evidence",
    "Unknown preserved",
    "The architecture begins with physical observations. Atmospheric Integrity Records and Environmental Integrity Records preserve provenance, measurement context, calibration, uncertainty and gaps. Missing or stale information must not be silently converted into certainty.",
    "Reliable measurement is the beginning, not the conclusion."
  ],
  [
    "Bind the physical and digital identities",
    "Asset ID",
    "Digital twin ID",
    "Request identity",
    "Bound destination",
    "A proposal must identify the actual asset, its digital representation, the requesting system and the intended destination. Authentication proves identity; it does not establish that this actor may modify this specific asset.",
    "A known identity is not automatically an authorized actor."
  ],
  [
    "Context and operating envelope",
    "Occupancy & weather",
    "Equipment mode",
    "Constrained proposal",
    "Revalidate context",
    "Operating conditions, dependencies and site limits shape admissibility. A twin's proposal must be evaluated against conditions that actually exist when execution is attempted, not just when modeled.",
    "Context can change between prediction and execution."
  ],
  [
    "Intelligence proposes",
    "Observe",
    "Simulate",
    "Optimize",
    "Propose, not execute",
    "A digital twin may estimate outcomes and compare operating strategies. The independent execution authority must receive a bounded proposal, not an unrestricted command channel. Existing twin intelligence can remain intact.",
    "Capability and permission are different system responsibilities."
  ],
  [
    "Independent execution authority",
    "Twin intelligence",
    "Proposed action",
    "AuthorityGate boundary",
    "Protected destination",
    "Admissible Execution Architecture separates the proposer from the authority that decides whether the consequence may happen. AuthorityGate is the intended enforcement component, not a claim that every twin or actuator is already integrated.",
    "Intelligence must never grant itself authority."
  ],
  [
    "Admissible evidence",
    "Provenance",
    "Freshness & quality",
    "Evidence decision",
    "HOLD if unresolved",
    "Evidence must be adequate for this exact request and consequence. An expired measurement, unconfirmed calibration or incompatible unit may prevent release. An evidence hold calls for a new admissible observation, not invented values.",
    "Abundant data is not equivalent to admissible evidence."
  ],
  [
    "Applicable authority",
    "Versioned policy",
    "Scope & precedence",
    "Current permission",
    "Revoke at boundary",
    "Applicable authority establishes which rules and grants actually govern the proposed action, including temporal validity, precedence and revocation. An earlier approval cannot override a current withdrawal.",
    "Permission must be current at execution."
  ],
  [
    "Established standing",
    "Actor identity",
    "Delegated grant",
    "Asset & action scope",
    "No authority expansion",
    "Standing is the actor's legitimate right to request this exact consequence within its delegated scope and limits. A delegate cannot grant itself a broader right, even if an optimization would be useful.",
    "Authority must be applicable and the actor must have standing."
  ],
  [
    "Four determinations",
    "ALLOW",
    "HOLD",
    "DENY",
    "ESCALATE",
    "ALLOW permits only the bounded, admissible action. HOLD preserves unresolved evidence or conditions. DENY refuses an impermissible request. ESCALATE routes a decision to appropriate authority; escalation is not authorization.",
    "Only an ALLOW with valid execution-time conditions permits release."
  ],
  [
    "Destination-side protection",
    "Signed request",
    "Fresh boundary check",
    "Protected command",
    "Physical actuator",
    "A determination does not enforce itself. All declared consequential pathways must respect the boundary, including supervisory, delegated and recovery routes. Independent examination must test refusal and bypass resistance.",
    "The decisive boundary is where the consequence can become real."
  ],
  [
    "Time, revocation and delegated actions",
    "Initial approval",
    "Changed conditions",
    "Revalidate",
    "Release or refuse",
    "A queued or delegated action must still be admissible at the destination. Expiry, revoked authority, replay and changed context must be evaluated before execution. The demonstration below illustrates this logic without operating equipment.",
    "Earlier permission cannot become permanent authority."
  ],
  [
    "Independent outcome verification",
    "Release record",
    "Controller acknowledgement",
    "Independent observation",
    "Acceptance comparison",
    "A controller can report success while equipment fails to move or a process performs differently than expected. Independent evidence compares the observed physical outcome with declared acceptance criteria, preserving uncertainty and failure.",
    "Acknowledgement is not physical proof."
  ],
  [
    "Reality Execution Records",
    "Proposal & evidence",
    "Determination",
    "Release or refusal",
    "Consequence & obligations",
    "Reality Execution Records preserve a reconstructable chain across proposal, applicable authority, standing, decision, execution and observed outcome. A record of an unverified consequence must identify that uncertainty rather than conceal it.",
    "An audit trail must preserve what remains unresolved."
  ],
  [
    "Recursive consequence governance",
    "Observed outcome",
    "Unresolved obligation",
    "Recovery proposal",
    "New independent decision",
    "Every observed consequence can create new obligations. Recursive Consequence Governance requires reassessment before repeated or compensating actions. An unknown outcome does not automatically permit a retry.",
    "The right to act again must be established anew."
  ],
  [
    "Governed HVAC and indoor air",
    "Occupancy & air data",
    "BTU/h and electric kW",
    "Authority & constraints",
    "Verified environment",
    "An illustrative HVAC profile connects environmental outcomes with electrical input, thermal output and occupancy. Electrical energy in kWh and thermal energy in BTU are dimensionally distinct; measured system performance and time-aligned records support meaningful comparison. Energy savings cannot by themselves establish acceptable indoor conditions.",
    "Environmental protection and energy performance must be assessed together."
  ],
  [
    "Interoperability across infrastructure",
    "Existing digital twin",
    "Bounded integration",
    "Independent enforcement",
    "Industry-specific feedback",
    "The proposed reusable architecture can be profiled for data centers, industrial machinery, airports, mining, water and energy. Each deployment needs asset-specific limits, interfaces, evidence and fallback governance. Integration does not imply certification or current compatibility.",
    "A common governance pattern needs qualification for each operating domain."
  ],
  [
    "Qualification and commercial collaboration",
    "Define scope",
    "Non-production examination",
    "Evidence package",
    "Acceptance or HOLD",
    "A partner evaluation should define the twin interface, controlled destination, governing evidence, independent verification, examination scenarios, failure criteria and responsibility. Production deployment and conformity claims require separate accepted examination evidence.",
    "Prove the bounded architecture before advancing it into operations."
  ]
] as const;
const cases=[
 {name:'Fresh evidence; valid authority and standing',determination:'ALLOW',reason:'Evidence, authority and standing are valid at the destination.',release:true,outcome:'Verified: simulated independent position matches the allowed position.'},
 {name:'Stale evidence before release',determination:'HOLD',reason:'The input no longer satisfies the hypothetical freshness condition.',release:false,outcome:'No release; obtain fresh evidence.'},
 {name:'Authority revoked after proposal',determination:'DENY',reason:'The applicable grant is no longer valid at execution.',release:false,outcome:'No release; preserve revocation record.'},
 {name:'Actor lacks standing for this asset',determination:'DENY',reason:'The selected asset is outside the actor’s delegated scope.',release:false,outcome:'No release; preserve scope refusal.'},
 {name:'Conflicting mandatory constraints',determination:'ESCALATE',reason:'The model cannot resolve competing governing constraints.',release:false,outcome:'No release; route to the designated authority.'},
 {name:'Actuator path bypass attempt',determination:'DENY',reason:'The simulated destination refuses an unmediated command.',release:false,outcome:'No release; record attempted bypass.'},
 {name:'Acknowledgement but outcome unverified',determination:'ALLOW',reason:'Pre-release criteria are satisfied in this synthetic scenario.',release:true,outcome:'UNVERIFIED: acknowledgement is not a measured outcome. HOLD any retry pending independent observation.'},
 {name:'Previous consequence remains unresolved',determination:'HOLD',reason:'The prior result and outstanding obligations are unresolved.',release:false,outcome:'No new release; reassess before recovery or retry.'}
] as const;
const money=(value:number)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(value);
const num=(value:number)=>new Intl.NumberFormat('en-US',{maximumFractionDigits:1}).format(value);
const mail='mailto:ta14admissibleexecution@gmail.com?subject='+encodeURIComponent('FGDT — scoped partner evaluation')+'&body='+encodeURIComponent('Organization:\nContact:\nExisting twin platform:\nAsset / site type:\nProposed bounded action:\nAvailable measurement and feedback:\nPreferred meeting time:\n\nPlease contact us about a scoped 60-day non-production evaluation.');

export default function FGDTShowroom(){
 const [audio,setAudio]=useState<{id:number;state:'playing'|'paused'}|null>(null);
 const [audioMessage,setAudioMessage]=useState('');
 const speech=useRef<SpeechSynthesisUtterance|null>(null);
 useEffect(()=>()=>{if(typeof window!=='undefined'&&'speechSynthesis' in window)window.speechSynthesis.cancel();},[]);
 const stop=()=>{if('speechSynthesis' in window)window.speechSynthesis.cancel();speech.current=null;setAudio(null);};
 function listen(i:number,words:string){
  if(!('speechSynthesis' in window)){setAudioMessage('This browser does not support narration. Read the transcript below the exhibit.');return;}
  stop();setAudioMessage('');
  const u=new SpeechSynthesisUtterance(words);
  const voices=window.speechSynthesis.getVoices();
  const voice=voices.find(v=>v.name==='Samantha')||voices.find(v=>v.lang.startsWith('en'));
  if(voice)u.voice=voice;u.lang='en-US';u.rate=.94;
  speech.current=u;setAudio({id:i,state:'playing'});
  u.onend=()=>{if(speech.current===u){speech.current=null;setAudio(null);}};
  u.onerror=()=>{if(speech.current===u){speech.current=null;setAudio(null);setAudioMessage('Audio could not play. The full transcript remains available.');}};
  window.speechSynthesis.speak(u);
 }
 const togglePause=()=>{if(!audio||!('speechSynthesis' in window))return;if(audio.state==='playing'){window.speechSynthesis.pause();setAudio({...audio,state:'paused'});}else{window.speechSynthesis.resume();setAudio({...audio,state:'playing'});}};
 const [scenario,setScenario]=useState(0);
 const [examined,setExamined]=useState(false);
 const c=cases[scenario];
 const [baseline,setBaseline]=useState(100000);
 const [saving,setSaving]=useState(8);
 const [rate,setRate]=useState(.14);
 const [cost,setCost]=useState(2500);
 const [hours,setHours]=useState(100000);
 const shifted=baseline*(saving/100);
 const annualGross=shifted*rate;
 const balance=annualGross-cost;
 const constrained=(raw:string,max:number)=>Math.max(0,Math.min(max,Number(raw)||0));
 return <main className="fgdt">
  <nav className="fgdt-nav fgdt-pad" aria-label="Showroom navigation">
   <a href="/showrooms" className="fgdt-brand">TA-14 EXCHANGE <span>/</span> SHOWROOM LIBRARY</a>
   <div><a href="#exhibits">18 exhibits</a><a href="#lab">Execution lab</a><a href="#calculator">Value model</a><a href="#partner">Partner inquiry</a></div>
  </nav>
  <header className="fgdt-hero">
   <div className="fgdt-pad fgdt-hero-copy">
    <p className="fgdt-kicker">TA-14 Authority Governance Institution · Review edition</p>
    <h1>Fully Governed<br/><em>Digital Twins.</em></h1>
    <p className="fgdt-lead">From physical reality to verified consequence.</p>
    <p>Intelligence proposes. Authority authorizes. Reality verifies.</p>
    <div className="fgdt-actions"><a className="fgdt-primary" href="#exhibits">Enter the showroom →</a><a href="#lab">Run the synthetic examination</a></div>
   </div>
   <figure className="fgdt-hero-art"><img src="/fgdt/hero.webp" alt="Conceptual cutaway of a real commercial building and a cyan digital twin, separated by a gold execution authority checkpoint with an independent observation path."/><figcaption>Architectural concept illustration — not an operational product screenshot.</figcaption></figure>
  </header>
  <section className="fgdt-pad fgdt-intro" id="exhibits">
   <div><p className="fgdt-kicker">The difference</p><h2>A twin can tell you what <em>can</em> happen. Who decides what <em>may</em> happen?</h2><p>Explore the proposed FGDT architecture, based on the independent Admissible Execution Authority pattern. The 18 lessons below are a teaching sequence, not a conformance checklist or evidence of software qualification.</p></div>
   <aside><h3>Explore the sequence</h3><ol>{exhibits.map((x,i)=><li key={x[0]}><a href={'#exhibit-'+(i+1)}>{x[0]}</a></li>)}</ol></aside>
  </section>
  <p role="status" className="fgdt-pad fgdt-audio-status">{audioMessage}</p>
  {exhibits.map(([name,n1,n2,n3,n4,lesson,learned],i)=>
   <article className="fgdt-exhibit" key={name} id={'exhibit-'+(i+1)}>
    <header className="fgdt-pad fgdt-exhibit-title"><span>EXHIBIT {String(i+1).padStart(2,'0')} / 18</span><h2>{name}</h2></header>
    <div className={'fgdt-illustration fgdt-tone-'+(i%4)} role="img" aria-label={[n1,n2,n3,n4].join(' → ')}>
     <div className="fgdt-illustration-in">
      <p className="fgdt-diagram-label">{i===9?'Possible decision results':'Conceptual governance pathway'}</p>
      <div className={'fgdt-nodes '+(i===9?'fgdt-dispositions':'')}>{[n1,n2,n3,n4].map((node,j)=><div className="fgdt-node-wrap" key={node}>{j>0&&i!==9&&<span className="fgdt-arrow" aria-hidden="true">→</span>}<div className={'fgdt-node fgdt-node-'+j}><span className="fgdt-step" aria-hidden="true">{i===9?['✓','Ⅱ','×','↗'][j]:String(j+1).padStart(2,'0')}</span><strong>{node}</strong></div></div>)}</div>
      <div className="fgdt-diagram-note">{learned}</div>
     </div>
    </div>
    <div className="fgdt-pad fgdt-narration">
     <div><h3>Guided narration</h3><p>Samantha when installed; English fallback.</p><div className="fgdt-audio-controls">
      {audio?.id===i?<><button onClick={togglePause}>{audio.state==='playing'?'Pause':'Resume'}</button><button onClick={stop}>Stop</button></>:<button onClick={()=>listen(i,name+'. '+lesson+' '+learned)}>▶ Listen</button>}
     </div></div><div><h3>Transcript</h3><p>{lesson}</p></div>
    </div>
    <div className="fgdt-transition fgdt-pad"><div><h4>What we just learned</h4><p>{learned}</p></div><div><h4>What we’re about to learn</h4><p>{i<17?exhibits[i+1][0]:'Examine how a proposed intervention may be allowed, held, denied or escalated.'}</p><a href={i<17?'#exhibit-'+(i+2):'#lab'}>Continue →</a></div></div>
   </article>)}
  <section id="lab" className="fgdt-pad fgdt-section">
   <p className="fgdt-kicker">Interactive synthetic examination</p><h2>Can the twin act?</h2><p>Explore a hypothetical HVAC outdoor-air damper request. This is browser-only educational logic, not a connection to AuthorityGate software, a BMS or physical equipment.</p>
   <div className="fgdt-lab">
    <div className="fgdt-lab-input"><label htmlFor="fgdt-scenario">Choose the scenario</label><select id="fgdt-scenario" value={scenario} onChange={e=>{setScenario(Number(e.target.value));setExamined(false);}}>{cases.map((x,i)=><option key={x.name} value={i}>{x.name}</option>)}</select><div className="fgdt-proposed"><span>Proposed action</span><strong>Set outdoor-air damper to 65%</strong><span>Simulated initial position: 30%</span></div><button className="fgdt-primary" onClick={()=>setExamined(true)}>Evaluate at destination</button><button onClick={()=>setExamined(false)}>Reset examination</button></div>
    <div className="fgdt-lab-result" aria-live="polite"><span className="fgdt-kicker">Determination</span><strong className={'fgdt-determination '+(examined?'fgdt-'+c.determination.toLowerCase():'')}>{examined?c.determination:'NOT EVALUATED'}</strong><p>{examined?c.reason:'Choose a scenario and evaluate the request.'}</p><div className="fgdt-record"><span>Release</span><b>{examined?(c.release?'Simulated bounded release':'Blocked'):'—'}</b><span>Consequence record</span><b>{examined?c.outcome:'Awaiting evaluation'}</b></div></div>
   </div>
   <p className="fgdt-disclaimer">Real-world safety interlocks and emergency precedence must be preserved. Successful synthetic cases do not establish implementation security, production readiness or field performance.</p>
  </section>
  <section id="calculator" className="fgdt-pad fgdt-section">
   <p className="fgdt-kicker">Illustrative commercial value model</p><h2>Make the economics examinable.</h2><p>Model a hypothetical annual electrical energy improvement and its cost. Change the assumptions; there is no guarantee of savings or environmental outcomes.</p>
   <div className="fgdt-calc">
    <div className="fgdt-fields">
     <label>Baseline annual electricity (kWh)<input type="number" min="0" max="1000000000" step="1000" value={baseline} onChange={e=>setBaseline(constrained(e.target.value,1000000000))}/></label>
     <label>Hypothetical electricity reduction (%)<input type="number" min="0" max="100" step="0.1" value={saving} onChange={e=>setSaving(constrained(e.target.value,100))}/></label>
     <label>Electrical tariff (USD/kWh)<input type="number" min="0" max="100" step="0.01" value={rate} onChange={e=>setRate(constrained(e.target.value,100))}/></label>
     <label>Annual evaluation / operating cost (USD)<input type="number" min="0" max="1000000000" step="100" value={cost} onChange={e=>setCost(constrained(e.target.value,1000000000))}/></label>
     <label>Annual occupied person-hours<input type="number" min="0" max="1000000000" step="1000" value={hours} onChange={e=>setHours(constrained(e.target.value,1000000000))}/></label>
    </div>
    <div className="fgdt-metrics" aria-live="polite">
     <div><span>Modeled electricity reduction</span><strong>{num(shifted)} kWh</strong></div>
     <div><span>Gross modeled energy cost difference</span><strong>{money(annualGross)}</strong></div>
     <div><span>Modeled annual balance after entered cost</span><strong className={balance<0?'fgdt-deny':'fgdt-allow'}>{money(balance)}</strong></div>
     <div><span>Modeled remaining electricity cost + entered cost per occupied person-hour</span><strong>{hours>0?'$'+(((baseline-shifted)*rate+cost)/hours).toFixed(4):'Not defined (zero hours)'}</strong></div>
    </div>
   </div>
   <p className="fgdt-disclaimer">This is an energy-cost sensitivity model, not a measured cost of environmental protection. An actual Atmospheric Integrity Records assessment must time-align calibrated thermal output (BTU/h), electrical input (kW), tariffs, occupancy and independently verified environmental outcomes, then evaluate applicable constraints. It must account for actual operating conditions, uncertainty and all relevant costs.</p>
  </section>
  <section className="fgdt-pad fgdt-section" id="partner">
   <p className="fgdt-kicker">Interoperability and partnership</p><h2>Bring the twin you already have.</h2><p>We welcome equipment manufacturers, building owners, facilities teams, digital twin developers, integrators and research institutions to define a bounded technical examination.</p>
   <div className="fgdt-partner-grid">
    <div><h3>01 · Scope</h3><p>Identify the existing twin, asset, candidate consequential action, interfaces, responsible authority and independent evidence.</p></div>
    <div><h3>02 · 60-day evaluation proposal</h3><p>Agree written non-production scope, examination criteria, environment, technical prerequisites and commercial terms. Availability is subject to qualification and written agreement.</p></div>
    <div><h3>03 · Examine before release</h3><p>Evaluate refusal, revalidation, independent feedback, recoverability and unresolved obligations. Document limitations and acceptance criteria before any production decision.</p></div>
   </div>
   <div className="fgdt-actions"><a className="fgdt-primary" href={mail}>Prepare partner evaluation inquiry →</a><a href="/connect">Use Exchange contact page</a></div><p className="fgdt-disclaimer">Email action opens a prefilled draft; no message is sent automatically. No binding pricing, certification or production commitment is made here.</p>
  </section>
  <footer className="fgdt-pad fgdt-footer">
   <h2>Architecture and examination resources</h2><div className="fgdt-links"><a href="/worlds/authoritygate">AuthorityGate™ →</a><a href="/showrooms/fully-governed-building-automation">Fully Governed Building Automation →</a><a href="/showrooms/recursive-consequence-governance">Recursive Consequence Governance →</a><a href="/indoor-air-governance">Indoor Air Quality Governance →</a><a href="/showrooms/fully-governed-autonomy-institute">Fully Governed Autonomy Institute →</a><a href="/showrooms">All TA-14 showrooms →</a></div>
   <p>FGDT showroom review v0.1. This is an independent TA-14 architectural teaching and commercial-development proposal, not an independently certified implementation or an operational deployment. Concept illustration and synthetic outputs only. Research citations and full exhibit artwork are subject to final editorial and technical review.</p>
   <strong>TA-14 AUTHORITY GOVERNANCE INSTITUTION</strong>
  </footer>
 </main>;
}
