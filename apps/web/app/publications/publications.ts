export const publicationOrigin = "https://www.ta14exchange.com";

export const publications = [
  {
    slug: "the-architecture-of-accountable-infrastructure",
    title: "The Architecture of Accountable Infrastructure",
    subtitle: "AuthorityGate™, ComputationGate™ and AtmosphereGate™: Three independent engines for Fully Governed Autonomy",
    description: "TA-14's foundational 2027 editorial examines independent execution authority, computational integrity and environmental evidence across airports, data centers, electrical grids, critical infrastructure, digital twins and automated buildings.",
    author: "Greggory Don Butler",
    authorRole: "Founder & Chief Architect, TA-14 Authority Governance Institution",
    date: "2027-01-01",
    dateLabel: "January 1, 2027",
    image: "/showrooms/fgci/exhibit-01.jpg",
    imageAlt: "Conceptual teaching illustration of interconnected critical infrastructure",
    topics: ["AuthorityGate", "ComputationGate", "AtmosphereGate", "Fully Governed Autonomy", "Critical Infrastructure", "AI Governance", "Building Automation", "Digital Twins"],
    opening: [
      "The next revolution in infrastructure will not be defined solely by how much intelligence we embed into it. It will be defined by whether that intelligence can produce justified, independently governed and verifiable consequences.",
      "An airport, a data center, an electrical grid and an automated building may seem like very different environments. Yet the moment an intelligent system proposes a consequential action, they confront the same question: what establishes its authority to act?"
    ],
    sections: [
      {
        heading: "Capability does not establish authority",
        paragraphs: [
          "A valid computation can support a proposed action. A trustworthy environmental measurement can support an inference. A predictive model can describe what may happen next. None of these, on its own, establishes permission to change physical or commercial reality.",
          "TA-14's Admissible Execution Architecture distinguishes admissible evidence, applicable authority and established standing. Continuing applicability matters at the point of execution, not merely when an approval was first recorded."
        ]
      },
      {
        heading: "Three independent engines",
        paragraphs: [
          "AuthorityGate™ is being engineered to examine whether a proposed execution is admissible within a bounded authority context. Its design distinguishes intelligence proposing an action from independent authority governing that action, with determinations such as ALLOW, HOLD, DENY or ESCALATE.",
          "ComputationGate™ is the companion computational examination engine. Its research addresses computational integrity, reproducible measurement, resource attribution and the claims supported by computational evidence. A correct result does not confer execution authority.",
          "AtmosphereGate™ is an independent environmental scientific examination engine under development. It examines eight non-compensatory domains: particulate matter and composition, thermal conditions, humidity, ventilation, mold risk, Legionella risk, acoustics and lighting. Measurement, scientific interpretation and permission to intervene remain separate responsibilities.",
          "AtmosphereGate examines. ComputationGate verifies. AuthorityGate governs. None borrows authority from another."
        ]
      },
      {
        heading: "Fully Governed Airports",
        paragraphs: [
          "Airport operations bring transportation, facilities, environmental conditions, energy and human safety into one complex environment. A proposed change to terminal ventilation or maintenance scheduling must remain within applicable operational authority and established safety obligations.",
          "A fully governed approach is not a transfer of aviation authority to an AI system. It is an architecture for examining consequential automation while safeguarding the responsibilities of legitimate operators and existing protective systems."
        ]
      },
      {
        heading: "Fully Governed Data Centers",
        paragraphs: [
          "A computational workload is not an isolated software event. It may create an electrical commitment, thermal demand, cooling obligation and financial cost. Independent computational examination and execution governance can help make those decisions examinable without assuming that capacity is permission to consume it."
        ],
        href: "/showrooms/fully-governed-data-centers",
        linkLabel: "Explore Fully Governed Data Centers"
      },
      {
        heading: "Fully Governed Electrical Grids",
        paragraphs: [
          "Local optimization must respect established grid obligations and the operating authority of legitimate grid operators. The proposed architecture examines resource commitments, applicable authorization, changing evidence and downstream consequences without replacing existing safety and protection functions."
        ],
        href: "/showrooms/fully-governed-electrical-grids",
        linkLabel: "Explore Fully Governed Electrical Grids"
      },
      {
        heading: "Fully Governed Critical Infrastructure",
        paragraphs: [
          "Electricity, water, telecommunications, healthcare, transportation and computation depend upon one another. Shared evidence can support coordination, but jurisdiction remains with the relevant authorized institutions. A decision in one domain must not silently create unauthorized consequences in another."
        ],
        href: "/showrooms/fully-governed-critical-infrastructure",
        linkLabel: "Explore Fully Governed Critical Infrastructure"
      },
      {
        heading: "Fully Governed Digital Twins",
        paragraphs: [
          "A digital twin can represent an asset, simulate a scenario and recommend an intervention. It cannot derive authority from the accuracy of its own representation. The proposed Fully Governed Digital Twin distinguishes representation, evidence, authorization, execution and independent consequence verification."
        ],
        href: "/showrooms/fully-governed-digital-twins",
        linkLabel: "Explore Fully Governed Digital Twins"
      },
      {
        heading: "Fully Governed Automated Buildings",
        paragraphs: [
          "Consider a building where an AI system recommends opening an outdoor-air damper. Evidence of indoor conditions must be scientifically examined; the specific action must be authorized; the protected execution pathway must enforce the decision; and the result must be examined independently.",
          "A changed damper position does not, on its own, prove that a specified airflow or environmental improvement occurred. The evidence of a command, execution and actual consequence must remain distinguishable."
        ],
        href: "/showrooms/fully-governed-building-automation",
        linkLabel: "Explore Fully Governed Building Automation"
      },
      {
        heading: "Level 5 Fully Governed Autonomy",
        paragraphs: [
          "Within TA-14's proposed model, Level 5 Fully Governed Autonomy is not an assertion of unrestricted machine independence or an externally recognized maturity certification. It describes the objective of autonomy bounded by independently established, enforceable and accountable authority.",
          "Restraint can be the correct outcome. A well-governed system must be able to refuse an action when evidence, authority or standing is insufficient."
        ],
        href: "/showrooms/fully-governed-autonomy-institute",
        linkLabel: "Explore the Fully Governed Autonomy Institute"
      },
      {
        heading: "Engineering evidence, not unrestricted promises",
        paragraphs: [
          "TA-14's three engines are at different stages of research and software engineering. Controlled examinations, reproducible measurements and synthetic demonstrations support bounded development claims. They do not establish production qualification, certification, validated physical deployments or statutory authority.",
          "Our objective is not to create one intelligence that controls civilization. It is to establish architectural conditions under which intelligence can contribute while legitimate, independent authority governs its consequences.",
          "Intelligence must never grant itself authority."
        ]
      }
    ],
    companionPublications: [
      { label: "Substack — The Next Civilization Will Not Simply Be Intelligent. It Will Be Fully Governed.", url: "https://greggorybutler.substack.com/p/the-next-civilization-will-not-simply" },
      { label: "Medium — AI Has Learned How to Think. Who Gave It the Right to Act?", url: "https://medium.com/@greggbutlerac/ai-has-learned-how-to-think-who-gave-it-the-right-to-act-eb0bebd009f3" }
    ]
  }
] as const;

export const publicationPaths = publications.map((item) => "/publications/" + item.slug);
