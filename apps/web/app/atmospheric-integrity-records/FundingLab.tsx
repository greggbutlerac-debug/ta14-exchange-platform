'use client';
import { useState } from 'react';
import Link from 'next/link';
import { annualExample, deliveryMetrics, evidence, fundingScenarios, illustrativeDelivery, reconcileFunding, type FundingInput } from './fundingModel';

const formatMoney=(cents:number)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2,minimumFractionDigits:0}).format(cents/100);
const count=(n:number)=>n.toLocaleString('en-US',{maximumFractionDigits:2});
const ledgerFields=[
  ['award','Public investment received','Award and bank records'],
  ['electricity','Attributable electricity','Aligned meter, tariff and allocation'],
  ['equipment','Installed equipment','Invoice, asset and acceptance record'],
  ['maintenance','Maintenance and filtration','Work order and invoice'],
  ['measurement','Measurement and examination','Independent examination scope and invoice'],
  ['unsubstantiated','Unreconciled expenditure','Reported spend awaiting source evidence'],
  ['restrictedBalance','Restricted unspent balance','Not assumed transferable'],
  ['ventilation','Ventilation remediation','Costed corrective scope'],
  ['filtration','Filtration remediation','Costed corrective scope'],
  ['verification','Additional independent verification','Costed corrective scope'],
  ['otherCommittedFunding','Other committed corrective funding','Distinct, non-duplicated funding source'],
] as const;

const cycle=[
 ['01','Authorized investment','Establish the award, funding purpose, applicable restrictions, decision authority and accountable recipient.'],
 ['02','Traceable expenditure','Reconcile every eligible cost category to attributable invoices, payment evidence, assets and dates. Preserve unsupported items separately.'],
 ['03','Measured service delivery','Connect occupancy person-hours, electricity kWh, tariffs, thermal BTU/h and kW, calibrated atmospheric measurements and documented coverage.'],
 ['04','Independent outcome examination','Test the actual environment against the applicable, declared criteria. Report achieved, not achieved and not established separately.'],
 ['05','Remaining obligation','Preserve each unresolved environmental obligation with a steward, corrective scope, cost estimate and priority.'],
 ['06','Funding decision and next record','Submit the bounded dossier for independent review. Only the applicable funding authority may determine eligibility, authorize funds or reject a claim.'],
] as const;

export default function FundingLab(){
  const [input,setInput]=useState<FundingInput>({...annualExample});
  const [scenario,setScenario]=useState<string>('complete');
  const [exported,setExported]=useState(false);
  const current=fundingScenarios.find(s=>s.id===scenario)??fundingScenarios[0];
  const ledger=reconcileFunding(input);
  const delivery=deliveryMetrics(input.electricity);
  const mismatch=delivery.meterLedgerDifference!==0;
  const blocked=new Set<string>(current.blocked);
  if(mismatch)blocked.add('energy');
  if(input.unsubstantiated>0)blocked.add('finance');
  if(!ledger)blocked.add('award');
  if(ledger&&ledger.overspend>0)blocked.add('finance');
  const status=blocked.size===0?'READY FOR INDEPENDENT REVIEW':current.id==='complete'?'HOLD — RECONCILIATION REQUIRED':current.disposition;
  function change(key:keyof FundingInput,value:string){
    const n=Number(value);
    if(Number.isFinite(n)&&n>=0&&n<=1000000000){
      setInput(old=>({...old,[key]:Math.round(n*100)}));setExported(false);
    }
  }
  function download(){
    if(!ledger)return;
    const packet={record:'TA14-AIR-PIA-DEMO-001',purpose:'Illustrative public investment reconciliation; not a real award or claim',simulated:true,
      monetaryUnit:'USD cents',period:'Illustrative annual reporting period',inputCents:input,ledger,delivery:illustrativeDelivery,deliveryMetrics:delivery,reviewedOutcomePersonHours:blocked.has('environment')?{achieved:0,notAchieved:0,notEstablished:illustrativeDelivery.personHours}:{achieved:illustrativeDelivery.achievedPersonHours,notAchieved:illustrativeDelivery.notAchievedPersonHours,notEstablished:illustrativeDelivery.notEstablishedPersonHours},
      scenario:current.id,reviewDisposition:status,evidence:evidence.map(e=>({...e,status:blocked.has(e.id)?'NOT ESTABLISHED':'SIMULATED EXAMPLE — INDEPENDENT REVIEW REQUIRED'})),
      unresolvedObligations:[{scope:'Ventilation remediation',estimatedCents:input.ventilation},{scope:'Filtration remediation',estimatedCents:input.filtration},{scope:'Additional independent verification',estimatedCents:input.verification}],
      limitations:['No actual award, source records, equipment or occupants represented','Estimates and simulated coverage are not verified outcomes','Unspent funding is not automatically transferable','No individual charges, eligibility determination or payment authority','No certification or health assurance']};
    const url=URL.createObjectURL(new Blob([JSON.stringify(packet,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='TA14-AIR-Illustrative-Public-Investment-Dossier.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);setExported(true);
  }
  return <section className="air-section air-investment" id="funding">
    <header className="air-investment-header">
      <p className="air-kicker">AIR · Public Investment &amp; Infrastructure Accountability</p>
      <h2>Show the funder what its investment actually delivered.</h2>
      <p className="air-lead">Not a charge for breathing. A defensible, independently examinable record of the resources entrusted to a building, the environmental services delivered and the remaining obligations requiring investment.</p>
      <div className="air-actions"><a className="air-primary" href="#funding-lab">Explore the funding dossier →</a><Link href="/work-with-ta14">Discuss an AIR readiness assessment</Link></div>
    </header>
    <div className="air-funding-visual">
      <figure><a className="air-exhibit-art" href="/Schools%20and%20Environmental%20Performance.png" target="_blank" rel="noopener noreferrer"><img src="/Schools%20and%20Environmental%20Performance.png" alt="Hypothetical school environmental performance comparison including cooling, energy and attendance" loading="lazy"/><span>Examine the full teaching illustration ↗</span></a><figcaption>Separate hypothetical school illustration. It is not the annual dossier below.</figcaption></figure>
      <div><p className="air-kicker">For building owners and public funders</p><h3>Here is what you entrusted us with. Here is what we did. Here is what remains.</h3><p>AIR is designed to preserve the evidence connecting financial expenditure to environmental service. A funding request can then explain the relationship between resources, independently examined outcomes and unresolved deficiencies instead of relying exclusively on promises or equipment installation.</p><p><strong>Responsibility remains with institutions.</strong> The proposed funding model must not impose essential environmental protection costs on individual occupants as a condition of access.</p></div>
    </div>
    <h3>From public investment to publicly accountable outcomes</h3>
    <div className="air-funding-cycle">{cycle.map(([num,title,desc])=><article key={num}><div className="air-cycle-number">{num}</div><h4>{title}</h4><p>{desc}</p></article>)}</div>
    <div className="air-lab-heading" id="funding-lab"><p className="air-kicker">Interactive annual reconciliation · fictional public campus</p><h3>Build the case for the next investment.</h3><p>Change the hypothetical ledger and examine the remaining funding gap. Review dispositions are educational; they do not approve reimbursement, determine eligibility or transmit a financial request.</p></div>
    <div className="air-dossier">
      <div className="air-dossier-top"><div><p className="air-kicker">Illustrative funding record</p><h3>Public investment reconciliation</h3><p>Annual period · USD · No real grant or measurements</p></div><span className="air-dossier-status" data-hold={blocked.size>0}>{status}</span></div>
      <div className="air-funding-summary">
        <div><span>Public funding received</span><b>{formatMoney(input.award)}</b></div>
        <div><span>Documented expenditure (simulated)</span><b>{ledger?formatMoney(ledger.documented):'Not established'}</b></div>
        <div><span>Remaining cash / overspend</span><b>{ledger?ledger.balance<0?'−'+formatMoney(ledger.overspend):formatMoney(ledger.unspent):'Invalid allocation'}</b></div>
        <div className="air-gap-metric"><span>Potential additional investment gap</span><b>{ledger?formatMoney(ledger.gap):'Not established'}</b></div>
      </div>
      {ledger&&<div className="air-ledger-chart">
        <div className="air-ledger-bar" aria-label="Illustrative award expenditure breakdown">
          {[['Documented',ledger.documented,'documented'],['Unreconciled',input.unsubstantiated,'unreconciled'],['Unspent',ledger.unspent,'unspent']].map(([name,v,kind])=><div key={String(name)} className={'air-ledger-'+kind} style={{flex:Number(v),minWidth:0}} title={String(name)+': '+formatMoney(Number(v))}/>)}
        </div><div className="air-legend"><span><i className="air-ledger-documented"/>Documented {formatMoney(ledger.documented)}</span><span><i className="air-ledger-unreconciled"/>Unreconciled {formatMoney(input.unsubstantiated)}</span><span><i className="air-ledger-unspent"/>Unspent {formatMoney(ledger.unspent)}</span></div>
      </div>}
      <div className="air-dossier-columns">
        <div className="air-dossier-panel"><h4>Expenditure &amp; funding ledger</h4><p>Edit dollars to test the scenario.</p>{ledgerFields.map(([key,label,source])=><label className="air-ledger-field" key={key}><span>{label}<small>{source}</small></span><input type="number" min="0" max="1000000000" step=".01" value={input[key]/100} onChange={e=>change(key,e.target.value)} aria-label={label}/></label>)}<button type="button" onClick={()=>{setInput({...annualExample});setScenario('complete');setExported(false);}}>Reset annual example</button></div>
        <div className="air-dossier-panel"><h4>Public service and environmental delivery</h4><p>Illustrative aggregate annual service data, held constant as ledger values change.</p>
          <div className="air-funding-delivery"><div><span>Person-hours served</span><b>{count(illustrativeDelivery.personHours)}</b></div><div><span>Electricity consumed</span><b>{count(illustrativeDelivery.energyKwh)} kWh</b></div><div><span>Electricity tariff</span><b>$0.148/kWh</b></div><div><span>Calculated meter cost</span><b>{formatMoney(Math.round(delivery.electricityCost*100))}</b></div><div><span>Delivered thermal energy</span><b>{count(delivery.deliveredThermalKwh)} kWh thermal</b></div><div><span>Seasonal output / input</span><b>{count(delivery.seasonalThermalInputRatio)}:1</b></div></div>
          <div className="air-service-cost"><span>Ledger electricity expenditure per person-hour</span><strong>{(delivery.electricityCostPerPersonHour*100).toFixed(2)}¢</strong><small>{mismatch?'Meter and ledger disagree. Cost attribution not established.':'Arithmetic reconciliation of simulated meter and tariff data; not total protection cost.'}</small></div>
          <p className="air-small">Cooling output expressed as thermal kWh (equivalent to {count(delivery.thermalBtu/1000000000)} billion BTU over the year). Interval BTU/h-to-kW coupling is demonstrated in the energy laboratory above. These annual averages do not establish exposure or individual protection.</p>
          <div className="air-coverage"><h4>Outcome coverage must be explicit</h4><div className="air-coverage-bar" role="img" aria-label={blocked.has('environment')?'Independent outcome coverage not established':'Illustrative outcome: 90 percent achieved, 5 percent not achieved, 5 percent not established'}><i style={{width:blocked.has('environment')?'0%':'90%'}}/><i className="air-coverage-exception" style={{width:blocked.has('environment')?'0%':'5%'}}/></div><div className="air-legend"><span>{blocked.has('environment')?'0':'2,160,000'} simulated person-hours achieved (90% in baseline)</span><span>{blocked.has('environment')?'0':'120,000'} simulated person-hours not achieved</span><span>{blocked.has('environment')?'2,400,000':'120,000'} person-hours not established</span></div><p className="air-small">Simulated classification against an illustrative, site-specific environmental service specification, not a health standard. Coverage is not achievement: in the baseline, 95% has a classified outcome and 90% is marked achieved. Actual records must include applicable criteria, independent measurements, uncertainties and exceptions. No health conclusion is implied.</p></div>
          <h4>Corrective investment bridge</h4>
          {ledger?<dl className="air-bridge"><div><dt>Costed corrective requirements</dt><dd>{formatMoney(ledger.remediation)}</dd></div><div><dt>Unspent award not reserved by this example</dt><dd>{formatMoney(ledger.potentiallyAvailable)}</dd></div><div><dt>Other committed corrective funds</dt><dd>{formatMoney(input.otherCommittedFunding)}</dd></div><div><dt>Potentially applicable funding (capped at need)</dt><dd>{formatMoney(ledger.applied)}</dd></div><div><dt>Gap if no award balance can be reused</dt><dd>{formatMoney(ledger.gapWithoutAwardReuse)}</dd></div><div><dt>Conditional new funding gap</dt><dd>{formatMoney(ledger.gap)}</dd></div></dl>:<p role="alert">The restricted balance cannot exceed remaining cash. Reconcile the figures before calculating a gap.</p>}
          <p className="air-small">This funding gap assumes the unreserved balance may lawfully be reused. It is not an entitlement or approved reimbursement; restrictions and other commitments must be independently verified.</p>
        </div>
      </div>
    </div>
    <div className="air-lab-heading" id="funding-evidence"><p className="air-kicker">Evidence integrity examination</p><h3>What happens when the record cannot substantiate the claim?</h3><p>Explore exception cases. Missing evidence blocks reliance rather than erasing the underlying obligation or denying occupants environmental protection.</p></div>
    <div className="air-scenarios" role="group" aria-label="Funding evidence scenarios">{fundingScenarios.map(s=><button type="button" key={s.id} aria-pressed={scenario===s.id} onClick={()=>{setScenario(s.id);setExported(false);}}>{s.label}</button>)}</div>
    <div className="air-funding-examination" aria-live="polite"><h4>{status}</h4><p>{current.id==='complete'&&blocked.size>0?'The selected ledger introduces unresolved evidence or allocation questions. Reconcile these issues before independent review.':current.effect}</p>{mismatch&&<p className="air-alert">Meter calculation and electricity ledger differ by {formatMoney(Math.abs(delivery.meterLedgerDifference))}. Reconcile before claiming attributable expenditure.</p>}{input.unsubstantiated>0&&<p className="air-alert">Unreconciled expenditure requires source evidence.</p>}{ledger&&ledger.overspend>0&&<p className="air-alert">Expenditure exceeds the illustrative award by {formatMoney(ledger.overspend)}. Reconcile additional funding sources.</p>}
      <div className="air-evidence-list">{evidence.map(e=><article key={e.id}><span className={blocked.has(e.id)?'air-evidence-hold':'air-evidence-example'}>{blocked.has(e.id)?'NOT ESTABLISHED':'SIMULATED · REVIEW REQUIRED'}</span><h4>{e.title}</h4><p>{e.record}</p></article>)}</div>
      <div className="air-actions"><button type="button" onClick={download} disabled={!ledger}>Download illustrative evidence dossier (JSON)</button></div>{exported&&<p role="status">Illustrative export prepared. No funds requested or transmitted.</p>}
    </div>
    <p className="air-protection"><strong>Public funds should buy publicly accountable outcomes.</strong> AIR does not create funding eligibility, authorize expenditure, replace financial audits, determine compliance or establish a medical guarantee. Actual awards require applicable funding rules, an independent examination, privacy safeguards, and the funding authority's determination. Essential protection must not be conditional on individual payment.</p>
    <div className="air-investment-cta"><div><p className="air-kicker">For institutions ready to move beyond reporting</p><h3>Request a scoped AIR implementation and funding-readiness assessment.</h3><p>TA-14 can examine the evidence you already collect, identify missing financial and environmental linkages, define an auditable funding dossier and propose a separately scoped implementation or independent examination engagement. No promise of grant approval or reimbursement.</p></div><Link className="air-primary" href="/work-with-ta14">Discuss a professional engagement →</Link></div>
  </section>;
}
