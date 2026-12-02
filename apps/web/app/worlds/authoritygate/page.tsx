import Link from 'next/link';
import AuthorityGateDemo from './AuthorityGateDemo';

const destinations = [
 {id:'citadel',name:'THE CITADEL',title:'TA-14 AuthorityGate™',image:'/Golden%20Futuristic%20Waterfall%20Metropolis.png',description:'The authority between decision and consequence. Standalone execution-governance software designed to enforce the right to act at a protected execution boundary.',details:'Admissible Evidence · Applicable Authority · Established Standing. Execution-time verification, cryptographic authorization, action binding, revocation and governed halt.',links:[['Execution boundary architecture','/execution-authority-boundary-architecture'],['Protected execution infrastructure','/execution-authority-infrastructure']]},
 {id:'laboratory',name:'THE LABORATORY',title:'Challenge the right to execute.',image:'/Futuristic%20Earth%20Observation%20Plaza.png',description:'The Governance Qualification Laboratory examines whether governance capabilities are actually enforced. AuthorityGate enforces; the laboratory examines.',details:'Explore ALLOW, HOLD, DENY and ESCALATE, replay, bypass, revocation and interrupted execution. Educational demonstrations are not product qualification. Corrective laboratory acceptance is pending.',links:[['Governance exploration','/ai-governance'],['Execution map','/execution-map']]},
 {id:'vault',name:'THE VAULT',title:'Evidence before claims.',image:'/Futuristic%20Eco-City%20Waterfall%20Sanctuary.png',description:'Technical architecture, cryptographic commitments, key custody, governed continuity and qualification evidence.',details:'Execution acknowledgement is not independent outcome verification. Qualification records must identify the tested release, operating conditions and residual limitations. Corrective release evidence remains under review.',links:[['Technical artifacts','/artifacts'],['Governed continuity','/showrooms/governed-continuity'],['Governance commissioning','/showrooms/governance-commissioning']]},
 {id:'exchange',name:'THE EXCHANGE',title:'Integrate AuthorityGate.',image:'/Golden%20Futuristic%20Waterfall%20Metropolis.png',description:'Intelligence proposes. AuthorityGate governs. The destination executes. Independent evidence establishes what actually happened.',details:'Explore supervised integration through documented APIs, command-line interfaces and containerized deployment. Customer-specific security, physical equipment qualification and bypass prevention require verification. Unrestricted production readiness is not represented.',links:[['Governed interoperability','/habits-ta14-interoperability'],['Institutional engagement','/global-institutional-engagement']]}
];

export default function AuthorityGateWorld() {
 return <main aria-label="TA-14 AuthorityGate world" style={{background:'#07131c',color:'#fff0cb',position:'relative'}}>
 <nav aria-label="World navigation" style={{position:'sticky',top:0,zIndex:30,display:'flex',flexWrap:'wrap',alignItems:'center',justifyContent:'center',gap:'12px 24px',padding:'16px',background:'#07131cf5',borderBottom:'1px solid #a98c49'}}>
 <Link href="/" style={{color:'#ffe1a0'}}>← TA-14</Link>
 {destinations.map(d=><a key={d.id} href={'#'+d.id} style={{color:'#ffe1a0',fontSize:12,letterSpacing:1}}>{d.name}</a>)}
 </nav>
 {destinations.map((d,i)=><div key={d.id}><section key={d.id} id={d.id} aria-labelledby={d.id+'-title'} style={{position:'relative',minHeight:'95svh',display:'flex',alignItems:'flex-end',isolation:'isolate',scrollMarginTop:100,overflow:'hidden'}}>
 <img src={d.image} alt="" loading={i===0?'eager':'lazy'} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',objectPosition:i===3?'center bottom':'center',zIndex:-2}}/>
 <div aria-hidden="true" style={{position:'absolute',inset:0,background:'linear-gradient(180deg,rgba(7,19,28,.06) 15%,rgba(7,19,28,.25) 40%,rgba(7,19,28,.97) 100%)',zIndex:-1}}/>
 <div style={{padding:'clamp(24px,6vw,96px)',maxWidth:1000}}>
 <p style={{letterSpacing:3,fontSize:13}}>WORLD 01 · {String(i+1).padStart(2,'0')} / {d.name}</p>
 {i===0?<h1 id={d.id+'-title'} style={{fontFamily:'Georgia,serif',fontSize:'clamp(36px,6vw,84px)',lineHeight:1.05}}>{d.title}</h1>:<h2 id={d.id+'-title'} style={{fontFamily:'Georgia,serif',fontSize:'clamp(36px,6vw,84px)',lineHeight:1.05}}>{d.title}</h2>}
 <p style={{fontSize:'clamp(16px,2vw,22px)',lineHeight:1.6,maxWidth:760}}>{d.description}</p>
 <p style={{lineHeight:1.7,maxWidth:760}}>{d.details}</p>
 <div style={{display:'flex',flexWrap:'wrap',gap:12,marginTop:24}}>{d.links.map(([label,href])=><Link key={href} href={href} style={{border:'1px solid #e6c579',background:'#07131cbb',color:'#ffe6ad',padding:'14px 20px',textDecoration:'none'}}>{label} ↗</Link>)}</div>
 {i<destinations.length-1&&<a href={'#'+destinations[i+1].id} style={{display:'inline-block',marginTop:32,color:'#ffe6ad',letterSpacing:2}}>CONTINUE TO {destinations[i+1].name} ↓</a>}
 </div></section>{d.id==='laboratory'&&<AuthorityGateDemo/>}</div>)}
 </main>;
}
