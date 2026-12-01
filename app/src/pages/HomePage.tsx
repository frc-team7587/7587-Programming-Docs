import { Link } from 'react-router-dom';
import { guides } from '../data/guides';

const resources = [
  { label: 'Phoenix 6 documentation', href: 'https://v6.docs.ctr-electronics.com/en/stable/' },
  { label: 'REVLib documentation', href: 'https://docs.revrobotics.com/revlib' },
  { label: 'WPILib documentation', href: 'https://docs.wpilib.org/' },
];

export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">FRC TEAM 7587 <span>/</span> FIELD MANUAL</p>
          <h1>Programming<br /><em>handbook.</em></h1>
          <p className="hero-description">Motor controllers, configuration notes, and Java examples for the Team 7587 programming crew.</p>
        </div>
        <div className="hero-art" aria-label="Abstract motor rotor illustration">
          <div className="rotor"><div className="rotor-hub" /></div>
          <span className="figure-caption">FIG. 01&nbsp;&nbsp; / &nbsp;&nbsp;ROTOR STUDY</span>
        </div>
      </section>

      <section className="section-block" aria-labelledby="motor-heading">
        <p className="eyebrow">HARDWARE REFERENCE</p>
        <h2 id="motor-heading">Motor platforms</h2>
        <div className="guide-grid">
          {guides.map((guide) => (
            <article className={`guide-card ${guide.theme}`} key={guide.slug}>
              <p className="card-eyebrow"><span className="card-icon" aria-hidden="true">⌘</span>{guide.eyebrow}</p>
              <h3>{guide.title}</h3>
              <p>{guide.description}</p>
              <Link className="card-link" to={`/guides/${guide.slug}`}>
                <span>Open guide</span><span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block resources" id="resources" aria-labelledby="resources-heading">
        <p className="eyebrow">REFERENCE DESK</p>
        <h2 id="resources-heading">Resources</h2>
        <nav className="resource-links" aria-label="External documentation">
          {resources.map((resource) => (
            <a key={resource.label} href={resource.href} target="_blank" rel="noreferrer">{resource.label} ↗</a>
          ))}
        </nav>
      </section>
    </main>
  );
}
