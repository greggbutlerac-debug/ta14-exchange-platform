/** Simulated annual public-investment ledger. No funding authority or eligibility determination. */
export const annualExample = {
  award: 50000000,
  electricity: 8880000,
  equipment: 30000000,
  maintenance: 6620000,
  measurement: 3000000,
  unsubstantiated: 0,
  restrictedBalance: 0,
  ventilation: 8000000,
  filtration: 3500000,
  verification: 2000000,
  otherCommittedFunding: 0,
} as const;
export type FundingInput = { [K in keyof typeof annualExample]: number };
export const evidence = [
  {id:'award', title:'Award authority and scope', record:'Award ID, approving body, eligible cost categories, period, restrictions and delegated authority.'},
  {id:'finance', title:'Expenditure and reconciliation', record:'Invoice, purchase order, payment record, asset ID, cost attribution and duplicate-funding checks.'},
  {id:'energy', title:'Energy and thermal delivery', record:'Meter boundary, interval kWh, tariff, synchronized BTU/h or thermal kWh, uncertainty and calibration.'},
  {id:'occupancy', title:'Public service and person-hours', record:'Aggregate occupancy by zone and interval; declared coverage and privacy protections.'},
  {id:'environment', title:'Environmental outcome evidence', record:'Pre/post measurements, applicable targets, coverage, uncertainty, independent verification and exceptions.'},
  {id:'gap', title:'Corrective obligations and funding gap', record:'Named obligation, responsible steward, corrective scope, cost estimate, priority and carry-forward record.'},
] as const;
export const fundingScenarios = [
  {id:'complete', label:'Evidence package assembled', blocked:[], disposition:'READY FOR INDEPENDENT REVIEW', effect:'All six simulated evidence categories are represented. A reviewer must still validate the record, funding terms and authority. No money is approved.'},
  {id:'invoice', label:'Invoice unsupported', blocked:['finance'], disposition:'HOLD CLAIM', effect:'Retain the expenditure as unresolved; obtain supporting source records and reconcile before relying on it.'},
  {id:'outcome', label:'Outcome not independently verified', blocked:['environment'], disposition:'HOLD OUTCOME CLAIM', effect:'Expenditure and installed equipment do not establish delivered protection. Preserve measured conditions, coverage exceptions and review obligations.'},
  {id:'meter', label:'Meter or tariff evidence missing', blocked:['energy'], disposition:'HOLD COST ATTRIBUTION', effect:'Do not represent electricity cost per person-hour as independently substantiated until its boundary and inputs are reconciled.'},
  {id:'restricted', label:'Award restriction unresolved', blocked:['award'], disposition:'ESCALATE TO FUNDER', effect:'Do not assume the remaining balance is transferable between purposes. Obtain the applicable funding authority’s determination.'},
  {id:'duplicate', label:'Possible duplicate reimbursement', blocked:['finance','award'], disposition:'HOLD / ESCALATE CLAIM', effect:'Preserve all claims and sources; reconcile previously funded costs and obtain independent review before considering another request.'},
] as const;
export function reconcileFunding(input: FundingInput) {
  if(Object.values(input).some(n=>!Number.isSafeInteger(n)||n<0||n>100000000000)) return null;
  const documented=input.electricity+input.equipment+input.maintenance+input.measurement;
  const totalSpent=documented+input.unsubstantiated;
  const balance=input.award-totalSpent;
  const unspent=Math.max(0,balance);
  if(input.restrictedBalance>unspent) return null;
  const remediation=input.ventilation+input.filtration+input.verification;
  const potentiallyAvailable=unspent-input.restrictedBalance;
  const applied=Math.min(remediation,potentiallyAvailable+input.otherCommittedFunding);
  return {documented,totalSpent,balance,unspent,overspend:Math.max(0,-balance),potentiallyAvailable,remediation,applied,
    gap:Math.max(0,remediation-applied),gapWithoutAwardReuse:Math.max(0,remediation-input.otherCommittedFunding),documentedShare:input.award>0?documented/input.award*100:null};
}
export const illustrativeDelivery = {
  personHours:2400000, energyKwh:600000, tariff:.148, thermalKwh:1800000,
  coveredPersonHours:2280000, achievedPersonHours:2160000, notAchievedPersonHours:120000, notEstablishedPersonHours:120000,
};
export function deliveryMetrics(electricityCents:number) {
  const d=illustrativeDelivery;
  return { electricityCost:d.energyKwh*d.tariff, electricityCostPerPersonHour:electricityCents/100/d.personHours,
    deliveredThermalKwh:d.thermalKwh, thermalBtu:d.thermalKwh*3412.141633,
    seasonalThermalInputRatio:d.thermalKwh/d.energyKwh, coverage:d.coveredPersonHours/d.personHours*100,
    meterLedgerDifference:Math.round(d.energyKwh*d.tariff*100)-electricityCents };
}
