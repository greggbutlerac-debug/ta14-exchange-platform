import InstitutionRoom from "../InstitutionRoom";

export const metadata = {
  title: "Commercial & Global Engagement"
};

export default function Page() {
  return (
    <InstitutionRoom
      title={"Commercial & Global Engagement"}
      description={"Explore professional services, commercial opportunities and international institutional engagement."}
      image={"/Global%20Engagement%20Control%20Room.png"}
      doors={[
        {
                "title": "Commercial Services",
                "description": "Explore commercial governance capabilities.",
                "image": "/Global%20Engagement%20Control%20Room.png",
                "href": "/commercial"
        },
        {
                "title": "Professional Services",
                "description": "Explore technical and institutional services.",
                "image": "/Global%20Engagement%20Control%20Room.png",
                "href": "/professional-services"
        },
        {
                "title": "Partner Review Network",
                "description": "Explore institutional partnership opportunities.",
                "image": "/Global%20Engagement%20Control%20Room.png",
                "href": "/partner-review-network"
        },
        {
                "title": "Global Institutional Engagement",
                "description": "Explore international initiatives and institutional engagement.",
                "image": "/Global%20Engagement%20Control%20Room.png",
                "href": "/global-institutional-engagement"
        }
]}
    />
  );
}
