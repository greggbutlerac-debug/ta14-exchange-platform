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
              {index === 2 && <Link className="ag-world__entrance" href="/execution-authority-boundary-architecture">ENTER THE AUTHORITYGATE SHOWROOM →</Link>}
            </div>
          </section>
        ))}
      </div>
      <a className="ag-world__skip" href="/execution-authority-boundary-architecture">Skip to technical showroom →</a>
    </main>
  );
}
