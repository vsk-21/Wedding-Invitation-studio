import Card from "./components/Card.jsx";
import Form from "./components/Form.jsx";
import { DEFAULTS } from "./data.js";
import { useLocalState } from "./hooks.js";

export default function App() {
  const [values, setValues] = useLocalState("invite-draft", DEFAULTS);

  const printInvitation = async () => {
    if (document.fonts?.ready) await document.fonts.ready;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => window.print());
    });
  };

  return (
    <div id="top">
      <header className="site-header">
        <nav className="navbar" aria-label="Main navigation">
          <a className="brand" href="#top" aria-label="Wedding Invitation Maker home">
            <span className="brand-mark">WI</span>
            <span>Wedding Invitation Maker</span>
          </a>
          <div className="nav-menu">
            <a href="#editor">Editor</a>
            <a href="#preview">Preview</a>
            <button type="button" className="nav-print" onClick={printInvitation}>
              Print
            </button>
          </div>
        </nav>
      </header>

      <section className="intro">
        <h1>Craft your perfect invitation</h1>
        <p>Fill in your details and watch the invitation update live.</p>
      </section>

      <main className="app" id="editor">
        <Form values={values} setValues={setValues} />
        <div className="stage" id="preview">
          <Card values={values} />
          <button className="btn" onClick={printInvitation}>
            Print / Save as PDF
          </button>
        </div>
      </main>
    </div>
  );
}
