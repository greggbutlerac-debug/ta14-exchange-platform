import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'TA-14 Authority Governance Institution',
  description: 'Governing the transition from intelligence to consequence.',
};

const doors = [
  {
    title: 'AI Governance & Fully Governed Systems',
    href: '/institution/ai-and-governed-systems',
    image: 'AI Governance Interoperability Hub.png',
  },
  {
    title: 'Environmental & Human Integrity',
    href: '/institution/environmental-human-integrity',
    image: 'Environmental Atmospheric Monitoring Landscape.png',
  },
  {
    title: 'Research, Standards & Education',
    href: '/institution/research-standards-education',
    image: 'TA-14 Academy HVAC Control Room.png',
  },
  {
    title: 'Commercial & Global Engagement',
    href: '/institution/commercial-global-engagement',
    image: 'Global Engagement Control Room.png',
  },
];

export default function Home() {
  return (
    <main className="ta14-entrance-v2">
      <h1 className="sr-title">
        TA-14 Authority Governance Institution
      </h1>

      <nav className="utility" aria-label="Institutional navigation">
        <Link href="/foundation">About TA-14</Link>
        <Link href="/showrooms">Showroom Library</Link>
        <Link href="/publications">TA-14 Perspectives</Link>
        <Link href="/ambassadors">International Ambassador Hall</Link>
        <Link href="/connect">Contact</Link>
      </nav>

      <div className="entrance-bottom">
        <Link
          className="institute"
          href="/showrooms/fully-governed-autonomy-institute"
        >
          <strong>Fully Governed Autonomy Institute</strong>
          <span>
            Governing the transition from intelligence to consequence.
          </span>
        </Link>

        <nav className="doors" aria-label="Explore the institution">
          {doors.map((door) => (
            <Link
              key={door.href}
              href={door.href}
              className="door"
              style={{
                backgroundImage:
                  `url("/${encodeURIComponent(door.image)}")`,
              }}
            >
              <span>{door.title}</span>
            </Link>
          ))}
        </nav>
      </div>

      <style>{`
        .ta14-entrance-v2 {
          position: fixed;
          inset: 0;
          z-index: 2147483000;
          overflow: auto;
          min-height: 100svh;
          display: flex;
          flex-direction: column;
          padding: 24px;
          color: white;
          background: #061320
            url('/TA-14%20Authority%20Governance%20Entrance.png')
            center center / cover no-repeat;
        }
        .sr-title {
          position: absolute;
          width: 1px;
          height: 1px;
          overflow: hidden;
          clip-path: inset(50%);
        }
        .utility {
          display: flex;
          justify-content: flex-end;
          flex-wrap: wrap;
          gap: 10px;
        }
        .utility a {
          color: #f5dfb5;
          background: #061320c9;
          border: 1px solid #a98b55;
          border-radius: 5px;
          padding: 8px 13px;
          text-decoration: none;
          font-size: 13px;
        }
        .entrance-bottom {
          margin-top: auto;
          padding-top: 35vh;
        }
        .institute {
          display: flex;
          flex-direction: column;
          gap: 5px;
          width: fit-content;
          max-width: 100%;
          margin: 0 auto 18px;
          padding: 12px 24px;
          border: 1px solid #bda16b;
          border-radius: 8px;
          background: #061320d9;
          color: #f2d49a;
          text-align: center;
          text-decoration: none;
        }
        .institute strong {
          font-size: clamp(17px, 2vw, 23px);
        }
        .institute span {
          color: #e2e8ee;
          font-size: 13px;
        }
        .doors {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
        }
        .door {
          min-height: 150px;
          height: 18vh;
          display: flex;
          align-items: flex-end;
          overflow: hidden;
          border: 1px solid #bda16b;
          border-radius: 9px;
          background-size: cover;
          background-position: center;
          color: white;
          text-decoration: none;
          transition: transform .2s, border-color .2s;
        }
        .door span {
          display: block;
          width: 100%;
          padding: 25px 12px 13px;
          background: linear-gradient(transparent, #03101af5 45%);
          text-align: center;
          font-size: clamp(14px, 1.3vw, 18px);
          font-weight: 600;
        }
        .door:hover {
          transform: translateY(-4px);
          border-color: #ffe0a0;
        }
        .ta14-entrance-v2 a:focus-visible {
          outline: 3px solid #ffe0a0;
          outline-offset: 3px;
        }
        @media(max-width: 800px) {
          .ta14-entrance-v2 {
            padding: 14px;
            background-size: auto 65%;
            background-position: center top;
          }
          .doors {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px;
          }
          .door {
            min-height: 115px;
            height: 16vh;
          }
          .entrance-bottom {
            padding-top: 38vh;
          }
        }
      `}</style>
    </main>
  );
}
