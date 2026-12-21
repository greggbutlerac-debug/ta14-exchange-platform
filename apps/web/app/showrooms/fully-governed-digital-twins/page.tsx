'use client';
import {useEffect,useRef,useState} from 'react';
import './showroom.css';
import {exhibitLessons} from './exhibit-lessons';

const exhibits=[
  "Two buildings, two digital twins",
  "Reality integrity",
  "Identity integrity: bind the physical and digital identities",
  "Contextual integrity: the operating envelope",
  "Intelligence proposes — capability is not authority",
  "Independent execution authority",
  "Admissible evidence",
  "Applicable authority",
  "Established standing",
  "The four governance determinations",
  "Destination-side enforcement",
  "Temporal authority and revocation",
  "Independent outcome verification",
  "Reality Execution Records (RER)",
  "Recursive consequence governance",
  "Governed HVAC: energy and environmental outcomes",
  "One governance architecture, multiple industries",
  "Qualification and commercial collaboration"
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
const caseLessons=[
  "All three foundations are satisfied, and the destination checks remain valid in this scenario. The bounded movement is released. A separately simulated position observation matches acceptance criteria; that only verifies the illustrated movement, not overall IAQ.",
  "The proposed action relies on required evidence that is no longer fresh enough. HOLD preserves that deficiency. Obtain qualifying evidence and examine the full request again before any release.",
  "The grant was withdrawn before execution. Earlier approval cannot override present authority. DENY prevents release and preserves the revocation in the decision record.",
  "The requester is known, but its delegated scope does not include this asset. DENY protects the destination even though the proposed action might otherwise be useful.",
  "A documented conflict is reserved for designated authority. ESCALATE routes the matter without releasing the requested operation. A subsequent decision requires fresh examination.",
  "The destination receives an unmediated command. DENY represents the hypothetical enforcement of the protected pathway. This case shows why a decision engine is not enough if alternate write paths remain uncontrolled.",
  "The proposal was permitted, but no qualifying independent observation confirms the actual movement. ALLOW is the pre-execution decision, not certification of the result. Preserve the unresolved consequence and hold any retry under the scenario rules.",
  "Outstanding obligations from a prior unresolved outcome prevent the next release in this scenario. HOLD preserves the requirement for reassessment and a new determination before recovery."
] as const;
const money=(value:number)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(value);
const num=(value:number)=>new Intl.NumberFormat('en-US',{maximumFractionDigits:1}).format(value);
const mail='mailto:ta14admissibleexecution@gmail.com?subject='+encodeURIComponent('FGDT — scoped partner evaluation')+'&body='+encodeURIComponent('Organization:\nContact:\nExisting twin platform:\nAsset / site type:\nProposed bounded action:\nAvailable measurement and feedback:\nPreferred meeting time:\n\nPlease contact us about a scoped 60-day non-production evaluation.');

export default function FGDTShowroom(){
 const [audio,setAudio]=useState<{id:number;state:'playing'|'paused'}|null>(null);
 const [audioMessage,setAudioMessage]=useState('');
 const narrationGeneration=useRef(0);
 const speech=useRef<SpeechSynthesisUtterance|null>(null);
 useEffect(()=>()=>{narrationGeneration.current+=1;speech.current=null;if(typeof window!=='undefined'&&'speechSynthesis' in window)window.speechSynthesis.cancel();},[]);
 const stop=()=>{narrationGeneration.current+=1;speech.current=null;if('speechSynthesis' in window)window.speechSynthesis.cancel();setAudio(null);};
 function listen(i:number,words:string){
  if(!('speechSynthesis' in window)){setAudioMessage('This browser does not support narration. Read the transcript below the exhibit.');return;}
  stop();setAudioMessage('');
  const generation=narrationGeneration.current;
  const voices=window.speechSynthesis.getVoices();
  const voice=voices.find(v=>v.name==='Samantha')||voices.find(v=>v.lang.startsWith('en'));
  // Short utterances keep lengthy narration more reliable on browsers which cap speech length.
  const chunks=words.split(/(?<=[.!?])\s+/);
  const segments:string[]=[];
  for(const chunk of chunks){
   for(const piece of (chunk.length<=240?[chunk]:chunk.match(/\S+(?:\s+\S+){0,24}/g)||[chunk])){
    const last=segments[segments.length-1];
    if(last&&last.length+piece.length+1<=240)segments[segments.length-1]=last+' '+piece.trim();
    else segments.push(piece.trim());
   }
  }
  const speakNext=(index:number)=>{
   if(narrationGeneration.current!==generation)return;
   if(index>=segments.length){speech.current=null;setAudio(null);return;}
   const u=new SpeechSynthesisUtterance(segments[index]);
   if(voice)u.voice=voice;u.lang='en-US';u.rate=.94;
   speech.current=u;
   u.onend=()=>{if(speech.current===u&&narrationGeneration.current===generation)speakNext(index+1);};
   u.onerror=()=>{if(speech.current===u&&narrationGeneration.current===generation){speech.current=null;setAudio(null);setAudioMessage('Audio could not play. The full transcript remains available.');}};
   window.speechSynthesis.speak(u);
  };
  setAudio({id:i,state:'playing'});speakNext(0);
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
 const breakEven=baseline*rate>0?cost/(baseline*rate)*100:null;
 const constrained=(raw:string,max:number)=>Math.max(0,Math.min(max,Number(raw)||0));
 return <main className="fgdt">
  <nav className="fgdt-nav fgdt-pad" aria-label="Showroom navigation">
   <a href="/showrooms" className="fgdt-brand">TA-14 EXCHANGE <span>/</span> SHOWROOM LIBRARY</a>
   <div><a href="#exhibits">18 exhibits</a><a href="#lab">Execution lab</a><a href="#calculator">Value model</a><a href="#partner">Partner inquiry</a></div>
  </nav>
  <header className="fgdt-hero">
   <div className="fgdt-pad fgdt-hero-copy">
    <p className="fgdt-kicker">TA-14 Authority Governance Institution · Educational showroom</p>
    <h1>Fully Governed<br/><em>Digital Twins.</em></h1>
    <p className="fgdt-lead">From physical reality to verified consequence.</p>
    <p>Intelligence proposes. Authority authorizes. Reality verifies.</p><p className="fgdt-hero-intro">A digital twin may model and optimize a building. TA-14’s proposed Fully Governed Digital Twin architecture establishes an independent boundary between that intelligence and real-world consequences — then requires the outcome to be independently observed.</p>
    <div className="fgdt-actions"><a className="fgdt-primary" href="#exhibits">Enter the showroom →</a><a href="#lab">Run the synthetic examination</a></div>
   </div>
   <figure className="fgdt-hero-art"><img src="/fgdt/hero.webp" alt="Conceptual cutaway of a real commercial building and a cyan digital twin, separated by a gold execution authority checkpoint with an independent observation path."/><figcaption>Architectural concept illustration — not an operational product screenshot.</figcaption></figure>
  </header>
  <section className="fgdt-pad fgdt-intro" id="exhibits">
   <div><p className="fgdt-kicker">The difference</p><h2>A twin can tell you what <em>can</em> happen. Who decides what <em>may</em> happen?</h2><p>Connected equipment, sophisticated models and optimized recommendations do not, by themselves, establish permission to change the physical world. This guided showroom explains how TA-14’s proposed Fully Governed Digital Twin (FGDT) architecture is designed to separate intelligence from execution authority, preserve evidence, enforce boundaries and verify outcomes.</p><p className="fgdt-intro-detail">Follow a hypothetical commercial-building ventilation request throughout the 18 exhibits: from physical observation, through proposal and independent determination, to destination enforcement, independent outcome verification and recursive governance. Each exhibit explains the image, the architectural responsibility and an illustrative application.</p><p className="fgdt-disclaimer">This is an educational architecture and integration roadmap, not a conformance checklist, commissioned installation or claim of software qualification. All example operating values are hypothetical.</p></div>
   <aside><h3>Explore the sequence</h3><ol>{exhibits.map((name,i)=><li key={name}><a href={'#exhibit-'+(i+1)}>{name}</a></li>)}</ol></aside>
  </section>
  <section className="fgdt-pad fgdt-overview"><h2>The three foundations of independent determination</h2><p>A proposed consequence must be examined against the evidence that supports it, the authority that governs it, and the standing of the requester.</p><div className="fgdt-foundations"><div><h3>Admissible Evidence (AE)</h3><p>Is the evidence reliable, current, relevant and adequate for this consequence?</p></div><div><h3>Applicable Authority (AA)</h3><p>Which current permission, rule or limitation actually governs this asset and action?</p></div><div><h3>Established Standing (ES)</h3><p>Does this particular requester have the delegated right to invoke that authority within scope?</p></div></div><p>AuthorityGate™ represents the independent execution boundary. Reality Execution Records (RER) preserve the chain of determination, release or refusal and observed consequence. Recursive Consequence Governance re-examines subsequent actions when new outcomes create obligations.</p></section>
  <p role="status" className="fgdt-pad fgdt-audio-status">{audioMessage}</p>
  {exhibits.map((name,i)=>{const detail=exhibitLessons[i];const words=[name, 'What you are seeing. '+detail.see, 'How governance works. '+detail.explain, 'Practical example. '+detail.example, 'What we learned. '+detail.take, 'Next. '+detail.next].join(' ');return (
   <article className="fgdt-exhibit" key={name} id={'exhibit-'+(i+1)}>
    <header className="fgdt-pad fgdt-exhibit-title"><span>EXHIBIT {String(i+1).padStart(2,'0')} / 18</span><h2>{name}</h2></header>
    <figure className="fgdt-exhibit-art">
     <img src={'/fgdt/exhibit-'+String(i+1).padStart(2,'0')+'.webp'} alt={detail.see} width={i>=10&&i<=13?1672:1344} height={i>=10&&i<=13?941:756} loading="lazy" decoding="async"/>
    </figure>
    <div className="fgdt-pad fgdt-narration">
     <div className="fgdt-audio-panel"><h3>Guided narration</h3><p>Listen to the complete exhibit explanation and practical example. Samantha when available; English fallback.</p><div className="fgdt-audio-controls">
      {audio?.id===i?<><button onClick={togglePause}>{audio.state==='playing'?'Pause':'Resume'}</button><button onClick={stop}>Stop</button></>:<button onClick={()=>listen(i,words)}>▶ Listen</button>}
     </div><p className="fgdt-narration-time">Approximately {Math.max(1,Math.ceil(words.split(/\s+/).length/155))} min</p></div><div className="fgdt-transcript"><h3>What you’re seeing</h3><p>{detail.see}</p><h3>How governance works</h3><p>{detail.explain}</p><div className="fgdt-example"><h3>Practical example</h3><p>{detail.example}</p></div></div>
    </div>
    <div className="fgdt-transition fgdt-pad"><div><h4>What we just learned</h4><p>{detail.take}</p></div><div><h4>What we’re about to learn</h4><p>{detail.next}</p><a href={i<17?'#exhibit-'+(i+2):'#lab'}>Continue →</a></div></div>
   </article>);})}
  <section id="lab" className="fgdt-pad fgdt-section">
   <p className="fgdt-kicker">Interactive synthetic examination</p><h2>Can the twin act?</h2><p>Follow the same hypothetical outdoor-air damper request through eight distinct governance situations. Choose a scenario and compare the evidence, current authority, requester standing and destination conditions. The result distinguishes an independent determination from release and from actual consequence verification.</p><p className="fgdt-disclaimer">This is fixed, browser-only educational logic using hypothetical values. It is not connected to AuthorityGate software, a BMS or physical equipment, and does not establish the correct settings for any actual building.</p>
   <div className="fgdt-lab">
    <div className="fgdt-lab-input"><label htmlFor="fgdt-scenario">Choose the scenario</label><select id="fgdt-scenario" value={scenario} onChange={e=>{setScenario(Number(e.target.value));setExamined(false);}}>{cases.map((x,i)=><option key={x.name} value={i}>{x.name}</option>)}</select><div className="fgdt-proposed"><span>Proposed action</span><strong>Set outdoor-air damper to 65%</strong><span>Simulated initial position: 30%</span></div><button className="fgdt-primary" onClick={()=>setExamined(true)}>Evaluate at destination</button><button onClick={()=>setExamined(false)}>Reset examination</button></div>
    <div className="fgdt-lab-result" aria-live="polite"><span className="fgdt-kicker">Determination</span><strong className={'fgdt-determination '+(examined?'fgdt-'+c.determination.toLowerCase():'')}>{examined?c.determination:'NOT EVALUATED'}</strong><p>{examined?c.reason:'Choose a scenario and evaluate the request.'}</p>{examined&&<div className="fgdt-case-explanation"><h3>What this scenario examines</h3><p>{caseLessons[scenario]}</p></div>}<div className="fgdt-record"><span>Release</span><b>{examined?(c.release?'Simulated bounded release':'Not released'):'—'}</b><span>Consequence record</span><b>{examined?c.outcome:'Awaiting evaluation'}</b></div></div>
   </div>
   <p className="fgdt-disclaimer">Real-world safety interlocks and emergency precedence must be preserved. Successful synthetic cases do not establish implementation security, production readiness or field performance.</p>
  </section>
  <section id="calculator" className="fgdt-pad fgdt-section">
   <p className="fgdt-kicker">Illustrative commercial value model</p><h2>Make the economics examinable.</h2><p>Energy savings are one part of the economic question. A fully governed HVAC evaluation should also establish whether the required environmental conditions were protected during occupied operation, and what it cost to maintain them. This model deliberately isolates hypothetical electrical costs so the assumptions remain visible.</p><div className="fgdt-value-notes"><div><h3>Measure delivered performance</h3><p>Time-align measured thermal output (BTU/h) and electrical input (kW); integrate over matching intervals to obtain BTU and kWh, with declared system boundaries and uncertainty. A unit conversion or nameplate rating alone is not proof of actual output.</p></div><div><h3>Verify the occupied environment</h3><p>Identify the environmental criteria, occupied person-hours, measurement quality and independent verification needed to assess whether the intended conditions were maintained. Preserve unresolved outcomes, not assumed compliance.</p></div><div><h3>Account for the costs</h3><p>Combine measured electrical energy and applicable tariffs with relevant operating, evaluation and other in-scope costs. Compare operating strategies over suitable conditions and verified outcomes, rather than comparing bills alone.</p></div></div>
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
     <div><span>Baseline electricity cost per occupied person-hour</span><strong>{hours>0?'$'+(baseline*rate/hours).toFixed(4):'Not defined (zero hours)'}</strong></div>
     <div><span>Modeled remaining electricity cost + entered cost per occupied person-hour</span><strong>{hours>0?'$'+(((baseline-shifted)*rate+cost)/hours).toFixed(4):'Not defined (zero hours)'}</strong></div>
     <div><span>Electrical energy reduction needed to offset entered annual cost</span><strong>{breakEven===null?'Not defined':num(breakEven)+'%'}</strong><p>{breakEven!==null&&breakEven>100?'Not achievable through electricity reductions alone under these assumptions.':'Break-even from electricity reductions only; no environmental value is monetized.'}</p></div>
    </div>
   </div>
   <p className="fgdt-disclaimer">Modeled reduction = baseline kWh × reduction percentage. Gross cost difference = reduction × entered tariff. Annual balance = gross difference minus entered cost. Per-person-hour outputs divide the relevant modeled annual electricity and entered costs by all entered occupied person-hours, not verified protected person-hours. This is an energy-cost sensitivity model, not a measured cost of environmental protection. An actual Atmospheric Integrity Records assessment must time-align calibrated thermal output (BTU/h), electrical input (kW), tariffs, occupancy and independently verified environmental outcomes, then evaluate applicable constraints. It must account for actual operating conditions, uncertainty and all relevant costs.</p>
  </section>
  <section className="fgdt-pad fgdt-section" id="partner">
   <p className="fgdt-kicker">Interoperability and partnership</p><h2>Bring the twin you already have.</h2><p>We welcome equipment manufacturers, building owners, facilities teams, digital twin developers, integrators and research institutions to define a bounded technical examination. The aim is to retain useful existing intelligence and infrastructure while determining whether an independently governed execution pathway can be integrated and examined for a specific use case.</p>
   <div className="fgdt-partner-grid">
    <div><h3>01 · Scope</h3><p>Identify the existing twin and asset, one candidate consequence, available read/write interfaces, responsible authority and independent evidence. Establish which execution pathways, safeguards, limits and outcomes are in scope.</p></div>
    <div><h3>02 · 60-day evaluation proposal</h3><p>Agree written non-production scope, technical prerequisites, roles, evidence criteria, test environment, commercial terms and acceptance conditions. Test all four determinations, changed authority, attempts to bypass the declared boundary, missing feedback and recovery. Availability is subject to qualification and written agreement.</p></div>
    <div><h3>03 · Examine before release</h3><p>Review the documented determinations, release/refusal records, independent observations, acceptance comparisons, defects and unresolved obligations. Decide whether to hold, correct, repeat examination or advance toward separate qualification. No live deployment is implied.</p></div>
   </div>
   <div className="fgdt-actions"><a className="fgdt-primary" href={mail}>Prepare partner evaluation inquiry →</a><a href="/connect">Use Exchange contact page</a></div><p className="fgdt-disclaimer">Email action opens a prefilled draft; no message is sent automatically. No binding pricing, certification or production commitment is made here.</p>
  </section>
  <footer className="fgdt-pad fgdt-footer">
   <h2>Architecture and examination resources</h2><div className="fgdt-links"><a href="/worlds/authoritygate">AuthorityGate™ →</a><a href="/showrooms/fully-governed-building-automation">Fully Governed Building Automation →</a><a href="/showrooms/recursive-consequence-governance">Recursive Consequence Governance →</a><a href="/indoor-air-governance">Indoor Air Quality Governance →</a><a href="/showrooms/fully-governed-autonomy-institute">Fully Governed Autonomy Institute →</a><a href="/showrooms">All TA-14 showrooms →</a></div>
   <p>FGDT showroom v0.3. This is an independent TA-14 architectural teaching and commercial-development proposal, not an independently certified implementation or an operational deployment. All artwork is conceptual educational illustration, not operational screenshots or evidence of qualification. Synthetic outputs are illustrative. Architecture and software qualification remain distinct; any actual implementation requires separate examination.</p>
   <strong>TA-14 AUTHORITY GOVERNANCE INSTITUTION</strong>
  </footer>
 </main>;
}
