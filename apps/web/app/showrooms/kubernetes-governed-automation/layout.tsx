import type { Metadata } from 'next';
import type { ReactNode } from 'react';
export const metadata: Metadata = { title: 'Kubernetes and Beyond | TA-14', description: 'Independent educational showroom on container orchestration, operational efficiency and consequence governance.', robots: { index: false, follow: false } };
export default function Layout({children}:{children:ReactNode}) {return children;}
