// Record contracts only; persistence and trusted evidence ingestion are separate.
export type Partner = { id: string; displayName: string; referralCode: string; status: "HOLD" | "ACTIVE" | "REVOKED" };
export type Agreement = { id: string; partnerId: string; termsDigest: string; priceCents: number; commissionCents: number; currency: "USD"; acceptedAt: string | null; revokedAt: string | null };
export type CustomerIntake = { id: string; customerId: string; partnerId: string; agreementId: string; createdAt: string };
export type PaymentEvidence = { id: string; intakeId: string; providerReference: string; collectedCents: number; currency: string; verifiedAt: string; refundOrDispute: boolean };
export type ExaminationEvidence = { id: string; intakeId: string; examinationReference: string; verifiedAt: string };
export type CommissionRecord = { id: string; intakeId: string; agreementId: string; amountCents: number; status: "HOLD" | "ELIGIBLE" | "APPROVED" | "PAID" | "REVERSED" };
export type PayoutRecord = { id: string; commissionId: string; providerReference: string; amountCents: number; verifiedAt: string };
export function canActivateReferral(partner: Partner, agreement: Agreement, now: Date): boolean {
 const accepted = agreement.acceptedAt === null ? NaN : Date.parse(agreement.acceptedAt);
 return partner.status === "ACTIVE" && partner.id === agreement.partnerId &&
  Number.isFinite(accepted) && accepted <= now.getTime() && agreement.revokedAt === null &&
  /^[a-f0-9]{64}$/i.test(agreement.termsDigest) &&
  Number.isSafeInteger(agreement.priceCents) && agreement.priceCents > 0 &&
  Number.isSafeInteger(agreement.commissionCents) && agreement.commissionCents > 0 &&
  agreement.commissionCents <= agreement.priceCents && agreement.currency === "USD";
}
