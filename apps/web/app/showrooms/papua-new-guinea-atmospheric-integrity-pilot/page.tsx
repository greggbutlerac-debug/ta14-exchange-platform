"use client";

import { useEffect } from "react";
import { exhibits as lessons } from "./exhibit-lessons";
import "./showroom.css";

export default function PNGShowroom() {
  useEffect(() => {
    return () => window.speechSynthesis?.cancel();
  }, []);

  function narrate(text: string) {
    if (!("speechSynthesis" in window)) {
      alert("Audio narration is unavailable in this browser.");
      return;
    }
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
    speech.rate = 0.85;
    speech.pitch = 0.98;
    const voice = window.speechSynthesis.getVoices()
      .find(v => v.name === "Samantha");
    if (voice) speech.voice = voice;
    window.speechSynthesis.speak(speech);
  }

  return (
    <main className="png-showroom">
      <header className="png-hero">
        <div className="png-wrap">
          <p className="png-eyebrow">
            TA-14 · ENVIRONMENTAL INTEGRITY GOVERNANCE
          </p>
          <h1>Papua New Guinea</h1>
          <h2>Atmospheric Integrity Pilot</h2>
          <p>Local leadership. Global visibility.
            Defensible environmental evidence.</p>
          <p className="png-status">
            Collaborative review edition · January 2027
          </p>
          <p>Prepared for Budo Magaru-Ilaitia,
            Crusaders Air Solution.</p>
          <p>Proposed pilot — not an operational deployment.</p>
          <a href="/showrooms/ta14-budo">
            Visit the Ambassador Showroom
          </a>
        </div>
      </header>

      <div className="png-wrap">
        <nav className="png-nav" aria-label="Exhibits">
          {lessons.map(lesson => (
            <a key={lesson.number}
               href={`#exhibit-${lesson.number}`}>
              {String(lesson.number).padStart(2, "0")}
            </a>
          ))}
        </nav>
        <section className="png-governance-panel">
          <h2>Ambassador Briefing Package</h2>
          <p>Prepared for Budo Magaru-Ilaitia and Crusaders Air Solution ahead of the January 10, 2027 exploratory discussion.</p>
          <p>TA14-PNG-001 | Collaborative review draft</p>
          <p>
            <a href="/showrooms/png-january-2027/TA14-PNG-001_Ambassador_Briefing.pdf"
               download style={{color:"#d8b66b"}}>
              Download the Ambassador Briefing PDF
            </a>
          </p>
          <h3>Continuity of the Existing Pilot</h3>
          <p>The previously identified Phase 1 candidate is the Barlow Industries Compound, 6-Mile, Port Moresby. Its proposed boundaries, monitoring points, thresholds, applicable authority and material unknowns require reconfirmation.</p>
          <p>The prospective January monitoring initiative does not supersede or authorize the earlier pilot.</p>
          <p>
            <a href="/environmental-integrity-governance/png-atmospheric-integrity-pilot"
               style={{color:"#d8b66b"}}>
              Review the original Atmospheric Integrity Pilot
            </a>
          </p>
        </section>


        {lessons.map(lesson => (
          <article className="png-exhibit"
                   id={`exhibit-${lesson.number}`}
                   key={lesson.number}>
            <p className="png-eyebrow">
              EXHIBIT {String(lesson.number).padStart(2, "0")}
            </p>
            <h2>{lesson.title}</h2>
            <div className="png-artwork">
              <img
              src={lesson.number === 8
                ? "/showrooms/png-january-2027/PNG-08-pilot-architecture-v2.jpg"
                : lesson.number === 10
                ? "/showrooms/png-january-2027/PNG-10-community-protection-v2.jpg"
                : `/showrooms/png-january-2027/${lesson.image}`}
              alt={lesson.title}
              loading={lesson.number === 1 ? "eager" : "lazy"}
              width={1248}
              height={832}
            />
              {lesson.number === 2 && (
                <div className="png-ambassador-portrait">
                  <img src="/1597060870574.jpeg"
                       alt="Budo Magaru-Ilaitia" />
                  <div className="png-ambassador-name">
                    <strong>BUDO MAGARU-ILAITIA</strong>
                    <span>Crusaders Air Solution</span>
                    <span>TA-14 Voluntary Authority</span>
                    <span>Governance Ambassador</span>
                    <span>Papua New Guinea</span>
                  </div>
                </div>
              )}
            </div>
            <p className="png-caption">
              Illustrative artwork — not documentary evidence
              of an installed or operational pilot.
            </p>
            {lesson.number === 8 && (
              <section className="png-governance-panel">
                <h3>Independent Execution Governance</h3>
                <p>Observation → Monitoring → AIR → Independent admissibility determination.</p>
                <p><strong>ALLOW:</strong> Authorized action within established scope, followed by independent consequence verification.</p>
                <p><strong>HOLD:</strong> Required evidence or qualification remains unresolved.</p>
                <p><strong>DENY:</strong> The proposed operation is not permitted.</p>
                <p><strong>ESCALATE:</strong> Refer to the appropriate designated authority.</p>
                <p>HOLD, DENY and ESCALATE do not authorize execution.</p>
                <p>Independent consequence evidence returns to AIR for reconciliation.</p>
              </section>
            )}
            {lesson.number === 10 && (
              <section className="png-governance-panel">
                <h3>Accountable Community Protection</h3>
                <p>Observe → Verify → Authorize → Intervene → Reconcile.</p>
                <p>Environmental observations do not independently establish medical diagnoses, pollution sources or regulatory violations.</p>
              </section>
            )}
            <div className="png-controls">
              <button onClick={() => narrate(
                `${lesson.title}. ${lesson.body}.
                 What we learned. ${lesson.learned}.
                 Next. ${lesson.next}`
              )}>Play narration</button>
              <button onClick={() =>
                window.speechSynthesis?.pause()}>
                Pause
              </button>
              <button onClick={() =>
                window.speechSynthesis?.resume()}>
                Resume
              </button>
              <button onClick={() =>
                window.speechSynthesis?.cancel()}>
                Stop
              </button>
            </div>
            <p className="png-body">{lesson.body}</p>
            <div className="png-learning">
              <h3>What we learned</h3>
              <p>{lesson.learned}</p>
              <h3>What comes next</h3>
              <p>{lesson.next}</p>
            </div>
          </article>
        ))}

        <footer className="png-footer">
          <h2>A shared path forward</h2>
          <p>Exploratory discussion — January 10, 2027</p>
          <p>No funding, regulatory approval or deployment
            commitment is established by this showroom.</p>
          <strong>No admissible evidence,
            no admissible execution.</strong>
        </footer>
      </div>
    </main>
  );
}
