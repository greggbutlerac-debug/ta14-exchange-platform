import Link from 'next/link';
import type {ReactNode} from 'react';
import {ROOT,sectors} from './content';
export function Header({title,description,image,alt,children}:{title:string;description:string;image?:string;alt?:string;children?:ReactNode}){
 return <header className="w08-hero">{image&&<figure className="w08-entrance"><img src={image} alt={alt||'Illustrative environmental governance setting'}/></figure>}<div className="w08-hero-copy"><p className="w08-eyebrow">TA-14 · Global Open Indoor Air Quality Governance</p><h1>{title}</h1><p>{description}</p>{children&&<div className="w08-actions">{children}</div>}</div></header>;
}
export function CTA({href,children,secondary=false}:{href:string;children:ReactNode;secondary?:boolean}){return <Link className={'w08-button'+(secondary?' secondary':'')} href={href}>{children}</Link>}
export function Links({links}:{links:readonly (readonly [string,string])[]}){return <div className="w08-resource-grid">{links.map(([href,title])=><Link key={href} href={href}>{title}<span aria-hidden="true">→</span></Link>)}</div>}
export function SectorCards(){return <div className="w08-sector-grid">{sectors.map(s=><Link className="w08-sector-card" href={ROOT+'/industries/'+s.slug} key={s.slug}><h3>{s.title}</h3><p>{s.summary}</p><span>Explore destination →</span></Link>)}</div>}
