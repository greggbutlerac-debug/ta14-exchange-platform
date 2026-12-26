import Link from "next/link";
import SamanthaNarration from "./SamanthaNarration";
import { narrations } from "./narrations";
import styles from "./showroom.module.css";
import ComputeCalculator from "./ComputeCalculator";

const base = "/showrooms/aca-data-center-research";
const aca = "/ai-governance/admissible-computation";

const exhibits = [
  {
    image: "aca-00-entrance.webp",
    title: "Before Computation Becomes Demand",
    text: "What if the world is building AI data centers to support computation that should never occur? Admissible Computation Architecture introduces a research question before conventional computational efficiency: does the proposed computational path possess sufficient standing to justify committing resources?",
    learned: "Computational capability does not establish computational standing."
  },
  {
    image: "aca-01-computational-demand.webp",
    title: "The Growing Demand for Computation",
    text: "Accelerators, electrical infrastructure, cooling systems and water strategies serve computational workloads. ACA investigates whether some proposed workloads can be avoided, bounded or resized before those resources are committed.",
    learned: "Upstream governance could complement downstream efficiency."
  },
  {
    image: "aca-02-computational-tree.webp",
    title: "The Computational Tree",
    text: "A legitimate request may generate multiple computational branches. Retrievals, model calls, tool calls, agent expansion and retries should not automatically inherit unlimited standing from the original request.",
    learned: "A legitimate objective does not necessarily justify every proposed branch."
  },
  {
    image: "aca-03-admissible-evidence.webp",
    title: "Available Information Is Not Admissible Evidence",
    text: "Evidence must be examined against the proposed computational purpose, applicable scope, provenance and current conditions. Availability alone does not establish admissibility.",
    learned: "Evidence must support the particular computational commitment."
  },
  {
    image: "aca-04-seven-stage-architecture.webp",
    title: "The Seven-Stage Architecture",
    text: "Request, Computational Proposal, Admissibility, Binding, Commit, Computation and Outcome. Only ALLOW may continue toward valid binding and protected resource commitment. HOLD, DENY and ESCALATE do not authorize the proposed computation.",
    learned: "The admissibility boundary precedes protected computational commitment."
  },
  {
    image: "aca-05-continuing-standing.webp",
    title: "Continuing Computational Standing",
    text: "Material changes in evidence, context or scope can invalidate earlier standing. The proposed research extension examines revalidation before the next affected commitment. This is not an amendment to the published baseline architecture.",
    learned: "Prior standing cannot automatically authorize work under materially changed conditions."
  },
  {
    image: "aca-06-search-gateway.webp",
    title: "The Admissible Search Gateway",
    text: "Published gateway delivery counts include 4/6 and 10/0. These are delivery observations, not measurements of provider computation avoided, electricity saved or environmental benefit. False-denial records and independent-verification limitations must remain visible.",
    learned: "Delivery counts cannot substitute for measured computational savings."
  },
  {
    image: "aca-07-computation-to-heat.webp",
    title: "From Computation to Heat",
    text: "Computational activity consumes electrical energy and contributes to thermal load. Whether ACA produces a measurable reduction requires matched workloads, legitimate output quality and complete accounting of governance overhead, admitted work and retries.",
    learned: "Physical benefits require measurement beyond the computational boundary."
  },
  {
    image: "aca-08-environmental-attribution.webp",
    title: "Environmental Attribution",
    text: "Compare equivalent workloads using identical cooling technology. Measure IT electricity, facility energy, thermal load and actual water consumption. Recirculating coolant volume must not be confused with net water consumed.",
    learned: "Environmental claims require independent evidence at each attribution level."
  },
  {
    image: "aca-09-computational-economics.webp",
    title: "The Economics of Admissible Computation",
    text: "Net computational benefit equals baseline total work minus governance work, admitted downstream work and shifted or retry work. Positive, neutral and negative results must all remain possible. Illustrations are not scaled to measured computational work.",
    learned: "Governance must demonstrate net benefit rather than assume it."
  },
  {
    image: "aca-10-aca-aea-boundaries.webp",
    title: "ACA and AEA: Distinct Boundaries",
    text: "Admissible Computation Architecture examines standing before computational commitment. Admissible Execution Architecture examines authority before governed execution. A computational result does not independently authorize consequential action.",
    learned: "Permission to compute is not permission to execute."
  },
  {
    image: "aca-11-independent-examination.webp",
    title: "Independent Examination",
    text: "Freeze the workload, define legitimate output quality, measure baseline and governed conditions, preserve adverse findings and examine attribution independently. The illustrated laboratory represents a proposed research environment, not a completed third-party examination.",
    learned: "The proposition must survive independent, reproducible examination."
  },
  {
    image: "aca-12-global-research-initiative.webp",
    title: "A Global Research Invitation",
    text: "TA-14 invites data-center operators, AI infrastructure teams, universities, national laboratories, utilities and cooling researchers to examine the proposition. These are proposed collaborator roles, not existing partnerships or institutional endorsements.",
    learned: "The objective is independently examinable evidence, not predetermined savings."
  }
];

export default function Page() {
  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <nav className={styles.nav}>
          <Link href="/worlds/fully-governed-autonomy">Fully Governed Systems</Link>
          <Link href="/showrooms">Exchange Showrooms</Link>
          <Link href={aca}>Canonical ACA Architecture</Link>
        </nav>

        <header className={styles.header}>
          <p className={styles.eyebrow}>
            TA-14 AUTHORITY GOVERNANCE INSTITUTION
          </p>
          <h1>Admissible Computation Architecture</h1>
          <h2>Before computation becomes data-center demand.</h2>
          <p>Global Data Center Research Initiative</p>
          <div className={styles.actions}>
            <a href="#exhibit-0">Enter the showroom</a>
            <a href={`${base}/documents/TA14_ACA_Data_Center_Research_Prospectus_v0.4.pdf`}>
              Research Prospectus v0.4
            </a>
          </div>
        </header>

        <aside className={styles.notice}>
          Proposed research. All engineering artwork is conceptual.
          No independently validated energy, water, carbon or
          infrastructure savings are claimed.
        </aside>

        {exhibits.map((item, i) => (
          <section key={item.image} id={`exhibit-${i}`}
            className={styles.exhibit}>
            <p className={styles.eyebrow}>
              EXHIBIT {String(i).padStart(2, "0")} / 12
            </p>
            <h2>{item.title}</h2>
            <img
              className={styles.art}
              src={`${base}/images/${item.image}`}
              alt={`Conceptual illustration: ${item.title}`}
              loading={i === 0 ? "eager" : "lazy"}
            />
            <p className={styles.body}>{item.text}</p>

            <div className={styles.audio}>
              <SamanthaNarration
                title={item.title}
                transcript={narrations[i].trim()}
              />
            </div>

            {i === 9 && <ComputeCalculator />}

            <div className={styles.transition}>
              <h3>What we just learned</h3>
              <p>{item.learned}</p>
              {i < exhibits.length - 1 && (
                <>
                  <h3>What we are about to learn</h3>
                  <a href={`#exhibit-${i + 1}`}>
                    {exhibits[i + 1].title}
                  </a>
                </>
              )}
            </div>
          </section>
        ))}

        <footer className={styles.footer}>
          <p className={styles.eyebrow}>CONTINUE THE EXAMINATION</p>
          <h2>Govern before computational commitment.</h2>
          <div className={styles.actions}>
            <Link href={`${aca}/pilot-lab`}>Interactive Pilot Lab</Link>
            <Link href={`${aca}/pilot-kit`}>Founding Pilot Kit</Link>
            <Link href={`${aca}/research-network`}>Research Network</Link>
            <a href="https://doi.org/10.5281/zenodo.22550386">
              Published Specification
            </a>
            <a href="mailto:ta14admissibleexecution@gmail.com?subject=ACA%20Research%20Participation">
              Research Participation
            </a>
          </div>
          <p>No admissible evidence, no admissible execution.</p>
        </footer>
      </div>
    </main>
  );
}
