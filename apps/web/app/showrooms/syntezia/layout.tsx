import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Syntezia x TA-14 | Governed Intelligent Buildings',
  description: 'Proposed commercial collaboration for intelligent buildings and independent execution governance.',
  robots: { index: false, follow: false },
};

export default function Layout({children}:{children:ReactNode}) {
  return children;
}
