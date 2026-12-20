import Card from "./components/Card.jsx";
import Form from "./components/Form.jsx";
import { DEFAULTS } from "./data.js";
import { useLocalState } from "./hooks.js";
import { Link, Route, Routes } from "react-router-dom";
import Upgrade from "./components/Upgrade.jsx";
import About from "./components/About.jsx";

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
      {/* <aside className="ad-banner" aria-label="Advertisement">
        <span>Advertisement</span>
      </aside> */}
      <header className="site-header">
        <nav className="navbar" aria-label="Main navigation">
          {/* <a className="brand" href="#top" aria-label="Wedding Invitation Maker home">
            <span className="brand-mark">WI</span>
            <span>Wedding Invitation Maker</span>
          </a> */}
          <Link className="brand" to="/" aria-label="Wedding Invitation Maker home">
          <span className="brand-mark">WI</span>
          <span>Wedding Invitation Maker</span>
        </Link>
          <div className="nav-menu">
            <Link to="/editor">Editor</Link>
            <Link to="/about">About</Link>
            <Link to="/upgrade">Upgrade</Link>
            <Link to="/preview">Preview</Link>
            <button type="button" className="nav-print" onClick={printInvitation}>
              Print
            </button>
          </div>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={
          <>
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
          </>
        }
      />
      <Route path="/preview" element={
        <main className="preview-only">
          <div className="stage" id="preview">
            <Card values={values} />
            <button className="btn" onClick={printInvitation}>
              Print / Save as PDF
            </button>
          </div>
        </main>
        // <div className="stage" id="preview">
        //     <Card values={values} />
        //     <button className="btn" onClick={printInvitation}>
        //       Print / Save as PDF
        //     </button>
        //   </div>
      } />
      <Route path="/about" element={<About />} />
      <Route path="/upgrade" element={ 
        <Upgrade/>
      } />  
      <Route path="/editor" element={ 
        <main className="app" id="editor">
          <Form values={values} setValues={setValues} />
          <div className="stage" id="preview">
            <Card values={values} />
            <button className="btn" onClick={printInvitation}>
              Print / Save as PDF
            </button>
          </div>
        </main>
      } />
      </Routes>
    </div>
  );
}
