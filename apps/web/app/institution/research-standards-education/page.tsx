import InstitutionRoom from "../InstitutionRoom";

export const metadata = {
  title: "Research, Standards & Education"
};

export default function Page() {
  return (
    <InstitutionRoom
      title={"Research, Standards & Education"}
      description={"Explore institutional research, governance standards and professional education."}
      image={"/TA-14%20Academy%20HVAC%20Control%20Room.png"}
      doors={[
        {
                "title": "TA-14 Perspectives",
                "description": "Original institutional editorials and architectural perspectives.",
                "image": "/publications/ta14-perspectives-2027.webp",
                "href": "/publications"
        },
        {
                "title": "Research & Scientific Examination",
                "description": "Explore independent research and examination.",
                "image": "/TA-14%20Academy%20HVAC%20Control%20Room.png",
                "href": "/showrooms/brugge-research-examination"
        },
        {
                "title": "ACA Data Center Research",
                "description": "Explore admissible computation, computational demand, energy and environmental attribution.",
                "image": "/showrooms/aca-data-center-research/images/aca-00-entrance.webp",
                "href": "/showrooms/aca-data-center-research"
        },
        {
                "title": "Law, Standards & Public Policy",
                "description": "Explore governance requirements and institutional frameworks.",
                "image": "/TA-14%20Academy%20HVAC%20Control%20Room.png",
                "href": "/law-standards-public-policy"
        },
        {
                "title": "Governance Standards",
                "description": "Explore the institutional standards library.",
                "image": "/TA-14%20Academy%20HVAC%20Control%20Room.png",
                "href": "/governance-library/standards"
        },
        {
                "title": "TA-14 Academy",
                "description": "Education, laboratories and governance learning.",
                "image": "/TA-14%20Academy%20HVAC%20Control%20Room.png",
                "href": "/academy"
        }
]}
    />
  );
}
