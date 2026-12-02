const worlds = [
  {href:'/worlds/authoritygate',icon:'⚖',name:'AuthorityGate™',description:'Execution & Enforcement'},
  {href:'/worlds/fully-governed-autonomy',icon:'◎',name:'Fully Governed Autonomy',description:'Capability to Permission'},
  {href:'/worlds/ai-governance',icon:'◇',name:'AI Governance',description:'Governed Interoperability'},
  {href:'/worlds/intelligent-buildings',icon:'▥',name:'Intelligent Buildings',description:'Governed Automation'},
  {href:'/worlds/environmental-atmospheric',icon:'♧',name:'Environmental & Atmospheric',description:'Measurement to Intervention'},
  {href:'/worlds/academy-hvac',icon:'⚙',name:'TA-14 Academy HVAC',description:'Evidence & Commissioning'},
  {href:'/worlds/global-engagement',icon:'◉',name:'Global Engagement',description:'Standards & Partnerships'}
];

export default function HomePage() {
  return <main className="ta14-front" aria-labelledby="institution-heading">
    <h1 id="institution-heading" className="ta14-screenreader">TA-14 Authority Governance Institution — Does this consequence have the right to become reality?</h1>
    <div className="ta14-front__scene" role="img" aria-label="TA-14 Authority Governance Institution futuristic headquarters with Earth, an AI robot, polished steel architecture, and the governing question: Does this consequence have the right to become reality?"/>
    <div className="ta14-front__actions">
      <p className="ta14-front__overline">EXPLORE THE SEVEN WORLDS OF TA-14</p>
      <nav aria-label="TA-14 flagship destinations" className="ta14-front__doors">
        {worlds.map(world=><a key={world.href} href={world.href} className="ta14-front__door">
          <span className="ta14-front__door-icon" aria-hidden="true">{world.icon}</span>
          <strong>{world.name}</strong>
          <small>{world.description}</small>
        </a>)}
      </nav>
    </div>
    <style>{`
      html:has(.ta14-front), body:has(.ta14-front){margin:0}
      body:has(.ta14-front) .ta14-front{position:fixed;inset:0;z-index:2147483000}
      .ta14-front{background:#061320;color:#fff;overflow:auto;isolation:isolate}
      .ta14-screenreader{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap}
      .ta14-front__scene{position:absolute;inset:0;z-index:-2;background:#061320 url('/TA-14%20Authority%20Governance%20Lobby.png') center center/cover no-repeat}
      .ta14-front:after{content:'';pointer-events:none;position:absolute;inset:0;z-index:-1;background:linear-gradient(to bottom,transparent 50%,rgba(1,10,20,.14) 70%,rgba(1,10,20,.75) 100%)}
      .ta14-front__actions{position:relative;min-height:100svh;box-sizing:border-box;display:flex;flex-direction:column;justify-content:flex-end;padding:20px clamp(15px,3vw,55px) clamp(18px,3vh,36px)}
      .ta14-front__overline{color:#ffe1a1;text-align:center;font-size:clamp(10px,1.1vw,14px);font-weight:700;letter-spacing:.18em;margin:0 0 12px;text-shadow:0 2px 8px #000}
      .ta14-front__doors{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:clamp(6px,.7vw,12px);width:100%;max-width:1800px;margin:0 auto}
      .ta14-front__door{box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:6px;min-height:clamp(92px,13vh,144px);padding:12px 7px;background:linear-gradient(155deg,rgba(13,40,57,.94),rgba(2,13,26,.93));border:1px solid #e8bd68;border-radius:8px;box-shadow:0 0 12px rgba(244,180,69,.27);color:#fce7b8;text-align:center;text-decoration:none;backdrop-filter:blur(5px);transition:transform .2s,background .2s}
      .ta14-front__door:nth-child(1){background:linear-gradient(180deg,rgba(2,13,26,.03) 0%,rgba(2,13,26,.32) 45%,rgba(2,13,26,.94) 100%),url('/TA-14%20AuthorityGate_%20Neon%20Portal%20Lobby.png') center 42%/cover no-repeat;text-shadow:0 2px 7px #000;}
      .ta14-front__door:nth-child(2){background:linear-gradient(180deg,rgba(2,13,26,.03) 0%,rgba(2,13,26,.32) 45%,rgba(2,13,26,.94) 100%),url('/Futuristic%20Governed%20Autonomy%20Architecture%20(1).png') center 42%/cover no-repeat;text-shadow:0 2px 7px #000;}
      .ta14-front__door:nth-child(3){background:linear-gradient(180deg,rgba(2,13,26,.03) 0%,rgba(2,13,26,.32) 45%,rgba(2,13,26,.94) 100%),url('/AI%20Governance%20Interoperability%20Hub.png') center 42%/cover no-repeat;text-shadow:0 2px 7px #000;}
      .ta14-front__door:nth-child(4){background:linear-gradient(180deg,rgba(2,13,26,.03) 0%,rgba(2,13,26,.32) 45%,rgba(2,13,26,.94) 100%),url('/Governed%20Automation_%20Intelligent%20Buildings.png') center 42%/cover no-repeat;text-shadow:0 2px 7px #000;}
      .ta14-front__door:nth-child(5){background:linear-gradient(180deg,rgba(2,13,26,.03) 0%,rgba(2,13,26,.32) 45%,rgba(2,13,26,.94) 100%),url('/Environmental%20Atmospheric%20Monitoring%20Landscape.png') center 42%/cover no-repeat;text-shadow:0 2px 7px #000;}
      .ta14-front__door:nth-child(6){background:linear-gradient(180deg,rgba(2,13,26,.03) 0%,rgba(2,13,26,.32) 45%,rgba(2,13,26,.94) 100%),url('/TA-14%20Academy%20HVAC%20Control%20Room.png') center 42%/cover no-repeat;text-shadow:0 2px 7px #000;}
      .ta14-front__door:nth-child(7){background:linear-gradient(180deg,rgba(2,13,26,.03) 0%,rgba(2,13,26,.32) 45%,rgba(2,13,26,.94) 100%),url('/Global%20Engagement%20Control%20Room.png') center 42%/cover no-repeat;text-shadow:0 2px 7px #000;}
      .ta14-front__door:hover,.ta14-front__door:focus-visible{transform:translateY(-5px);filter:brightness(1.2);outline:2px solid #ffe4aa;outline-offset:2px}
      .ta14-front__door-icon{font-size:clamp(17px,2vw,27px);line-height:1}
      .ta14-front__door strong{font-size:clamp(11px,1.05vw,15px);line-height:1.2}
      .ta14-front__door small{font-size:clamp(9px,.8vw,12px);color:#dce7ee;line-height:1.25}
      @media (max-width:1000px){
        body:has(.ta14-front) .ta14-front{position:relative;min-height:100svh}
        .ta14-front__scene{background-size:100% auto;background-position:center top;background-color:#061320}
        .ta14-front__actions{min-height:100svh;padding-top:min(60vw,520px)}
        .ta14-front__doors{grid-template-columns:repeat(3,minmax(0,1fr))}
        .ta14-front__door{min-height:100px}
      }
      @media (max-width:600px){
        .ta14-front__actions{padding-top:55vw;justify-content:flex-start}
        .ta14-front__doors{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
        .ta14-front__door{min-height:98px}
      }
      @media (prefers-reduced-motion:reduce){.ta14-front__door{transition:none}}
    `}</style>
  </main>;
}
