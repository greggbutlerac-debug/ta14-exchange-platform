import {describe,it,expect} from "vitest";
import {canActivateReferral,type Partner,type Agreement} from "./record-contract";
const now = new Date("2026-12-05T00:00:00Z");
const partner: Partner = {id:"synthetic",displayName:"Test partner",referralCode:"test",status:"ACTIVE"};
const agreement: Agreement = {id:"test",partnerId:partner.id,termsDigest:"a".repeat(64),priceCents:10000,commissionCents:1000,currency:"USD",acceptedAt:"2026-12-04T00:00:00Z",revokedAt:null};
describe("commercial activation boundary",()=>{
 it("accepts valid synthetic agreement",()=>expect(canActivateReferral(partner,agreement,now)).toBe(true));
 it.each(["HOLD","REVOKED"] as const)("refuses partner %s",status=>expect(canActivateReferral({...partner,status},agreement,now)).toBe(false));
 const invalid: Partial<Agreement>[] = [{acceptedAt:null},{acceptedAt:"invalid"},{acceptedAt:"2027-01-01"},{revokedAt:"2026-12-04"},{partnerId:"other"},{termsDigest:"invalid"},{priceCents:0},{commissionCents:10001},{commissionCents:0},{commissionCents:1.5}];
 it.each(invalid)("refuses invalid agreement %j",patch=>expect(canActivateReferral(partner,{...agreement,...patch},now)).toBe(false));
});
