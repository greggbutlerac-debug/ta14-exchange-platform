import Link from 'next/link';
export default function WorldLobby({title,image,links,side='bottom'}:{title:string;image:string;links:readonly (readonly [string,string])[];side?:'left'|'bottom'}) {
return <main className="world-lobby"><style>{`
.world-lobby{position:fixed;inset:0;z-index:2147483000;background:#06121c;color:#ffe8b4;overflow:auto;display:grid;place-items:center;font-family:system-ui,sans-serif}
.world-stage{position:relative;width:min(100vw,177.78svh);aspect-ratio:16/9;max-width:100%;isolation:isolate}
.world-art{display:block;width:100%;height:100%;object-fit:contain}
.world-return{position:absolute;top:2%;left:2%;z-index:2;background:linear-gradient(145deg,#42677c,#102d43);box-shadow:inset 0 1px 0 #ffffff55,0 3px 12px #0007;border:1px solid #e8bd68;border-radius:9px;padding:10px 14px;color:#ffe8b4;text-decoration:none}
.world-actions{position:absolute;bottom:2%;left:2%;right:2%;display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:12px}
.world-actions.left{top:18%;bottom:auto;right:auto;width:24%;grid-template-columns:1fr}
.world-action{position:relative;overflow:hidden;display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:76px;padding:14px 16px;background:linear-gradient(155deg,rgba(100,151,174,.94),rgba(27,65,87,.97) 40%,rgba(10,35,54,.98));border:1px solid #eac47e;border-radius:12px;color:#fff1d1;text-align:left;font-weight:700;font-size:clamp(13px,1.05vw,17px);line-height:1.25;text-decoration:none;box-shadow:inset 0 1px 0 #ffffff70,inset 0 -2px 0 #b68a4266,0 5px 18px #0008,0 0 14px #eac47e40;transition:transform .2s,box-shadow .2s,filter .2s}
.world-action:before{content:'';position:absolute;top:0;left:12%;right:12%;height:1px;background:linear-gradient(90deg,transparent,#fff6dc,transparent);pointer-events:none}
.world-action .world-arrow{flex:none;display:grid;place-items:center;width:28px;height:28px;border-radius:50%;border:1px solid #eac47e88;background:#eac47e20;color:#ffe0a0;font-size:18px}
.world-action:hover,.world-action:focus-visible{transform:translateY(-3px);filter:brightness(1.16);box-shadow:0 0 22px #eac47e80,0 8px 22px #0008;outline:2px solid #fff1c5;outline-offset:3px}
@media(prefers-reduced-motion:reduce){.world-action{transition:none}}
.world-return:focus-visible{outline:2px solid #fff1c5;outline-offset:2px}
.world-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)}
@media(max-width:850px){.world-lobby{display:block}.world-stage{width:100%;aspect-ratio:auto;padding-top:54px}.world-art{height:auto}.world-actions,.world-actions.left{position:relative;inset:auto;width:auto;padding:12px;grid-template-columns:repeat(2,minmax(0,1fr))}.world-return{top:8px;left:12px}.world-action{min-height:54px}}
`}</style><div className="world-stage"><h1 className="world-sr">{title}</h1><img className="world-art" src={'/'+encodeURIComponent(image)} alt={title}/><Link className="world-return" href="/">← TA-14 Exchange</Link><nav aria-label={title+' destinations'} className={'world-actions '+side}>{links.map(([label,href])=><Link className="world-action" key={href} href={href}><span>{label}</span><span className="world-arrow" aria-hidden="true">↗</span></Link>)}</nav></div></main>
}