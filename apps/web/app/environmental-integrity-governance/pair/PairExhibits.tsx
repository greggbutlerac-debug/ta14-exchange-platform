'use client';

import { useEffect, useState } from 'react';

const exhibits = [
 ['01','The missing individual layer','Individual movement creates a chronology that building-centered records alone cannot preserve. A continuous record need not imply continuous measurement.','Next we separate the instrument from the architecture.'],
 ['02','Portable sensing is not the architecture','A wearable, handbag, backpack or phone-associated instrument may contribute a record. Carrier choice is independent of the requirement to identify the instrument, context, calibration and limitations.','Next we examine what makes an observation attributable.'],
 ['03','Attributable measurement','An observation needs an identifiable source, time and context, measurement units, instrument status and uncertainty. Distinguish personal direct measurements, fixed-site observations and modeled evidence.','Next we trace an illustrative day.'],
 ['04','The 24-hour atmospheric record','This illustrative chronology separates selected measurements, contextual information and missing intervals. It does not fill gaps with invented observations or assume that every location has been measured.','Next we preserve provenance and corrections.'],
 ['05','Provenance and continuity','A correction should retain the original and its relationship to the amendment. A recorded gap documents missing evidence, not clean air. Currentness must be evaluated for the proposed use.','Next we examine the admissibility boundary.'],
 ['06','The admissibility boundary','Attribution, preserved continuity, appropriate currentness and bounded reliance are separate predicates. A successful condition cannot replace a failed one. The determination applies only to the stated environmental purpose.','Next we distinguish a prompt from authority.'],
 ['07','Awareness is not authority','A reading may support awareness or a bounded suggestion, subject to limitations. An intervention requires its own competent evidence, applicable authority and standing. No sensor or prompt establishes medical authority.','Next we test four modeled determinations.'],
 ['08','The PAIR™ continuity laboratory','ALLOW is bounded to the stated purpose. HOLD preserves missing prerequisites. DENY rejects unsupported reliance. ESCALATE routes inconsistent evidence to competent review. These are illustrative determinations, not clinical validation.','Next we organize the six levels of reliance.'],
 ['09','The six levels of governed reliance','Awareness, logged history, continuity-preserved history, admissibility, reliance workflows and bound consequence are distinct levels. Each requires its own justification; progression is not automatic.','Next we distinguish environmental research and clinical practice.'],
 ['10','From atmospheric records to scientific research','PAIR preserves environmental observations. Independent researchers test interpretations using suitable methods, uncertainty and confounding factors. Clinical professionals must apply their own competent judgment and evidence. Environmental evidence alone establishes neither diagnosis nor causation.','Next we close with the longitudinal record.'],
 ['11','The record remains','As a person moves through different phases of life, records can preserve encountered conditions, known gaps and corrections. Collection and access must respect privacy, consent and purpose. A record is never assumed to cover everything.','The next step is independent examination of the proposed architecture.'],
] as const;

export default function PairExhibits(){
 const [playing,setPlaying]=useState<string|null>(null);
 const [supported,setSupported]=useState(false);
 useEffect(()=>{setSupported('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window);return ()=>{if('speechSynthesis' in window)window.speechSynthesis.cancel()}},[]);
 function speak(n:string,body:string,next:string){
  if(!supported)return;
  const synth=window.speechSynthesis;
  synth.cancel();
  if(playing===n){setPlaying(null);return;}
  const utterance=new SpeechSynthesisUtterance(body+' '+next);
  const voice=synth.getVoices().find(v=>v.name.toLowerCase().includes('samantha'));
  if(voice)utterance.voice=voice;
  utterance.lang='en-US';
  utterance.rate=.92;
  utterance.onend=()=>setPlaying(p=>p===n?null:p);
  utterance.onerror=()=>setPlaying(p=>p===n?null:p);
  setPlaying(n);synth.speak(utterance);
 }
 return <section className="section" id="exhibits"><div className="wrap">
  <div className="eyebrow">PAIR™ · TEACHING EXHIBITION</div><h2>From the missing record to governed reliance.</h2>
  <p className="intro">Eleven teaching illustrations follow the person, the measurement, the record and the limits of reliance. Each exhibit includes a written explanation and optional device-generated narration.</p>
  <nav className="pairExhibitNav" aria-label="Exhibit navigation">{exhibits.map(([n,t])=><a key={n} href={'#pair-exhibit-'+n}>{n} · {t}</a>)}</nav>
  {exhibits.map(([n,title,body,next])=><article key={n} id={'pair-exhibit-'+n} className="pairExhibit">
   <header><div className="eyebrow">EXHIBIT {n}</div><h3>{title}</h3></header>
   <a href={'/pair-exhibits/'+n+'.webp'} target="_blank" rel="noreferrer" aria-label={'Open full illustration for exhibit '+n}><img src={'/pair-exhibits/'+n+'.webp'} alt={title+' — educational illustration; explanation follows'} loading="lazy" width={1672} height={941}/></a>
   <div className="pairExhibitText"><h4>What we learned</h4><p>{body}</p><h4>What we are about to learn</h4><p>{next}</p>
   {supported&&<button type="button" className="button" onClick={()=>speak(n,body,next)}>{playing===n?'STOP NARRATION':'LISTEN · DEVICE VOICE'}</button>}
   {n==='08'&&<a href="#continuity-lab" className="button">OPEN INTERACTIVE LAB →</a>}</div>
  </article>)}
 </div></section>
}
