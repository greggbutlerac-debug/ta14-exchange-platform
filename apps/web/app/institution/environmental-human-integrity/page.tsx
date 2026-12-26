import InstitutionRoom from "../InstitutionRoom";

export const metadata = {
  title: "Environmental & Human Integrity"
};

export default function Page() {
  return (
    <InstitutionRoom
      title={"Environmental & Human Integrity"}
      description={"Explore the preservation of environmental evidence, human well-being and accountable environmental decisions."}
      image={"/Environmental%20Atmospheric%20Monitoring%20Landscape.png"}
      doors={[
        {
                "title": "Environmental Integrity Governance",
                "description": "Environmental evidence, continuity and accountability.",
                "image": "/Environmental%20Atmospheric%20Monitoring%20Landscape.png",
                "href": "/environmental-integrity-governance"
        },
        {
                "title": "Global Open Indoor Air Quality Governance",
                "description": "Indoor air quality evidence and accountable decisions.",
                "image": "/Environmental%20Atmospheric%20Monitoring%20Landscape.png",
                "href": "/indoor-air-governance"
        },
        {
                "title": "Environmental Records",
                "description": "Create, examine and interpret environmental records.",
                "image": "/Environmental%20Atmospheric%20Monitoring%20Landscape.png",
                "href": "/environmental-records"
        },
        {
                "title": "Atmospheric Integrity Records (AIR)",
                "description": "Connect atmospheric evidence, delivered environmental service, energy and accountable outcomes.",
                "image": "/Environmental%20Atmospheric%20Monitoring%20Landscape.png",
                "href": "/atmospheric-integrity-records"
        }
]}
    />
  );
}
