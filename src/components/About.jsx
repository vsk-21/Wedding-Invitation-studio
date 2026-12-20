import { Link } from "react-router-dom";

const features = [
  {
    number: "01",
    title: "See it take shape",
    description: "Your invitation preview updates as you add names, dates, and celebration details.",
  },
  {
    number: "02",
    title: "Make it feel like yours",
    description: "Explore themes, typography, decorative borders, and photo backgrounds to find your style.",
  },
  {
    number: "03",
    title: "Print or save",
    description: "When your design feels just right, print it or save a PDF to share with your guests.",
  },
];

export default function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-copy">
          <p className="about-eyebrow">A LITTLE ABOUT US</p>
          <h1>Make room for a little more meaning.</h1>
          <p className="about-lead">
            The best invitations feel like the beginning of the celebration. This simple design studio
            helps you create one that feels personal, thoughtful, and unmistakably yours.
          </p>
          <div className="about-actions">
            <Link className="about-button" to="/editor">
              Create your invitation <span aria-hidden="true">→</span>
            </Link>
            <Link className="about-text-link" to="/preview">
              See a preview
            </Link>
          </div>
        </div>

        <div className="about-art" aria-label="Decorative sample wedding invitation">
          <div className="about-art-frame">
            <span className="about-art-kicker">TOGETHER WITH THEIR FAMILIES</span>
            <p className="about-art-names">A &amp; R</p>
            <span className="about-art-rule" />
            <span className="about-art-caption">INVITE YOU TO CELEBRATE</span>
            <span className="about-art-date">A DAY TO REMEMBER</span>
          </div>
          <span className="about-art-note">Made with love, for your day</span>
        </div>
      </section>

      <section className="about-story">
        <p className="about-eyebrow">THE IDEA</p>
        <h2>A lovely invitation, without the complicated process.</h2>
        <p>
          Start with the details that matter, then bring them together with a look you love. The editor
          keeps the process clear and creative, so you can focus on the people and moments behind the day.
        </p>
      </section>

      <section className="about-features" aria-labelledby="about-features-title">
        <div className="about-section-heading">
          <p className="about-eyebrow">MADE FOR YOUR MOMENT</p>
          <h2 id="about-features-title">From first draft to keepsake.</h2>
        </div>
        <div className="about-feature-grid">
          {features.map((feature) => (
            <article className="about-feature" key={feature.number}>
              <span className="about-feature-number">{feature.number}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-cta">
        <div>
          <p className="about-eyebrow">YOUR STORY, BEAUTIFULLY INVITED</p>
          <h2>Ready to make something personal?</h2>
        </div>
        <Link className="about-button about-button-light" to="/editor">
          Open the editor <span aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  );
}
