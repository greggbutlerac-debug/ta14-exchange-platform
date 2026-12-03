import Link from "next/link";

type ArtworkAction = {
  label: string;
  href: string;
  x: number;
  y: number;
  w: number;
  h: number;
};

type RoomArtworkProps = {
  src: string;
  alt: string;
  actions?: ArtworkAction[];
  note?: string;
};

/**
 * Preserves the approved illustration at its full aspect ratio.
 * Only explicitly mapped regions become real links; all authoritative
 * controls, live statuses, forms and data continue below this illustration.
 */
export default function RoomArtwork({
  src,
  alt,
  actions = [],
  note = "Concept illustration only. Use the live workspace below for current records, controls, and authoritative status.",
}: RoomArtworkProps) {
  return (
    <figure
      className="ta14-room-artwork"
      style={{
        position: "relative",
        width: "min(1600px, calc(100% - 32px))",
        margin: "22px auto 30px",
        border: "1px solid rgba(91, 205, 234, .28)",
        borderRadius: 18,
        overflow: "hidden",
        background: "#061321",
        boxShadow: "0 18px 46px rgba(0, 0, 0, .24)",
      }}
    >
      <div style={{ position: "relative", width: "100%", lineHeight: 0 }}>
        {/* The complete artwork remains visible: no headline/gradient overlays. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          width={1648}
          height={928}
          loading="eager"
          decoding="async"
          style={{ display: "block", width: "100%", height: "auto", objectFit: "contain" }}
        />
        {actions.map((action) => (
          <Link
            key={action.label}
            href={action.href}
            aria-label={action.label}
            title={action.label}
            className="ta14-room-artwork-action"
            style={{
              position: "absolute",
              left: `${action.x}%`,
              top: `${action.y}%`,
              width: `${action.w}%`,
              height: `${action.h}%`,
              zIndex: 2,
              borderRadius: 10,
            }}
          />
        ))}
      </div>
      <figcaption
        style={{
          margin: 0,
          padding: "11px 15px 13px",
          color: "#b9cbdb",
          background: "#08131e",
          fontSize: 12,
          lineHeight: 1.5,
          letterSpacing: ".015em",
        }}
      >
        {note}
      </figcaption>
      <style>{`.ta14-room-artwork-action:focus-visible{outline:3px solid #4deaff;outline-offset:-3px;background:rgba(77,234,255,.13)}`}</style>
    </figure>
  );
}
