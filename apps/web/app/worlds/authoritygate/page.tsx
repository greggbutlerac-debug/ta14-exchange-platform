import Link from 'next/link';

const destinations = [
 {id:'citadel',name:'THE CITADEL',title:'TA-14 AuthorityGate™',image:'/Authoritygate_%20The%20Golden%20Citadel.png',description:'The authority between decision and consequence. Standalone execution-governance software designed to enforce the right to act at a protected execution boundary.',details:'Admissible Evidence · Applicable Authority · Established Standing. Execution-time verification, cryptographic authorization, action binding, revocation and governed halt.',links:[['Execution boundary architecture','/execution-authority-boundary-architecture'],['Protected execution infrastructure','/execution-authority-infrastructure']]},
 {id:'laboratory',name:'THE LABORATORY',title:'Challenge the right to execute.',image:'/AuthorityGate%20-%20The%20Laboratory.jpg',description:'The Governance Qualification Laboratory examines whether governance capabilities are actually enforced. AuthorityGate enforces; the laboratory examines.',details:'Explore ALLOW, HOLD, DENY and ESCALATE, replay, bypass, revocation and interrupted execution. Educational demonstrations are not product qualification. Corrective laboratory acceptance is pending.',links:[['Governance exploration','/ai-governance'],['Execution map','/execution-map']]},
 {id:'vault',name:'THE VAULT',title:'Evidence before claims.',image:'/AuthorityGate%20-%20The%20Vault.jpg',description:'Technical architecture, cryptographic commitments, key custody, governed continuity and qualification evidence.',details:'Execution acknowledgement is not independent outcome verification. Qualification records must identify the tested release, operating conditions and residual limitations. Corrective release evidence remains under review.',links:[['Technical artifacts','/artifacts'],['Governed continuity','/showrooms/governed-continuity'],['Governance commissioning','/showrooms/governance-commissioning']]},
 {id:'exchange',name:'THE EXCHANGE',title:'Integrate AuthorityGate.',image:'/authoritygate-exchange-software.jpg',description:'Intelligence proposes. AuthorityGate governs. The destination executes. Independent evidence establishes what actually happened.',details:'Explore supervised integration through documented APIs, command-line interfaces and containerized deployment. Customer-specific security, physical equipment qualification and bypass prevention require verification. Unrestricted production readiness is not represented.',links:[['Governed interoperability','/habits-ta14-interoperability'],['Institutional engagement','/global-institutional-engagement']]}
];


import styles from "./entrance.module.css";

export default function AuthorityGateWorld() {
  const subtitles = [
    "Execution enforcement",
    "Qualification and adversarial examination",
    "Evidence, lineage and technical records",
    "Integration and supervised engagements"
  ];

  return (
    <main className={styles.entrance}>
      <nav className={styles.nav}>
        <Link href="/worlds/fully-governed-autonomy">
          ← Fully Governed Systems
        </Link>
      </nav>
      <section className={styles.bottom}>
        <div className={styles.softwareIntro}>
          <h1>TA-14 AuthorityGate™ — Independent Execution Governance Software</h1>
          <p>
            Intelligence proposes. AuthorityGate governs.
            The destination executes.
            Independent evidence verifies.
          </p>
        </div>

        <div className={styles.doors}>
          {destinations.map((d,i) => (
            <Link
              key={d.id}
              href={`/worlds/authoritygate/${d.id}`}
              className={styles.door}
              style={{backgroundImage:`url("${d.image}")`}}
            >
              <div className={styles.caption}>
                <strong>{d.name}</strong>
                <span>{subtitles[i]} →</span>
              </div>
            </Link>
          ))}
        </div>
        <Link
          className={styles.evidence}
          href="/worlds/authoritygate/evidence"
        >
          Public evidence & qualification status →
        </Link>
      </section>
    </main>
  );
}
