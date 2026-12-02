import FrontDoorPrototype from '../../../prototypes/front-door-institutional-map-2026-09-09/FrontDoorPrototype';
import RainEnhancer from './front-door-preview/RainEnhancer';
import ArchitectureFamilyEnhancer from './front-door-preview/ArchitectureFamilyEnhancer';
import CanonicalChain24 from './front-door-preview/CanonicalChain24';
import './front-door-preview/multilingual-rain.css';

const consequenceJourney = [
  ['01', 'REGISTER', 'Establish the governed identity and preserve who owns the architecture.'],
  ['02', 'FREEZE', 'Fix the proposition, version, evidence boundary, falsifiers, and stop rules before the result is known.'],
  ['03', 'EXAMINE', 'Run the bounded proposition without silently repairing the architecture or enlarging the claim.'],
  ['04', 'EVIDENCE', 'Preserve what actually happened, including failure, uncertainty, HOLD conditions, and limitations.'],
  ['05', 'DETERMINE', 'Return only what the evidence supports: ALLOW, HOLD, DENY, or ESCALATE.'],
  ['06', 'CLOSE', 'Bind the determination to the exact proposition and preserve the historical record.'],
  ['07', 'INSPECT', 'Make the record and its applicability boundary understandable without creating a new finding.'],
  ['08', 'REVALIDATE', 'When material conditions change, require a new assessment instead of inheriting old standing.'],
];

export default function HomePage() {
  return (
    <>
      <section className="golden-portal" aria-labelledby="portal-title">
        <div className="portal-rain" aria-hidden="true">{Array.from({length:12},(_,i)=><span key={i} style={{left: (i*8.5)+'%', animationDelay: (-i*2.3)+'s'}}>Authority · Autoridad · Autorité · 权限 · صلاحية · Авторитет · 権限 · Autoridade</span>)}</div>
        <div className="portal-content">
          <p className="portal-languages">Authority · Autoridad · Autorité · 权限 · صلاحية · Авторитет · 権限 · Autoridade</p>
          <p className="portal-brand">TA-14 <small>AUTHORITY GOVERNANCE INSTITUTION</small></p>
          <h1 id="portal-title">The future is not simply intelligent.<br/>It must be governed.</h1>
          <div className="portal-pillars"><span>Admissible Evidence</span><span>Applicable Authority</span><span>Established Standing</span></div>
          <p className="portal-motto">THE AUTHORITY BETWEEN DECISION AND CONSEQUENCE</p>
          <a className="portal-enter" href="#ta14-institution">ENTER TA-14 →</a>
          <nav className="portal-destinations" aria-label="TA-14 flagship destinations">
            {[
              ['/execution-authority-boundary-architecture','⚖','AuthorityGate™','Execution & Enforcement'],
              ['/showrooms/fully-governed-autonomy-institute','◎','Fully Governed Autonomy','From Capability to the Right to Act'],
              ['/built-environment','▥','Intelligent Buildings','Governed Performance & Accountability'],
              ['/showrooms/environmental-atmospheric','♧','Environmental & Atmospheric','From Measurement to Justified Intervention'],
              ['/academy/hvac','⚙','TA-14 Academy HVAC','Evidence · Performance · Commissioning · Governance'],
              ['/global-institutional-engagement','◉','Global Engagement','Standards, Partnerships & Institutional Adoption']
            ].map(([href,icon,title,description])=><a key={href} href={href}><span aria-hidden="true">{icon}</span><strong>{title}</strong><small>{description}</small></a>)}
          </nav>
        </div>
        <div className="portal-side portal-left" aria-hidden="true">⚖<br/>♧<br/>✚<br/>⚙<br/>▥</div>
        <div className="portal-side portal-right" aria-hidden="true">◎<br/>✚<br/>＄<br/>⚙<br/>♙</div>
      </section>
      <style>{`
        .golden-portal{position:relative;isolation:isolate;overflow:hidden;min-height: min(960px,100svh);display:flex;align-items:center;justify-content:center;background:#071525 url('/Golden%20Portal%20Over%20a%20Futuristic%20Earth%20City.png') center center/cover no-repeat;color:#fff;text-align:center;padding:48px 7% 30px}
        .golden-portal:before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(0,9,23,.35),rgba(0,9,23,.18) 45%,rgba(0,9,23,.88))}
        .portal-content{position:relative;width:100%;max-width:1450px;z-index:1;text-shadow:0 2px 12px #000}
        .portal-languages{color:#f9dda0;font-size:clamp(10px,1.3vw,17px);letter-spacing:.09em}
        .portal-brand{font-size:clamp(42px,7vw,96px);font-weight:800;letter-spacing:.12em;color:#ffe6a3;margin:18px 0}
        .portal-brand small{display:block;font-size:clamp(10px,1.2vw,16px);letter-spacing:.18em}
        .golden-portal h1{font:700 clamp(26px,4vw,56px)/1.15 Georgia,serif;margin:24px 0;color:white}
        .portal-pillars{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;color:#ffe4a0;font-weight:700}
        .portal-pillars span{border:1px solid #b99a5c;background:#061525b8;padding:10px 18px;border-radius:5px}
        .portal-motto{font-size:clamp(10px,1.2vw,15px);letter-spacing:.15em;margin:24px 0;color:#ffe6a3}
        .portal-enter{display:inline-block;padding:15px 40px;border:1px solid #ffe4a0;border-radius:6px;background:#efd18b;color:#081321!important;text-shadow:none;font-weight:900;letter-spacing:.12em;text-decoration:none}
        .portal-destinations{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:10px;margin-top:48px}
        .portal-destinations a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:145px;padding:12px 8px;border:1px solid #b99a5c;border-radius:8px;background:rgba(4,19,36,.9);color:#fff;text-decoration:none;transition:background .2s,transform .2s}
        .portal-destinations a:hover,.portal-destinations a:focus-visible{background:#19354c;transform:translateY(-3px);outline:2px solid #ffe4a0}
        .portal-destinations a span{font-size:28px;color:#f9dda0}.portal-destinations strong{font-size:15px;color:#ffe4a0}.portal-destinations small{font-size:12px;line-height:1.4;color:#e0e9f3}
        .portal-side{position:absolute;top:22%;font-size:clamp(20px,3vw,38px);line-height:2.1;color:#f9dda0;text-shadow:0 0 16px #e3b65d}.portal-left{left:2%}.portal-right{right:2%}
        .portal-rain{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:-1}.portal-rain span{position:absolute;top:-100%;writing-mode:vertical-rl;color:#9ce6ff;opacity:.15;white-space:nowrap;font-size:13px;animation:portal-fall 25s linear infinite}
        @keyframes portal-fall{to{transform:translateY(180vh)}}@media(prefers-reduced-motion:reduce){.portal-rain span{animation:none}.portal-destinations a{transition:none}}
        @media(max-width:1000px){.portal-destinations{grid-template-columns:repeat(3,minmax(0,1fr))}.portal-side{display:none}}
        @media(max-width:600px){.golden-portal{padding:32px 14px;background-position:center}.portal-destinations{grid-template-columns:repeat(2,minmax(0,1fr));margin-top:28px}.portal-pillars{gap:6px}.portal-pillars span{font-size:12px;padding:7px}.portal-destinations a{min-height:125px}}
      `}</style>
      <RainEnhancer />
      <ArchitectureFamilyEnhancer />
      <section id="ta14-institution" className="goiaqg-feature" aria-labelledby="goiaqg-feature-title">
        <div className="goiaqg-feature__inner">
          <div className="goiaqg-feature__intro">
            <p className="goiaqg-feature__eyebrow">FEATURED GLOBAL INITIATIVE · TA14 AUTHORITY GOVERNANCE INSTITUTION</p>
            <h2 id="goiaqg-feature-title">Global Open <em>Indoor Air Quality Governance</em> <span>(GO-IAQG)</span></h2>
            <p>Buildings can measure indoor air. Dashboards can score it. Intelligence can predict what may happen. <strong>But none of those alone proves that a particular intervention is supported by admissible evidence and authorized to occur now.</strong></p>
            <div className="goiaqg-feature__actions">
              <a href="/indoor-air-governance">EXPLORE INDOOR AIR GOVERNANCE →</a>
              <a href="/showrooms/school-air-quality-governance">VIEW THE EIGHT-LESSON SCHOOL SHOWROOM →</a>
            </div>
          </div>
          <div className="goiaqg-feature__pillars" aria-label="GO-IAQG teaching boundaries">
            <div><small>01 · OBSERVE & PRESERVE</small><b>Environmental reality before interpretation</b><p>Preserve original observations, context, provenance and continuity before deriving a score or recommendation.</p></div>
            <div><small>02 · EXAMINE & AUTHORIZE</small><b>Authority before consequential execution</b><p>Use admissible evidence, applicable authority and established standing to examine a proposed bounded action.</p></div>
            <div><small>03 · VERIFY & ACCOUNT</small><b>Outcomes become the next record</b><p>Compare what actually changed with the intended result, including uncertainty, side effects and new conditions.</p></div>
          </div>
          <p className="goiaqg-feature__notice">OPEN EDUCATIONAL GOVERNANCE INITIATIVE · NO GOVERNMENT ADOPTION, CERTIFICATION, REGULATORY ENDORSEMENT OR LIVE BUILDING CONTROL IMPLIED</p>
        </div>
      </section>
      <section className="consequence-first" aria-labelledby="consequence-first-title">
        <div className="consequence-first__inner">
          <p className="consequence-first__eyebrow">THE CONSEQUENCE BOUNDARY</p>
          <h1 id="consequence-first-title">A consequence is proposed. Can it become reality <em>NOW?</em></h1>
          <p className="consequence-first__lead">Before capability becomes consequence, TA14 asks: Does this proposed consequence have <strong>sufficient Admissible Evidence</strong>, <strong>Applicable Authority</strong>, and <strong>Established Standing</strong> to become reality <strong>NOW?</strong></p>
          <div className="consequence-first__tests" aria-label="TA-14 consequence-boundary tests">
            <div><small>EVIDENCE</small><b>ADMISSIBLE</b><p>Attributable, continuous, current, and sufficient for this determination.</p></div>
            <div><small>AUTHORITY</small><b>APPLICABLE</b><p>Valid for this actor, object, scope, condition, jurisdiction, and execution path.</p></div>
            <div><small>STANDING</small><b>ESTABLISHED</b><p>Established from the authoritative state available at the consequence boundary.</p></div>
            <div><small>TIME</small><b>NOW</b><p>Changed reality can preserve, defeat, or leave standing unresolved.</p></div>
          </div>
          <div className="consequence-first__states" aria-label="TA-14 determination states">
            <span>ALLOW</span><span>HOLD</span><span>DENY</span><span>ESCALATE</span>
          </div>
          <div style={{display:"flex",gap:10,flexWrap:"wrap"}}><a className="consequence-first__cta" href="/consequence-machine">BRING YOUR CONSEQUENCE →</a><a className="consequence-first__cta consequence-first__cta--secondary" href="/consequence-boundary">RUN THE DEMONSTRATION →</a></div>
          <div className="consequence-first__commercial" aria-label="Professional governance services">
            <p><strong>Have a real AI, building automation, or infrastructure decision to examine?</strong> Request a written scope for a paid TA14 authority and evidence review. Fees and deliverables are confirmed before work begins; no authorization, certification, or legal advice is implied.</p>
            <a href="/professional-services">EXPLORE PAID GOVERNANCE REVIEWS →</a>
          </div>
          <p className="consequence-first__rule">Everything else in the Exchange exists to establish, examine, preserve, teach, or reconstruct why that determination was legitimate.</p>
          <div className="consequence-first__journey">
            {consequenceJourney.map(([n,title,copy]) => (
              <article key={n}><small>{n}</small><b>{title}</b><p>{copy}</p></article>
            ))}
          </div>
          <p className="consequence-first__close"><strong>AUTHORITY IS NOT AUTOMATICALLY APPLICABLE. STANDING IS NOT AUTOMATICALLY INHERITED.</strong><br/>NEW PROPOSITION = NEW CHAIN. A historical determination stays fixed. If material conditions cross its evidence boundary, the answer is <strong>NEW ASSESSMENT REQUIRED.</strong></p>
        </div>
      </section>
      <FrontDoorPrototype />
      <CanonicalChain24 />
      <style>{`
        .goiaqg-feature{background:linear-gradient(116deg,#071b29 0%,#082631 55%,#0c1c2a 100%);color:#f0f8fa;border-bottom:1px solid #5f93a16b;font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
        .goiaqg-feature__inner{width:min(1220px,calc(100% - 36px));margin:auto;padding:38px 0 34px}
        .goiaqg-feature__eyebrow{margin:0;color:#f4d46c;font-size:10px;font-weight:900;letter-spacing:.15em}
        .goiaqg-feature h2{max-width:1120px;margin:12px 0 15px;font-size:clamp(30px,4.2vw,53px);line-height:1.06;letter-spacing:-.035em}
        .goiaqg-feature h2 em{font-style:normal;color:#91e2db}.goiaqg-feature h2 span{font-size:.5em;vertical-align:middle;color:#f4d46c;white-space:nowrap}
        .goiaqg-feature__intro>p:not(.goiaqg-feature__eyebrow){max-width:990px;color:#c2d6db;font-size:clamp(14px,1.5vw,17px);line-height:1.65}
        .goiaqg-feature__intro strong{color:#fff0bd}
        .goiaqg-feature__actions{display:flex;gap:10px;flex-wrap:wrap;margin:22px 0}
        .goiaqg-feature__actions a{display:inline-flex;align-items:center;min-height:44px;padding:10px 15px;border-radius:9px;background:#f4d46c;color:#10242d;font-size:11px;font-weight:900;text-decoration:none;letter-spacing:.02em}
        .goiaqg-feature__actions a+ a{background:transparent;color:#e2f1ed;border:1px solid #65919a}
        .goiaqg-feature__pillars{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:23px}
        .goiaqg-feature__pillars div{border:1px solid #56808c69;border-radius:12px;padding:18px;background:#051924b8}
        .goiaqg-feature__pillars small{font-size:10px;font-weight:900;letter-spacing:.09em;color:#e7c965}
        .goiaqg-feature__pillars b{display:block;margin-top:9px;font-size:14px;line-height:1.4}
        .goiaqg-feature__pillars p{margin:7px 0 0;color:#9fb8c0;font-size:12px;line-height:1.55}
        .goiaqg-feature__notice{color:#9fbbc3;font-size:10px;line-height:1.5;letter-spacing:.05em;margin:22px 0 0}
        @media(max-width:720px){.goiaqg-feature__pillars{grid-template-columns:1fr}.goiaqg-feature__inner{padding:27px 0 29px}}
        .consequence-first{background:radial-gradient(circle at 50% 0,rgba(77,201,255,.18),transparent 36%),linear-gradient(180deg,#01060c,#04131d);color:#f3f8fb;border-bottom:1px solid rgba(255,255,255,.08);font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
        .consequence-first__inner{width:min(1220px,calc(100% - 36px));margin:auto;padding:54px 0 48px}
        .consequence-first__eyebrow{margin:0;color:#79dcff;font-size:10px;font-weight:950;letter-spacing:.2em}
        .consequence-first h1{max-width:1050px;margin:14px 0 20px;font-size:clamp(46px,7vw,92px);line-height:.94;letter-spacing:-.055em}
        .consequence-first h1 em{font-style:normal;color:#efc966}
        .consequence-first__lead{max-width:900px;color:#afc0cb;font-size:clamp(17px,2vw,22px);line-height:1.62}
        .consequence-first__lead strong{color:#f3d98f}
        .consequence-first__tests{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:26px 0 18px}
        .consequence-first__tests div{padding:15px;border:1px solid rgba(121,220,255,.18);border-radius:12px;background:rgba(3,16,24,.72)}
        .consequence-first__tests small{display:block;color:#7f96a4;font-size:9px;font-weight:900;letter-spacing:.12em}
        .consequence-first__tests b{display:block;margin-top:6px;color:#f3d98f;font-size:13px;letter-spacing:.08em}
        .consequence-first__tests p{margin:7px 0 0;color:#8fa2ad;font-size:10px;line-height:1.5}
        .consequence-first__states{display:flex;gap:8px;flex-wrap:wrap;margin:24px 0}
        .consequence-first__states span{padding:9px 13px;border:1px solid rgba(121,220,255,.28);border-radius:999px;color:#9ce6ff;font-size:10px;font-weight:950;letter-spacing:.12em;background:rgba(3,18,29,.8)}
        .consequence-first__cta{display:inline-flex;align-items:center;min-height:50px;padding:0 18px;border-radius:11px;background:linear-gradient(135deg,#81e5ff,#73e2b5);color:#04131b;text-decoration:none;font-size:11px;font-weight:950;letter-spacing:.08em}.consequence-first__cta--secondary{background:transparent;color:#9ce6ff;border:1px solid rgba(121,220,255,.28)}
        .consequence-first__commercial{margin-top:20px;padding:18px 20px;border:1px solid rgba(121,220,255,.3);border-radius:12px;background:rgba(8,39,53,.85);max-width:950px}
        .consequence-first__commercial p{margin:0 0 12px;color:#d4e6ec;font-size:14px;line-height:1.6}
        .consequence-first__commercial strong{color:#f3d98f}
        .consequence-first__commercial a{display:inline-block;color:#9ce6ff;font-size:12px;font-weight:900;letter-spacing:.06em;text-decoration:underline;text-underline-offset:4px}
        .consequence-first__rule{max-width:980px;margin:28px 0;color:#d6e1e7;font:20px/1.55 Georgia,serif}
        .consequence-first__journey{display:grid;grid-template-columns:repeat(8,1fr);gap:7px;margin-top:24px}
        .consequence-first__journey article{min-height:150px;padding:15px 12px;border:1px solid rgba(118,231,193,.17);border-radius:12px;background:rgba(3,16,24,.82)}
        .consequence-first__journey small{display:block;color:#76e7c1;font-size:9px;font-weight:950}
        .consequence-first__journey b{display:block;margin-top:9px;font-size:10px;letter-spacing:.08em}
        .consequence-first__journey p{margin:9px 0 0;color:#879ca9;font-size:10px;line-height:1.5}
        .consequence-first__close{margin:18px 0 0;padding:16px 18px;border:1px solid rgba(239,201,102,.25);border-radius:12px;background:rgba(48,35,8,.28);color:#aaafac;font-size:12px;line-height:1.65}
        .consequence-first__close strong{color:#efc966}
        @media(max-width:980px){.consequence-first__tests,.consequence-first__journey{grid-template-columns:repeat(4,1fr)}}
        @media(max-width:620px){.consequence-first__tests,.consequence-first__journey{grid-template-columns:repeat(2,1fr)}.consequence-first__inner{padding-top:38px}}
      `}</style>
    </>
  );
}
