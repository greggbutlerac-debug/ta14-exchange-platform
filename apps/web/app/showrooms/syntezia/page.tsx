'use client';

import { useEffect, useState, useRef } from 'react';

const base = '/showrooms/syntezia/Syntezia-EX-';

const exhibits = [
  {
    title: 'The Intelligent Building',
    image: '10',
    theme: 'THE COMMERCIAL OPPORTUNITY',
    body: 'Intelligent buildings increasingly connect environmental observations, energy systems, equipment, occupants and digital intelligence. The next opportunity is to ensure that consequential actions are independently governed and their physical outcomes can be examined. Syntezia and TA-14 could explore complementary capabilities to serve this emerging market.',
    learned: 'Building intelligence and independent execution governance are complementary capabilities.',
    next: 'Discover why governance must extend beyond policies and recommendations.'
  },
  {
    title: 'Governance Beyond Policy',
    image: '02',
    theme: 'INDEPENDENT EXECUTION GOVERNANCE',
    body: 'An intelligent system may identify an opportunity and recommend an intervention. That recommendation does not independently establish permission to act. TA-14 separates the proposing intelligence from the governance determination and protected execution boundary. Only an applicable ALLOW determination permits execution within its authorized scope.',
    learned: 'Intelligence must never grant itself authority.',
    next: 'Examine the quality and continuity of the evidence supporting a decision.'
  },
  {
    title: 'From Data to Admissible Evidence',
    image: '03',
    theme: 'ATMOSPHERIC INTEGRITY RECORDS',
    body: 'Environmental measurements become more useful when their provenance, calibration context, uncertainty and continuity are preserved. Atmospheric Integrity Records support independent examination of these conditions. They do not automatically establish admissibility or permission to intervene.',
    learned: 'Continuity precedes admissibility.',
    next: 'Distinguish what a system can do from what it may do.'
  },
  {
    title: 'Capability Is Not Authority',
    image: '04',
    theme: 'CAN VERSUS MAY',
    body: 'A connected building system may possess the technical capability to operate a damper, change a setpoint or modify ventilation. Capability alone does not establish applicable authority. Where the necessary authority has not been established, execution remains on HOLD.',
    learned: 'Technical capability is not authorization.',
    next: 'Examine whether the requesting entity has standing at the moment of action.'
  },
  {
    title: 'Standing at the Moment of Action',
    image: '05',
    theme: 'IDENTITY AND CURRENT STANDING',
    body: 'An authenticated identity does not automatically possess current standing to execute an action. Delegations can expire, permissions can change and operational conditions can invalidate earlier assumptions. In this illustrative scenario, expired delegation results in HOLD and no physical execution.',
    learned: 'Identity, authority and standing are distinct determinations.',
    next: 'Explore how complementary architectures could interoperate.'
  },
  {
    title: 'Architectural Interoperability',
    image: '06',
    theme: 'PROPOSED SYNTEZIA AND TA-14 ARCHITECTURE',
    body: 'A proposed collaboration could combine Syntezia building intelligence, environmental awareness and recommendations with TA-14 independent evidence examination, execution governance and consequence accountability. Each organization retains its independent identity and intellectual property. Interfaces and responsibilities require mutual confirmation and technical examination.',
    learned: 'Complementary architectures need not surrender their independence.',
    next: 'Explore the four governed execution determinations.'
  },
  {
    title: 'Four Governed Determinations',
    image: '07',
    theme: 'ALLOW / HOLD / DENY / ESCALATE',
    body: 'ALLOW permits execution within the established scope. HOLD preserves an unresolved requirement without execution. DENY refuses the proposed action. ESCALATE routes the matter to appropriate authorized review. Only ALLOW permits the protected action to proceed.',
    learned: 'Uncertainty must not silently become permission.',
    next: 'Examine what actually happened after an authorized action.'
  },
  {
    title: 'Verify the Physical Consequence',
    image: '08',
    theme: 'EXECUTION IS NOT OUTCOME',
    body: 'A successful execution receipt does not prove that the intended physical consequence occurred. A damper may move without delivering the expected airflow. Independent physical observations must establish the actual outcome, and unresolved consequences must remain visible.',
    learned: 'Command completion is not proof of physical performance.',
    next: 'Preserve unresolved consequences through subsequent decisions.'
  },
  {
    title: 'Recursive Consequence Governance',
    image: '09',
    theme: 'CONTINUITY AND ACCOUNTABILITY',
    body: 'When independent observations reveal an unresolved consequence, the original record must remain preserved. A corrective proposal requires a new governance determination. Only a new applicable ALLOW permits further physical intervention. Subsequent activity must not erase earlier unresolved obligations.',
    learned: 'Accountability continues beyond the first execution.',
    next: 'Translate these principles into a responsible commercial opportunity.'
  },
  {
    title: 'The Fully Governed Intelligent Building',
    image: '10',
    theme: 'PROPOSED JOINT COMMERCIAL LIVING LABORATORY',
    body: 'The next generation of intelligent buildings could unite building intelligence, independent execution governance and demonstrable physical performance. Syntezia and TA-14 could explore bounded customer pilots, complementary commercial services and independently examinable outcomes. The objective is to generate revenue together by serving customers.',
    learned: 'Commercial value should be grounded in accountable customer outcomes.',
    next: 'Define a mutually approved customer opportunity and funded pilot scope.'
  }
];

export default function SynteziaShowroom() {
  const [active, setActive] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [supported, setSupported] = useState(false);
  const generation = useRef(0);

  useEffect(() => {
    setSupported('speechSynthesis' in window);
    return () => {
      generation.current++;
      window.speechSynthesis?.cancel();
    };
  }, []);

  function stop() {
    generation.current++;
    window.speechSynthesis?.cancel();
    setActive(null);
    setPaused(false);
  }

  function play(index: number) {
    if (!supported) return;
    if (active === index && paused) {
      window.speechSynthesis.resume();
      setPaused(false);
      return;
    }
    const token = ++generation.current;
    window.speechSynthesis.cancel();
    const lesson = exhibits[index];
    const speech = new SpeechSynthesisUtterance(
      lesson.title + '. ' + lesson.body +
      ' What you learned. ' + lesson.learned +
      ' What comes next. ' + lesson.next
    );
    const voices = window.speechSynthesis.getVoices();
    speech.voice =
      voices.find(v => /Samantha/i.test(v.name)) ||
      voices.find(v => /Ava|Victoria|Karen/i.test(v.name)) ||
      voices.find(v => v.lang.startsWith('en')) || null;
    speech.lang = 'en-US';
    speech.rate = 0.84;
    speech.pitch = 0.98;
    speech.onend = speech.onerror = () => {
      if (generation.current === token) {
        setActive(null);
        setPaused(false);
      }
    };
    setActive(index);
    setPaused(false);
    window.speechSynthesis.speak(speech);
  }

  return (
    <main className="syntezia">
      <style>{`
        .syntezia {
          background:#081321;color:#eef2f6;
          font-family:Arial,Helvetica,sans-serif;
          min-height:100vh;
        }
        .syntezia *{box-sizing:border-box}
        .syntezia .wrap{width:min(1280px,94vw);margin:auto}
        .syntezia .nav{padding:20px 0;border-bottom:1px solid #344354}
        .syntezia .nav a{color:#dfbd80;text-decoration:none}
        .syntezia .hero{padding:65px 0 48px;text-align:center}
        .syntezia .ey{color:#dfbd80;font-size:12px;font-weight:800;letter-spacing:.18em}
        .syntezia h1,.syntezia h2,.syntezia h3{font-family:Georgia,serif}
        .syntezia h1{font-size:clamp(44px,7vw,88px);line-height:1.04;margin:20px 0}
        .syntezia h2{font-size:clamp(30px,4vw,52px);line-height:1.15}
        .syntezia h3{font-size:clamp(25px,3vw,38px)}
        .syntezia p{line-height:1.8}
        .syntezia .lead{font:22px/1.7 Georgia,serif;max-width:850px;margin:20px auto}
        .syntezia img{width:100%;height:auto;display:block;border:1px solid #415164}
        .syntezia .notice{padding:18px 24px;border-left:3px solid #dfbd80;background:#132235;font-size:14px;color:#d2dce7}
        .syntezia .jump{display:flex;gap:9px;flex-wrap:wrap;margin:30px 0}
        .syntezia .jump a{padding:11px 16px;border:1px solid #a58b61;color:#dfbd80;text-decoration:none}
        .syntezia .exhibit{padding:55px 0;border-top:1px solid #354253;scroll-margin-top:24px}
        .syntezia .caption{font-size:12px;color:#a7b7c9}
        .syntezia .audio{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:15px;padding:20px;background:#15263a;margin:20px 0}
        .syntezia .audio strong{color:#dfbd80;font-size:12px;letter-spacing:.08em}
        .syntezia .audio small{display:block;color:#b5c5d7;margin-top:7px}
        .syntezia button{padding:11px 17px;background:#dfbd80;color:#101b29;border:0;font-weight:800;cursor:pointer;margin:3px}
        .syntezia button:disabled{opacity:.5;cursor:default}
        .syntezia .body{font:20px/1.85 Georgia,serif;max-width:1080px}
        .syntezia .grid{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:26px}
        .syntezia .grid section{padding:24px;background:#132235;border-left:3px solid #dfbd80}
        .syntezia .grid b{color:#dfbd80;font-size:12px;letter-spacing:.1em}
        .syntezia .commercial{background:#101f31;padding:65px 0}
        .syntezia .steps{display:grid;grid-template-columns:repeat(3,1fr);gap:15px}
        .syntezia .steps article{padding:25px;border:1px solid #46566a}
        .syntezia .steps b{color:#dfbd80}
        .syntezia footer{padding:35px 0;color:#a7b7c9;font-size:13px;border-top:1px solid #354253}
        @media(max-width:760px){
          .syntezia .grid,.syntezia .steps{grid-template-columns:1fr}
          .syntezia .hero{padding:40px 0}
          .syntezia .exhibit{padding:35px 0}
        }
      `}</style>

      <nav className="nav">
        <div className="wrap">
          <a href="/showrooms">TA-14 EXCHANGE / SHOWROOMS</a>
        </div>
      </nav>

      <header className="hero">
        <div className="wrap">
          <p className="ey">GENEVA · PROPOSED COMMERCIAL COLLABORATION</p>
          <h1>Syntezia × TA-14</h1>
          <p className="lead">
            From intelligent recommendations to accountable building outcomes.
          </p>
          <img src={base+'10.webp'} alt="Conceptual governed intelligent building overlooking Geneva" />
          <p className="caption">Illustrative architectural concept, not an existing joint installation.</p>
          <p className="notice">
            Collaborative review edition. Proposed architecture only.
            No executed partnership agreement, validated joint integration,
            funded deployment or verified customer outcome is asserted.
          </p>
        </div>
      </header>


      <section className="commercial">
        <div className="wrap">
          <p className="ey">GENEVA · INDEPENDENT ORGANIZATIONS · SHARED OPPORTUNITY</p>
          <h2>Two organizations. Complementary capabilities.</h2>
          <p className="body">
            This showroom has been prepared by TA-14 for the
            consideration of Yves Zieba and Alessandro Bellei
            at Syntezia. It explores how complementary capabilities
            could create new commercial opportunities in the
            intelligent building sector.
          </p>
          <div className="grid">
            <section>
              <b>SYNTEZIA</b>
              <h3>Building Intelligence</h3>
              <p>
                Proposed areas of collaboration include building
                intelligence, environmental awareness,
                interoperability and operational recommendations.
                Specific capabilities and responsibilities remain
                subject to confirmation by Syntezia.
              </p>
            </section>
            <section>
              <b>TA-14 AUTHORITY GOVERNANCE INSTITUTION</b>
              <h3>Independent Execution Governance</h3>
              <p>
                Evidence examination, applicable authority,
                established standing, protected execution
                and independent consequence accountability.
              </p>
            </section>
          </div>
          <h3>A shared commercial objective.</h3>
          <p className="body">
            Our objective is to generate revenue together by
            serving customers, not to charge one another for
            becoming partners.
          </p>
          <p className="notice">
            Prepared as a complimentary collaboration proposal.
            No joint deployment, commercial agreement, endorsement
            or transfer of intellectual property is asserted.
          </p>
        </div>
      </section>

      <div className="wrap">
        <p className="ey">TEN EDUCATIONAL EXHIBITS</p>
        <h2>Intelligence. Governance. Consequence.</h2>
        <p>Explore the principles behind a proposed complementary commercial offering.</p>
        <nav className="jump" aria-label="Exhibit navigation">
          {exhibits.map((e,i) => (
            <a key={i} href={'#ex-'+(i+1)}>
              {String(i+1).padStart(2,'0')}
            </a>
          ))}
        </nav>

        {exhibits.map((e,i) => (
          <article className="exhibit" id={'ex-'+(i+1)} key={i}>
            <p className="ey">
              EXHIBIT {String(i+1).padStart(2,'0')} / 10 · {e.theme}
            </p>
            <h2>{e.title}</h2>
            <img
              src={base+e.image+'.webp'}
              alt={'Conceptual illustration: '+e.title}
              loading={i===0?'eager':'lazy'}
            />
            <p className="caption">
              Illustrative AI-generated artwork. Not evidence of an actual
              installation, manufacturer endorsement or validated joint result.
            </p>

            <div className="audio">
              <div>
                <strong>GUIDED NARRATION · EXHIBIT {i+1}</strong>
                <small>Samantha preferred; available English voice otherwise.</small>
              </div>
              <div>
                <button disabled={!supported} onClick={()=>play(i)}>
                  {active===i?(paused?'Resume':'Restart'):'Play narration'}
                </button>
                {active===i&&!paused&&(
                  <button onClick={()=>{
                    window.speechSynthesis.pause();
                    setPaused(true);
                  }}>Pause</button>
                )}
                {active===i&&<button onClick={stop}>Stop</button>}
              </div>
            </div>

            <p className="body">{e.body}</p>
            <div className="grid">
              <section>
                <b>WHAT YOU LEARNED</b>
                <p>{e.learned}</p>
              </section>
              <section>
                <b>WHAT COMES NEXT</b>
                <p>{e.next}</p>
              </section>
            </div>
          </article>
        ))}
      </div>

      <section className="commercial">
        <div className="wrap">
          <p className="ey">PROPOSED COMMERCIAL DEVELOPMENT PATHWAY</p>
          <h2>Generate revenue together by serving customers.</h2>
          <p>
            Potential markets include commercial buildings, institutional
            campuses, healthcare facilities and hospitality.
          </p>
          <div className="steps">
            {[
              ['01','Complimentary alignment','Confirm complementary capabilities and commercial interests.'],
              ['02','Customer discovery','Identify a real customer need and an appropriate opportunity.'],
              ['03','Joint proposal','Define scope, responsibilities, acceptance criteria and pricing.'],
              ['04','Funded engineering','Undertake authorized integration work under agreed commercial terms.'],
              ['05','Qualified deployment','Examine readiness, permissions and independently observable outcomes.'],
              ['06','Recurring services','Explore continuing customer value under mutually agreed terms.']
            ].map(s=>(
              <article key={s[0]}>
                <b>PHASE {s[0]}</b>
                <h3>{s[1]}</h3>
                <p>{s[2]}</p>
              </article>
            ))}
          </div>
          <h2>No admissible evidence, no admissible execution.</h2>
          <p className="notice">
            Each organization retains its independent intellectual property.
            This review edition creates no license, exclusivity, financial
            commitment or authorization to deploy. Any collaboration remains
            subject to separately documented approval and applicable terms.
          </p>
        </div>
      </section>

      <footer>
        <div className="wrap">
          SYNTEZIA × TA-14 AUTHORITY GOVERNANCE INSTITUTION
          <p>December 2026 · Proposed commercial collaboration · Review edition</p>
        </div>
      </footer>
    </main>
  );
}
