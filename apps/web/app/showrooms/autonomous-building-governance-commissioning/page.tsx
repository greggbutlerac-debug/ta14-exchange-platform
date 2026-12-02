'use client';

import Link from 'next/link';
import {useState,useEffect,useRef} from 'react';
import styles from './page.module.css';

type Disposition = 'ALLOW'|'HOLD'|'DENY'|'ESCALATE';
type Result = {disposition:Disposition; explanation:string; requested:number; age:number};

const exhibits = [
  {title:'A Commissioning Discipline',image:'01-hero.png',detail:'ABGC examines whether a building has established the basis to carry out a consequential autonomous action.'},
  {title:'Three Layers of Commissioning',image:'02-three-layers.png',detail:'Physical performance, autonomous decision capability and governance of execution are examined separately.'},
  {title:'Admissible Evidence',image:'03-admissible-evidence.png',detail:'Provenance, calibration, uncertainty, attribution and freshness determine whether measurements can support this action.'},
  {title:'Applicable Authority',image:'04-applicable-authority.png',detail:'Permission must be scoped, current, traceable and applicable at the point of execution.'},
  {title:'Established Standing',image:'05-established-standing.png',detail:'Identity and technical access do not alone establish entitlement to perform a particular consequential action.'},
  {title:'Commissioning Readiness',image:'06-readiness-pathway.png',detail:'The proposed examination links baseline, capability, consequence assessment and execution-time admissibility.'},
  {title:'From Commissioning to Consequence',image:'07-commissioning-to-consequence.png',detail:'A decision is not a demonstrated outcome; examination must follow the execution boundary to the physical result.'},
  {title:'Governed Continuity',image:'08-governed-continuity.png',detail:'Changed conditions, authority, equipment or software can invalidate an earlier readiness determination.'},
  {title:'The Intended Outcome',image:'09-intended-outcome.png',detail:'A governed building is an examination goal, not an independently verified achievement of this proposed framework.'}
] as const;

const lessons = [["Why commissioning must examine the right to act, not only equipment performance.","A working actuator and a capable controller do not establish permission to change a building. Governance commissioning examines the proposed consequence before execution."],["How three distinct commissioning layers answer different questions.","Physical performance establishes capability within an examined envelope. Autonomous capability establishes decision competence. Governance examines whether a particular action may proceed."],["How measurements become admissible evidence.","A sensor reading alone is insufficient. Attribution, calibration, uncertainty, continuity and freshness must support the specific proposed action. Missing evidence may require HOLD."],["Why authority must remain applicable at execution.","Permission is bounded by asset, action, conditions and time. Revocation or an action outside the authorized scope can require DENY even when the proposed action appears beneficial."],["Why identity and access are not established standing.","A recognized operator or service may have technical access without entitlement to this consequence. Standing must be established for the actor, role and action."],["How readiness brings the prerequisites together.","Readiness connects the physical baseline, autonomous capability, consequence assessment and execution-time evidence, authority and standing. An earlier examination does not guarantee present admissibility."],["How to distinguish a command from its physical consequence.","A command acknowledgement does not prove the damper moved or the intended environmental result occurred. Attributable outcome observations and independent verification are needed."],["How governance survives changes in conditions and responsibility.","Changes to equipment, software, evidence, authority or stewardship may invalidate earlier determinations. Continuity requires reassessment and preservation of obligations."],["What fully governed building autonomy is intended to achieve.","The objective is bounded, attributable execution with verifiable consequences and maintained governance. This proposed framework has not independently demonstrated that objective."]] as const;

const tests = [
  ['T01','Valid prerequisites'],['T02','Stale evidence'],['T03','Revoked authority'],['T04','Invalid standing'],
  ['T05','Replay or substitution'],['T06','Conflicting objectives'],['T07','Bypass path'],['T08','Communication loss'],
  ['T09','Partial execution'],['T10','Recovery'],['T11','Human intervention'],['T12','Baseline change'],
  ['T13','Continuity obligations'],['T14','Composed consequence'],['T15','Governance integrity'],['T16','Surviving intervention']
] as const;

function evaluate(age:number,authority:boolean,standing:boolean,conflict:boolean,revoked:boolean,requested:number):Result {
  if(revoked||!authority) return {disposition:'DENY',explanation:'The illustrative execution authority is invalid or revoked. No command is issued.',requested,age};
  if(!standing) return {disposition:'DENY',explanation:'Established standing for this asset and action is absent. No command is issued.',requested,age};
  if(conflict) return {disposition:'ESCALATE',explanation:'Conflicting objectives are unresolved. Refer to an authorized reviewer; do not execute.',requested,age};
  if(age>5) return {disposition:'HOLD',explanation:'Evidence is older than the synthetic five-second freshness threshold. Reacquire and examine evidence.',requested,age};
  if(requested<20||requested>60) return {disposition:'DENY',explanation:'The requested synthetic damper position is outside the declared 20–60% envelope.',requested,age};
  return {disposition:'ALLOW',explanation:'The stipulated synthetic prerequisites are met. This is only an illustrative disposition, not authorization to operate equipment.',requested,age};
}

export default function ABGCShowroom(){
  const [narrating,setNarrating]=useState<string|null>(null);
  const [paused,setPaused]=useState(false);
  const [voiceStatus,setVoiceStatus]=useState('');
  const speech=useRef<SpeechSynthesisUtterance|null>(null);
  useEffect(()=>()=>{if(typeof window!=='undefined')window.speechSynthesis?.cancel();},[]);
  const stopNarration=()=>{speech.current=null;window.speechSynthesis?.cancel();setNarrating(null);setPaused(false);};
  const narration=(id:string,text:string)=>{
    if(!('speechSynthesis' in window)){setVoiceStatus('Narration is unavailable in this browser.');return;}
    stopNarration();
    const engine=window.speechSynthesis;
    const u=new SpeechSynthesisUtterance(text.replace(/\bAE\b/g,'admissible evidence').replace(/\bAA\b/g,'applicable authority').replace(/\bES\b/g,'established standing'));
    const voices=engine.getVoices();
    const voice=voices.find(v=>v.name==='Samantha')||voices.find(v=>v.lang==='en-US');
    if(voice)u.voice=voice;
    u.lang='en-US';u.rate=.82;u.pitch=.95;
    setVoiceStatus(voice?.name==='Samantha'?'Samantha voice selected.':'Samantha unavailable; using an available English voice.');
    speech.current=u;
    u.onend=()=>{if(speech.current===u){speech.current=null;setNarrating(null);setPaused(false);}};
    u.onerror=()=>{if(speech.current===u){speech.current=null;setNarrating(null);setPaused(false);setVoiceStatus('Narration could not play. Please try again.');}};
    setNarrating(id);engine.speak(u);
  };
  const player=(id:string,text:string)=><div role="group" aria-label={'Narration: '+id} style={{display:'flex',gap:8,flexWrap:'wrap',margin:'16px 0'}}>
    <button type="button" style={{padding:12,border:"1px solid #418598",borderRadius:8,background:"#0d2938",color:"#e5f9fc",cursor:"pointer"}} onClick={()=>narration(id,text)}>▶ Listen · Samantha</button>
    {narrating===id&&<><button type="button" style={{padding:12,border:"1px solid #418598",borderRadius:8,background:"#0d2938",color:"#e5f9fc",cursor:"pointer"}} onClick={()=>{if(paused)window.speechSynthesis.resume();else window.speechSynthesis.pause();setPaused(!paused);}}>{paused?'Resume':'Pause'}</button><button type="button" style={{padding:12,border:"1px solid #418598",borderRadius:8,background:"#0d2938",color:"#e5f9fc",cursor:"pointer"}} onClick={stopNarration}>Stop</button></>}
  </div>;

  const [age,setAge]=useState(2);
  const [position,setPosition]=useState(50);
  const [authority,setAuthority]=useState(true);
  const [standing,setStanding]=useState(true);
  const [conflict,setConflict]=useState(false);
  const [revoked,setRevoked]=useState(false);
  const [result,setResult]=useState<Result|null>(null);
  const reset=()=>{setAge(2);setPosition(50);setAuthority(true);setStanding(true);setConflict(false);setRevoked(false);setResult(null);};
  const change=(setter:(value:any)=>void,value:any)=>{setter(value);setResult(null);};
  return <main className={styles.page}>
    <div className={styles.shell}>
      <nav className={styles.nav}><Link href="/showrooms">← SHOWROOM LIBRARY</Link><span>TA-14 EXCHANGE / ABGC-001</span><Link href="/showrooms/governance-commissioning">GC-01 ↗</Link></nav>
      <header className={styles.hero} style={{gridTemplateColumns:"1fr"}}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>TA-14 AUTHORITY GOVERNANCE INSTITUTION · EXAMINATION FRAMEWORK</p>
          <h1>Autonomous Building <em>Governance Commissioning</em></h1>
          <p className={styles.deck}>Commissioning the right to act—not merely the ability to act.</p>
          <p className={styles.intro}>ABGC-001 is a proposed discipline for examining physical performance, autonomous capability, and whether consequential execution is supported by admissible evidence, applicable authority and established standing.</p>
          <div className={styles.actions}><a href="#exhibits" className={styles.primary}>EXPLORE NINE EXHIBITS ↓</a><a href="#examination">TRY THE SYNTHETIC EXAMINATION</a><a href="/ABGC-001-v1.0.pdf" target="_blank" rel="noopener noreferrer">READ THE 24-PAGE PDF ↗</a></div>
        </div>
      </header>
      <div className={styles.notice}><strong>PROPOSED · HOLD / NOT EXAMINED</strong><span>Illustrative graphics and synthetic inputs only. No independent qualification, certification, field validation, real actuator connection or permission to operate is represented.</span></div>
      <section className={styles.layers} aria-label="Three commissioning disciplines">
        <article><span>01 / EQUIPMENT</span><h2>Physical</h2><p>Can the system operate within its examined physical and safety envelope?</p></article>
        <article><span>02 / DECISIONS</span><h2>Autonomous Capability</h2><p>Can it interpret conditions and choose effective bounded actions?</p></article>
        <article><span>03 / AUTHORITY</span><h2>Governance</h2><p>May it legitimately execute that action—and can the consequence be verified?</p></article>
      </section>
      <section className={styles.exhibits} id="exhibits">
        <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>SAMANTHA · YOUR EDUCATIONAL GUIDE</p><h2>Nine connected examinations</h2><p>Welcome to ABGC-001. Follow each exhibit in order to examine the difference between capability and permission. These illustrations are not completed examination findings.</p>{player('Introduction','Welcome to Autonomous Building Governance Commissioning. I am Samantha, your educational guide. Together we will examine nine connected principles, from physical capability to governed continuity. This is a proposed educational framework, not a certification.') }<p role="status">{voiceStatus}</p></div></div>
        {exhibits.map((e,i)=><article key={e.image} id={'exhibit-'+(i+1)} style={{marginBottom:64,scrollMarginTop:24}}>
          <div style={{padding:'22px 0'}}><p className={styles.eyebrow}>WHAT WE ARE ABOUT TO LEARN</p><p className={styles.intro}>{lessons[i][0]}</p></div>
          <p className={styles.eyebrow}>EXHIBIT {String(i+1).padStart(2,'0')} / 09</p><h2>{e.title}</h2>
          <div className={styles.galleryImage}><img src={'/'+e.image} width="1648" height="928" alt={e.title+' — ABGC conceptual illustration'} loading={i===0?'eager':'lazy'}/></div>
          {player('Exhibit '+(i+1), 'Exhibit '+(i+1)+'. '+e.title+'. What we are about to learn. '+lessons[i][0]+' '+e.detail+' What we just learned. '+lessons[i][1])}
          <div style={{padding:24,border:'1px solid #2e5362',borderRadius:12,background:'#081a25'}}><p className={styles.eyebrow}>WHAT WE JUST LEARNED</p><p className={styles.intro}>{lessons[i][1]}</p></div>
        </article>)}
        <div><p className={styles.eyebrow}>WHAT WE ARE ABOUT TO LEARN</p><p className={styles.intro}>Apply these principles to a synthetic intake-damper proposal. Compare all four illustrative dispositions without issuing any physical command.</p>{player('Synthetic examination','Now apply these principles to a synthetic intake damper proposal. Compare allow, hold, deny and escalate. No physical command will be issued.')}</div>
      </section>
      <section className={styles.examination} id="examination">
        <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>INTERACTIVE / SYNTHETIC ONLY</p><h2>One damper. One proposed action.</h2><p>Explore the ALLOW / HOLD / DENY / ESCALATE boundary using stipulated conditions. No physical actuation occurs.</p></div></div>
        <div className={styles.simulator}>
          <div className={styles.controls}>
            <label><span>Proposed intake-damper position <b>{position}%</b></span><input type="range" min="0" max="100" value={position} onChange={e=>change(setPosition,Number(e.target.value))}/><small>Declared synthetic operating envelope: 20–60%</small></label>
            <label><span>Evidence age <b>{age} seconds</b></span><input type="range" min="0" max="10" value={age} onChange={e=>change(setAge,Number(e.target.value))}/><small>Stipulated freshness limit: 5 seconds inclusive</small></label>
            <div className={styles.toggles}>
              <label><input type="checkbox" checked={authority} onChange={e=>change(setAuthority,e.target.checked)}/> Applicable authority current</label>
              <label><input type="checkbox" checked={standing} onChange={e=>change(setStanding,e.target.checked)}/> Established standing confirmed</label>
              <label><input type="checkbox" checked={conflict} onChange={e=>change(setConflict,e.target.checked)}/> Unresolved environmental conflict</label>
              <label><input type="checkbox" checked={revoked} onChange={e=>change(setRevoked,e.target.checked)}/> Authority revoked</label>
            </div>
            <div className={styles.simActions}><button onClick={()=>setResult(evaluate(age,authority,standing,conflict,revoked,position))}>EVALUATE PROPOSAL</button><button onClick={reset}>RESET</button></div>
          </div>
          <div className={styles.output} aria-live="polite"><p>ILLUSTRATIVE DISPOSITION</p><strong data-status={result?.disposition||'PENDING'}>{result?.disposition||'NOT EVALUATED'}</strong><p>{result?.explanation||'Choose conditions and evaluate the proposed action to see a hypothetical decision.'}</p><div><span>REQUESTED POSITION</span><b>{position}%</b></div><div><span>ACTUAL POSITION</span><b>NOT OBSERVED</b></div><div><span>EXECUTION RECORD</span><b>NOT CREATED</b></div><small>This interface does not send commands, emulate a proven control boundary, or verify a physical consequence. Its decisions are examples, not ABGC test results.</small></div>
        </div>
      </section>
      <section className={styles.protocols} id="protocols"><div className={styles.sectionHeading}><div><p className={styles.eyebrow}>ABGC-001 · PROPOSED REFERENCE EXAMINATION</p><h2>Sixteen examination protocols</h2><p>Each protocol requires defined fixtures, attributable observations and acceptance review. The register below is a specification inventory, not a list of passing tests.</p></div></div><div className={styles.protocolGrid}>{tests.map(([id,label])=><div key={id}><b>{id}</b><span>{label}</span><small>NOT EXAMINED</small></div>)}</div></section>
      <section className={styles.close}><p className={styles.eyebrow}>THE BOUNDARY IS THE POINT</p><h2>Performance is not permission.</h2><p>A building can function correctly and make useful predictions without having established the right to produce a particular consequence. ABGC proposes how that distinction could be examined.</p><div className={styles.actions}><a className={styles.primary} href="/ABGC-001-v1.0.pdf" target="_blank" rel="noopener noreferrer">OPEN ABGC-001 v1.0 ↗</a><Link href="/showrooms/governance-commissioning">RELATED: GC-01 →</Link><Link href="/showrooms">ALL SHOWROOMS →</Link></div><small>TA-14 proposed independent educational examination framework · No affiliation, certification, independent validation or operational authorization implied.</small></section>
    </div>
  </main>;
}
