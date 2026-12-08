import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Admissible Data Center Water Governance | TA-14 External Review",
  description: "Unlisted technical review candidate: shared water evidence, authority, execution and consequences.",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};
export default function Layout({children}:{children:React.ReactNode}) {return children;}
