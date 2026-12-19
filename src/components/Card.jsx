import { THEMES, FONTS, fmtDate } from "../data.js";
import floralBorder from "../assets/floral-border.png";

function CardBorder({ style }) {
  if (style === "none") return null;
  if (style === "single") return <div className="frame" />;
  if (style === "dashed") return <div className="frame frame-dashed" />;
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
