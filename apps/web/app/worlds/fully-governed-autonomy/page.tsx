import InstitutionRoom from "../../institution/InstitutionRoom";

export const metadata = {
  title: "Fully Governed Systems"
};

export default function Page() {
  return (
    <InstitutionRoom
      title="Fully Governed Systems"
      description="Explore the architectures governing autonomy, execution and consequence."
      image="/Futuristic%20Governed%20Autonomy%20Architecture%20%281%29.png"
      back="/institution/ai-and-governed-systems"
      doors={[
  {
    "title": "Fully Governed Autonomy Institute",
    "description": "From capability to permission.",
    "href": "/showrooms/fully-governed-autonomy-institute",
    "image": "/Fully%20Governed%20Autonomy%20Institute%20Atrium.png"
  },
  {
    "title": "Fully Governed Data Centers",
    "description": "From admissible computation to independently governed infrastructure.",
    "href": "/showrooms/fully-governed-data-centers",
    "image": "/showrooms/fully-governed-data-centers/fgdc-01-entrance.webp"
  },
  {
    "title": "Fully Governed Electrical Grids",
    "description": "Research candidate: evidence, authority and standing before discretionary electrical commitments.",
    "href": "/showrooms/fully-governed-electrical-grids",
    "image": "/showrooms/fully-governed-electrical-grids/fgeg-01-entrance.webp"
  },
  {
    "title": "Fully Governed Critical Infrastructure",
    "description": "Proposed governance architecture spanning interconnected critical infrastructure domains.",
    "href": "/showrooms/fully-governed-critical-infrastructure",
    "image": "/showrooms/fgci/exhibit-01.jpg"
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
    "title": "Justified Autonomy",
    "description": "Foundational doctrine: capability does not establish authority.",
    "href": "/showrooms/justified-autonomy",
    "image": "/Justified%20Autonomy%20Framework%20at%20Dusk.png"
  },
  {
    "title": "AuthorityGate",
    "description": "Supporting infrastructure: independent execution governance.",
    "href": "/worlds/authoritygate",
    "image": "/TA-14%20AuthorityGate_%20Neon%20Portal%20Lobby.png"
  }
]}
    />
  );
}
