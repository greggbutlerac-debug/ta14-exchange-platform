/** Educational, steady-load example only; no live equipment or personal data. */
export const baseline = { kw: 12.6, btuPerHour: 126000, occupants: 48, hours: 8, tariff: 0.14 };
export type AirInput = typeof baseline;
export function calculate(input: AirInput) {
  const { kw, btuPerHour, occupants, hours, tariff } = input;
  if (![kw, btuPerHour, occupants, hours, tariff].every(Number.isFinite) ||
      kw < 0 || btuPerHour < 0 || occupants < 0 || hours < 0 || hours > 24 || tariff < 0) return null;
  const energy = kw * hours;
  const cost = energy * tariff;
  const personHours = occupants * hours;
  const thermalKw = btuPerHour / 3412.141633;
  return { energy, cost, personHours, thermalKw, cop: kw > 0 ? thermalKw / kw : null,
    eer: kw > 0 ? btuPerHour / (kw * 1000) : null,
    btuPerKwh: kw > 0 ? btuPerHour / kw : null,
    kwPerTon: btuPerHour > 0 ? kw / (btuPerHour / 12000) : null,
    costPerOccupant: occupants > 0 && hours > 0 ? cost / occupants : null,
    costPerPersonHour: personHours > 0 ? cost / personHours : null };
}
/** Display cents using decimal half-expand rounding, consistent with the teaching reference. */
export function formatElectricityCentsPerPersonHour(value: number | null) {
  return value === null || !Number.isFinite(value) ? 'Not established' :
    new Intl.NumberFormat('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2}).format(value * 100) + '¢';
}
/** Illustrative cent allocation: round the period total once and preserve the remainder. */
export function allocateCost(cost: number, publicShare: number) {
  if (!Number.isFinite(cost) || cost < 0 || !Number.isFinite(publicShare) || publicShare < 0 || publicShare > 100) return null;
  const totalCents = Math.round((cost + Number.EPSILON) * 100);
  const publicCents = Math.round(totalCents * publicShare / 100);
  return { publicCost: publicCents / 100, nonPublicCost: (totalCents - publicCents) / 100 };
}
export const scenarios = [
  { id: 'nominal', label: 'Complete example', disposition: 'ALLOW (simulated)', evidence: 'Current, attributable evidence supports the bounded proposal.', action: 'A separately authorized, destination-checked adjustment may proceed.', outcome: 'Independent observations meet the example criteria; electricity expenditure can be associated with the simulated outcome.' },
  { id: 'calibration', label: 'Calibration expires', disposition: 'HOLD', evidence: 'CO₂ instrument calibration is no longer current; applicability of the reading is unresolved.', action: 'Hold new evidence-dependent commands and request qualified review. Do not disable existing safety controls.', outcome: 'Record the gap, obtain replacement evidence, re-establish admissibility and examine the unresolved protection obligation.' },
  { id: 'ventilation', label: 'CO₂ rises after command', disposition: 'ESCALATE', evidence: 'The independently observed result contradicts the intended ventilation outcome.', action: 'Investigate airflow, occupancy and operating conditions; a command receipt is not outcome proof.', outcome: 'Record the deviation, preserve the original obligation and assign review responsibility.' },
  { id: 'performance', label: 'Cooling falls; power rises', disposition: 'HOLD', evidence: 'Thermal delivery decreases while electrical demand rises. Efficiency assumptions are no longer supported.', action: 'Hold the proposed optimization until current diagnostic evidence supports a scoped intervention.', outcome: 'Separate increased cost from delivered performance; verify the actual result after an authorized intervention.' },
  { id: 'vibration', label: 'Vibration increases', disposition: 'ESCALATE', evidence: 'A changing vibration signature requires qualified diagnosis under contextual equipment limits.', action: 'Escalate for qualified assessment; do not infer a failure cause from vibration alone.', outcome: 'Preserve raw condition evidence and the subsequent authorized diagnostic and maintenance record.' },
  { id: 'continuity', label: 'Evidence gap', disposition: 'HOLD', evidence: 'An expected interval is missing; the record cannot substantiate conditions during that interval.', action: 'Hold new reliance on the missing interval unless an applicable policy expressly supports a bounded alternative.', outcome: 'Preserve the gap, limitations and unresolved obligations. Do not silently interpolate a verified outcome.' },
  { id: 'authority', label: 'Authority withdrawn', disposition: 'DENY', evidence: 'Even valid environmental evidence cannot restore revoked execution authority.', action: 'The destination refuses the unauthorized proposed command; existing safety protections remain in force.', outcome: 'Record non-execution and retain the original legitimate environmental obligation for authorized resolution.' },
] as const;
