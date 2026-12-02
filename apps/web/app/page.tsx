export default function HomePage() {
  return (
    <>
      <section className="golden-portal" aria-labelledby="portal-title">
        <div className="portal-content">
          <p className="portal-languages">Authority · Autoridad · Autorité · 权限 · صلاحية · Авторитет · 権限 · Autoridade</p>
          <p className="portal-brand">TA-14 <small>AUTHORITY GOVERNANCE INSTITUTION</small></p>
          <h1 id="portal-title">The future is not simply intelligent.<br/>It must be governed.</h1>
          <div className="portal-pillars"><span>Admissible Evidence</span><span>Applicable Authority</span><span>Established Standing</span></div>
          <p className="portal-motto">THE AUTHORITY BETWEEN DECISION AND CONSEQUENCE</p>
          <a className="portal-enter" href="/showrooms">ENTER TA-14 →</a>
          <nav className="portal-destinations" aria-label="TA-14 flagship destinations">
            {[
              ['/worlds/authoritygate','⚖','AuthorityGate™','Execution & Enforcement'],
              ['/showrooms/fully-governed-autonomy-institute','◎','Fully Governed Autonomy','From Capability to the Right to Act'],
              ['/ai-governance','◇','AI Governance & Interoperability','Registry · Artifacts · Demonstrations'],
              ['/built-environment','▥','Intelligent Buildings','Governed Performance & Accountability'],
              ['/showrooms/environmental-atmospheric','♧','Environmental & Atmospheric','From Measurement to Justified Intervention'],
              ['/academy/hvac','⚙','TA-14 Academy HVAC','Evidence · Performance · Commissioning · Governance'],
              ['/global-institutional-engagement','◉','Global Engagement','Standards, Partnerships & Institutional Adoption']
            ].map(([href,icon,title,description])=><a key={href} href={href} className="portal-world-tile"><span aria-hidden="true">{icon}</span><strong>{title}</strong><small>{description}</small></a>)}
          </nav>
        </div>
        <div className="portal-side portal-left" aria-hidden="true">⚖<br/>♧<br/>✚<br/>⚙<br/>▥</div>
        <div className="portal-side portal-right" aria-hidden="true">◎<br/>✚<br/>＄<br/>⚙<br/>♙</div>
      </section>
      <style>{`
        html:has(.golden-portal),body:has(.golden-portal){overflow:hidden;margin:0} body:has(.golden-portal) .golden-portal{position:fixed;inset:0;z-index:2147483000;width:100%;overflow:auto} 
        .golden-portal{position:relative;isolation:isolate;overflow:hidden;height:100svh;box-sizing:border-box;display:flex;align-items:center;justify-content:center;background:#071525 url('/Golden%20Portal%20Over%20a%20Futuristic%20Earth%20City.png') center center/cover no-repeat;color:#fff;text-align:center;padding:20px 7%}
        .golden-portal:before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(0,9,23,.12),rgba(0,9,23,.05) 45%,rgba(0,9,23,.40))}
        .portal-content{position:relative;width:100%;max-width:1450px;z-index:1;text-shadow:0 2px 12px #000}
        .portal-languages{color:#f9dda0;font-size:clamp(10px,1.3vw,17px);letter-spacing:.09em}
        .portal-brand{font-size:clamp(42px,7vw,96px);font-weight:800;letter-spacing:.12em;color:#ffe6a3;margin:8px 0}
        .portal-brand small{display:block;font-size:clamp(10px,1.2vw,16px);letter-spacing:.18em}
        .golden-portal h1{font:700 clamp(26px,4vw,56px)/1.15 Georgia,serif;margin:12px 0;color:white}
        .portal-pillars{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;color:#ffe4a0;font-weight:700}
        .portal-pillars span{border:1px solid #b99a5c;background:#061525b8;padding:10px 18px;border-radius:5px}
        .portal-motto{font-size:clamp(10px,1.2vw,15px);letter-spacing:.15em;margin:24px 0;color:#ffe6a3}
        .portal-enter{display:inline-block;padding:15px 40px;border:1px solid #ffe4a0;border-radius:6px;background:#efd18b;color:#081321!important;text-shadow:none;font-weight:900;letter-spacing:.12em;text-decoration:none}
        .portal-destinations{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:10px;margin-top:24px}
        .portal-destinations a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:100px;padding:12px 8px;border:1px solid #b99a5c;border-radius:8px;background:rgba(4,19,36,.65);color:#fff;text-decoration:none;transition:background .2s,transform .2s}
.portal-destinations a.portal-world-tile{background:linear-gradient(180deg,rgba(0,14,34,.03),rgba(0,14,34,.88)),url("/Golden%20Futuristic%20Waterfall%20Metropolis.png") center 42%/cover no-repeat;border-color:#ffdc83;min-height:clamp(110px,19vh,190px);justify-content:flex-end}
.portal-destinations a:nth-child(2){background-image:linear-gradient(transparent,#061525ed),url("/Futuristic%20Portal%20Overlooking%20a%20Golden%20Utopia.png")}
.portal-destinations a:nth-child(3){background-image:linear-gradient(transparent,#061525ed),url("/Futuristic%20Earth%20Observation%20Plaza.png")}
.portal-destinations a:nth-child(4){background-image:linear-gradient(transparent,#061525ed),url("/Golden%20Portal%20Over%20a%20Futuristic%20Earth%20City.png")}
.portal-destinations a:nth-child(5){background-image:linear-gradient(transparent,#061525ed),url("/Futuristic%20Eco-City%20Waterfall%20Sanctuary.png")}
.portal-destinations a:nth-child(6){background-image:linear-gradient(transparent,#061525ed),url("/Futuristic%20Earth%20Observation%20Plaza.png")}
.portal-destinations a:nth-child(7){background-image:linear-gradient(transparent,#061525ed),url("/Futuristic%20Earth%20Observatory%20at%20Golden%20Hour.png")}
        .portal-destinations a:hover,.portal-destinations a:focus-visible{filter:brightness(1.15);transform:translateY(-3px);outline:2px solid #ffe4a0}
        .portal-destinations a span{font-size:28px;color:#f9dda0}.portal-destinations strong{font-size:15px;color:#ffe4a0}.portal-destinations small{font-size:12px;line-height:1.4;color:#e0e9f3}
        .portal-side{position:absolute;top:22%;font-size:clamp(20px,3vw,38px);line-height:2.1;color:#f9dda0;text-shadow:0 0 16px #e3b65d}.portal-left{left:2%}.portal-right{right:2%}
        @media(prefers-reduced-motion:reduce){.portal-destinations a{transition:none}}
        @media(max-width:1000px){.portal-destinations{grid-template-columns:repeat(3,minmax(0,1fr))}.portal-side{display:none}}
        @media(max-width:600px){.golden-portal{align-items:flex-start;padding:20px 14px;background-position:center}.portal-destinations{grid-template-columns:repeat(2,minmax(0,1fr));margin-top:28px}.portal-pillars{gap:6px}.portal-pillars span{font-size:12px;padding:7px}.portal-destinations a{min-height:125px}}
      `}</style>
    </>
  );
}
