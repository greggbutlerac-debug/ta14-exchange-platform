import Link from "next/link";

export default function AcaResearchEntrance() {
  return (
    <Link
      href="/showrooms/aca-data-center-research"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
        alignItems: "center",
        overflow: "hidden",
        border: "1px solid #b99a5f",
        borderRadius: 18,
        background: "linear-gradient(135deg, #142f40, #07141e)",
        color: "#f2f5f8",
        textDecoration: "none",
        margin: "0 0 28px",
      }}
    >
      <img
        src="/showrooms/aca-data-center-research/images/aca-00-entrance.webp"
        alt=""
        style={{ display: "block", width: "100%", height: "auto" }}
      />
      <div style={{ padding: "clamp(20px, 3vw, 36px)", minWidth: 0 }}>
        <small style={{ color: "#e9ca89", fontWeight: 800, letterSpacing: ".08em" }}>
          TA-14 RESEARCH SHOWROOM
        </small>
        <h2 style={{ fontSize: "clamp(24px, 3vw, 38px)", lineHeight: 1.1, margin: "12px 0" }}>
          Admissible Computation Architecture · Data Center Research
        </h2>
        <p style={{ color: "#c4d7e1", lineHeight: 1.6, margin: "0 0 18px" }}>
          Explore the governance of computational commitment, energy demand and environmental attribution through 13 narrated exhibits, an interactive calculator and the research prospectus.
        </p>
        <span style={{ color: "#ffe6a9", fontWeight: 800 }}>
          ENTER RESEARCH SHOWROOM →
        </span>
      </div>
    </Link>
  );
}
