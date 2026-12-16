'use client';
import { useEffect, useState } from 'react';
import { baseline, calculate, scenarios } from './model';
import FundingLab from './FundingLab';
const controls = [
  ['kw', 'Average electrical demand', 'kW', 0, 60, 0.1],
  ['btuPerHour', 'Delivered thermal output', 'BTU/h', 0, 500000, 1000],
  ['occupants', 'Average occupants', 'people', 0, 300, 1],
  ['hours', 'Record duration', 'hours', 0, 24, 0.5],
  ['tariff', 'Electricity tariff', '$/kWh', 0, 1, 0.01],
] as const;
const money = (v: number | null) => v === null ? 'Not established' : '$' + v.toFixed(2);
const ratio = (v: number | null, places = 2) => v === null ? 'Not established' : v.toLocaleString('en-US', {maximumFractionDigits: places});
export default function AirLab() {
  const [input, setInput] = useState(baseline);
  const [scenario, setScenario] = useState('nominal');
  const [speaking,setSpeaking]=useState(false);
  const [speech,setSpeech]=useState(false);
  const current=scenarios.find(s=>s.id===scenario) || scenarios[0];
  const result=calculate(input);
  const narrative='An Atmospheric Integrity Record links atmospheric observations, equipment and electrical evidence, thermal delivery, occupancy, tariffs and operational chronology. Evidence must be attributable and fit for a particular decision. Intelligence proposes; admissible execution architecture independently examines authority, evidence and established standing. The resulting environmental outcome must be verified independently. In this simulated example, twelve point six kilowatts over eight hours costs fourteen dollars and eleven cents at fourteen cents per kilowatt hour. With forty eight occupants, the electricity cost is about three point seven cents per person hour. That is not the total cost of protection, nor does expenditure alone prove protection. The proposed public investment accountability module reconciles awarded funding, expenditure, person-hours, environmental outcomes and remaining obligations. It helps institutions prepare an evidence-supported request for independent examination, without granting entitlement or authority to charge the people served.';
  useEffect(()=>{setSpeech('speechSynthesis' in window);return ()=>{if('speechSynthesis' in window)window.speechSynthesis.cancel();};},[]);
  function narrate(){ if(!speech)return; window.speechSynthesis.cancel(); if(speaking){setSpeaking(false);return;} const u=new SpeechSynthesisUtterance(narrative);u.lang='en-US';u.rate=.92;u.onend=()=>setSpeaking(false);u.onerror=()=>setSpeaking(false);setSpeaking(true);window.speechSynthesis.speak(u); }
  return <>
    <section className="air-section" id="economics">
      <p className="air-kicker">Energy-to-environment coupling</p>
      <h2>What does it cost the building to provide environmental service?</h2>
      <p>Explore a hypothetical occupied-space electricity budget. Change the energy, delivered cooling, population, duration or tariff. The model assumes steady averages across the same equipment and time boundary; real records integrate time-varying power, tariff and occupancy.</p>
      <div className="air-lab">
        <div className="air-controls">{controls.map(([key,label,units,min,max,step])=><label key={key}><span>{label} <strong>{input[key].toLocaleString('en-US')} {units}</strong></span><input type="range" min={min} max={max} step={step} value={input[key]} onChange={e=>setInput(prev=>({...prev,[key]:Number(e.target.value)}))} aria-label={label}/></label>)}<button type="button" onClick={()=>setInput({...baseline})}>Reset example</button></div>
        {result && <div className="air-results" aria-live="polite"><div className="air-result-feature"><span>Electricity expenditure per occupant-hour</span><strong>{result.costPerPersonHour===null?'Not established':(result.costPerPersonHour*100).toFixed(2)+'¢'}</strong><small>{current.id==='nominal'?'Illustrative outcome association only; changing an input does not verify protection.':'Outcome not established in the selected exception; expenditure is not proof of protection.'}</small></div><div className="air-metrics"><div><span>Electricity cost</span><b>{money(result.cost)}</b></div><div><span>Per occupant, period</span><b>{money(result.costPerOccupant)}</b></div><div><span>Consumed electricity</span><b>{ratio(result.energy,1)} kWh</b></div><div><span>Occupant-hours</span><b>{ratio(result.personHours,1)}</b></div><div><span>Cooling delivered</span><b>{ratio(result.thermalKw)} kW thermal</b></div><div><span>COP / EER</span><b>{ratio(result.cop)} / {ratio(result.eer)}</b></div><div><span>Cooling per energy input</span><b>{ratio(result.btuPerKwh,0)} BTU/kWh</b></div><div><span>Power per cooling ton</span><b>{ratio(result.kwPerTon)} kW/ton</b></div></div></div>}
      </div>
      <details className="air-details"><summary>Calculation method and limitations</summary><p>kWh = average kW × hours; electricity cost = kWh × tariff; person-hours = average occupancy × hours; electricity cost per person-hour = electricity cost ÷ person-hours. Cooling kW thermal = BTU/h ÷ 3,412.14; COP = thermal kW ÷ electrical kW; EER = BTU/h ÷ electrical watts. Ratios are undefined if their denominator is zero. Actual allocation must use synchronized meters and documented building/equipment scope. Electricity expenditure excludes demand charges, maintenance, capital, filtration and other costs unless separately accounted for. A building-wide average is not individual exposure or an individual health outcome.</p></details>
    </section>
    <FundingLab/>
    <section className="air-section" id="laboratory">
      <p className="air-kicker">Interactive evidence laboratory</p><h2>What changes when the evidence changes?</h2><p>Select an exception. Observe how the proposed action, evidence and consequence record differ. This is an educational decision illustration, not a live AEA runtime or a prescribed operational response.</p>
      <div className="air-scenarios" role="group" aria-label="Evidence scenario">{scenarios.map(s=><button type="button" key={s.id} aria-pressed={scenario===s.id} onClick={()=>setScenario(s.id)}>{s.label}</button>)}</div>
      <div className="air-scenario-panel" aria-live="polite"><p className="air-kicker">Illustrative disposition</p><h3>{current.disposition}</h3><div className="air-grid"><article><h4>Evidence</h4><p>{current.evidence}</p></article><article><h4>Execution boundary</h4><p>{current.action}</p></article><article><h4>Consequence record</h4><p>{current.outcome}</p></article></div></div>
    </section>
    <section className="air-section" id="narration"><h2>Listen to the record walkthrough</h2><button type="button" onClick={narrate} disabled={!speech}>{speaking?'Stop narration':'Play narration'}</button>{!speech&&<p>Audio is unavailable in this browser; read the transcript below.</p>}<details className="air-details"><summary>Read transcript</summary><p>{narrative}</p></details></section>
  </>;
}
