'use client';

import {useEffect,useMemo,useRef,useState} from 'react';
import Link from 'next/link';
import './quali-breeze.css';

type Lesson={title:string;eyebrow:string;image:string;summary:string;detail:string;question:string;learned:string;next:string};
const resource=(name:string)=>'/'+encodeURIComponent(name);
const pdf=resource('TA14-QB-GH-001_v0.2_Founding_Partnership_Review (2).pdf');
const lessons:Lesson[]=[
 {title:'Every Breath Matters',eyebrow:'HEALTH · EXPOSURE · COMMUNITY',
 image:'Every Breath Matters in Kasoa.png',
 summary:'A concentration reading is not the same as a person’s exposure. Airborne particles can be inhaled, but where people spend time, duration, and individual circumstances affect risk.',
 detail:'Learn the difference between PM10, PM2.5 and other airborne pollutants. Smaller particles can penetrate more deeply into the respiratory system. This exhibit uses conceptual scenes and is not a diagnosis or a measurement of any named child or neighborhood.',
 question:'What would we need to know before claiming that an individual’s exposure has changed?',
 learned:'A visible plume is one clue; an unseen pollutant, exposure duration and a reliable measurement all matter. The image illustrates a mechanism, not a local health finding.',
 next:'Identify possible pollution sources in Kasoa without assuming that one source explains every reading.'},
 {title:'Understanding Kasoa',eyebrow:'LOCAL REALITY · MULTIPLE SOURCES',
 image:'Kasoa_ Understanding Air Pollution Sources.png',
 summary:'Traffic emissions, dust, cooking and open waste burning can all contribute to local air conditions. Wind, distance and activity patterns influence who encounters each source.',
 detail:'Before designing an intervention, a local team should map candidate monitoring locations, land use, waste services, road conditions and community priorities. Kasoa is a proposed pilot context, not an approved or surveyed project site.',
 question:'How could wind and weather change the interpretation of a roadside sensor?',
 learned:'Source identification requires context and corroboration. A dramatic image of burning waste does not prove the fraction of pollution caused by burning.',
 next:'Look beyond what the eye can see and distinguish particle size from pollutant concentration.'},
 {title:'The Invisible Consequence',eyebrow:'MICROSCOPIC PARTICLES · UNCERTAINTY',
 image:'The Invisible Consequence_ Airborne Particles.png',
 summary:'Apparently clear air can contain suspended particles and gases. PM10 and PM2.5 classify particles by aerodynamic diameter, not by how dangerous an individual sample is.',
 detail:'Particle illustrations are not to scale and a conventional classroom microscope does not, on its own, establish ambient PM2.5 mass concentration. Monitoring methods, sampling location and uncertainty must accompany any claim about an environmental condition.',
 question:'Would a single PM2.5 number establish where a pollutant came from or what happened to one person?',
 learned:'Visibility and particle diagrams are teaching aids. The physical condition must be established using suitable, attributable observations.',
 next:'Explore what an educational school pilot can do—and what it cannot yet claim.'},
 {title:'Protecting the Next Generation',eyebrow:'SCHOOLS · CONSENT · STEWARDSHIP',
 image:'Protecting the Next Generation.png',
 summary:'Schools can teach environmental literacy and potentially host carefully governed monitoring, but installing a monitor does not itself prove a healthier learning environment.',
 detail:'Any proposed site needs school leadership approval, safe instrument placement, maintenance ownership, accessible teaching materials and a clear route to raise concerns. Do not collect identifiable student health information for this demonstration. The school name and monitor graphics in the artwork are illustrative, not verified Quali-Breeze installations.',
 question:'Who must authorize the installation, and who would respond if the equipment stopped reporting?',
 learned:'A school monitoring initiative needs educational value, consent, safe placement, maintenance and a responsible decision-maker.',
 next:'See the additional work needed to turn a number on a screen into evidence another person can examine.'},
 {title:'From Measurement to Evidence',eyebrow:'ATMOSPHERIC INTEGRITY RECORDS · AIR',
 image:'From Measurement to Evidence.png',
 summary:'An instrument reading becomes more useful when its provenance, time, place, units, quality and limitations remain attached to it.',
 detail:'A proposed Atmospheric Integrity Record (AIR) retains instrument ID, site, timestamp and time zone, calibration or comparison status, averaging period, uncertainty, missing data and corrections. The numerical readings shown in the illustration are fictional examples, not Kasoa field observations. Quality review may leave a record unresolved rather than automatically admit it.',
 question:'If the sensor clock is wrong or humidity affects the reading, what should an independent reviewer see?',
 learned:'Measurement integrity requires traceability and visible limitations; a polished dashboard does not establish admissible evidence by itself.',
 next:'Ask what practical alternatives a community needs before it can reduce open burning.'},
 {title:'Alternatives to Burning',eyebrow:'SERVICE FEASIBILITY · PRACTICAL PREVENTION',
 image:'Community Air Learning at Sunset.png',
 summary:'Communities cannot be expected to stop open waste burning without feasible alternatives for collection, safe storage, segregation and lawful handling.',
 detail:'The artwork emphasizes community learning. The implementation test is harder: confirm collection coverage, costs, operator permissions, worker safety, downstream recycling and disposal, and whether the intervention would merely shift pollution elsewhere. Education and service design must reinforce one another. No local service capacity is asserted as fact.',
 question:'Where would the waste go after a neighborhood stops burning it?',
 learned:'Awareness is necessary but insufficient; a proposed intervention must be feasible, accessible, lawful and safe throughout the waste stream.',
 next:'See how residents can shape priorities and challenge the environmental record.'},
 {title:'Empowering Communities',eyebrow:'VOICE · CORRECTION · LOCAL LEADERSHIP',
 image:'Empowering Communities Through Action.png',
 summary:'Residents are not passive recipients of a technical program. They help identify problems, test whether proposed solutions are usable and question claims of success.',
 detail:'A meaningful engagement plan provides accessible languages, non-digital ways to respond, complaint and correction channels, and protections against identifying or stigmatizing households. Graphs and favorable check marks in the artwork are aspirational, not measured community outcomes.',
 question:'How can a resident dispute a measurement or describe an unintended consequence?',
 learned:'Community participation includes the right to ask questions, document objections and influence proposed actions.',
 next:'Locate the boundary between having environmental evidence and having the authority to intervene.'},
 {title:'Environmental Integrity Governance',eyebrow:'EVIDENCE · AUTHORITY · CONSEQUENCE',
 image:'Environmental Integrity Learning Studio.png',
 summary:'Observation informs decisions; it never grants permission on its own. Environmental Integrity Governance (EIG) asks who may act, why, within what limits and with what consequence-review obligations.',
 detail:'For a proposed intervention, record Admissible Evidence, Applicable Authority and Established Standing. Identify the actual decision-maker and the execution scope. ALLOW, HOLD, DENY and ESCALATE are conceptual dispositions: an environmental dashboard is not a substitute for Ghanaian statutory or site authority. The illustrated participants and technological controls are conceptual.',
 question:'What happens when the evidence looks favorable but site permission is missing?',
 learned:'A technically attractive intervention may still require HOLD or DENY. The right to act must be established separately from the ability to act.',
 next:'Learn how a pilot could examine what actually changed without confusing correlation with causation.'},
 {title:'Proving the Improvement',eyebrow:'BASELINE · COMPARISON · INDEPENDENT REVIEW',
 image:'Proving Improvement_ TA-14 Verified Outcomes.png',
 summary:'A before-and-after chart is not proof by itself. The weather, season, traffic and other changing conditions may explain apparent differences.',
 detail:'Predefine indicators, compare suitable time windows, record missing data and confounders, and use a comparison location or independent reviewer when feasible. Distinguish observed burning events, waste-service uptake, ambient concentrations and personal exposure. IMPORTANT: the precise before/after values, green verification checks and “verified improvement” text embedded in the artwork are synthetic illustrations. No Ghanaian results, health outcomes or completed independent verification are claimed.',
 question:'What alternative explanations must be considered before crediting a waste intervention for an air-quality change?',
 learned:'The claim must fit the evidence. A simulated “verified” badge cannot replace independent outcome observations.',
 next:'Identify the responsibilities of partners and institutions without assuming endorsement.'},
 {title:'Institutional Collaboration',eyebrow:'DEFINED ROLES · WRITTEN AGREEMENTS',
 image:'Institutional Collaboration_ Global Governance Summit.png',
 summary:'An environmental initiative can need community representatives, authorized waste operators, schools, researchers, public-health expertise and regulators—with different responsibilities.',
 detail:'Quali-Breeze would propose local engagement subject to agreement. TA-14 would contribute proposed AIR, EIG and evidence-to-consequence methods. Schools and providers determine site duties; Ghanaian authorities retain legal functions. Responsibilities, data rights, intellectual property, costs, publication approvals and dispute procedures need written agreement. Flags, insignia and institutional scenes are conceptual only and imply no affiliation or endorsement.',
 question:'Can anyone name the party responsible for approving an intervention and the independent party assessing its outcome?',
 learned:'Collaboration is not a transfer of authority. Accountability improves when roles, evidence custody and publication rights are explicit.',
 next:'See how a method might transfer across borders without exporting Ghana-specific assumptions.'},
 {title:'From Ghana to Africa',eyebrow:'REPLICATE METHOD · REASSESS CONTEXT',
 image:'From Ghana to Africa_ Governance in Action.png',
 summary:'A successful Ghanaian pilot could inform other communities—but a credible replication transfers a method, not an unexamined claim of universal success.',
 detail:'A proposed replication package would include site-selection criteria, training, instrument specifications, data dictionaries, intervention options, costs, independent evaluation methods and lessons from failures. Every new jurisdiction requires a fresh baseline, local permissions, service feasibility review and community stewardship. The network connections and green checks shown are aspirational, not deployments.',
 question:'Which decisions must be made again when a pilot moves to a new country?',
 learned:'Methods can be reusable; authority, environment, infrastructure and community conditions are not automatically equivalent.',
 next:'Consider what records, capabilities and unresolved obligations should survive beyond one project team.'},
 {title:'Every Generation — Building an Environmental Legacy',eyebrow:'CONTINUITY · INHERITANCE · FUTURE',
 image:'Every Generation, Building a Legacy.png',
 summary:'The enduring outcome is not simply a dataset or an attractive showroom. It is a community’s capacity to understand prior decisions, maintain equipment, assess new conditions and challenge inherited claims.',
 detail:'Plan for local custodian training, instrument maintenance, transparent record corrections, financial sustainability and succession. Ask whether a future team could reconstruct the baseline, authorization, actual intervention, observed consequence and outstanding obligations. The prosperous future in this illustration is a vision, not a verified impact forecast.',
 question:'Could a new local team reconstruct the entire evidence-to-consequence history five years later?',
 learned:'Environmental integrity becomes generational when accountable records and local capability survive a project’s original champions.',
 next:'Review the founding proposal, test a synthetic decision and tell us what needs correction before any public release.'}
];

function AudioGuide({text}:{text:string}){
 const [status,setStatus]=useState<'idle'|'speaking'|'paused'>('idle');
 const voice=useRef<SpeechSynthesisUtterance|null>(null);
 useEffect(()=>()=>{if(typeof window!=='undefined'&&'speechSynthesis' in window)window.speechSynthesis.cancel()},[]);
 function start(){
  if(typeof window==='undefined'||!('speechSynthesis' in window))return;
  if(status==='paused'){window.speechSynthesis.resume();setStatus('speaking');return;}
  window.speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(text);
  u.lang='en-US';u.rate=.92;
  const v=window.speechSynthesis.getVoices().find(x=>x.lang.startsWith('en'));
  if(v)u.voice=v;
  u.onend=()=>setStatus('idle');u.onerror=()=>setStatus('idle');
  voice.current=u;window.speechSynthesis.speak(u);setStatus('speaking');
 }
 function stop(){if('speechSynthesis' in window)window.speechSynthesis.cancel();voice.current=null;setStatus('idle');}
 return <div className="qb-audio" aria-label="Optional browser narration">
  <span>Optional narrated lesson · browser voice</span>
  <button type="button" onClick={start}>{status==='paused'?'Resume':status==='speaking'?'Restart':'Listen'}</button>
  {status==='speaking'&&<button type="button" onClick={()=>{window.speechSynthesis.pause();setStatus('paused')}}>Pause</button>}
  {status!=='idle'&&<button type="button" onClick={stop}>Stop</button>}
 </div>;
}

export default function QualiBreezeGhanaShowroom(){
 const [evidence,setEvidence]=useState(false);
 const [permission,setPermission]=useState(false);
 const [standing,setStanding]=useState(false);
 const [safePlan,setSafePlan]=useState(false);
 const [independent,setIndependent]=useState(false);
 const [run,setRun]=useState(false);
 const result=useMemo(()=>{
  if(!permission||!standing)return {state:'DENY',why:'The fictional action has not been authorized for this site and actor. A dashboard or community preference cannot supply missing authority.'};
  if(!evidence)return {state:'HOLD',why:'Attributable measurements and their quality limits have not been established. Seek a defensible baseline before deciding.'};
  if(!safePlan)return {state:'ESCALATE',why:'Waste handling or worker safety remains unresolved. Seek review by the relevant authorized local parties rather than shifting harm.'};
  if(!independent)return {state:'HOLD',why:'The intervention lacks an agreed method for examining the outcome. Record that gap and establish independent review.'};
  return {state:'ALLOW (SIMULATED)',why:'Within this fictional exercise, stipulated evidence, site authority, standing, feasible action and independent verification are present. This does not permit any real-world intervention.'};
 },[evidence,permission,standing,safePlan,independent]);
 return <main className="qb-page">
  <nav className="qb-nav"><div className="qb-wrap"><Link href="/showrooms">TA-14 Exchange / Review room</Link><span>TA14-QB-GH-001 · v0.2 · PARTNER REVIEW ONLY</span></div></nav>
  <header className="qb-hero" id="top">
   <div className="qb-heroimage"><img src={resource('A Cleaner, Healthier Kasoa.png')} alt="Conceptual cover illustration for a proposed cleaner, healthier Kasoa environmental program" /></div>
   <div className="qb-herooverlay"><div className="qb-wrap"><p className="qb-eyebrow">QUALI-BREEZE × TA-14 · GHANA · PRIVATE REVIEW CANDIDATE</p>
    <h1>From Every Breath to <em>Every Generation</em></h1>
    <p className="qb-subtitle">A proposed community environmental integrity governance model for Ghana and Africa</p>
    <p className="qb-lead">Observe the environment. Preserve trustworthy evidence. Establish who may act. Make practical intervention possible. Independently examine the consequence.</p>
    <div className="qb-actions"><a href="#exhibits" className="qb-primary">Explore the 12 teaching exhibits</a><a href="#pilot">Examine the proposed Ghana pilot</a><a href={pdf} target="_blank" rel="noopener noreferrer">Read the 40-page proposal (PDF)</a></div>
   </div></div>
  </header>
  <section className="qb-notice"><div className="qb-wrap"><strong>PROPOSAL · NOT AN IMPLEMENTED PARTNERSHIP OR VERIFIED FIELD PROGRAM.</strong>
    <p>Prepared for Paul Nwachukwu and Quali-Breeze for private partner review. Images are conceptual teaching artwork, not verified photographs or evidence of installations, monitoring results, funding, local authorizations or institutional endorsements. The companion PDF governs technical interpretation. Some illustrations contain hypothetical values and simplified or aspirational statements; these are not actual results. The Quali-Breeze name and stylized insignia remain subject to partner review and approval.</p>
  </div></section>
  <section className="qb-intro qb-wrap"><p className="qb-eyebrow">WHY THIS ROOM EXISTS</p><h2>A community model, not another dashboard</h2>
   <p>Quali-Breeze would bring its own local knowledge and community priorities. TA-14 proposes complementary methods for Atmospheric Integrity Records (AIR), Environmental Integrity Governance (EIG) and Admissible Execution Architecture (AEA). This is a proposal to discuss with Paul—not a claim that the relationship, field pilot or any external institution has approved deployment.</p>
   <div className="qb-four"><div><b>01 · OBSERVE</b><span>See what can be established</span></div><div><b>02 · ADMIT</b><span>Retain quality, uncertainty and origin</span></div><div><b>03 · AUTHORIZE</b><span>Confirm local authority and standing</span></div><div><b>04 · VERIFY</b><span>Examine what actually happened</span></div></div>
  </section>
  <div className="qb-exhibit-start qb-wrap" id="exhibits"><p className="qb-eyebrow">TWELVE INDIVIDUAL EDUCATIONAL EXPERIENCES</p><h2>Learn the difference between a measurement and accountable improvement.</h2><p>Each visual addresses a different question. The written explanation, takeaway and bridge to the next topic appear <strong>below</strong> the image, not embedded inside it.</p></div>
  {lessons.map((e,i)=><article className={'qb-lesson qb-lesson-'+(i%3)} id={'exhibit-'+String(i+1).padStart(2,'0')} key={e.title}>
   <div className="qb-wrap">
    <div className="qb-chapter"><span>EXHIBIT {String(i+1).padStart(2,'0')}</span><span>{e.eyebrow}</span></div>
    <h2>{e.title}</h2>
    <figure className="qb-art"><img loading="lazy" src={resource(e.image)} alt={e.title+' — conceptual educational artwork; not a verified project record'} /><figcaption>Conceptual teaching illustration · Interpret technical claims using the explanatory text and source PDF, not decorative labels or depicted dashboards.</figcaption></figure>
    <div className="qb-lesson-grid"><div><h3>The teaching</h3><p className="qb-standfirst">{e.summary}</p><p>{e.detail}</p><p className="qb-question"><strong>Question to examine:</strong> {e.question}</p>
      <AudioGuide text={'Exhibit '+(i+1)+'. '+e.title+'. '+e.summary+' '+e.detail+' What we just learned. '+e.learned+' What we are about to learn. '+e.next}/>
     </div><aside className="qb-transition"><h3>What We Just Learned</h3><p>{e.learned}</p><h3>What We’re About to Learn</h3><p>{e.next}</p><a href={i<11?'#exhibit-'+String(i+2).padStart(2,'0'):'#pilot'}>{i<11?'Continue to Exhibit '+String(i+2).padStart(2,'0'):'Explore the Ghana pilot'} <span aria-hidden="true">→</span></a></aside></div>
   </div>
  </article>)}
  <section className="qb-pilot" id="pilot"><div className="qb-wrap"><p className="qb-eyebrow">PROPOSED FOUR-PHASE GHANA FOUNDING DEMONSTRATION</p><h2>What could a responsible first pilot actually require?</h2><p>Kasoa is a candidate setting, subject to Paul’s confirmation, site permission, local feasibility and an agreed protocol. No field implementation or outcome is claimed.</p>
   <div className="qb-pilot-grid"><article><b>01 / CO-DESIGN</b><h3>Agree the boundary</h3><p>Community priorities, eligible site, permissions, data custody, accountable operators and a reviewer independent of implementation.</p></article><article><b>02 / BASELINE</b><h3>Establish conditions</h3><p>Instrument and site records, quality checks, meteorology, activity context, missing data and a predeclared comparison method.</p></article><article><b>03 / INTERVENE</b><h3>Make alternatives feasible</h3><p>Authorized collection, sorting, education or referral measures, including worker safety and lawful downstream handling.</p></article><article><b>04 / VERIFY</b><h3>Examine consequences</h3><p>Compare predefined indicators, preserve negative results and unresolved obligations, and report limitations for independent review.</p></article></div>
  </div></section>
  <section className="qb-lab" id="laboratory"><div className="qb-wrap"><p className="qb-eyebrow">INTERACTIVE COMMUNITY CONSEQUENCE LABORATORY</p><h2>Would this intervention be admissible?</h2><p>Educational simulation only. Imagine a community proposing a new waste-collection intervention. Select the prerequisites actually established <em>in the fictional scenario</em>, then examine the resulting governance disposition. No real measurements, authorizations, actions or conclusions are created.</p>
   <div className="qb-sim">
    <div className="qb-controls">
     {([{label:'Attributable baseline evidence, with uncertainty documented',v:evidence,f:setEvidence},{label:'Applicable site and local permission for this proposed action',v:permission,f:setPermission},{label:'The proposed operator has established standing',v:standing,f:setStanding},{label:'Feasible, lawful waste handling and worker-safety plan',v:safePlan,f:setSafePlan},{label:'Independent outcome-verification plan is agreed',v:independent,f:setIndependent}] as {label:string;v:boolean;f:(value:boolean)=>void}[]).map((a,i)=><label className="qb-check" key={i}><input type="checkbox" checked={a.v} onChange={e=>{a.f(e.target.checked);setRun(false)}}/><span>{a.label}</span></label>)}
     <button type="button" className="qb-primary qb-evaluate" onClick={()=>setRun(true)}>Evaluate the synthetic decision</button>
    </div><div className="qb-result" aria-live="polite">{run?<><span className="qb-small">ILLUSTRATIVE DISPOSITION</span><strong>{result.state}</strong><p>{result.why}</p></>:<><span className="qb-small">NO DECISION MADE</span><h3>Evidence is not permission.</h3><p>The simulator separates evidence quality from local authority, standing, practical safety and independent verification. Choose prerequisites, then evaluate.</p></>}<p className="qb-synthetic">SIMULATION ONLY · NEVER A PERMIT, MEASUREMENT OR FIELD RESULT</p></div>
   </div>
  </div></section>
  <section className="qb-review"><div className="qb-wrap"><p className="qb-eyebrow">FOUNDING PARTNERSHIP REVIEW EDITION · HOLD FOR PUBLIC RELEASE</p><h2>Paul’s identity, expertise and approval come first.</h2><p>Before publication or any field claim, Quali-Breeze should review its organizational description, activities, photographs, source records, local priorities, attribution and future role. A separate written agreement would address responsibilities, intellectual property, data custody, liability, budgets and publication consent. No outside institutional endorsement is implied.</p>
   <div className="qb-actions"><a href={pdf} target="_blank" rel="noopener noreferrer" className="qb-primary">Open the 40-page technical proposal</a><a href="#top">Return to the entrance</a></div><p className="qb-footnote">TA14-QB-GH-001 v0.2 · Review candidate · No funding commitment, certification, government adoption, field validation or proven environmental or health benefit is asserted.</p>
  </div></section>
 </main>;
}
