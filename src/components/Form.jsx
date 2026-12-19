import { useRef } from "react";
import { THEMES, FONTS, BORDERS, DEFAULTS } from "../data.js";

function Field({ label, children }) {
  return (
    <div>
      <label>{label}</label>
      {children}
    </div>
  );
}

function ChipGroup({ options, value, onChange }) {
  return (
    <div className="themes">
      {Object.entries(options).map(([key, opt]) => (
        <button
          key={key}
          type="button"
          className={"chip" + (value === key ? " on" : "")}
          onClick={() => onChange(key)}
        >
          {opt.name}
        </button>
      ))}
    </div>
  );
}

export default function Form({ values, setValues }) {
  const fileRef = useRef(null);
  const on = (k) => (e) => setValues({ ...values, [k]: e.target.value });
  const text = (k) => <input value={values[k]} onChange={on(k)} />;

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setValues({ ...values, bgImage: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const removePhoto = () => {
    setValues({ ...values, bgImage: "" });
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <div className="panel">
      <div className="row">
        <Field label="Bride">{text("bride")}</Field>
        <Field label="Groom">{text("groom")}</Field>
      </div>
      <div className="row">
        <Field label="Date">
          <input type="date" value={values.date} onChange={on("date")} />
        </Field>
        <Field label="Time">{text("time")}</Field>
      </div>
      <Field label="Venue">{text("venue")}</Field>
      <Field label="Address">{text("address")}</Field>
      <Field label="Message">
        <textarea value={values.message} onChange={on("message")} />
      </Field>
      <div className="row">
        <Field label="RSVP by">
          <input type="date" value={values.rsvp} onChange={on("rsvp")} />
        </Field>
        <Field label="Contact">{text("contact")}</Field>
      </div>
      <Field label="Theme">
        <ChipGroup options={THEMES} value={values.theme} onChange={(k) => setValues({ ...values, theme: k })} />
      </Field>
      <Field label="Name style">
        <ChipGroup options={FONTS} value={values.font} onChange={(k) => setValues({ ...values, font: k })} />
      </Field>
      <Field label="Border">
        <ChipGroup options={BORDERS} value={values.border} onChange={(k) => setValues({ ...values, border: k })} />
      </Field>
      <Field label="Background photo">
        <div className="upload-row">
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoUpload}
          />
          {values.bgImage && (
            <button type="button" className="btn" onClick={removePhoto}>
              Remove
            </button>
          )}
        </div>
        {values.bgImage && (
          <div className="opacity-row">
            <span>Opacity</span>
            <input
              type="range"
              min="0.1"
              max="1"
              step="0.05"
              value={values.bgOpacity ?? 0.35}
              onChange={(e) => setValues({ ...values, bgOpacity: parseFloat(e.target.value) })}
            />
            <span>{Math.round((values.bgOpacity ?? 0.35) * 100)}%</span>
          </div>
        )}
      </Field>
      <div style={{ marginTop: 16 }}>
        <button
          type="button"
          className="btn"
          onClick={() => {
            setValues(DEFAULTS);
            if (fileRef.current) fileRef.current.value = "";
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
