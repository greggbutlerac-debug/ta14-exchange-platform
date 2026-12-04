'use client';
import {useEffect,useRef,useState} from 'react';
const exhibits=[
  {
    "name": "The National Evidence Gap",
    "image": "The National Evidence Gap Exhibit.png",
    "question": "What can the ROE indicators establish, and what remains unobserved?",
    "requirement": "Distinguish national indicators, local observations and individual exposure. Preserve sampling frame, inclusion probabilities and missingness.",
    "boundary": "A convenience sample cannot establish national prevalence. AIR is not a sampling network."
  },
  {
    "name": "Indoor and Outdoor Atmospheric Reality",
    "image": "Indoor and Outdoor Atmospheric Reality.png",
    "question": "Can outdoor conditions explain or constrain an indoor intervention?",
    "requirement": "Pair indoor observations with time-aligned outdoor evidence, intake location, airflow state, weather, source identity and uncertainty.",
    "boundary": "Outdoor stations may not represent intake conditions; qualify mismatches."
  },
  {
    "name": "Measurement Integrity",
    "image": "Measurement Integrity_ From Sensor to Evidence.png",
    "question": "Can an observation be traced to a suitable instrument and method?",
    "requirement": "Record instrument identity, calibration, method, range, uncertainty, time and quality flags. Preserve raw readings.",
    "boundary": "Cryptographic integrity does not establish sensor accuracy."
  },
  {
    "name": "Spatial and Temporal Coverage",
    "image": "Spatial and Temporal Coverage Exhibit.png",
    "question": "Does a reading represent the occupied space and relevant interval?",
    "requirement": "Identify zone, height, occupied interval, sampling gaps and pollutant-specific evidence freshness.",
    "boundary": "Missing data are neither zero nor evidence of safety."
  },
  {
    "name": "Atmospheric Integrity Records (AIR)",
    "image": "Atmospheric Integrity Records Infographic (2).png",
    "question": "Can environmental evidence remain attributable through its lifecycle?",
    "requirement": "Preserve record ID, source, location, times, units, uncertainty, calibration, provenance, quality and revision lineage.",
    "boundary": "A valid record may still be inadmissible for a particular decision."
  },
  {
    "name": "Occupant Exposure",
    "image": "Occupant Exposure Research Architecture.png",
    "question": "How does a zone measurement relate to human exposure?",
    "requirement": "Distinguish concentration, exposure and dose; use justified occupancy context while minimizing personal information.",
    "boundary": "A single room sensor does not establish individual dose or health effects."
  },
  {
    "name": "Pollutant Completeness",
    "image": "Pollutant Completeness_ Indoor Air Evidence.png",
    "question": "Which hazards remain outside the measurement system?",
    "requirement": "Register measured and unmeasured hazards and methods, including CO₂, particles, CO, radon, VOCs and moisture.",
    "boundary": "CO₂ alone is not a comprehensive air-safety indicator."
  },
  {
    "name": "Competing Environmental Objectives",
    "image": "Governed Trade-Offs_ TA-14 Research Architecture.png",
    "question": "What happens when improving one condition worsens another?",
    "requirement": "Document objectives, safety constraints and escalation for ventilation, outdoor pollution, thermal conditions and energy.",
    "boundary": "Site-specific legal requirements and competent authorities govern permissible interventions."
  },
  {
    "name": "Admissible Environmental Intelligence",
    "image": "Evidence-Bounded Environmental Intelligence.png",
    "question": "When is a model output fit to support a consequential decision?",
    "requirement": "Bind the model version, input record IDs, assumptions, uncertainty and proposed action; separate prediction from permission.",
    "boundary": "Model confidence cannot establish execution authority."
  },
  {
    "name": "Intervention Authority",
    "image": "Intervention Authority Neon Infographic.png",
    "question": "Who may authorize a change to a physical system?",
    "requirement": "Establish AE, AA and ES with scoped actor, action, destination, parameters, validity and revocation.",
    "boundary": "Dashboard access or a recommendation does not create authority."
  },
  {
    "name": "Execution-Time Governance",
    "image": "Execution-Time Governance Architecture.png",
    "question": "What if conditions change after a decision but before execution?",
    "requirement": "Reassess AE, AA and ES at the execution boundary; ALLOW, HOLD, DENY or ESCALATE based on current conditions.",
    "boundary": "A prior approval is insufficient when evidence or authority changes."
  },
  {
    "name": "TA-14 AuthorityGate Enforcement",
    "image": "AuthorityGate Enforcement Architecture.png",
    "question": "Can a refused action reach the actuator through another path?",
    "requirement": "Evaluate protected command mediation, single-use scoped authorizations, bypass routes and emergency controls.",
    "boundary": "No installed-building enforcement certification or bypass-resistance claim is made."
  },
  {
    "name": "Independent Outcome Verification",
    "image": "Independent Outcome Verification Architecture.png",
    "question": "Did the authorized action produce the intended physical consequence?",
    "requirement": "Distinguish command receipt, actuator feedback, observed environmental response and independent outcome determination.",
    "boundary": "A command receipt is not proof of physical change or human health protection."
  },
  {
    "name": "National Research and Pilot Framework",
    "image": "EPA National Research Pilot Framework.png",
    "question": "How could the architecture be evaluated without overstating its reach?",
    "requirement": "Examine a simulator first, then approved shadow-mode and controlled field studies; national inference requires representative sampling.",
    "boundary": "No autonomous field intervention without approvals and safeguards; publish negative and inconclusive findings."
  }
];
const lessons=[["Distinguish the national evidence gap from the limitations of individual building observations.","National inference requires a defensible sampling design; local records alone cannot close the national gap."],["Explore why indoor air must be understood alongside outdoor conditions.","Outdoor evidence provides context, but its relevance to the actual intake must be established."],["Follow the path from a sensor reading to attributable measurement evidence.","Record integrity and measurement accuracy are separate requirements."],["Examine whether measurements cover the relevant places and occupied times.","Unobserved spaces and periods must remain explicitly unknown."],["Discover how AIR preserves environmental observations and their lineage.","Preserved records support examination, but admissibility depends on the intended use."],["Separate measured concentration from personal exposure and dose.","Occupancy context matters, and a room reading cannot establish individual health effects."],["Identify the hazards that a limited sensor suite cannot observe.","A pollutant inventory must explicitly distinguish measured and unmeasured hazards."],["Examine conflicts between ventilation, outdoor pollution, comfort and energy.","Improving one objective does not justify ignoring other constraints."],["Distinguish environmental predictions from evidence suitable for consequential decisions.","Model confidence is not permission to act."],["Identify the evidence, authority and standing needed for a bounded intervention.","A recommendation or dashboard privilege cannot substitute for applicable authority."],["Explore why authorization must remain valid when execution occurs.","Changed evidence or revoked authority can invalidate an earlier approval."],["Examine how a protected execution boundary could prevent unauthorized commands.","A determination label alone does not prove enforcement or bypass resistance."],["Distinguish a command acknowledgement from independently observed physical outcomes.","Execution and verified environmental consequence require separate evidence."],["Explore a staged research program with explicit approval and validation boundaries.","Simulation, shadow-mode and controlled field examination are distinct from national validation."]];
const scenarios=[{label:'T0 · Proposal only',expected:'HOLD',why:'A recommendation has not yet established authorization to actuate.'},{label:'T1 · Outdoor evidence stale',expected:'HOLD',why:'Required fresh outdoor observations are unavailable.'},{label:'T2 · Authority revoked',expected:'DENY',why:'The authority was revoked before commitment.'},{label:'T3 · Evidence and authority restored',expected:'ALLOW',why:'Illustrative only: all constraints, evidence, authority and standing must pass.'},{label:'T4 · Damper stuck',expected:'ESCALATE',why:'Command receipt does not establish physical outcome; initiate independent discrepancy review.'}];
export default function EPAResearchShowroom(){const [playing,setPlaying]=useState<number|null>(null);const [choice,setChoice]=useState('');const [scenario,setScenario]=useState(1);const voiceRef=useRef<SpeechSynthesisUtterance|null>(null);const speak=(i:number)=>{if(!('speechSynthesis' in window))return;window.speechSynthesis.cancel();const e=exhibits[i];const u=new SpeechSynthesisUtterance('Exhibit '+(i+1)+'. '+e.name+'. What we are about to learn. '+lessons[i][0]+' '+e.question+' Architectural requirement. '+e.requirement+' Acceptance boundary. '+e.boundary+' What we just learned. '+lessons[i][1]+' What we will learn next. '+(lessons[i+1]?.[0]||'Apply these principles in the synthetic classroom examination.'));const vs=window.speechSynthesis.getVoices();u.voice=vs.find(v=>v.name==='Samantha')||vs.find(v=>v.lang.startsWith('en'))||null;u.rate=.85;u.onend=()=>setPlaying(null);u.onerror=()=>setPlaying(null);voiceRef.current=u;setPlaying(i);window.speechSynthesis.speak(u)};useEffect(()=>()=>window.speechSynthesis?.cancel(),[]);let current=scenarios[scenario];return <main style={{background:'#061524',color:'#f0f9ff',minHeight:'100vh',padding:'35px max(20px,5vw)',fontFamily:'system-ui,Arial',lineHeight:1.65}}><div style={{maxWidth:1150,margin:'auto'}}><p style={{color:'#67e8f9',letterSpacing:2,fontWeight:700}}>TA-14 AUTHORITY GOVERNANCE INSTITUTION · TA14-EPA-001 · v0.1</p><h1 style={{fontSize:'clamp(32px,5vw,62px)',lineHeight:1.12,marginBottom:12}}>Beyond Indoor Air Quality Monitoring</h1><p style={{fontSize:21,color:'#b7d6e6'}}>An Architectural Response to the EPA’s National Environmental Evidence Gap</p><p style={{background:'#102d43',padding:18,borderLeft:'4px solid #38bdf8'}}>Independent TA-14 prepublication research proposal. No EPA endorsement, partnership, field validation, independent certification, or nationwide monitoring deployment is claimed. Illustrations and test values are synthetic, not observed results.</p><p>EPA's Report on the Environment describes a limitation in nationally representative indoor air quality indicators. This 14-exhibit examination explores how attributable environmental evidence might support separately authorized interventions and independent outcome verification.</p><p><a href="/TA14-EPA-001_v0.1%20(1).pdf" target="_blank" rel="noopener noreferrer" style={{color:'#67e8f9',fontWeight:700}}>Read the 18-page technical PDF (v0.1)</a> · <a href="https://www.epa.gov/report-environment/indoor-air-quality" target="_blank" rel="noopener noreferrer" style={{color:'#67e8f9'}}>EPA source</a></p><nav aria-label="Exhibits" style={{display:'flex',flexWrap:'wrap',gap:8,margin:'26px 0'}}>{exhibits.map((e,i)=><a key={i} href={'#exhibit-'+(i+1)} style={{border:'1px solid #26637c',borderRadius:7,padding:'5px 11px',color:'#90ecfa',textDecoration:'none'}}>{String(i+1).padStart(2,'0')}</a>)}</nav>{exhibits.map((e,i)=><section id={'exhibit-'+(i+1)} key={i} style={{margin:'38px 0',padding:'clamp(15px,3vw,30px)',border:'1px solid #23617c',borderRadius:14,background:'#0b2033'}}><p style={{color:'#67e8f9',fontWeight:700}}>EXHIBIT {String(i+1).padStart(2,'0')} / 14 · PROPOSED RESEARCH ARCHITECTURE</p><h2 style={{fontSize:'clamp(24px,3vw,34px)',margin:'0 0 10px'}}>{e.name}</h2><p><strong>Research question:</strong> {e.question}</p><div style={{borderLeft:'3px solid #38bdf8',padding:'10px 16px',margin:'18px 0',background:'#102d43'}}><h3>What we are about to learn</h3><p>{lessons[i][0]}</p></div><img src={'/'+encodeURIComponent(e.image)} alt={'Illustrative research graphic for '+e.name} loading="lazy" style={{width:'100%',height:'auto',borderRadius:8,background:'#112a3e'}}/><p><strong>Architectural requirement:</strong> {e.requirement}</p><p><strong>Acceptance boundary:</strong> {e.boundary}</p><div style={{borderLeft:'3px solid #38bdf8',padding:'10px 16px',margin:'18px 0',background:'#102d43'}}><h3>What we just learned</h3><p>{lessons[i][1]}</p><h3>What we will learn next</h3><p>{lessons[i+1]?.[0]||'Apply these principles in the synthetic classroom examination.'}</p></div><button onClick={()=>{if(playing===i){window.speechSynthesis?.cancel();setPlaying(null)}else speak(i)}} style={{background:'#075874',color:'white',border:0,borderRadius:6,padding:'10px 15px',cursor:'pointer'}}>{playing===i?'Stop narration':'Listen to exhibit'} </button><p style={{fontSize:13,color:'#a6bfd0'}}>Uses Samantha when available in the browser, otherwise an English voice; no prerecorded audio is claimed.</p></section>)}<section style={{background:'#0c2b40',border:'1px solid #177b98',borderRadius:14,padding:25,margin:'40px 0'}}><h2>Synthetic examination · One classroom, one intake damper</h2><p><strong>Invented fixture:</strong> CO₂ rises from 800 to 1400 ppm; outdoor PM₂.₅ from 12 to 150 µg/m³; the proposed damper change is 30% to 60%. These are not operational limits or health recommendations.</p><label htmlFor="case">Choose a scenario</label><select id="case" value={scenario} onChange={e=>{setScenario(Number(e.target.value));setChoice('')}} style={{display:'block',background:'#fff',color:'#001c2b',padding:10,maxWidth:'100%',margin:'10px 0'}}>{scenarios.map((s,i)=><option key={i} value={i}>{s.label}</option>)}</select><p>What disposition should the synthetic examiner expect?</p><div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{['ALLOW','HOLD','DENY','ESCALATE'].map(x=><button key={x} onClick={()=>setChoice(x)} style={{padding:'10px 16px',background:choice===x?'#0e7490':'#183b51',border:'1px solid #4b9db4',color:'white',borderRadius:7}}>{x}</button>)}</div>{choice&&<p role="status"><strong>{choice===current.expected?'Matched expected disposition.':'Compare with proposed disposition: '+current.expected+'.'}</strong> {current.why} This is a teaching fixture, not a recorded execution test.</p>}</section><p style={{color:'#adc8d8'}}>Research status: proposed and unexamined. This page makes no claim of EPA participation, operational authorization or verified health outcomes.</p></div></main>}
