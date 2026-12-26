"use client";

import { useState } from "react";
import styles from "./showroom.module.css";

export default function ComputeCalculator() {
  const [baseline, setBaseline] = useState(1000000);
  const [gate, setGate] = useState(50000);
  const [admitted, setAdmitted] = useState(700000);
  const [retry, setRetry] = useState(50000);

  const governed = gate + admitted + retry;
  const net = baseline - governed;
  const percent = baseline > 0
    ? (net / baseline) * 100
    : null;

  const fields = [
    {label:"Baseline computational work",
      value:baseline, setter:setBaseline},
    {label:"ACA governance overhead",
      value:gate, setter:setGate},
    {label:"Admitted downstream work",
      value:admitted, setter:setAdmitted},
    {label:"Shifted and retry work",
      value:retry, setter:setRetry}
  ];

  const format = (n: number) =>
    n.toLocaleString("en-US");

  const maximum = Math.max(baseline, governed, 1);

  return (
    <div className={styles.calculator}>
      <p className={styles.eyebrow}>
        INTERACTIVE RESEARCH LABORATORY
      </p>
      <h3>Computational Economics</h3>
      <p>
        Synthetic work units. All inputs are
        illustrative, not measured operating data.
      </p>

      <div className={styles.calcGrid}>
        {fields.map(field => (
          <label key={field.label}>
            {field.label}
            <input
              type="number"
              min="0"
              max="1000000000000"
              step="1"
              value={field.value}
              onChange={e => field.setter(
                Math.min(1000000000000,
                  Math.max(0,
                    Number(e.target.value) || 0))
              )}
            />
          </label>
        ))}
      </div>

      <div className={styles.calcEquation}>
        Net benefit = baseline - (gate +
        admitted + shifted/retry work)
      </div>

      <div className={styles.calcGrid}>
        <div>
          <small>GOVERNED TOTAL</small>
          <strong>{format(governed)}</strong>
        </div>
        <div>
          <small>NET COMPUTATIONAL BENEFIT</small>
          <strong style={{
            color: net > 0 ? "#79e6ae"
              : net < 0 ? "#ff9a9a" : "#edf7ff"
          }}>
            {format(net)}
          </strong>
        </div>
      </div>

      {[
        {label:"Baseline", value:baseline},
        {label:"Governed", value:governed}
      ].map(item => (
        <div key={item.label}
          className={styles.calcBarRow}>
          <p>{item.label}: {format(item.value)}</p>
          <div className={styles.calcTrack}>
            <div style={{
              width:`${item.value / maximum * 100}%`
            }}/>
          </div>
        </div>
      ))}

      <p role="status" aria-live="polite">
        <b>
          {net > 0 ? "Positive benefit"
            : net < 0 ? "Negative benefit"
            : "Neutral benefit"}
          {" | "}
          {percent === null
            ? "Percentage undefined at zero baseline"
            : `${percent.toFixed(2)}%`}
        </b>
      </p>

      <button type="button" onClick={() => {
        setBaseline(1000000);
        setGate(50000);
        setAdmitted(700000);
        setRetry(50000);
      }}>Reset illustrative scenario</button>

      <p className={styles.calcDisclaimer}>
        Equivalent legitimate output quality must
        be independently established. This calculator
        does not measure or establish electricity,
        cooling, water, carbon or infrastructure
        savings. Negative and null findings remain
        valid research outcomes.
      </p>
    </div>
  );
}
