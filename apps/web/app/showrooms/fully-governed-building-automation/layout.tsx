import type {Metadata} from 'next';

export const metadata:Metadata={
 title:'Fully Governed Building Automation | TA-14 Exchange',
 description:'FGBA proposed architecture: fourteen educational exhibits, published research PDF and interactive synthetic commissioning simulator. No physical testing or certification is claimed.',
 alternates:{canonical:'/showrooms/fully-governed-building-automation'},
 openGraph:{
  title:'Fully Governed Building Automation — Commissioning the Right to Act',
  description:'Fourteen proposed requirements, independent outcome verification and a synthetic governance commissioning exercise.',
  url:'https://www.ta14exchange.com/showrooms/fully-governed-building-automation',
  type:'website'
 }
};
export default function Layout({children}:{children:React.ReactNode}){return children;}
