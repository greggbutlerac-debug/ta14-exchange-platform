import InstitutionRoom from "../InstitutionRoom";

export const metadata = {
  title: "AI Governance & Fully Governed Systems"
};

export default function Page() {
  return (
    <InstitutionRoom
      title="AI Governance & Fully Governed Systems"
      description="Explore the governance of intelligence and the independent governance of execution and consequence."
      image="/TA-14%20Authority%20Governance%20Lobby.png"
      doors={[
        {
          title: "AI Governance",
          description: "Intelligence, interoperability, evidence, identity and accountability.",
          image: "/AI%20Governance%20Interoperability%20Hub.png",
          href: "/worlds/ai-governance"
        },
        {
          title: "Fully Governed Systems",
          description: "Justified autonomy, governed digital twins, building automation, data centers, electrical grids and independent execution governance.",
          image: "/Futuristic%20Governed%20Autonomy%20Architecture%20(1).png",
          href: "/worlds/fully-governed-autonomy"
        }
      ]}
    />
  );
}
