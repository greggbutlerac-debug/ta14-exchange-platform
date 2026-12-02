import Link from "next/link";

export const metadata = {
  title: "AI Governance | TA-14 Exchange",
  description:
    "Enter the TA-14 AI Governance Exchange, explore architecture-specific playgrounds, build governed routes, preserve records, and test admissible execution.",
};

const primaryEntrances = [
  {
    title: "Architecture Library",
    description:
      "Explore every registered AI governance architecture, including runtime execution, model evaluation, data provenance, agent tools, human oversight, policy controls, risk, decision, compliance, security, and outcome assurance.",
    href: "/ai-governance/library",
    label: "Open library",
  },
  {
    title: "Runtime Execution Playground",
    description:
      "Test a governance route against evidence, authority, scope, controls, dependencies, intervention, execution, outcome, and replay requirements.",
    href: "/ai-governance/playground/runtime-execution",
    label: "Enter playground",
  },
  {
    title: "Build a Route",
    description:
      "Create a bounded runtime execution route before execution and preserve the exact claim, evidence, authority, controls, determinations, and conditions.",
    href: "/ai-governance/playground/runtime-execution/new",
    label: "Build a route",
  },
  {
    title: "Preserved Runtime Routes",
    description:
      "Inspect preserved runtime execution routes and their recorded determinations.",
    href: "/ai-governance/playground/runtime-execution/preserved",
    label: "View my routes",
  },
];

const architectureEntrances = [
  {
    title: "Runtime Execution",
    description:
      "Govern the boundary where an approved decision becomes a consequence-bearing action.",
    laneId: "runtime-execution",
  },
  {
    title: "Model Evaluation",
    description:
      "Test model identity, evidence, thresholds, limitations, change, and deployment conditions.",
    laneId: "model-evaluation",
  },
  {
    title: "Data Provenance",
    description:
      "Trace source, custody, transformation, authority, quality, and downstream reliance.",
    laneId: "data-provenance",
  },
  {
    title: "Agent and Tool Governance",
    description:
      "Govern delegated authority, tool calls, permissions, side effects, intervention, and receipts.",
    laneId: "agent-tools",
  },
  {
    title: "Human Oversight",
    description:
      "Test meaningful review, intervention, stop authority, escalation, and accountability.",
    laneId: "human-oversight",
  },
  {
    title: "Policy and Controls",
    description:
      "Bind policy claims to enforceable rules, controls, evidence, testing, and execution behavior.",
    laneId: "policy-controls",
  },
];

const exchangeEntrances = [
  {
    title: "Governed Records",
    description:
      "Build, upload, interpret, review, preserve, and export governed records.",
    href: "/records",
  },
  {
    title: "AI Governance Registry",
    description:
      "Review dated, attributable, challengeable architecture and governance records.",
    href: "/registry",
  },
  {
    title: "EU AI Act",
    description:
      "Test provider and deployer obligations against evidence and execution routes.",
    href: "/eu-ai-act",
  },
  {
    title: "Marketplace",
    description:
      "Post a need, locate governance capabilities, and connect bounded work to qualified providers.",
    href: "/marketplace",
  },
];

function laneHref(laneId: string): string {
  return laneId === "runtime-execution" ? "/ai-governance/playground/runtime-execution" : "/ai-governance/library";
}

export default function AiGovernancePage() {
  return (
    <main className="ag-exchange min-h-screen">
<style>{`
.ag-exchange{background:radial-gradient(ellipse at top,#173d53,#081c2b 45%,#061320);color:#edf4f8;font-family:system-ui,sans-serif}
.ag-exchange *{box-sizing:border-box}
.ag-exchange section{padding:clamp(28px,4vw,64px) clamp(18px,5vw,80px);border-bottom:1px solid #b99a5f35}
.ag-exchange section>div:not(.pointer-events-none){max-width:1280px;margin:auto}
.ag-exchange h1{font-size:clamp(38px,6vw,86px);line-height:1.04;letter-spacing:-.045em;margin:14px 0;color:#fff3d6;text-transform:none}
.ag-exchange h1 span{display:block;color:#e9c77f}
.ag-exchange h2{font-size:clamp(25px,3vw,42px);line-height:1.15;margin:12px 0 20px;color:#ffe6b2;text-transform:none;letter-spacing:-.025em}
.ag-exchange h3{font-size:clamp(18px,2vw,25px);line-height:1.2;margin:12px 0;color:#fff0d2;text-transform:none}
.ag-exchange p{line-height:1.65;color:#d6e5ee}
.ag-exchange p[class*="tracking-"]{color:#e8c782;font-size:12px;font-weight:700;letter-spacing:.12em}
.ag-exchange .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:18px}
.ag-exchange .grid>a,.ag-exchange .grid>div{display:block;min-height:0;padding:24px;border:1px solid #bfa26988;border-radius:16px;background:linear-gradient(150deg,#24485d,#102b3e 60%,#0a2031);box-shadow:inset 0 1px 0 #ffffff25,0 6px 20px #0004;text-decoration:none;color:#f5e4bd;transition:transform .2s,box-shadow .2s}
.ag-exchange .grid>a:hover{transform:translateY(-3px);box-shadow:0 0 22px #e8bd6840;border-color:#f3d18c}
.ag-exchange a:not(.grid>a){color:#ffe3a6}
.ag-exchange a[class*="rounded-full"],.ag-exchange .ag-back{display:inline-flex;align-items:center;justify-content:center;padding:13px 20px;min-height:46px;border:1px solid #e8bd68;border-radius:10px;background:linear-gradient(145deg,#42677c,#143247);color:#fff1d1;font-size:13px;font-weight:750;text-decoration:none;letter-spacing:.04em;box-shadow:inset 0 1px 0 #ffffff55,0 4px 12px #0005}
.ag-exchange a:focus-visible{outline:2px solid #ffe6aa;outline-offset:4px}
.ag-exchange .ag-hero{position:relative;isolation:isolate;min-height:420px;display:flex;align-items:center;background:linear-gradient(90deg,#061320f5 0%,#061320cc 45%,#06132022 100%),url('/AI%20Governance%20Interoperability%20Hub.png') center/cover no-repeat}
.ag-exchange .ag-hero>div{width:100%}
.ag-exchange .ag-hero .pointer-events-none{display:none}
.ag-exchange .ag-hero p{max-width:680px}
.ag-exchange .ag-hero .flex,.ag-exchange .flex.flex-wrap{display:flex;flex-wrap:wrap;gap:12px}
.ag-exchange .ag-hero a[class*="bg-cyan"]{background:linear-gradient(145deg,#ffe6a9,#c39b50);color:#102536}
.ag-exchange .ag-art{width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:10px;border:1px solid #c6a96b66;margin-bottom:14px;display:block}
@media(max-width:650px){.ag-exchange .ag-hero{min-height:0;background:linear-gradient(90deg,#061320e8,#06132099),url('/AI%20Governance%20Interoperability%20Hub.png') center/cover}.ag-exchange .grid{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.ag-exchange *{transition:none!important}}
`}</style>
      <section className="ag-hero relative overflow-hidden border-b border-white/10 px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-[-22rem] h-[44rem] w-[44rem] -translate-x-1/2 rounded-full bg-cyan-300/10 blur-3xl" />
          <div className="absolute right-[-14rem] top-32 h-[32rem] w-[32rem] rounded-full bg-blue-500/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl">
          <Link href="/worlds/ai-governance" className="ag-back">← AI Governance lobby</Link><p className="mb-6 text-xs font-semibold uppercase tracking-[0.36em] text-cyan-300">
            TA-14 AI Governance Exchange
          </p>

          <h1 className="max-w-6xl text-5xl font-black uppercase leading-[0.9] tracking-[-0.055em] sm:text-7xl lg:text-[7.5rem]">
            Governance
            <span className="block text-cyan-300">Before Execution</span>
          </h1>

          <p className="mt-8 max-w-4xl text-lg leading-8 text-white/68 sm:text-xl">
            Build the route. Prove the evidence. Bind the authority. Test the
            controls. Preserve the determination. Then, and only then, permit
            execution.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/ai-governance/library"
              className="rounded-full border border-cyan-300 bg-cyan-300 px-7 py-3.5 text-sm font-black uppercase tracking-[0.18em] text-black transition hover:bg-white"
            >
              Open Architecture Library
            </Link>

            <Link
              href="/ai-governance/playground/runtime-execution"
              className="rounded-full border border-white/20 px-7 py-3.5 text-sm font-black uppercase tracking-[0.18em] text-white transition hover:border-cyan-300 hover:text-cyan-300"
            >
              Enter Playground
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/45">
              Main entrances
            </p>
            <h2 className="mt-4 text-3xl font-black uppercase tracking-[-0.035em] sm:text-5xl">
              Choose how you want to govern
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {primaryEntrances.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                className="group min-h-[300px] rounded-3xl border border-white/10 bg-white/[0.035] p-8 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/60 hover:bg-cyan-300/[0.05]"
              >
                <img className="ag-art" loading="lazy" alt="" src={"/"+encodeURIComponent(["The Architecture of Governance.png","Execution Boundary_ TA-14 Governance Atlas.png","Structured AI Governance Workflow.png","Evidence Provenance and IAQ Continuity.png"][index])}/><div className="flex items-start justify-between gap-5">
                  <span className="text-xs font-black uppercase tracking-[0.28em] text-cyan-300">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xl text-white/35 transition group-hover:translate-x-1 group-hover:text-cyan-300">
                    →
                  </span>
                </div>

                <h3 className="mt-10 text-3xl font-black uppercase tracking-[-0.035em]">
                  {item.title}
                </h3>

                <p className="mt-5 max-w-2xl leading-7 text-white/62">
                  {item.description}
                </p>

                <p className="mt-8 text-xs font-black uppercase tracking-[0.2em] text-cyan-300">
                  {item.label}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02] px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
                Architecture entrances
              </p>
              <h2 className="mt-4 text-3xl font-black uppercase tracking-[-0.035em] sm:text-5xl">
                Test the exact governance layer
              </h2>
            </div>

            <Link
              href="/ai-governance/library"
              className="text-sm font-black uppercase tracking-[0.18em] text-white/65 transition hover:text-cyan-300"
            >
              View every architecture →
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {architectureEntrances.map((architecture) => (
              <Link
                key={architecture.laneId}
                href={laneHref(architecture.laneId)}
                className="group rounded-3xl border border-white/10 bg-[#05070b] p-7 transition hover:border-cyan-300/60"
              >
                <div className="flex items-start justify-between gap-5">
                  <span className="rounded-full border border-cyan-300/25 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-300">
                    {architecture.laneId}
                  </span>
                  <span className="text-white/30 transition group-hover:translate-x-1 group-hover:text-cyan-300">
                    →
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-black uppercase tracking-[-0.025em]">
                  {architecture.title}
                </h3>

                <p className="mt-4 text-sm leading-6 text-white/58">
                  {architecture.description}
                </p><p>{architecture.laneId === "runtime-execution" ? "Enter runtime laboratory →" : "Explore architecture library →"}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-3xl border border-cyan-300/25 bg-cyan-300/[0.045] p-8 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
                Governing chain
              </p>

              <h2 className="mt-5 text-3xl font-black uppercase leading-tight tracking-[-0.035em] sm:text-4xl">
                Reality → Record → Continuity → Admissibility → Binding →
                Commit → Execution → Outcome
              </h2>

              <p className="mt-6 max-w-4xl leading-7 text-white/65">
                The Exchange does not treat governance as a policy document
                placed beside execution. It makes governance inspectable at the
                exact point where evidence, authority, controls, and decisions
                become real-world action.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/45">
                Canon
              </p>

              <h2 className="mt-5 text-3xl font-black uppercase tracking-[-0.035em]">
                No admissible evidence.
                <span className="block text-cyan-300">
                  No admissible execution.
                </span>
              </h2>

              <Link
                href="/ai-governance/playground/runtime-execution/new"
                className="mt-8 inline-flex rounded-full border border-white/15 px-6 py-3 text-xs font-black uppercase tracking-[0.2em] transition hover:border-cyan-300 hover:bg-cyan-300 hover:text-black"
              >
                Build a governed route
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-white/[0.02] px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">Start with the question you need to prove</p>
          <h2 className="mt-4 max-w-4xl text-3xl font-black uppercase tracking-[-0.035em] sm:text-5xl">From AI governance question to inspectable execution evidence</h2>
          <p className="mt-5 max-w-4xl leading-7 text-white/65">You do not need to adopt TA-14 terminology before examining a consequential claim. Start with the problem in plain language, inspect the evidence boundary, then decide whether a bounded professional examination is warranted.</p>
          <div className="mt-9 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {[
              ['/ai-governance/execution-evidence','AI execution evidence','What evidence supports what the system was allowed to execute, what actually executed, and what outcome followed?'],
              ['/ai-governance/ai-agent-audit-trail','AI agent audit trail','What should an agent audit trail prove beyond ordinary logging?'],
              ['/ai-governance/prove-ai-agent-action-was-authorized','AI agent authorization','Can you prove this specific agent action had valid authority when it executed?'],
              ['/ai-governance/authorization-changed-before-execution','Changed authorization','What happens when approval or authority changes before consequence?'],
              ['/ai-governance/ai-logs-vs-execution-evidence','Logs vs execution evidence','When are logs useful evidence, and what may they still fail to establish?'],
              ['/ai-governance/prove-ai-action-was-blocked','Proof of blocking','Can you prove a protected consequence was actually prevented rather than merely denied on one path?'],
            ].map(([href,title,description]) => (
              <Link key={href} href={href} className="rounded-3xl border border-white/10 bg-[#05070b] p-7 transition hover:border-cyan-300/60">
                <h3 className="text-xl font-black uppercase tracking-[-0.025em]">{title}</h3>
                <p className="mt-4 text-sm leading-6 text-white/58">{description}</p>
                <p className="mt-6 text-xs font-black uppercase tracking-[0.18em] text-cyan-300">Examine the question →</p>
              </Link>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/pricing?utm_source=internal&utm_medium=ai_governance_hub&utm_campaign=execution_evidence" className="rounded-full border border-cyan-300 bg-cyan-300 px-7 py-3.5 text-sm font-black uppercase tracking-[0.18em] text-black">Bounded examination — from $149</Link>
            <Link href="/pricing/ai-governance?utm_source=internal&utm_medium=ai_governance_hub&utm_campaign=architecture_engagement" className="rounded-full border border-white/20 px-7 py-3.5 text-sm font-black uppercase tracking-[0.18em] text-white">Architecture & interoperability work</Link>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/45">
              Across the Exchange
            </p>
            <h2 className="mt-4 text-3xl font-black uppercase tracking-[-0.035em] sm:text-4xl">
              Continue into the governance infrastructure
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {exchangeEntrances.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-3xl border border-white/10 bg-white/[0.025] p-6 transition hover:border-cyan-300/50"
              >
                <h3 className="text-lg font-black uppercase tracking-[-0.02em]">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-6 text-white/55">
                  {item.description}
                </p>
                <p className="mt-6 text-xs font-black uppercase tracking-[0.18em] text-cyan-300">
                  Open →
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
