import { describe, expect, it } from "vitest";
import { evaluateReferral, type ReferralEvidence } from "./ihdd-referral-eligibility";
const valid: ReferralEvidence = {
 agreementAccepted: true, agreementActiveAtPurchase: true,
 attributionVerified: true, paymentVerified: true, fulfillmentVerified: true,
 refundOrDispute: false, alreadyRecorded: false, currency: "USD",
 collectedCents: 10000, agreedPriceCents: 10000, agreedCommissionCents: 1000
};
describe("IHDD referral eligibility (synthetic terms only)", () => {
 it("recognizes verified eligibility without authorizing payout", () => {
  expect(evaluateReferral(valid)).toEqual({status:"ELIGIBLE",commissionCents:1000});
 });
 const cases: [string, Partial<ReferralEvidence>][] = [
 ["AGREEMENT",{agreementAccepted:false}], ["AGREEMENT",{agreementActiveAtPurchase:false}],
 ["ATTRIBUTION",{attributionVerified:false}], ["EVIDENCE",{paymentVerified:false}],
 ["EVIDENCE",{fulfillmentVerified:false}], ["EXCEPTION",{refundOrDispute:true}],
 ["EXCEPTION",{alreadyRecorded:true}], ["CURRENCY",{currency:"EUR"}],
 ["AMOUNT",{collectedCents:NaN}], ["AMOUNT",{agreedCommissionCents:0}],
 ["AMOUNT",{agreedCommissionCents:1.5}], ["TERMS",{collectedCents:9999}],
 ["TERMS",{agreedCommissionCents:10001}]
 ];
 it.each(cases)("holds %s for %j", (reason, patch) => {
  expect(evaluateReferral({...valid,...patch})).toEqual({status:"HOLD",reason});
 });
});
