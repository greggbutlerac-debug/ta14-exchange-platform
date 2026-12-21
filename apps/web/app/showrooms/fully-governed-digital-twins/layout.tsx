import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
 title: 'Fully Governed Digital Twins',
 description: 'Explore the TA-14 Fully Governed Digital Twins architecture through 18 illustrated exhibits, independent execution authority, verified consequences and a synthetic governance examination.',
 alternates: { canonical: 'https://www.ta14exchange.com/showrooms/fully-governed-digital-twins' },
 robots: { index: true, follow: true }
};
export default function Layout({children}:{children:ReactNode}) { return children; }
