"use client";

import { useEffect, useState, useRef } from "react";
import exhibits from "./exhibits.json";
import "./showroom.css";

const assets = "/showrooms/fgci";
const related = [
  ["Fully Governed Systems", "/worlds/fully-governed-autonomy"],
  ["Showroom Library", "/showrooms"],
  ["Fully Governed Electrical Grids", "/showrooms/fully-governed-electrical-grids"],
  ["Fully Governed Data Centers", "/showrooms/fully-governed-data-centers"],
  ["Admissible Computation Architecture", "/ai-governance/admissible-computation"],
  ["Justified Autonomy", "/showrooms/justified-autonomy"],
] as const;

export default function Page() {
  const [active, setActive] = useState<string | null>(null);
  const [supported, setSupported] = useState(false);
  const [notice, setNotice] = useState<{ id: string; message: string } | null>(null);
  const token = useRef(0);
  useEffect(() => {
    setSupported("speechSynthesis" in window && "SpeechSynthesisUtterance" in window);
    if ("speechSynthesis" in window) {
      window.speechSynthesis.getVoices();
    }
    return () => { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); };
  }, []);
  function stop() {
    token.current++;
    window.speechSynthesis.cancel();
    setActive(null);
    setNotice(null);
  }
  function play(id: string, title: string, text: string, lesson: string) {
    stop();
    const current = token.current;
    const utterance = new SpeechSynthesisUtterance(title + ". " + text + " Key lesson: " + lesson);
    const voice = window.speechSynthesis.getVoices().find(v => v.name.toLowerCase().includes("samantha") && v.lang.toLowerCase().startsWith("en"));
    if (!voice) {
      setNotice({ id, message: "Samantha is unavailable on this device. Read the complete narration above." });
      return;
    }
    utterance.voice = voice;
    utterance.lang = voice.lang;
    utterance.rate = 0.92;
    utterance.onend = () => { if (token.current === current) setActive(null); };
    utterance.onerror = () => { if (token.current === current) { setActive(null); setNotice({ id, message: "Narration could not play. The full transcript remains available." }); } };
    setActive(id);
    try { window.speechSynthesis.speak(utterance); } catch { setActive(null); setNotice({ id, message: "Narration could not play. The full transcript remains available." }); }
  }
  return (
    <main className="fgci-room"><div className="fgci-shell" id="top">
      <nav className="fgci-nav" aria-label="Showroom navigation">
        <a href="/worlds/fully-governed-autonomy">← Fully Governed Systems</a>
        <a href="/showrooms">Showroom Library</a>
      </nav>
      <header>
        <span className="fgci-label">TA-14 Authority Governance Institution</span>
        <h1>Fully Governed Critical Infrastructure</h1>
        <p className="fgci-intro">Fifteen illustrated teaching exhibits explore evidence, authority, execution and independently verified consequences across critical infrastructure domains.</p>
        <div className="fgci-status"><strong>Educational overview · Proposed research architecture</strong><p>Proposed research architecture. Not an operational deployment, statutory authority, field validation, certification or infrastructure operating instruction.</p></div>
        <details className="fgci-directory" id="contents"><summary>Explore all 15 exhibits</summary><nav className="fgci-index" aria-label="Exhibits">{exhibits.map(e => <a key={e.id} href={"#exhibit-" + e.id}>{e.id} · {e.title}</a>)}</nav></details>
        <p className="fgci-muted">Narration uses the device's Samantha voice when installed. Every exhibit includes the full readable transcript.</p>

      </header>
      {exhibits.map(e => <section className="fgci-exhibit" id={"exhibit-" + e.id} key={e.id} aria-labelledby={"title-" + e.id}>
        <div className="fgci-label">Exhibit {e.id}</div>
        <h2 id={"title-" + e.id}>{e.title}</h2>
        <img className="fgci-art" src={assets + "/" + e.image} alt={e.title + " — conceptual teaching illustration; the transcript explains the architectural concept."} width={1248} height={832} loading={e.id === "01" ? "eager" : "lazy"} />
        {e.note && <p className="fgci-note"><strong>Teaching note:</strong> {e.note}</p>}
        <div className="fgci-reading"><div>
          <p>{e.narration}</p>
          <div className="fgci-controls">
            {supported && <button type="button" aria-pressed={active === e.id} onClick={() => active === e.id ? stop() : play(e.id, e.title, e.narration, e.lesson)}>{active === e.id ? "Stop narration" : "Listen to narration"}</button>}
            <a href={assets + "/" + e.image} target="_blank" rel="noreferrer">Open full-size image</a>
          </div><p className="fgci-voice-notice fgci-muted" role="status" aria-live="polite">{notice?.id === e.id ? notice.message : ""}</p></div>
          <aside className="fgci-takeaway"><span className="fgci-label">What we learned</span><p>{e.lesson}</p>{e.next && <div className="fgci-muted"><a href={"#exhibit-" + e.nextId}>Next: {e.next}</a></div>}</aside></div>
      </section>)}
      <footer><h2>Related research</h2><nav className="fgci-related" aria-label="Related research">{related.map(([label,href]) => <a key={href} href={href}>{label}</a>)}</nav><p><strong>No admissible evidence, no admissible execution.</strong></p><a href="#top">Return to top</a></footer>
    </div></main>
  );
}
