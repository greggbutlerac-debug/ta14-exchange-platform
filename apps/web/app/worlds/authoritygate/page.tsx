import Link from 'next/link';

const destinations = [
 {id:'citadel',name:'THE CITADEL',title:'TA-14 AuthorityGate™',image:'/Golden%20Futuristic%20Waterfall%20Metropolis.png',description:'The authority between decision and consequence. Standalone execution-governance software designed to enforce the right to act at a protected execution boundary.',details:'Admissible Evidence · Applicable Authority · Established Standing. Execution-time verification, cryptographic authorization, action binding, revocation and governed halt.',links:[['Execution boundary architecture','/execution-authority-boundary-architecture'],['Protected execution infrastructure','/execution-authority-infrastructure']]},
 {id:'laboratory',name:'THE LABORATORY',title:'Challenge the right to execute.',image:'/Futuristic%20Earth%20Observation%20Plaza.png',description:'The Governance Qualification Laboratory examines whether governance capabilities are actually enforced. AuthorityGate enforces; the laboratory examines.',details:'Explore ALLOW, HOLD, DENY and ESCALATE, replay, bypass, revocation and interrupted execution. Educational demonstrations are not product qualification. Corrective laboratory acceptance is pending.',links:[['Governance exploration','/ai-governance'],['Execution map','/execution-map']]},
 {id:'vault',name:'THE VAULT',title:'Evidence before claims.',image:'/Futuristic%20Eco-City%20Waterfall%20Sanctuary.png',description:'Technical architecture, cryptographic commitments, key custody, governed continuity and qualification evidence.',details:'Execution acknowledgement is not independent outcome verification. Qualification records must identify the tested release, operating conditions and residual limitations. Corrective release evidence remains under review.',links:[['Technical artifacts','/artifacts'],['Governed continuity','/showrooms/governed-continuity'],['Governance commissioning','/showrooms/governance-commissioning']]},
 {id:'exchange',name:'THE EXCHANGE',title:'Integrate AuthorityGate.',image:'/Golden%20Futuristic%20Waterfall%20Metropolis.png',description:'Intelligence proposes. AuthorityGate governs. The destination executes. Independent evidence establishes what actually happened.',details:'Explore supervised integration through documented APIs, command-line interfaces and containerized deployment. Customer-specific security, physical equipment qualification and bypass prevention require verification. Unrestricted production readiness is not represented.',links:[['Governed interoperability','/habits-ta14-interoperability'],['Institutional engagement','/global-institutional-engagement']]}
];

export default function AuthorityGateWorld() {
 const subtitles=['AuthorityGate™ · Execution enforcement','Governance qualification and adversarial examination','Evidence, lineage and technical records','Integration and supervised engagements'];
 const symbols=['♜','⚗','▱','◎'];
 return <main style={{background:'#06121c',color:'#ffe8b4',position:'fixed',inset:0,zIndex:9999,overflow:'auto'}}>
 <style>{`
 .ag-lobby{position:relative;isolation:isolate;display:grid;align-items:end;min-height:100svh}
 .ag-lobby-art{grid-area:1/1;width:100%;height:100%;object-fit:contain;align-self:center;display:block}
 .ag-lobby-ui{grid-area:1/1;position:relative;z-index:1;padding:0 4% 3%;align-self:end}
 .ag-lobby-links{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(8px,1.5vw,24px)}
 .ag-lobby-link{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:104px;padding:14px 10px;border:1px solid #ffd17a;border-radius:8px;background:linear-gradient(145deg,#102838f5,#06121cf5);box-shadow:0 0 12px #ffb33866,inset 0 0 10px #ffb33822;color:#ffe8b4;text-align:center;text-decoration:none}
 .ag-lobby-link:hover,.ag-lobby-link:focus-visible{background:#193b4d;outline:2px solid #fff1c5;outline-offset:3px}
 @media(min-width:900px){.ag-lobby{height:100svh;min-height:0}.ag-lobby-art{height:100%;min-height:0;object-fit:contain}.ag-lobby-link{min-height:clamp(76px,8vw,130px)}}
 @media(max-width:899px){.ag-lobby{min-height:0;display:block}.ag-lobby-art{height:auto}.ag-lobby-ui{padding:16px}.ag-lobby-links{grid-template-columns:repeat(2,minmax(0,1fr))}}
 @media(max-width:420px){.ag-lobby-link{font-size:12px}}
 `}</style>
 <section className="ag-lobby" aria-label="TA-14 AuthorityGate entrance">
 <img className="ag-lobby-art" src="/TA-14%20AuthorityGate_%20Neon%20Portal%20Lobby.png" alt="TA-14 AuthorityGate — the authority between decision and consequence. Futuristic robot, execution governance and building automation."/>
 <Link href="/" style={{position:'absolute',top:12,left:12,zIndex:2,padding:'8px 14px',background:'#06121cdd',color:'#ffe8b4',border:'1px solid #ffd17a',borderRadius:6}}>← TA-14 Exchange</Link>
 <div className="ag-lobby-ui"><h1 style={{textAlign:'center',fontSize:'clamp(20px,2.5vw,40px)',margin:'0 0 2%',textShadow:'0 2px 8px #000'}}>Challenge the right to execute.</h1><nav className="ag-lobby-links" aria-label="AuthorityGate destinations">{destinations.map((d,i)=><a className="ag-lobby-link" key={d.id} href={'/worlds/authoritygate/'+d.id}><strong style={{fontSize:'clamp(13px,1.3vw,22px)'}}><span aria-hidden="true">{symbols[i]} </span>{d.name}</strong><span style={{fontSize:'clamp(11px,1vw,16px)'}}>{subtitles[i]} →</span></a>)}</nav><p style={{textAlign:'center',margin:'12px 0 0'}}><Link href="/worlds/authoritygate/evidence" style={{color:'#ffe8b4',background:'#06121cee',border:'1px solid #ffd17a',borderRadius:8,padding:'8px 14px',display:'inline-block',fontWeight:700}}>Public evidence &amp; qualification status →</Link></p><nav aria-label="Independent governance education" style={{display:"flex",justifyContent:"center",flexWrap:"wrap",gap:8,marginTop:10}}>{[["AMSGA","/showrooms/amsga"],["Recursive Consequence Governance","/showrooms/recursive-consequence-governance"],["Fully Governed Digital Twins","/showrooms/fully-governed-digital-twins"]].map(([label,href])=><Link key={href} href={href} style={{color:"#ffe8b4",background:"#06121cee",border:"1px solid #ffd17a",borderRadius:8,padding:"8px 12px"}}>{label} →</Link>)}</nav></div>
 </section>
 </main>;
}
