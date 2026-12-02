import Link from 'next/link';
import './authoritygate-world.css';

const scenes = [
  {
    image: '/Golden%20Futuristic%20Waterfall%20Metropolis.png',
    alt: 'Golden Citadel of Authority rising above rivers, bridges and cascading waterfalls',
    name: 'THE CITADEL',
    title: 'Capability is not permission.',
    description: 'Enter the world where consequential action must establish its right to occur.',
  },
  {
    image: '/Futuristic%20Earth%20Observation%20Plaza.png',
    alt: 'Futuristic global observation plaza beside a river, waterfall and engineering facilities',
    name: 'THE OBSERVATORY',
    title: 'Evidence. Authority. Standing.',
    description: 'Every attempted consequence meets a live boundary: ALLOW, HOLD, DENY or ESCALATE.',
  },
  {
    image: '/Futuristic%20Eco-City%20Waterfall%20Sanctuary.png',
    alt: 'The living foundation of a futuristic eco-city with clean infrastructure and natural landscapes',
    name: 'THE FOUNDATION',
    title: 'Governance continues after execution.',
    description: 'The observable outcome, adverse effects and changed conditions become the next record.',
  },
];

const rooms = [["Software Introduction","What AuthorityGate enforces","A proposed action is not permission. AuthorityGate is designed to enforce an independent execution boundary before a consequence-bearing command is released.","/execution-authority-boundary-architecture"],["Architecture Chamber","Protected execution","Separate the proposing system, authority determination and destination enforcement. Examine evidence, authority and standing at the boundary.","/execution-authority-infrastructure"],["Demonstration Laboratory","Explore decision dispositions","Explore ALLOW, HOLD, DENY and ESCALATE through the existing governance playground. Educational simulation is not a live software qualification.","/ai-governance/playground"],["Adversarial Laboratory","Challenge the boundary","Examine revocation, replay, bypass and stale authority as qualification scenarios. A successful normal-path demonstration alone is insufficient.","/execution-authority-boundary-architecture"],["Qualification Laboratory","Evidence before claims","Qualification requires attributable test records, explicit operating conditions and documented residual limitations. Product-specific results will be added after source review.","/execution-authority-boundary-architecture"],["Cryptographic Security Vault","Protect the commitment","Examine signing identity, key custody, single-use authorization and commitment verification as security requirements.","/execution-authority-boundary-architecture"],["Governed Continuity","After execution","Execution does not end governance. Changed conditions, outcomes and compensating actions require their own justification.","/showrooms/governed-continuity"],["Integration Center","Governed interoperability","Examine the boundary between source systems, adapters and consequence-bearing destinations. Integration does not itself establish authority.","/habits-ta14-interoperability"],["Technical Library","Architecture and artifacts","Explore the institutional artifact collection and technical architecture records.","/artifacts"],["Commercial Engagement","Assess authority exposure","Identify consequential actions, existing controls and the evidence needed to establish an enforceable boundary.","/global-institutional-engagement"]];

export default function AuthorityGateWorld() {
  return (
    <main className="ag-world" aria-label="TA-14 AuthorityGate world">
      <nav className="ag-world__nav" aria-label="World navigation">
        <Link href="/" aria-label="Return to the TA-14 front door">← TA-14</Link>
        <span>WORLD 01 / AUTHORITYGATE™</span>
        <Link href="/execution-authority-boundary-architecture">TECHNICAL SHOWROOM ↗</Link>
      </nav>
      <div className="ag-world__landscape">
        {scenes.map((scene, index) => (
          <section className={"ag-world__scene ag-world__scene--" + (index + 1)} key={scene.name} aria-label={scene.name}>
            <img src={scene.image} alt={scene.alt} loading={index === 0 ? 'eager' : 'lazy'} />
            <div className="ag-world__message">
              <p>{String(index + 1).padStart(2,'0')} / {scene.name}</p>
              <h1>{scene.title}</h1>
              <span>{scene.description}</span>
              {index === 2 && <Link className="ag-world__entrance" href="#authoritygate-rooms">ENTER THE AUTHORITYGATE EXHIBITION →</Link>}
            </div>
          </section>
        ))}
      </div>
      <section id="authoritygate-rooms" aria-labelledby="rooms-title" style={{position:'relative',background:'#061321',color:'#f5e5bb',padding:'clamp(24px,5vw,80px)',scrollMarginTop:80}}>
        <p style={{letterSpacing:3}}>WORLD 01 / SOFTWARE EXHIBITION</p>
        <h2 id="rooms-title" style={{fontFamily:'Georgia,serif',fontSize:'clamp(32px,5vw,64px)'}}>The Citadel of Authority</h2>
        <p>Ten chambers of architecture, software, qualification and integration.</p>
        <nav aria-label="Exhibition rooms" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,240px),1fr))',gap:16,margin:'32px 0'}}>
          {rooms.map(([name,subtitle],i)=><a key={name} href={'#room-'+(i+1)} style={{display:'block',padding:24,border:'1px solid #b89a57',borderRadius:12,background:'linear-gradient(145deg,#193447,#071321)',color:'#ffe4a0',textDecoration:'none'}}><small>ROOM {String(i+1).padStart(2,'0')}</small><h3>{name}</h3><p>{subtitle}</p><span>ENTER ROOM →</span></a>)}
        </nav>
        {rooms.map(([name,subtitle,description,href],i)=><article key={name} id={'room-'+(i+1)} style={{scrollMarginTop:90,padding:'32px 24px',margin:'24px 0',border:'1px solid #78663e',borderRadius:12,background:'#0d2232'}}><p>ROOM {String(i+1).padStart(2,'0')} / {subtitle}</p><h2>{name}</h2><p style={{maxWidth:760,lineHeight:1.7}}>{description}</p><Link href={href} style={{color:'#ffe4a0',textDecoration:'underline'}}>Explore related technical resources →</Link><p><a href="#authoritygate-rooms" style={{color:'#c6d7e5'}}>← Room directory</a></p></article>)}
      </section>
      <a className="ag-world__skip" href="/execution-authority-boundary-architecture">Skip to technical showroom →</a>
    </main>
  );
}
