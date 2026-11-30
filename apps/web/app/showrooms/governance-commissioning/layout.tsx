import type {Metadata} from 'next';

export const metadata:Metadata={
  title:'Governance Commissioning | TA-14 Exchange',
  description:'GC-01 proposed governance commissioning technical showroom: ten exhibits, reference PDF and synthetic outdoor-air intake damper decision exercise. HOLD / NOT EXAMINED.',
  alternates:{canonical:'/showrooms/governance-commissioning'},
  openGraph:{
    title:'Governance Commissioning — Commissioning the Right to Act',
    description:'A proposed technical examination framework for Fully Governed Autonomous Buildings. No field testing or certification is claimed.',
    url:'https://www.ta14exchange.com/showrooms/governance-commissioning',
    type:'website'
  }
};

export default function Layout({children}:{children:React.ReactNode}){return children;}
