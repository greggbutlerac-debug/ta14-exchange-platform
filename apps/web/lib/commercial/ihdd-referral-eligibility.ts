// Pure eligibility evaluation; never authorizes or executes a payout.
// Inputs must be assembled from independently verified server-side records.
export type ReferralEvidence = {
  agreementAccepted: boolean;
  agreementActiveAtPurchase: boolean;
  attributionVerified: boolean;
  paymentVerified: boolean;
  fulfillmentVerified: boolean;
  refundOrDispute: boolean;
  alreadyRecorded: boolean;
  currency: string;
  collectedCents: number;
  agreedPriceCents: number;
  agreedCommissionCents: number;
};
export function evaluateReferral(e: ReferralEvidence):
  { status: "HOLD"; reason: string } |
  { status: "ELIGIBLE"; commissionCents: number } {
  const hold = (reason: string) => ({status: "HOLD" as const, reason});
  if (e.agreementAccepted !== true || e.agreementActiveAtPurchase !== true) return hold("AGREEMENT");
  if (e.attributionVerified !== true) return hold("ATTRIBUTION");
  if (e.paymentVerified !== true || e.fulfillmentVerified !== true) return hold("EVIDENCE");
  if (e.refundOrDispute !== false || e.alreadyRecorded !== false) return hold("EXCEPTION");
  if (e.currency !== "USD") return hold("CURRENCY");
  const amounts = [e.collectedCents, e.agreedPriceCents, e.agreedCommissionCents];
  if (!amounts.every(n => Number.isSafeInteger(n) && n > 0)) return hold("AMOUNT");
  if (e.collectedCents !== e.agreedPriceCents || e.agreedCommissionCents > e.collectedCents) return hold("TERMS");
  return {status: "ELIGIBLE", commissionCents: e.agreedCommissionCents};
}
