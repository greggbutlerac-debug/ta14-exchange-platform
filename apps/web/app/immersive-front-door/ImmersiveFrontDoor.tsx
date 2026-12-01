
'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import './immersive-front-door.css';

const languages=[
  'Capability is not authority.',
  'La capacidad no es autoridad.',
  'La capacité ne constitue pas une autorité.',
  '能力不等于权限。',
  '能力は権限ではない。',
  'القدرة ليست سلطة.',
  'Fähigkeit ist keine Befugnis.'
];
const cases={
 healthy:{name:'ALLOW',color:'#9cf2da',reason:'The evidence, applicable authority and established standing are sufficient for the proposed damper opening.'},
 smoke:{name:'DENY',color:'#ff9292',reason:'Outdoor smoke defeats the applicable exposure condition. The earlier optimization approval is not enough.'},
 missing:{name:'HOLD',color:'#f8d18c',reason:'Current outdoor-air evidence cannot be trusted. The proposed opening is held until adequate evidence exists.'},
 revoked:{name:'DENY',color:'#ff9292',reason:'Authority was revoked before execution. A previous approval does not restore permission.'},
 conflict:{name:'ESCALATE',color:'#b4c5ff',reason:'The competing safety requirements need an authorized resolution before execution can proceed.'}
} as const;
type CaseId=keyof typeof cases;
export default function ImmersiveFrontDoor(){
 const [lang,setLang]=useState(0);
 const [condition,setCondition]=useState<CaseId>('healthy');
 const [motion,setMotion]=useState(true);
 useEffect(()=>{
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  setMotion(!reduced);
  if(reduced)return;
  const id=window.setInterval(()=>setLang(v=>(v+1)%languages.length),3200);
  return()=>window.clearInterval(id);
 },[]);
 const selected=cases[condition];
 const words='現実 صلاحية 권한 VERIFICATION 证明 ΑΡΧΗ 実行 許可 REALITY AUTORIDAD 证据 ЭВОЛЮЦИЯ 010101 CONSEQUENCE'.split(' ');
 return <main className="ta14world">
  <header>
   <Link className="logo" href="/" aria-label="TA-14 current homepage"><span className="mark">TA-14</span><span className="brand">AUTHORITY GOVERNANCE<br/>INSTITUTION</span></Link>
   <nav aria-label="Entrance navigation"><a href="#governing-question">THE QUESTION</a><a href="#experience">EXPERIENCE THE GATE</a><a href="#worlds">EXPLORE WORLDS</a><Link href="/professional-services">WORK WITH US</Link></nav>
  </header>
  <section className="hero" aria-label="TA-14 immersive entrance">
   <div className="rain" aria-hidden="true">{motion&&Array.from({length:28},(_,i)=><span className="raincol" key={i} style={{left:(i*3.7)+'%',animationDuration:(15+i%7*3)+'s',animationDelay:(-i*2.7)+'s'}}>{Array.from({length:24},(_,j)=>words[(i+j*3)%words.length]).join(' · ')}</span>)}</div>
   <div className="heroword"><div className="kicker">WELCOME TO THE BOUNDARY BETWEEN INTELLIGENCE AND REALITY</div>
    <h1>Just because intelligence<br/><em>CAN</em> — does it mean it <em>MAY?</em></h1>
    <p className="lead">Intelligence can change the world.<br/>TA-14 governs its right to do so.</p>
    <div className="phrase" aria-live="off">{languages[lang]}</div>
    <a className="cta" href="#governing-question">ENTER THE EXPERIENCE ↓</a> <a className="cta ctaSecondary" href="#worlds">EXPLORE THE INSTITUTION</a>
   </div>
  </section>
  <section className="section" id="governing-question">
   <div className="tag">01 / THE GOVERNING QUESTION</div>
   <h2>We govern both sides<br/>of intelligence.</h2>
   <p className="description">Before a computer, human or organization makes a decision, it needs trustworthy information. After intelligence decides what it wants to do, a different question matters: does it have the right to make that decision real?</p>
   <div className="concepts">
    <article className="concept"><b>BEFORE INTELLIGENCE</b><h3>Can we trust the information?</h3><p>Atmospheric Integrity Records and admissible computation establish the evidence that intelligence receives.</p></article>
    <article className="concept"><b>AT THE EXECUTION BOUNDARY</b><h3>May this action happen?</h3><p>Admissible evidence, applicable authority and established standing are independently examined now.</p></article>
    <article className="concept"><b>AFTER THE ACTION</b><h3>What actually happened?</h3><p>Independent outcome verification and cumulative consequences inform whether another action is justified.</p></article>
   </div>
  </section>
  <div className="lab"><section className="section labgrid" id="experience">
   <div><div className="tag">02 / THE AUTHORITYGATE EXPERIENCE</div><h2>Intelligence says yes.<br/>Is that enough?</h2>
    <p className="description">A school building wants to open its outside-air damper. Its own internal checks have passed. Change the conditions below to see how the independent execution boundary responds.</p>
    <div className="choicegrid" role="group" aria-label="Select hypothetical execution conditions">
     {([['healthy','Healthy outside air'],['smoke','Wildfire smoke outside'],['missing','Sensor cannot be trusted'],['revoked','Permission was revoked'],['conflict','Competing health requirements']] as [CaseId,string][]).map(([id,label])=><button className="case" aria-pressed={condition===id} key={id} type="button" onClick={()=>setCondition(id)}>{condition===id?'◉':'○'} &nbsp;{label}</button>)}
    </div>
   </div>
   <div className="terminal" aria-live="polite"><div className="terminalTop"><span>TA-14 / EXECUTION BOUNDARY</span><span>ILLUSTRATIVE DEMO</span></div>
    <div className="stepLabel">BUILDING INTELLIGENCE</div><div className="intelligence">✓ Internal checks passed. Open the damper.</div>
    <div className="arrow"/>
    <div className="stepLabel">INDEPENDENT EXECUTION-TIME EXAMINATION</div>
    <div style={{display:'flex',flexWrap:'wrap',gap:8,fontSize:11,color:'#a6cbd0'}}><span>ADMISSIBLE EVIDENCE</span><span>·</span><span>APPLICABLE AUTHORITY</span><span>·</span><span>ESTABLISHED STANDING</span></div>
    <div className="arrow"/>
    <div className="decision" style={{color:selected.color}}>{selected.name}</div>
    <p>{selected.reason}</p>
    <div className="micro">PROPOSED ACTION: {condition==='healthy'?'ELIGIBLE TO PROCEED':'NOT RELEASED FOR EXECUTION'}</div>
    <p className="micro" style={{marginTop:30,borderTop:'1px solid #294754',paddingTop:20}}>Educational simulation only. No live building, actuator or AuthorityGate service is connected.</p>
   </div>
  </section></div>
  <section className="section" id="worlds"><div className="tag">03 / ENTER THE WORLDS</div><h2>One question. Many realities.</h2><p className="description">Buildings. AI. Infrastructure. Institutions. Every intelligent system that can create consequences encounters a fundamental question of authority.</p>
   <div className="worlds">
    <Link className="worldcard" href="/showrooms/environmental-atmospheric" style={{backgroundImage:"url('/Futuristic%20Earth%20Observatory%20at%20Golden%20Hour.png')"}}><span>WORLD 01 / ENVIRONMENT</span><h3>Environmental Integrity Governance</h3><p>When a system changes our surroundings, what must it prove?</p></Link>
    <Link className="worldcard" href="/ai-governance" style={{backgroundImage:"radial-gradient(circle at 65% 23%,#2399a6aa,transparent 40%),linear-gradient(135deg,#132d45,#040914)"}}><span>WORLD 02 / INTELLIGENCE</span><h3>AI & Intelligence Governance</h3><p>Intelligence is not permission. Explore the boundary.</p></Link>
    <Link className="worldcard" href="/showrooms" style={{backgroundImage:"url('/Futuristic%20Portal%20Overlooking%20a%20Golden%20Utopia.png')"}}><span>WORLD 03 / DISCOVERY</span><h3>TA-14 Showrooms</h3><p>Understand consequence governance through real scenarios.</p></Link>
    <Link className="worldcard" href="/professional-services" style={{backgroundImage:"radial-gradient(circle at 50% 20%,#bc8e3e88,transparent 45%),linear-gradient(135deg,#152a3a,#030b14)"}}><span>WORLD 04 / EXECUTION</span><h3>AuthorityGate & Working Together</h3><p>From governance questions to bounded evaluations.</p></Link>
   </div>
  </section>
  <section className="final"><div className="tag">THE INSTITUTION BEYOND THE ENTRANCE</div><h2>Capability establishes what CAN happen.<br/>Authority establishes what MAY happen.<br/>Consequence informs what MAY happen NEXT.</h2><p className="description" style={{margin:'auto'}}>The deeper architectures, research, registrations and educational resources remain available throughout the Exchange.</p><div style={{marginTop:34}}><Link className="cta" href="/showrooms">EXPLORE THE SHOWROOMS →</Link> <Link className="cta ctaSecondary" href="/">CURRENT EXCHANGE HOMEPAGE</Link></div></section>
  <footer><span>TA-14 AUTHORITY GOVERNANCE INSTITUTION</span><span>PRIVATE DESIGN BRANCH CANDIDATE · NOT A PRODUCTION RELEASE</span><button type="button" style={{background:'none',border:0,color:'#92f4dd',fontSize:11}} onClick={()=>setMotion(m=>!m)}>{motion?'REDUCE ANIMATION':'ENABLE ANIMATION'}</button></footer>
 </main>;
}
