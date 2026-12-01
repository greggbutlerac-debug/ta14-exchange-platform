
import type {Metadata} from 'next';
import ImmersiveFrontDoor from './ImmersiveFrontDoor';
export const metadata:Metadata={
 title:'TA-14 | Immersive Front Door — Design Candidate',
 description:'A non-production design candidate for the TA-14 Authority Governance Institution.',
 robots:{index:false,follow:false,noarchive:true},
};
export default function ImmersiveFrontDoorPage(){return <ImmersiveFrontDoor/>;}
