"use client";

import { useState, useEffect, useRef } from "react";
import { exhibits } from "./exhibits";
import { determine, invalidateStanding } from "./governance";
import styles from "./showroom.module.css";

const assets = "/showrooms/fully-governed-data-centers";
const initial = { power: 15, cooling: 14, water: 20 };
const unchecked = {
  evidence: false,
  authority: false,
  standing: false,
  prohibited: false,
  conflict: false,
};

export default function Page() {
  const [request, setRequest] = useState(initial);
  const [checks, setChecks] = useState(unchecked);
  const [active, setActive] = useState<number | null>(null);
  const [supported, setSupported] = useState(false);
  const [notice, setNotice] = useState<{ id: number; message: string } | null>(null);
  const token = useRef(0);
  useEffect(() => {
    setSupported("speechSynthesis" in window && "SpeechSynthesisUtterance" in window);
    return () => { token.current++; window.speechSynthesis?.cancel(); };
  }, []);
  function stop() {
    token.current++;
    window.speechSynthesis.cancel();
    setActive(null);
    setNotice(null);
  }
  function speak(id: number, text: string) {
    stop();
    const current = token.current;
    const synth = window.speechSynthesis;
    const voice = synth.getVoices().find(v => v.name === "Samantha" && v.lang.startsWith("en"));
    if (!voice) {
      setNotice({ id, message: "Samantha is unavailable on this device. Read the complete narration above." });
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = voice;
    utterance.lang = voice.lang;
    utterance.rate = 0.92;
    utterance.onend = () => { if (token.current === current) setActive(null); };
    const failed = () => { if (token.current === current) { setActive(null); setNotice({ id, message: "Narration could not play. The full transcript remains available." }); } };
    utterance.onerror = failed;
    setActive(id);
    try { synth.speak(utterance); } catch { failed(); }
  }

  const { powerMargin, thermalMargin, waterMargin, decision } =
    determine(request, checks);

  function updateRequest(key: keyof typeof initial, value: number) {
    setRequest(previous => ({ ...previous, [key]: value }));
    setChecks(invalidateStanding);
  }

  return (
    <main className={styles.showroom}>
      <header className={styles.header}>
        <p className={styles.kicker}>
          TA-14 Authority Governance Institution
        </p>

        <h1>Fully Governed Data Centers</h1>

        <h2>From Admissible Computation to Independently Governed Infrastructure</h2>

        <p>
          What if every computation, every watt of electricity,
          every gallon of water and every autonomous infrastructure
          intervention had to establish its authority before execution?
        </p>

        <p className={styles.status}>
          TA14-FGDC-001 v0.3 — Foundational research draft.
          Proposed architecture; no field deployment or independently
          verified FGDC capability asserted.
        </p>



        <a className={styles.button} href="#examination">
          Enter the Examination Laboratory
        </a>

        <nav className={styles.related} aria-label="Related architectures">
          <a href="/ai-governance/admissible-computation">
            Admissible Computation Architecture
          </a>
          <a href="/showrooms/admissible-data-center-water-governance">
            Admissible Data Center Water Governance
          </a>
          <a href="/showrooms/fully-governed-digital-twins">
            Fully Governed Digital Twins
          </a>
          <a href="/worlds/authoritygate">AuthorityGate™</a>
        </nav>
      </header>

      {exhibits.map(exhibit => (
        <section className={styles.exhibit}
                 id={`exhibit-${exhibit.number}`}
                 key={exhibit.number}>

          <p className={styles.kicker}>
            Exhibit {String(exhibit.number).padStart(2, "0")}
          </p>

          <h2>{exhibit.title}</h2>

          <img
            className={styles.artwork}
            src={`${assets}/${exhibit.image}`}
            alt={`Educational architecture illustration: ${exhibit.title}`}
            loading={exhibit.number === 1 ? "eager" : "lazy"}
            width={1248}
            height={832}
          />

          <p className={styles.explanation}>{exhibit.technical}</p>

          <div className={styles.controls}>
            {supported && <button type="button" aria-pressed={active === exhibit.number} onClick={() => active === exhibit.number ? stop() : speak(exhibit.number,
              `${exhibit.title}. ${exhibit.technical} Key lesson: ${exhibit.lesson} Next examination: ${exhibit.next}`
            )}>{active === exhibit.number ? "Stop narration" : "Listen to narration"}</button>}
          </div>
          <p role="status" aria-live="polite">{notice?.id === exhibit.number ? notice.message : ""}</p>

          <p className={styles.status}>
            Requirements: FGDC-{exhibit.requirements}.
            Educational illustration, not verified operational evidence.
          </p>

          <aside className={styles.lesson}>
            <h3>What We Just Learned</h3>
            <p>{exhibit.lesson}</p>
          </aside>

          <aside className={styles.lesson}>
            <h3>What Comes Next</h3>
            <p>{exhibit.next}</p>
          </aside>
        </section>
      ))}

      <section id="examination" className={styles.exhibit}>
        <p className={styles.kicker}>Interactive examination</p>
        <h2>Can This Computation Earn Execution Authority?</h2>

        <p>
          This synthetic workload must satisfy independently established
          electrical, thermal and water envelopes, admissible evidence,
          applicable authority and current standing.
        </p>

        <div className={styles.capacityGrid}>
          <label>
            Additional electrical demand: {(request.power / 10).toFixed(1)} MW
            <input type="range" min={0} max={30}
              value={request.power}
              onChange={e => updateRequest("power", Number(e.target.value))} />
            Margin: {(powerMargin / 10).toFixed(1)} MW
          </label>

          <label>
            Additional thermal demand: {(request.cooling / 10).toFixed(1)} MWth
            <input type="range" min={0} max={30}
              value={request.cooling}
              onChange={e => updateRequest("cooling", Number(e.target.value))} />
            Margin: {(thermalMargin / 10).toFixed(1)} MWth
          </label>

          <label>
            Additional water demand: {request.water} m³/h
            <input type="range" min={0} max={60}
              value={request.water}
              onChange={e => updateRequest("water", Number(e.target.value))} />
            Margin: {waterMargin} m³/h
          </label>
        </div>

        <p>
          Electrical envelope: 8.0 MW.
          Thermal envelope: 7.0 MWth.
          Water envelope: 80 m³/h.
        </p>

        {([
          ["evidence", "Admissible evidence established"],
          ["authority", "Applicable authority established"],
          ["standing", "Present execution standing established"],
          ["prohibited", "Controlling prohibition established"],
          ["conflict", "Unresolved conflict requiring competent authority"],
        ] as const).map(([key, label]) => (
          <label className={styles.check} key={key}>
            <input type="checkbox" checked={checks[key]}
              onChange={e => setChecks(previous => ({
                ...previous, [key]: e.target.checked,
              }))} />
            {label}
          </label>
        ))}

        <div className={`${styles.result} ${styles[decision.toLowerCase()]}`}
             aria-live="polite">
          <h3>Illustrative determination: {decision}</h3>
          <p>
            {decision === "ALLOW"
              ? "All modeled predicates are established for this simulated commitment."
              : "The proposed commitment has not established execution authority."}
          </p>
        </div>

        <button onClick={() => {
          setRequest(initial);
          setChecks(unchecked);
        }}>Reset canonical example</button>

        <p className={styles.status}>
          Simulation only. ALLOW is not actual authorization to operate.
          Independently authorized protective functions and essential service
          remain outside this experimental decision path.
        </p>
      </section>

      <footer className={styles.footer}>
        <h2>TA-14 Authority Governance Institution</h2>
        <p>Greggory Don Butler — Founder & Chief Architect</p>
        <p>Intelligence proposes. Authority authorizes. Reality verifies.</p>
        <strong>No admissible evidence, no admissible execution.</strong>
      </footer>
    </main>
  );
}
