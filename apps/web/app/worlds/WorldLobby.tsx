import Link from 'next/link';
export default function WorldLobby({title,image,links,side='bottom'}:{title:string;image:string;links:readonly (readonly [string,string])[];side?:'left'|'bottom'}) {
return <main className="world-lobby"><style>{`
.world-lobby{position:fixed;inset:0;z-index:2147483000;background:#06121c;color:#ffe8b4;overflow:auto;display:grid;place-items:center;font-family:system-ui,sans-serif}
.world-stage{position:relative;width:min(100vw,177.78svh);aspect-ratio:16/9;max-width:100%;isolation:isolate}
.world-art{display:block;width:100%;height:100%;object-fit:contain}
.world-return{position:absolute;top:2%;left:2%;z-index:2;background:#06121cee;border:1px solid #e8bd68;border-radius:6px;padding:10px 14px;color:#ffe8b4;text-decoration:none}
.world-actions{position:absolute;bottom:2%;left:2%;right:2%;display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px}
.world-actions.left{top:18%;bottom:auto;right:auto;width:24%;grid-template-columns:1fr}
.world-action{display:flex;align-items:center;justify-content:center;min-height:48px;padding:8px 10px;background:linear-gradient(145deg,#123347f5,#06121cf5);border:1px solid #e8bd68;border-radius:7px;color:#ffe8b4;text-align:center;font-weight:650;font-size:clamp(12px,1vw,16px);text-decoration:none;box-shadow:0 0 10px #e8bd6840}
.world-action:hover,.world-action:focus-visible,.world-return:focus-visible{outline:2px solid #fff1c5;outline-offset:2px;background:#19445c}
.world-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)}
@media(max-width:850px){.world-lobby{display:block}.world-stage{width:100%;aspect-ratio:auto;padding-top:54px}.world-art{height:auto}.world-actions,.world-actions.left{position:relative;inset:auto;width:auto;padding:12px;grid-template-columns:repeat(2,minmax(0,1fr))}.world-return{top:8px;left:12px}.world-action{min-height:54px}}
`}</style><div className="world-stage"><h1 className="world-sr">{title}</h1><img className="world-art" src={'/'+encodeURIComponent(image)} alt={title}/><Link className="world-return" href="/">← TA-14 Exchange</Link><nav aria-label={title+' destinations'} className={'world-actions '+side}>{links.map(([label,href])=><Link className="world-action" key={href} href={href}>{label} ↗</Link>)}</nav></div></main>
}