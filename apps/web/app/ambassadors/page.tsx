import Link from "next/link";

export const metadata = {
  title: "International Ambassador Hall | TA-14",
  description: "Meet the international ambassadors of the TA-14 Authority Governance Institution."
};

const ambassadors = [
  {
    flag: "🇮🇳",
    country: "INDIA",
    name: "Rajneesh Sheth",
    organization: "VEORA Labs",
    href: "/showrooms/rajneesh-sheth"
  },
  {
    flag: "🇺🇸",
    country: "UNITED STATES · MICHIGAN",
    name: "Sandrea West",
    organization: "The Infinite Knowledge Group",
    href: "/showrooms/sandy-clarity"
  },
  {
    flag: "🇫🇷",
    country: "FRANCE",
    name: "Bruno Tudal",
    organization: "Environmental Health & Indoor Air Quality",
    href: "/showrooms/bruno-tudal"
  },
  {
    flag: "🇵🇬",
    country: "PAPUA NEW GUINEA",
    name: "Budo Magaru-Ilaitia",
    organization: "Crusaders Air Solution",
    href: "/showrooms/ta14-budo"
  }
];

export default function AmbassadorHall() {
  return (
    <main style={{
      background: "#050c18",
      color: "#edf1f8",
      minHeight: "100vh",
      fontFamily: "Arial, sans-serif"
    }}>
      <header style={{
        padding: "20px 4%",
        letterSpacing: "2px",
        fontSize: "12px"
      }}>
        <Link href="/" style={{color:"#e4c17b"}}>
          TA-14 EXCHANGE
        </Link>
      </header>


<section className="ambassador-entrance">
  <img
    src="/ambassadors/hall.jpg"
    alt="TA-14 International Ambassador Hall"
    className="hall-artwork"
  />

  <nav className="hall-doors"
       aria-label="Ambassador showrooms">
    {ambassadors.map(a => (
      <Link
        key={a.name}
        href={a.href}
        className="hall-door"
      >
        <span className="door-flag">{a.flag}</span>
        <span className="door-country">{a.country}</span>
        <strong>{a.name}</strong>
        <span className="door-enter">ENTER SHOWROOM</span>
      </Link>
    ))}
  </nav>
</section>

<style>{`
  .ambassador-entrance {
    position: relative;
    background: #050c18;
    height: calc(100svh - 65px);
    min-height: 360px;
  }

  .hall-artwork {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .hall-doors {
    position: absolute;
    bottom: 3%;
    left: 50%;
    transform: translateX(-50%);
    width: min(94%, 1120px);
    display: grid;
    grid-template-columns: repeat(4, minmax(0,1fr));
    gap: 12px;
  }

  .hall-door {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 14px 8px;
    text-align: center;
    background: rgba(5,12,24,.94);
    border: 1px solid #d4af69;
    color: #f4d698;
    text-decoration: none;
  }

  .hall-door:hover,
  .hall-door:focus-visible {
    background: #233148;
    border-color: #fff0c4;
  }

  .door-flag {
    font-size: 28px;
  }

  .door-country {
    font-size: 10px;
    letter-spacing: 1px;
  }

  .hall-door strong {
    font-size: clamp(13px,1.4vw,19px);
  }

  .door-enter {
    font-size: 10px;
    letter-spacing: 1px;
  }

  @media (max-width: 700px) {
    .ambassador-entrance {
      height: auto;
      min-height: 0;
    }

    .hall-artwork {
      height: auto;
    }

    .hall-doors {
      position: relative;
      bottom: auto;
      left: auto;
      transform: none;
      width: 94%;
      margin: -16px auto 0;
      grid-template-columns: repeat(2,minmax(0,1fr));
      gap: 8px;
    }

    .hall-door {
      padding: 10px 5px;
    }
  }
`}</style>


      <section id="ambassadors" style={{
        maxWidth:"1300px",
        margin:"auto",
        padding:"45px 5%"
      }}>
        <h1 style={{
          color:"#f4d698",
          textAlign:"center",
          fontSize:"clamp(28px,4vw,48px)"
        }}>
          INTERNATIONAL AMBASSADORS
        </h1>

        <p style={{
          textAlign:"center",
          maxWidth:"800px",
          margin:"20px auto 40px",
          lineHeight:1.8
        }}>
          Independent professionals contributing
          their experience, leadership and perspectives
          to an international vision of accountable
          intelligence, environmental integrity and
          responsible governance.
        </p>

        <div style={{
          display:"grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(min(100%,260px),1fr))",
          gap:"18px"
        }}>
          {ambassadors.map(a => (
            <Link key={a.name} href={a.href} style={{
              display:"flex",
              flexDirection:"column",
              justifyContent:"space-between",
              minHeight:"230px",
              padding:"24px",
              background:"#0b1524",
              border:"1px solid #94784b",
              color:"#edf1f8",
              textDecoration:"none"
            }}>
              <div>
                <div style={{fontSize:"38px"}}>
                  {a.flag}
                </div>
                <p style={{
                  color:"#d4af69",
                  fontSize:"11px",
                  letterSpacing:"2px"
                }}>
                  {a.country}
                </p>
                <h2 style={{color:"#f4d698"}}>
                  {a.name}
                </h2>
                <p>{a.organization}</p>
              </div>
              <div style={{
                color:"#d4af69",
                marginTop:"24px",
                fontSize:"12px",
                letterSpacing:"1px"
              }}>
                ENTER SHOWROOM →
              </div>
            </Link>
          ))}
        </div>

        <footer style={{
          marginTop:"40px",
          color:"#aeb8c7",
          fontSize:"13px",
          lineHeight:1.7
        }}>
          Ambassador appointments are honorary.
          They do not independently confer contractual,
          financial or licensing authority.
          Flags within the entrance artwork symbolize
          an international vision, not additional
          confirmed appointments or government endorsements.
        </footer>
      </section>
    </main>
  );
}
