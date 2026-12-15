import type {Metadata} from 'next';
export const metadata:Metadata={
 title:'Quali-Breeze Ghana | From Every Breath to Every Generation | TA-14',
 description:'Private partner-review teaching showroom: twelve conceptual environmental integrity exhibits, a proposed Ghana pilot, and a synthetic learning examination. No field validation or institutional endorsement.',
 robots:{index:false,follow:false,noarchive:true,nosnippet:true},
 openGraph:{title:'Quali-Breeze × TA-14 | Ghana Founding Partnership Review',description:'A proposed environmental integrity governance education and pilot model; partner review only.',type:'website'}
};
export default function Layout({children}:{children:React.ReactNode}){return children;}
