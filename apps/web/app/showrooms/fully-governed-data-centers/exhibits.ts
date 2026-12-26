export const exhibits = [
  {
    "number": 1,
    "title": "Fully Governed Data Centers",
    "image": "fgdc-01-entrance.webp",
    "requirements": "01–21",
    "lesson": "Introduce the integrated architecture and the central distinction between ability to operate and standing to commit resources.",
    "next": "Examine a valid workload and an unjustified workload under the same facility constraints.",
    "technical": "FGDC coordinates computational, electrical, thermal, water and environmental commitments. Each domain retains its own applicable authority and resource constraints; none can authorize another domain by assumption."
  },
  {
    "number": 2,
    "title": "The Global Infrastructure Challenge",
    "image": "fgdc-02-global-challenge.webp",
    "requirements": "01, 05–15, 19, 21",
    "lesson": "Computational demand creates resource and environmental commitments. Scale, capacity and efficiency are distinct from authority.",
    "next": "Compare equal legitimate outcomes and count displaced resource demand.",
    "technical": "Increasing computing capacity creates associated infrastructure demand. A workload proposal must identify its affected resources, concurrent demands, uncertainty and applicable commitments before execution."
  },
  {
    "number": 3,
    "title": "Efficiency Versus Admissibility",
    "image": "fgdc-03-efficiency-versus-admissibility.webp",
    "requirements": "01–05, 17–18, 21",
    "lesson": "Efficiency asks how well a process uses resources; admissibility asks whether it may occur. Only ALLOW authorizes within a valid binding; HOLD, DENY and ESCALATE do not.",
    "next": "Compare a locally efficient action with an action lacking applicable authority.",
    "technical": "PUE, WUE and CUE can characterize infrastructure performance, but they cannot establish computational necessity or permission. An efficient workload may still lack admissible evidence, applicable authority or established standing."
  },
  {
    "number": 4,
    "title": "Admissible Computation Architecture",
    "image": "fgdc-04-admissible-computation-architecture.webp",
    "requirements": "01–05, 17–18",
    "lesson": "ACA examines the proposed computational commitment; AEA governs consequential execution. Valid computational standing does not by itself establish facility resource standing.",
    "next": "Test an unnecessary branch against a valid necessary computation.",
    "technical": "ACA evaluates computational necessity, scope and resource commitment before dispatch. AEA governs consequential execution. A computational authorization does not automatically authorize electricity, water or physical equipment interventions."
  },
  {
    "number": 5,
    "title": "Coordinated Resource Admissibility",
    "image": "fgdc-05-coordinated-resource-admissibility.webp",
    "requirements": "05–11, 19, 21",
    "lesson": "Establish coincident power, thermal, water and other applicable resource limits before commitment; avoid double reservation and check present standing at dispatch.",
    "next": "Test simultaneous requests that would over-allocate one shared envelope.",
    "technical": "Resource admissibility requires coincident electrical, thermal and water capacity rather than incompatible averages. Reservations must account for concurrent requests, uncertainty and independently established safety reserves."
  },
  {
    "number": 6,
    "title": "Electrical Integrity and Grid Governance",
    "image": "fgdc-06-electrical-grid-governance.webp",
    "requirements": "05–07, 15, 19, 21",
    "lesson": "Grid and facility have distinct authorities; demonstrate how demand, capacity, resilience and utility constraints inform a bounded determination.",
    "next": "Test an unapproved demand shift and an independently authorized grid response.",
    "technical": "The data center and electrical grid operate under distinct authorities. Verified capacity, grid commitments, protective constraints and authorized demand-response conditions determine whether a proposed electrical commitment may proceed."
  },
  {
    "number": 7,
    "title": "Admissible Water Governance",
    "image": "fgdc-07-admissible-water-governance.webp",
    "requirements": "08, 19–21",
    "lesson": "Apply ADCWG without displacing it. Separate withdrawal, consumption, reuse, discharge and phased expansion; preserve public and shared-resource obligations.",
    "next": "Reproduce the ADCWG phased-expansion HOLD and revised-envelope case.",
    "technical": "ADCWG establishes the governance boundary for water withdrawal, consumption, reuse, discharge and future expansion. Lawful operation of one phase does not automatically establish the right to construct or operate another."
  },
  {
    "number": 8,
    "title": "Thermal Integrity and Refrigerant Governance",
    "image": "fgdc-08-thermal-refrigerant-governance.webp",
    "requirements": "09–11, 15, 18, 21",
    "lesson": "Verify thermal operating limits and evidence before intervention; distinguish heat removal, refrigerant containment and useful recovered heat. Verify actual consequences.",
    "next": "Test loss of cooling capacity and unsupported refrigerant intervention.",
    "technical": "Thermal capacity must be established from attributable operating evidence. Refrigerant circuit intervention requires applicable authority and adequate evidence; actual containment and thermal consequences must subsequently be examined."
  },
  {
    "number": 9,
    "title": "Environmental Integrity Governance",
    "image": "fgdc-09-environmental-integrity-governance.webp",
    "requirements": "02, 10, 12–15, 18, 21",
    "lesson": "Teach atmospheric, occupational, acoustic and lighting integrity. AIR describes attributable conditions; PAIR concerns attributable personal exposure where supported.",
    "next": "Test stale air evidence, displaced noise and compromised task illumination.",
    "technical": "Environmental integrity includes atmospheric conditions, attributable personal exposure, sound and illumination. Calibrated observations, measurement boundaries, time intervals and uncertainty must remain visible and distinguishable from predictions."
  },
  {
    "number": 10,
    "title": "Fully Governed Digital Twins",
    "image": "fgdc-10-fully-governed-digital-twins.webp",
    "requirements": "02, 04, 16–18",
    "lesson": "Distinguish observed, inferred and simulated states. A digital twin can propose, not independently authorize or validate its own proposed consequence.",
    "next": "Present simulated state as measured; require rejection of the substitution.",
    "technical": "A digital twin represents an observed or modeled system. It must preserve the distinction between measured, inferred and simulated states, and cannot independently grant itself authority to alter the represented infrastructure."
  },
  {
    "number": 11,
    "title": "Fully Governed Autonomy and AuthorityGate™",
    "image": "fgdc-11-fully-governed-autonomy-authoritygate.webp",
    "requirements": "03–05, 15–18",
    "lesson": "Separate intelligence, applicable authority and verified destination. Only a bound, current ALLOW can authorize the normal governed action. Protective systems retain separate authority.",
    "next": "Test expired standing, direct bypass and valid destination-bound authorization.",
    "technical": "AuthorityGate represents the proposed independent execution boundary. A valid determination must be bound to the actor, action, destination, conditions and current standing. Missing or revoked authority cannot silently become ALLOW."
  },
  {
    "number": 12,
    "title": "Independent Consequence Verification",
    "image": "fgdc-12-independent-consequence-verification.webp",
    "requirements": "02, 18, 20–21",
    "lesson": "Compare intended and observed consequences using independent evidence. Incomplete results remain unverified; preserve unresolved obligations and corrective records.",
    "next": "Substitute an acknowledgement for a verified consequence; keep obligations open.",
    "technical": "An equipment acknowledgement is not proof that the intended physical consequence occurred. Reality Execution Records link the proposal, determination, execution, independent observations and unresolved obligations."
  },
  {
    "number": 13,
    "title": "Protective Independence and Governed Recovery",
    "image": "fgdc-13-protective-independence-governed-recovery.webp",
    "requirements": "04, 15, 17–18, 20",
    "lesson": "Independent protective systems act within separately authorized safety envelopes without waiting on an experimental gate. Reconcile emergency records; establish renewed standing for normal recovery.",
    "next": "Interrupt the governance path during a protective demand; examine recovery evidence.",
    "technical": "Essential protective systems must remain independently authorized and must not wait for an experimental governance gate during emergencies. Normal operation resumes only after appropriate recovery evidence and renewed standing are established."
  },
  {
    "number": 14,
    "title": "Independent Examination and Research",
    "image": "fgdc-14-independent-examination-research.webp",
    "requirements": "01–21",
    "lesson": "Freeze cases and expected outcomes; examine valid and invalid work, bypass attempts, recovery, false evidence and mutations. Proposed tests are not passing results.",
    "next": "Freeze expected results, use negative controls and mutate enforcement checks.",
    "technical": "Independent examinations must freeze expected outcomes before runtime, challenge valid and invalid execution paths, test bypass resistance and retain adverse findings. Synthetic demonstrations do not establish field qualification."
  },
  {
    "number": 15,
    "title": "Future of Fully Governed Critical Infrastructure",
    "image": "fgdc-15-future-governed-critical-infrastructure.webp",
    "requirements": "01–21",
    "lesson": "FGDC is a proposed domain-specific research program within FGCI, complementary to FGBA, FGDT, ACA, ADCWG and the proposed FGEG program. No commercial readiness is asserted.",
    "next": "Examine jurisdiction conflicts between proposed FGDC and FGEG boundaries.",
    "technical": "Fully Governed Critical Infrastructure is the proposed broader research family connecting domain-specific architectures. FGDC coordinates data center commitments while respecting the distinct jurisdiction of electrical grids, buildings and shared environmental resources."
  }
] as const;
