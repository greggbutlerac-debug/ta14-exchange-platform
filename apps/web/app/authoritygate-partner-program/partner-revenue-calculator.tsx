"use client";
import { useState } from "react";

const formatMoney = (amount: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(amount);

export default function PartnerRevenueCalculator() {
  const [sites, setSites] = useState(100);
  const [retail, setRetail] = useState(199);
  const [wholesale, setWholesale] = useState(49);
  const [partnerFee, setPartnerFee] = useState(499);
  const annualGross = sites * retail * 12;
  const annualLicense = sites * wholesale * 12;
  const annualPartnerFee = partnerFee * 12;
  const annualTA14Fees = annualLicense + annualPartnerFee;
  const remainder = annualGross - annualTA14Fees;
  return (
    <section className="agp-calculator" aria-labelledby="agp-calc-title">
      <div className="eyebrow">Illustrative economics</div>
      <h2 id="agp-calc-title">Explore a recurring-revenue opportunity</h2>
      <p>Adjust the assumptions to see how an optional governed-execution offering might fit your current customer base. The starting assumptions match the illustrated review prospectus. All figures are USD; sites may be zero to examine the fixed subscription cost. These are examples, not promised results or binding prices.</p>
      <div className="agp-range-grid">
        <label>Participating customer sites <strong>{sites}</strong>
          <input type="range" min="0" max="500" step="1" value={sites} onChange={(e) => setSites(Number(e.target.value))} />
        </label>
        <label>Illustrative customer retail fee <strong>{formatMoney(retail)} / site / month</strong>
          <input type="range" min="49" max="499" step="10" value={retail} onChange={(e) => setRetail(Number(e.target.value))} />
        </label>
        <label>Illustrative wholesale fee <strong>{formatMoney(wholesale)} / site / month</strong>
          <input type="range" min="19" max="199" step="5" value={wholesale} onChange={(e) => setWholesale(Number(e.target.value))} />
        </label>
        <label>Illustrative base partner subscription <strong>{formatMoney(partnerFee)} / month</strong>
          <input type="range" min="0" max="1000" step="1" value={partnerFee} onChange={(e) => setPartnerFee(Number(e.target.value))} />
        </label>
      </div>
      <div className="agp-results" aria-live="polite">
        <div><span>Annual customer revenue</span><strong>{formatMoney(annualGross)}</strong></div>
        <div><span>Annual site licensing charges</span><strong>{formatMoney(annualLicense)}</strong></div>
        <div><span>Annual base partner fees</span><strong>{formatMoney(annualPartnerFee)}</strong></div>
        <div><span>Total illustrative TA-14 fees</span><strong>{formatMoney(annualTA14Fees)}</strong></div>
        <div><span>Revenue less TA-14 fees</span><strong>{formatMoney(remainder)}</strong></div>
      </div>
      <p className="small">Includes the entered base partner subscription and site licensing fees. Excludes integration, deployment, support, cloud hosting, taxes, discounts, and all other costs. The remainder is not profit. Actual licensing depends on a signed agreement. A negative remainder means these assumed customer revenues do not cover the entered TA-14 fees.</p>
    </section>
  );
}
