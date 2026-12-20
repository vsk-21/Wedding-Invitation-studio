import { Link } from "react-router-dom";

export default function Upgrade(){
    return (
        <section className="pricing-page">
      <div className="pricing-heading">
        <p className="pricing-eyebrow">SIMPLE PRICING</p>
        <h1>Choose your invitation plan</h1>
        <p>Start free, and upgrade when you’re ready for more.</p>
      </div>

      <div className="pricing-grid">
        <article className="pricing-card">
          <h2>Free</h2>
          <p className="plan-price">₹0 <span>forever</span></p>
          <p className="plan-description">Everything you need to create an invitation.</p>
          <ul>
            <li>Invitation editor</li>
            <li>Basic themes and borders</li>
            <li>Live preview</li>
            <li>Print or save as PDF</li>
          </ul>
          <Link className="plan-button secondary" to="/editor">
            Start for free
          </Link>
        </article>

        <article className="pricing-card featured">
          <span className="popular-label">MOST POPULAR</span>
          <h2>Pro</h2>
          <p className="plan-price">₹100 <span>per invitation</span></p>
          <p className="plan-description">More ways to make your invitation your own.</p>
          <ul>
            <li>Everything in Free</li>
            <li>Premium themes and designs</li>
            <li>Custom photo backgrounds</li>
            <li>High-resolution downloads</li>
            <li>No watermark</li>
          </ul>
          <button className="plan-button" type="button" disabled>
            Pro coming soon
          </button>
        </article>
      </div>

      <p className="pricing-note">
        Pro checkout isn’t connected yet.
      </p>
    </section>
    )
}