import type { Metadata } from 'next';
import Showroom from './Showroom';

export const metadata: Metadata = {
  title: 'IoTDay 2027 Mauritania | Guided educational showroom',
  description: 'Arabic-first, independent educational review of a proposed Mauritanian youth innovation initiative.',
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function Page() { return <Showroom />; }
