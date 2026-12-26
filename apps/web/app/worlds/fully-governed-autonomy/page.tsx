import InstitutionRoom from "../../institution/InstitutionRoom";

export const metadata = {
  title: "Fully Governed Systems"
};

export default function Page() {
  return (
    <InstitutionRoom
      title="Fully Governed Systems"
      description="Explore the architectures governing autonomy, computation, execution and consequence."
      image="/Futuristic%20Governed%20Autonomy%20Architecture%20%281%29.png"
      back="/institution/ai-and-governed-systems"
      doors={[
  {
    "title": "Fully Governed Autonomy Institute",
    "description": "From capability to permission, including the Justified Autonomy teaching showroom.",
    "href": "/showrooms/fully-governed-autonomy-institute",
    "image": "/Fully%20Governed%20Autonomy%20Institute%20Atrium.png"
  },
  {
    "title": "Fully Governed Digital Twins",
    "description": "Intelligence proposes. Authority authorizes. Reality verifies.",
    "href": "/showrooms/fully-governed-digital-twins",
    "image": "/fgdt/hero.webp"
  },
  {
    "title": "Fully Governed Building Automation",
    "description": "The evolution of intelligent and smart buildings.",
    "href": "/showrooms/fully-governed-building-automation",
    "image": "/Governed%20Automation_%20Intelligent%20Buildings.png"
  },
  {
    "title": "AuthorityGate",
    "description": "Independent governance at the execution boundary.",
    "href": "/worlds/authoritygate",
    "image": "/TA-14%20AuthorityGate_%20Neon%20Portal%20Lobby.png"
  },
  {
    "title": "Admissible Computation Architecture",
    "description": "Govern computational standing before committing resources. Explore the data center research initiative.",
    "href": "/showrooms/aca-data-center-research",
    "image": "/showrooms/aca-data-center-research/images/aca-00-entrance.webp"
  }
]}
    />
  );
}
