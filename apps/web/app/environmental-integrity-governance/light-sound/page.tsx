import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lighting & Acoustic Integrity Research | TA-14",
  description: "Proposed environmental integrity governance research pathways for light and sound; not validated standards or live operational services.",
};

const domains = [
  {
    id: "lighting",
    title: "Lighting Integrity Governance",
    question: "What light is actually delivered at the occupant's eye, during the relevant activity and time?",
    evidence: [
      "Photopic illuminance, spectral power distribution, and applicable CIE S 026 quantities such as melanopic equivalent daylight illuminance (m-EDI).",
      "Instrument identity, calibration and uncertainty; sensor height, position, orientation, viewing direction, scene settings, occupancy and time.",
      "Daylight, blind position, and independently measured electrical demand or energy where relevant. Record daylight-inclusive and controlled conditions separately.",
      "Where relevant to the objective, evaluate glare, flicker, visual task conditions and other lighting-quality metrics with appropriate separate methods.",
    ],
    trial: "In a controlled office mock-up, preserve the original scene and repeat readings at fixed seated eye-level geometry. Ask a second operator to reproduce the baseline. Compare controlled electric-light scenes separately from daylight-inclusive scenes, then repeat the same protocol after a bounded adjustment. Record any materially changed conditions and unresolved differences.",
    references: [
      { label: "CIE S 026:2018 — metrology of ipRGC-influenced responses", url: "https://www.cie.co.at/publications/cie-system-metrology-optical-radiation-iprgc-influenced-responses-light-0" },
      { label: "CIE PS 001:2024 — integrative lighting position statement", url: "https://www.cie.co.at/publications/cie-position-statement-integrative-lighting-recommending-proper-light-proper-time-3rd" },
    ],
  },
  {
    id: "acoustics",
    title: "Acoustic Integrity Governance",
    question: "What acoustic conditions actually exist at occupied positions, during the relevant activity and time?",
    evidence: [
      "Calibrated sound level measurements with declared frequency weighting, time weighting, averaging interval and measurement uncertainty; where appropriate, frequency-band levels and peaks.",
      "Microphone position, orientation, date, time, room geometry, occupancy, source and equipment operating state, and background conditions.",
      "Reverberation time or speech-related measures where the activity and applicable method require them; sound level alone cannot establish every acoustic quality.",
      "Preserve numeric measurements and context by default, not conversations. Any audio recording requires a separate privacy and authority assessment.",
    ],
    trial: "In a classroom or office mock-up, establish repeatable calibrated sound levels and relevant acoustic conditions before changing an HVAC operating setting or adding acoustic treatment. Declare the objective and compare like-for-like occupied or unoccupied conditions after an authorized intervention. Preserve changed ventilation, occupancy and background conditions rather than silently treating an unmatched comparison as proof.",
    references: [
      { label: "IEC 61672-1:2013 — sound level meter specifications", url: "https://webstore.iec.ch/en/publication/5708" },
      { label: "ISO 3382-2:2008 — reverberation time in ordinary rooms", url: "https://www.iso.org/standard/36201.html" },
    ],
  },
] as const;

const discipline = [
  ["Baseline", "Preserve the original conditions and raw observations before disturbance."],
  ["Evidence sufficiency", "Check instrument identity, calibration, position, repeatability, context, uncertainty, and completeness. HOLD if comparison is invalid."],
  ["Intervention threshold", "Use a predeclared task- and jurisdiction-appropriate objective and comparison method. Do not import the HVAC refrigerant-entry threshold or prescribe a universal light or sound limit."],
  ["Declared determination", "Separate measurement from interpretation. Identify the specific deviation, supporting evidence, limits, alternatives, and unresolved conditions."],
  ["Bounded intervention", "Authorize only the specific justified change under applicable authority and standing; preserve the decision, scope, and changed-condition revalidation."],
  ["Post-performance record", "Repeat comparable measurements, account for uncertainty and context, retain the original record, and distinguish improved, unchanged, worse, and not established."],
  ["Outcome closure", "Verify the actual result independently of the control command. Keep unmet objectives and follow-up obligations visible."],
] as const;

export default function LightSoundResearchPage() {
  return (
    <main style={{ minHeight: "100vh", background: "linear-gradient(160deg,#051419,#081f25 45%,#071014)", color: "#eef8f5", fontFamily: "Inter, system-ui, sans-serif" }}>
      <div style={{ width: "min(1120px, calc(100% - 40px))", margin: "auto", padding: "28px 0 72px" }}>
        <nav aria-label="Research navigation" style={{ display: "flex", flexWrap: "wrap", gap: 20, marginBottom: 50 }}>
          <Link href="/environmental-integrity-governance" style={{ color: "#9eeedd" }}>Environmental Integrity Governance</Link>
          <Link href="/environmental-integrity-governance/operations" style={{ color: "#9eeedd" }}>Governance Center</Link>
          <Link href="/academy/hvac" style={{ color: "#9eeedd" }}>HVAC evidence-first foundation</Link>
        </nav>
        <section aria-labelledby="research-title">
          <p style={{ color: "#ffd680", fontWeight: 800 }}>PROPOSED RESEARCH · NOT VALIDATED OR LIVE</p>
          <h1 id="research-title" style={{ fontFamily: "Georgia, serif", fontSize: "clamp(2.4rem, 6vw, 4.5rem)", lineHeight: 1.02, margin: "12px 0" }}>Light and sound are environmental conditions.</h1>
          <p style={{ maxWidth: 850, fontSize: "1.15rem", lineHeight: 1.7, color: "#bcd4d1" }}>Extend Environmental Integrity Governance beyond atmospheric observations by examining the optical and acoustic conditions delivered to people. Light and sound remain separate evidence domains, each governed by its own measurement methods, objectives, uncertainty, and applicable authority.</p>
          <p style={{ maxWidth: 850, lineHeight: 1.65 }}>Sound is already listed as an environmental evidence channel on the Exchange. These two proposed research pathways do not establish live instrumentation, control integration, certification, health outcomes, or universal thresholds.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 24 }}>
            <a href="#lighting" style={{ padding: "13px 19px", border: "1px solid #ffd680", borderRadius: 10, color: "#ffe5ac" }}>Lighting research</a>
            <a href="#acoustics" style={{ padding: "13px 19px", border: "1px solid #baa9ff", borderRadius: 10, color: "#d7ccff" }}>Acoustic research</a>
          </div>
        </section>

        {domains.map((domain) => (
          <section id={domain.id} key={domain.id} aria-labelledby={domain.id + "-title"} style={{ marginTop: 40, padding: "clamp(20px, 4vw, 38px)", border: "1px solid #346861", borderRadius: 18, background: "#0a2327", scrollMarginTop: 24 }}>
            <h2 id={domain.id + "-title"} style={{ fontFamily: "Georgia, serif", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", margin: "0 0 12px" }}>{domain.title}</h2>
            <p style={{ color: "#a5ece0", fontSize: "1.15rem", lineHeight: 1.55 }}>{domain.question}</p>
            <h3>Proposed evidence scope</h3>
            <ul style={{ paddingLeft: 22, lineHeight: 1.7 }}>{domain.evidence.map((item) => <li key={item} style={{ marginBottom: 9 }}>{item}</li>)}</ul>
            <h3>Candidate examination</h3>
            <p style={{ lineHeight: 1.7 }}>{domain.trial}</p>
            <h3>Relevant technical references</h3>
            <ul style={{ paddingLeft: 22, lineHeight: 1.7 }}>{domain.references.map((reference) => <li key={reference.url}><a href={reference.url} style={{ color: "#93e9da" }}>{reference.label}</a></li>)}</ul>
            <p style={{ color: "#bdd0cd", fontSize: ".9rem", lineHeight: 1.55 }}>References inform candidate methods; identification here does not establish conformance or endorsement.</p>
          </section>
        ))}

        <section aria-labelledby="discipline-title" style={{ marginTop: 48 }}>
          <h2 id="discipline-title" style={{ fontFamily: "Georgia, serif", fontSize: "2rem" }}>Evidence before intervention. Verification after consequence.</h2>
          <p style={{ lineHeight: 1.65 }}>The same sequence discipline underlying the TA-14 HVAC Performance Record is adapted here as a research proposition, not a claim that the HVAC-specific fourteen field steps or NIRET transfer directly to other domains.</p>
          <ol style={{ paddingLeft: 24, lineHeight: 1.65 }}>{discipline.map(([stage, detail]) => <li key={stage} style={{ padding: "10px 0" }}><strong>{stage}.</strong> {detail}</li>)}</ol>
          <div style={{ borderLeft: "4px solid #ffd680", background: "#132a2b", padding: "20px 24px", borderRadius: 8, lineHeight: 1.65 }}>
            <strong>Examination before reliance.</strong> Use qualified domain specialists, independently reproducible methods, predefined acceptance criteria, uncertainty treatment and controlled baseline/post comparisons. Record ALLOW, HOLD, DENY or ESCALATE only for the specific proposed action under applicable authority; neither a measurement nor a successfully executed command establishes the intended outcome.
          </div>
        </section>
        <section style={{ marginTop: 38 }}>
          <h2>Research boundary</h2>
          <p style={{ lineHeight: 1.65 }}>These are candidate performance-record structures for examination. They are not adopted standards, clinical or occupational safety determinations, products, credentials, validated savings claims, or permission to control equipment. No participant or standards organization is represented as a collaborator without explicit agreement.</p>
          <Link href="/environmental-integrity-governance/operations" style={{ color: "#9eeedd" }}>Return to Environmental Integrity Governance operations</Link>
        </section>
      </div>
    </main>
  );
}
