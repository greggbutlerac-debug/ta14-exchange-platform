'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect,useState} from 'react';
import {ROOT} from './content';
const items=[
 ['','Welcome'],['/industries','Industry destinations'],['/architecture','Architecture & education'],['/demonstrations','Interactive showrooms'],
 ['/registry#registry','Examination registry'],['/registry#evidence','Evidence submission'],['/registry#review','Independent examination'],
 ['/registry#findings','Public findings'],['/registry#accountability','Institutional accountability'],['/research','Research library'],['/participation','Global participation']
] as const;
export default function Navigation(){
 const pathname=usePathname(),[hash,setHash]=useState(''),[open,setOpen]=useState(false);
 useEffect(()=>{const update=()=>setHash(window.location.hash);update();window.addEventListener('hashchange',update);return()=>window.removeEventListener('hashchange',update)},[pathname]);
 return <aside className="w08-side"><Link href="/" className="w08-brand"><span>TA-14</span><strong>World 08<small>Environmental governance</small></strong></Link><button type="button" className="w08-mobile-nav secondary" aria-expanded={open} aria-controls="w08-navigation" onClick={()=>setOpen(v=>!v)}>{open?'Close world navigation':'Explore World 08 destinations'}</button><nav id="w08-navigation" className={open?'w08-nav-open':''} aria-label="World 08 navigation">{items.map(([path,label])=>{const [route,anchor]=path.split('#'),target=ROOT+route;const active=anchor?pathname===target&&(hash||'#registry')==='#'+anchor:route?pathname===target||pathname.startsWith(target+'/'):pathname===ROOT;if(anchor)return <a key={path} href={pathname===target?'#'+anchor:ROOT+path} aria-current={active?'page':undefined} className={active?'w08-primary-link':''} onClick={()=>setOpen(false)}>{label}</a>;return <Link key={path} href={ROOT+path} aria-current={active?'page':undefined} className={active?'w08-primary-link':''} onClick={()=>{setOpen(false);setHash(anchor?'#'+anchor:'')}}>{label}</Link>})}</nav><Link className="w08-exit" href="/">← Exchange front door</Link></aside>
}
export function LegacyNavigation(){
 useEffect(()=>{const hash=location.hash.slice(1),q=location.search;let target='';
 if(['registry','evidence','review','findings','accountability','participate'].includes(hash)||new URLSearchParams(q).has('record'))target=ROOT+'/registry'+q+'#'+(hash||'registry');
 else if(['requirements','independence','protection'].includes(hash))target=ROOT+'/architecture'+q+'#'+hash;
 else if(hash==='resources')target=ROOT+'/research'+q;
 if(target)location.replace(target);
 },[]);return null;
}
