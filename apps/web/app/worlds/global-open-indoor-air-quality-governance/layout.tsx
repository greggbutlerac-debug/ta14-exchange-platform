import type {ReactNode} from 'react';
import Navigation from './navigation';
import Link from 'next/link';
import './world08.css';
export default function Layout({children}:{children:ReactNode}){
 return <div className="w08"><Navigation/><main className="w08-main">{children}<footer className="w08-footer">Proposed institutional examination program · No certification, regulatory endorsement or live equipment control. <Link href="/connect">Institutional contact</Link></footer></main></div>
}
