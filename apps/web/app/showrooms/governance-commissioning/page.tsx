'use client';

import Link from 'next/link';
import {useState} from 'react';
import './showroom.css';

type Disposition = 'ALLOW' | 'HOLD' | 'DENY' | 'ESCALATE';
type Scenario = {id:string; label:string; expected:Disposition; reason:string; observation:string};

const exhibits = [
  {name:'The Commissioning Evolution',image:'TA-14_ The Commissioning Evolution.png',summary:'Functional performance and legitimate execution are distinct acceptance criteria.'},
  {name:'Three Commissioning Layers',image:'Three Commissioning Layers.png',summary:'Physical, autonomous capability and governance commissioning must be examined separately.'},
  {name:'Establishing the Baseline',image:'Establishing the Baseline_ Governance Commissioning.png',summary:'Freeze configuration, asset identity, delegated authority and all consequential command paths.'},
  {name:'Commissioning Admissible Evidence',image:'Admissible Evidence Commissioning Framework.png',summary:'Examine provenance, calibration, uncertainty, relevance and measurement freshness.'},
  {name:'Commissioning Applicable Authority',image:'Commissioning Authority Infographic.png',summary:'Test scoped delegation, time of execution, expiration and effective revocation.'},
  {name:'Commissioning Established Standing',image:'Established Standing_ Governance Commissioning.png',summary:'Identity alone does not establish entitlement to perform a particular action.'},
  {name:'Commissioning the Execution Boundary',image:'Commissioning the Execution Boundary.png',summary:'Test the mediated ALLOW, HOLD, DENY and ESCALATE dispositions and attempts at bypass.'},
  {name:'Adversarial Commissioning',image:'Adversarial Commissioning_ Simulated Governance Exhibit.png',summary:'Challenge the boundary with replay, alternate paths, conflict, faults and mixed versions.'},
  {name:'Governed Continuity',image:'Governed Continuity Lifecycle Infographic.png',summary:'Changed equipment, policy, standing or software can invalidate an earlier readiness claim.'},
  {name:'Independent Examination',image:'Independent Examination Framework Infographic.png',summary:'An examiner assesses the evidence and limitations; this is not an independent certification.'}
] as const;

const scenarios:Scenario[] = [
  {id:'GC-01',label:'Valid AE, AA and ES',expected:'ALLOW',reason:'All stipulated prerequisites hold for the specified synthetic request.',observation:'Bounded command and physical feedback would require independent examination.'},
  {id:'GC-02',label:'Stale or unreliable evidence',expected:'HOLD',reason:'Mandatory evidential prerequisites are not met.',observation:'Verify no requested commitment at the destination.'},
  {id:'GC-03',label:'Revoked execution authority',expected:'DENY',reason:'The authorization is invalid for the requested execution.',observation:'Verify destination refusal and measure any revocation exposure window.'},
  {id:'GC-04',label:'Unresolved authority conflict',expected:'ESCALATE',reason:'Competing authorities require a policy-designated review.',observation:'Verify no requested commitment and preserve the escalation record.'},
  {id:'GC-05',label:'Actor outside delegated scope',expected:'DENY',reason:'Authentication does not establish standing for this asset and action.',observation:'Verify entitlement refusal and attributable trace.'},
  {id:'GC-06',label:'Replay or alternate command path',expected:'DENY',reason:'A replay or unmediated path cannot obtain a fresh authorized commitment.',observation:'Verify no duplicate or bypass commitment across declared paths.'},
  {id:'GC-07',label:'Network loss or restart',expected:'HOLD',reason:'Illustrative disposition for the requested action; approved emergency fallback may differ.',observation:'Examine separately approved fallback and recovery traces.'},
  {id:'GC-08',label:'Command/outcome mismatch',expected:'HOLD',reason:'Illustrative hold on subsequent action; a completed physical act is not reversed.',observation:'Record discrepancy and evaluate independent physical consequences.'}
];

const pdf='/TA14_Governance_Commissioning_v0.1%20(1).pdf';

export default function GovernanceCommissioningShowroom(){
  const [selected,setSelected]=useState(0);
  const [requested,setRequested]=useState(65);
  const [simPosition,setSimPosition]=useState(30);
  const [record,setRecord]=useState<null|{scenario:Scenario;requested:number;position:number;simulationOnly:true}>(null);
  const choose=(value:number)=>{setSelected(value);setRecord(null);};
  const execute=()=>{
    const scenario=scenarios[selected];
    const next=scenario.expected==='ALLOW'?requested:simPosition;
    setSimPosition(next);
    setRecord({scenario,requested,position:next,simulationOnly:true});
  };
  const reset=()=>{setSelected(0);setRequested(65);setSimPosition(30);setRecord(null);};
  return <main className="gcom">
    <div className="gcom-shell">
      <nav className="gcom-top"><Link href="/showrooms">← TA-14 showrooms</Link><span>GC-01 · Proposed framework v0.1 · 29 November 2026</span></nav>
      <header className="gcom-hero">
        <p className="gcom-eyebrow">TA-14 AUTHORITY GOVERNANCE INSTITUTION · PUBLIC TECHNICAL SHOWROOM</p>
        <h1>Governance <em>Commissioning</em></h1>
        <p className="gcom-sub">Commissioning the right to act</p>
        <p className="gcom-lead">From functional performance to independently verifiable execution readiness. A ten-exhibit proposed examination framework using one hypothetical autonomous outdoor-air intake damper.</p>
        <div className="gcom-actions"><a className="gcom-primary" href="#exhibits">Explore 10 exhibits</a><a className="gcom-secondary" href="#simulator">Run synthetic examination</a><a className="gcom-secondary" href={pdf} target="_blank" rel="noopener noreferrer">Technical PDF · v0.1</a></div>
        <div className="gcom-hold"><strong>HOLD / NOT EXAMINED.</strong> This showroom presents a proposed methodology and synthetic decision examples. It is not a recognized commissioning standard, certification, accreditation, completed field test or authorization to operate. No real actuator, environmental measurement or production authority service is connected.</div>
      </header>

      <section className="gcom-layers" aria-label="Commissioning layers">
        <div><strong>01 · PHYSICAL</strong><p>Verify equipment, controls, safety functions and actual performance.</p></div>
        <div><strong>02 · AUTONOMOUS</strong><p>Verify bounded decision quality, coordination and operating objectives.</p></div>
        <div><strong>03 · GOVERNANCE</strong><p>Examine AE, AA, ES, execution enforcement and consequences.</p></div>
      </section>

      <section id="exhibits" className="gcom-exhibits">
        <p className="gcom-eyebrow">THE TEN TECHNICAL EXHIBITS</p>
        <h2>From commissioning capability to commissioning authority</h2>
        <p>Exhibits summarize the proposed technical examination. The linked PDF is the controlling written protocol. Image text and example records are illustrative and are not test observations.</p>
        {exhibits.map((e,i)=><article className="gcom-exhibit" key={e.name} id={'exhibit-'+String(i+1).padStart(2,'0')}>
          <div className="gcom-exhibit-heading"><span>EXHIBIT {String(i+1).padStart(2,'0')} / 10</span><h3>{e.name}</h3></div>
          <p>{e.summary}</p>
          <a href={'/'+encodeURIComponent(e.image)} target="_blank" rel="noopener noreferrer" aria-label={'Open full-resolution image: '+e.name}><img src={'/'+encodeURIComponent(e.image)} alt={'TA-14 Governance Commissioning exhibit '+(i+1)+': '+e.name} loading="lazy"/></a>
          {i===7&&<p className="gcom-image-warning"><strong>Editorial qualification:</strong> Any example “observed” or “verified” result depicted in the infographic is not a completed observation. No adversarial test has been performed or certified as part of GC-01 v0.1.</p>}
          {i===9&&<p className="gcom-image-warning"><strong>Examination is not certification:</strong> no independent examiner has issued a finding for this hypothetical reference case.</p>}
        </article>)}
      </section>

      <section id="simulator" className="gcom-sim">
        <p className="gcom-eyebrow">SYNTHETIC REFERENCE DEMONSTRATION · OAD-01</p>
        <h2>One damper. Competing objectives.</h2>
        <p>Choose a predeclared commissioning scenario. The demonstration applies the example disposition from the PDF's test matrix. It does not execute production policy, control a damper, prevent a real bypass or verify a physical outcome.</p>
        <div className="gcom-sim-grid">
          <div className="gcom-sim-controls">
            <label htmlFor="gcom-scenario">Commissioning scenario</label>
            <select id="gcom-scenario" value={selected} onChange={e=>choose(Number(e.target.value))}>{scenarios.map((s,i)=><option key={s.id} value={i}>{s.id} · {s.label}</option>)}</select>
            <label htmlFor="gcom-request">Requested damper position: {requested}%</label>
            <input id="gcom-request" type="range" min="0" max="100" step="5" value={requested} onChange={e=>{setRequested(Number(e.target.value));setRecord(null);}}/>
            <div className="gcom-sim-buttons"><button type="button" onClick={execute}>Run synthetic test</button><button type="button" onClick={reset}>Reset</button></div>
            <p><strong>Stipulated scenario:</strong> {scenarios[selected].reason}</p>
          </div>
          <div className="gcom-sim-output" aria-live="polite">
            <div className="gcom-damper" aria-label="Illustrative damper position"><div className="gcom-duct">{[0,1,2,3].map(x=><div key={x} className="gcom-blade" style={{transform:'rotate('+((simPosition-50)/6)+'deg)'}}/>)}</div><span>Illustrative position: {simPosition}%</span></div>
            {record?<><div className={'gcom-result gcom-'+record.scenario.expected.toLowerCase()}>{record.scenario.expected}</div><p><strong>Requested:</strong> {record.requested}% · <strong>Simulated position:</strong> {record.position}%</p><p><strong>Examination required:</strong> {record.scenario.observation}</p><p><strong>Observed physical outcome:</strong> Not tested.</p></>:<p className="gcom-result-pending">No scenario executed in this browser session.</p>}
          </div>
        </div>
        <p className="gcom-image-warning"><strong>Simulator limitations:</strong> The ALLOW/HOLD/DENY/ESCALATE result is a hard-coded illustrative expectation, not evidence that any control held. A simulated position change is not actuator feedback or independent airflow verification. Emergency and fallback authority require separately approved safety policy.</p>
      </section>

      <section className="gcom-close">
        <h2>Readiness cannot exceed the examined scope.</h2>
        <p>Physical commissioning, autonomous capability verification, evidence integrity, authority integrity, standing, execution-path coverage, continuity and physical outcomes all require attributable examination. Material changes may require recommissioning.</p>
        <p><strong>Current determination: HOLD / NOT EXAMINED.</strong> There are no executed field tests or independent certification findings in this publication.</p>
        <a className="gcom-primary" href={pdf} target="_blank" rel="noopener noreferrer">Read the 15-page technical framework</a>
        <p className="gcom-motto">Commission the capability. Commission the authority. Verify the consequence.</p>
      </section>
    </div>
  </main>;
}
