import { THEMES, FONTS, fmtDate } from "../data.js";
import floralBorder from "../assets/floral-border.png";

// Draws the same top-left corner artwork in all four corners (mirrored).
function Corners({ className = "", viewBox = "0 0 64 64", children }) {
  return ["tl", "tr", "bl", "br"].map((pos) => (
    <svg key={pos} className={`corner-art ${pos} ${className}`} viewBox={viewBox} aria-hidden="true">
      {children}
    </svg>
  ));
}

function CardBorder({ style }) {
  if (style === "none") return null;
  if (style === "single") return <div className="frame" />;
  if (style === "dashed") return <div className="frame frame-dashed" />;
  if (style === "dotted") return <div className="frame frame-dotted" />;
  if (style === "classic") {
    return (
      <>
        <div className="frame frame-thick" />
        <div className="frame2 frame-thin" />
      </>
    );
  }
  if (style === "deco") {
    return (
      <div className="frame-art frame-deco">
        <div className="frame" />
        <div className="frame2" />
        <Corners>
          <path d="M2 46 V2 H46" />
          <path d="M8 34 V8 H34" />
          <path d="M14 26 V14 H26" />
          <rect x="17" y="17" width="6" height="6" className="fill" />
          <path d="M2 54 H8 M54 2 V8" />
        </Corners>
        <span className="deco-diamond top" />
        <span className="deco-diamond bottom" />
      </div>
    );
  }
  if (style === "scalloped") {
    return (
      <div className="frame-art frame-scallop">
        <span className="scallop top" />
        <span className="scallop bottom" />
        <span className="scallop left" />
        <span className="scallop right" />
        <div className="scallop-line" />
      </div>
    );
  }
  if (style === "arch") {
    return (
      <>
        <div className="frame frame-arch" />
        <div className="frame2 frame-arch inner" />
      </>
    );
  }
  if (style === "flourish") {
    return (
      <div className="frame-art frame-flourish">
        <Corners>
          <path d="M6 58 C6 28 28 6 58 6" />
          <path d="M6 44 C6 32 14 24 22 27 C28 29 28 37 22 37 C18 37 18 32 21 32" />
          <path d="M44 6 C32 6 24 14 27 22 C29 28 37 28 37 22 C37 18 32 18 32 21" />
          <circle cx="13" cy="13" r="2.4" className="fill" />
          <path d="M6 58 V64 M58 6 H64" />
        </Corners>
      </div>
    );
  }
  if (style === "botanical") {
    return (
      <div className="frame-art frame-botanical">
        <div className="frame" />
        <Corners viewBox="0 0 80 80">
          <path d="M6 76 Q6 6 76 6" />
          <ellipse cx="13.1" cy="50.8" rx="7" ry="2.6" transform="rotate(63.4 13.1 50.8)" className="fill" />
          <ellipse cx="5" cy="48.1" rx="7" ry="2.6" transform="rotate(-26.6 5 48.1)" className="fill" />
          <ellipse cx="50.8" cy="13.1" rx="7" ry="2.6" transform="rotate(26.6 50.8 13.1)" className="fill" />
          <ellipse cx="48.1" cy="5" rx="7" ry="2.6" transform="rotate(-63.4 48.1 5)" className="fill" />
          <ellipse cx="18.5" cy="18.5" rx="6" ry="2.4" transform="rotate(45 18.5 18.5)" className="fill" />
          <ellipse cx="28.5" cy="28.5" rx="5" ry="2" transform="rotate(45 28.5 28.5)" className="fill" />
        </Corners>
      </div>
    );
  }
  if (style === "floral") {
    return (
      <div
        className="frame-floral"
        style={{
          WebkitMaskImage: `url(${floralBorder})`,
          maskImage: `url(${floralBorder})`,
        }}
      />
    );
  }
  if (style === "ornate") {
    return (
      <div className="frame frame-ornate">
        <span className="corner tl" />
        <span className="corner tr" />
        <span className="corner bl" />
        <span className="corner br" />
      </div>
    );
  }
  return (
    <>
      <div className="frame" />
      <div className="frame2" />
    </>
  );
}

export default function Card({ values: v }) {
  const theme = THEMES[v.theme];
  const font = FONTS[v.font];

  return (
    <div className="card" style={{ background: theme.bg, color: theme.color, fontFamily: font.body }}>
      {v.bgImage && (
        <div
          className="bg-photo"
          style={{
            backgroundImage: `url(${v.bgImage})`,
            opacity: v.bgOpacity ?? 0.35,
          }}
        />
      )}
      <CardBorder style={v.border || "double"} />
      <div className="kicker">Wedding Invitation</div>
      <div className="names" style={{ fontFamily: font.names }}>
        {v.bride || "Bride"}
        <span className="amp">&amp;</span>
        {v.groom || "Groom"}
      </div>
      <div className="msg">{v.message}</div>
      <div className="date">{fmtDate(v.date)}</div>
      {v.time && <div className="small">at {v.time}</div>}
      <div className="small">
        <strong>{v.venue}</strong>
        <br />
        {v.address}
      </div>
      {(v.rsvp || v.contact) && (
        <div className="rsvp">
          {v.rsvp ? `RSVP by ${fmtDate(v.rsvp)}` : "RSVP"}
          {v.contact ? ` · ${v.contact}` : ""}
        </div>
      )}
    </div>
  );
}
