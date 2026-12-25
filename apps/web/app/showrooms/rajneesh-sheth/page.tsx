"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { career } from "./career";
import { details } from "./details";

const base = "/ambassadors/india";

const exhibits = [
  {
    title: "Gateway to India",
    narration: "Welcome to the TA-14 Ambassador of India showroom, honoring Rajneesh Sheth, Co-Founder of VEORA Labs. This exhibition explores enterprise intelligence, delegated authority, accountable innovation and the proposed collaboration between VEORA Labs and TA-14."
  },
  {
    title: "Meet the Ambassador",
    narration: "Rajneesh Sheth is an enterprise AI architect and fractional CIO and CTO with more than thirty years of international technology leadership. His work addresses a defining leadership question: how much authority should organizations delegate to artificial intelligence, and how should they remain in control?"
  },
  {
    title: "Three Decades of Leadership",
    narration: "Beginning his technology career in 1993, Rajneesh has developed experience across enterprise technology, financial services, manufacturing, automotive, life sciences, logistics and retail. His work brings executive leadership and technology architecture together."
  },
  {
    title: "Excellence in Technology",
    narration: "Rajneesh received the 2020 CxO Tech Excellence Award. This exhibit recognizes his professional achievement and continuing commitment to responsible technology leadership."
  },
  {
    title: "VEORA Labs",
    narration: "Founded in 2026, VEORA Labs helps growing businesses develop enterprise-scale technology capabilities. Its integrated suite brings together AI Employees, ROLE, GUARDIAN and STEWARD. Its guiding principles include accountability, governance, value and independence."
  },
  {
    title: "The AI Employee",
    narration: "VEORA Labs designs AI Employees around defined business responsibilities, human approval and named accountability. Applications include professional content preparation, market research, personalized outreach and custom organizational workflows."
  },
  {
    title: "ROLE",
    narration: "ROLE is the VEORA Labs AI Employee maturity framework. Its four levels are Responsibility, Ownership, Leverage and Enterprise Accountability. Increasing responsibility must be accompanied by appropriate oversight."
  },
  {
    title: "GUARDIAN",
    narration: "GUARDIAN is the VEORA Labs enterprise AI governance framework. Its eight disciplines are Governance, User Identity, Authority, Rules, Decision, Implementation, Audit and Navigation. It is designed to support alignment with recognized AI governance frameworks."
  },
  {
    title: "ANCHOR",
    narration: "ANCHOR introduces the importance of data governance and integrity. Reliable intelligence depends on the quality, provenance, consistency and accountability of the information supporting it. This artwork illustrates those principles."
  },
  {
    title: "The Future of Governed Intelligence",
    narration: "VEORA Labs and TA-14 are exploring a complementary commercial offering. Enterprise AI governance and independent execution governance address different responsibilities. Their proposed integration seeks to connect intelligent recommendations with independently governed consequential action."
  },
  {
    title: "Authority Before Execution",
    narration: "The ability to act is not the authority to act. TA-14 separates intelligence from execution authority. Admissible execution requires admissible evidence, applicable authority and established standing."
  },
  {
    title: "From Intelligence to Admissible Action",
    narration: "In the proposed integration, enterprise intelligence produces a recommendation or execution proposal. TA-14 AuthorityGate independently evaluates admissibility and determines Allow, Hold, Deny or Escalate. Only Allow permits execution within its authorized scope. No admissible evidence, no admissible execution."
  },
  {
    title: "Governed Industrial Intelligence",
    narration: "Potential applications include manufacturing, intelligent buildings and infrastructure. Independent execution governance could provide a boundary between intelligent recommendations and consequential physical actions. These are proposed applications, not representations of deployed joint systems."
  },
  {
    title: "India's Enterprise Opportunity",
    narration: "India presents opportunities to explore governed enterprise intelligence across manufacturing, financial services, logistics, life sciences and intelligent buildings. These sectors represent potential markets rather than claims of existing joint customers."
  },
  {
    title: "Building the Future Together",
    narration: "VEORA Labs and TA-14 bring distinct architectures and a shared interest in accountable innovation. The proposed collaboration will require defined interfaces, acceptance criteria and demonstrated results before integrated capabilities are represented as commercially validated."
  }
];

export default function RajneeshShowroom() {

  const [speaking, setSpeaking] =
    useState<number | null>(null);

  function narrate(index: number) {
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    if (speaking === index) {
      setSpeaking(null);
      return;
    }

    const speech = new SpeechSynthesisUtterance(
      exhibits[index].narration
    );

    speech.lang = "en-US";
    speech.rate = 0.88;

    const voice = window.speechSynthesis
      .getVoices()
      .find(v => v.name.includes("Samantha"));

    if (voice) speech.voice = voice;

    speech.onend = () =>
      setSpeaking(current =>
        current === index ? null : current);

    speech.onerror = speech.onend;

    setSpeaking(index);
    window.speechSynthesis.speak(speech);
  }

  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return (
    <main className="india">
      <header>
        <Link href="/ambassadors">
          INTERNATIONAL AMBASSADOR HALL
        </Link>
        <span>INDIA / VEORA LABS</span>
      </header>


{exhibits.map((exhibit, index) => (
  <article
    key={index}
    className="continuous-exhibit"
    id={`exhibit-${index}`}
  >
    <section className="artwork">
      <img
        className="exhibit"
        src={`${base}/exhibit-${String(index).padStart(2,"0")}.jpg`}
        alt={`Exhibit ${index}: ${exhibit.title}`}
        width={1248}
        height={832}
        loading={index === 0 ? "eager" : "lazy"}
      />


        {index === 1 && (
          <img
            className="framed-portrait"
            src={`${base}/portrait.jpg`}
            alt="Rajneesh Sheth, official professional portrait"
          />
        )}

        <div className="controls">
        <button
          onClick={() => narrate(index)}
          aria-pressed={speaking === index}
        >
          {speaking === index
            ? "Stop narration"
            : "Listen to exhibit narration"}
        </button>
      </div>
    </section>

    <section className="description">
      <div className="eyebrow">
        EXHIBIT {String(index).padStart(2,"0")}
      </div>

      <h2 className="exhibit-title">{exhibit.title}</h2>

      {index === 1 && (
        <div className="profile">

          <div>
            <h2>Rajneesh Sheth</h2>
            <p>TA-14 Ambassador of India</p>
            <p>Co-Founder, VEORA Labs</p>
            <p>Enterprise AI Architect</p>
          </div>
        </div>
      )}

      <p>{exhibit.narration}</p>

      {details[index] && (
        <div className="exhibit-details">
          {details[index].map(([heading, body]) => (
            <section className="detail-entry" key={heading}>
              <h3>{heading}</h3>
              <p>{body}</p>
            </section>
          ))}
        </div>
      )}


      {index === 2 && (
        <section className="career-timeline">
          <div className="eyebrow">
            PROFESSIONAL HISTORY
          </div>
          <h2>A Career Built Over Three Decades</h2>

          {career.map(([date, company, role]) => (
            <div className="career-entry" key={date}>
              <div className="career-date">{date}</div>
              <h3>{company}</h3>
              <p>{role}</p>
            </div>
          ))}

          <small>
            Career history based on Rajneesh Sheth's
            supplied professional profile.
          </small>
        </section>
      )}

      {index === 14 && (
        <div className="links">
          <a href="https://www.veoralabs.com">
            Explore VEORA Labs
          </a>
          <a href="https://www.linkedin.com/in/rajneeshsheth">
            Connect with Rajneesh
          </a>
          <a href="mailto:info@veoralabs.com">
            Commercial inquiries
          </a>
        </div>
      )}
    </section>
  </article>
))}

<footer>
        <p>
          Honorary ambassadorship does not confer
          contractual, financial or licensing authority.
          Proposed integrations remain subject to
          examination and commercial agreement.
          Exhibition artwork is illustrative.
        </p>
        <Link href="/ambassadors">
          Return to Ambassador Hall
        </Link>
      </footer>

      <style jsx>{`
        .framed-portrait {
          position: absolute;
          left: 20%;
          top: 14.4%;
          width: 23%;
          height: 50.4%;
          object-fit: cover;
          object-position: center;
          clip-path: polygon(
            0% 0%,
            100% 12%,
            100% 96%,
            0% 100%
          );
          z-index: 1;
        }

        .controls {
          z-index: 2;
        }

        .exhibit-details {
          margin: 36px 0 24px;
          border-top: 1px solid #92764a;
        }

        .detail-entry {
          padding: 24px 0;
          border-bottom: 1px solid #28374a;
        }

        .detail-entry h3 {
          color: #e4c17b;
          font-size: clamp(19px, 2vw, 24px);
          margin: 0 0 12px;
        }

        .detail-entry p {
          color: #d4deeb;
          font-size: 17px;
          line-height: 1.85;
          margin: 0;
        }

        .continuous-exhibit .description {
          padding-top: 45px;
          padding-bottom: 65px;
        }

        .exhibit-title {
          color: #f4d698;
          font-size: clamp(28px, 4vw, 48px);
          margin: 18px 0 24px;
        }

        .career-timeline {
          margin: 50px 0;
          padding: 30px 0;
          border-top: 1px solid #b7985b;
        }

        .career-timeline h2 {
          color: #f4d698;
          font-size: clamp(25px, 3vw, 38px);
          margin: 20px 0 35px;
        }

        .career-entry {
          border-left: 2px solid #b7985b;
          padding: 18px 25px 28px;
          margin-left: 10px;
          border-bottom: 1px solid #28374a;
        }

        .career-date {
          color: #d4af69;
          font-size: 14px;
          letter-spacing: 1px;
          font-weight: bold;
        }

        .career-entry h3 {
          color: #f4d698;
          font-size: 22px;
          margin: 12px 0 5px;
        }

        .career-entry p {
          color: #d4deeb;
          margin: 0;
        }

        .career-timeline small {
          display: block;
          margin-top: 25px;
          color: #aeb8c7;
        }

        .india {
          background: #050c18;
          color: #edf1f8;
          min-height: 100vh;
          font-family: Arial, sans-serif;
        }
        header {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          padding: 20px 4%;
          color: #e4c17b;
          font-size: 12px;
          letter-spacing: 2px;
        }

        .continuous-exhibit {
          border-bottom: 1px solid #403a30;
        }

        .artwork {

          position: relative;
          width: 100%;
        }
        .exhibit {
          display: block;
          width: 100%;
          height: auto;
        }
        .controls {
          position: absolute;
          bottom: 14px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          background: rgba(4,10,20,.92);
          padding: 8px;
          border: 1px solid #b7985b;
          border-radius: 8px;
          white-space: nowrap;
        }
        button {
          cursor: pointer;
          color: #f4d698;
          background: #101b2c;
          border: 1px solid #92764a;
          padding: 12px 16px;
          border-radius: 4px;
        }
        button:disabled {
          opacity: .35;
          cursor: default;
        }
        .chapters {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 7px;
          padding: 20px;
        }
        .selected {
          background: #d4af69;
          color: #07101c;
        }
        .description {
          max-width: 1050px;
          margin: auto;
          padding: 30px 6% 45px;
        }
        .eyebrow {
          color: #d4af69;
          letter-spacing: 3px;
          font-size: 12px;
        }
        .exhibit-title {
          color: #f4d698;
          font-size: clamp(28px, 4vw, 52px);
          margin: 16px 0;
        }
        p {
          line-height: 1.8;
          font-size: 17px;
        }
        .profile {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 28px;
          margin: 30px 0;
        }
        .profile img {
          width: min(260px, 100%);
          height: auto;
          border: 2px solid #d4af69;
        }
        .links {
          display: flex;
          flex-wrap: wrap;
          gap: 20px;
          margin-top: 30px;
        }
        a {
          color: #f4d698;
        }
        footer {
          border-top: 1px solid #403a30;
          padding: 25px 6%;
          color: #aeb8c7;
        }
        footer p {
          font-size: 13px;
        }
        @media (max-width: 600px) {
          .controls {
            bottom: 5px;
            gap: 5px;
            padding: 5px;
            font-size: 11px;
          }
          .controls button {
            padding: 10px 8px;
            font-size: 11px;
          }
          .chapters button {
            padding: 10px 12px;
          }
          header {
            letter-spacing: 1px;
          }
        }
      `}</style>
    </main>
  );
}
