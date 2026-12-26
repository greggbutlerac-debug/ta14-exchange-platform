import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fully Governed Data Centers | TA-14",
  description: "From admissible computation to independently governed critical infrastructure. Foundational research and technical examination.",
  robots: { index: false, follow: false },
};

export default function Layout({
  children,
}: { children: React.ReactNode }) {
  return children;
}
