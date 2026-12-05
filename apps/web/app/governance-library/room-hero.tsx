import Image from "next/image";

type GovernanceRoomHeroProps = { image: string; alt: string };

export default function GovernanceRoomHero({ image, alt }: GovernanceRoomHeroProps) {
  return (
    <figure
      className="governanceRoomArtwork"
      style={{
        width: "100%",
        maxWidth: "100%",
        margin: "22px 0 8px",
        position: "relative",
        zIndex: 2,
        overflow: "hidden",
        borderRadius: 18,
        border: "1px solid rgba(118, 221, 247, 0.22)",
        background: "#071a27",
        boxShadow: "0 24px 70px rgba(0, 0, 0, 0.28)",
      }}
    >
      <Image
        src={"/" + encodeURIComponent(image)}
        alt={alt}
        width={1648}
        height={928}
        priority
        unoptimized
        style={{ display: "block", width: "100%", height: "auto" }}
      />
    </figure>
  );
}
