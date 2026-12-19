export const THEMES = {
  blush: { name: "Blush", bg: "linear-gradient(160deg,#fff4f2,#fbdde0)", color: "#6b3340" },
  midnight: { name: "Midnight Gold", bg: "linear-gradient(160deg,#14182e,#262b4a)", color: "#e9c981" },
  sage: { name: "Sage", bg: "linear-gradient(160deg,#f3f6ee,#d9e3cf)", color: "#3f5439" },
};

export const FONTS = {
  script: { name: "Script", names: '"Great Vibes",cursive', body: '"Cormorant Garamond",serif' },
  serif: { name: "Classic", names: '"Playfair Display",serif', body: '"Cormorant Garamond",serif' },
  modern: { name: "Modern", names: "Montserrat,sans-serif", body: "Montserrat,sans-serif" },
};

export const BORDERS = {
  double: { name: "Double" },
  single: { name: "Single" },
  dashed: { name: "Dashed" },
  ornate: { name: "Ornate" },
  floral: { name: "Floral" },
  dotted: { name: "Dotted" },
  classic: { name: "Thick & Thin" },
  deco: { name: "Art Deco" },
  scalloped: { name: "Scalloped" },
  arch: { name: "Arch" },
  flourish: { name: "Flourish" },
  botanical: { name: "Botanical" },
  none: { name: "None" },
};

export const DEFAULTS = {
  bride: "Ananya",
  groom: "Rohan",
  date: "2027-02-14",
  time: "6:30 PM",
  venue: "The Grand Pavilion",
  address: "12 Garden Road, Kolkata",
  message:
    "Together with their families,\nrequest the pleasure of your company\nat the celebration of their marriage.",
  rsvp: "2027-01-20",
  contact: "+91 98765 43210",
  theme: "blush",
  font: "script",
  border: "double",
  bgImage: "",
  bgOpacity: 0.35,
};

export function fmtDate(d) {
  if (!d) return "";
  const dt = new Date(d + "T00:00:00");
  if (isNaN(dt)) return d;
  return dt.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
