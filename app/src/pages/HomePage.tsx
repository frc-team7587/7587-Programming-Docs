import PixelArrow from '../PixelArrow';
import { useState } from 'react';
import robotArt from '../../img/robots/2026/pixel-2026-robot-intake-up.png';
import loweredArt from '../../img/robots/2026/pixel-2026-robot-intake-down.png';
import krakenArt from '../../img/pixel-kraken-motor.png';
import revMotorArt from '../../img/pixel-rev-neo-motor.png';
import { Link } from 'react-router-dom';
import { guides } from '../data/guides';

const resources = [
  { label: 'Phoenix 6 documentation', href: 'https://v6.docs.ctr-electronics.com/en/stable/' },
  { label: 'REVLib documentation', href: 'https://docs.revrobotics.com/revlib' },
  { label: 'WPILib documentation', href: 'https://docs.wpilib.org/' },
];

export default function HomePage() {
  const [lowered, setLowered] = useState(false);
  return (
    <main className="page-shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">FRC TEAM 7587 <span>/</span> FIELD MANUAL</p>
          <h1>Programming<br /><em>handbook.</em></h1>
          <p className="hero-description">Motor controllers, configuration notes, and Java examples for the Team 7587 programming crew.</p>
        </div>
        <button type="button" className="hero-art robot-toggle" aria-label="Lower robot intake"
          aria-pressed={lowered} onClick={() => setLowered(!lowered)}>
          <span className="robot-stage">
            <img className={`robot-art${lowered ? ' robot-art-lowered' : ''}`} src={lowered ? loweredArt : robotArt} alt="Team 7587's 2026 robot" />
          </span>
        </button>
      </section>

      <section className="section-block" aria-labelledby="motor-heading">
        <p className="eyebrow">HARDWARE REFERENCE</p>
        <h2 id="motor-heading">Motor platforms</h2>
        <div className="guide-grid">
          {guides.map((guide) => (
            <article className={`guide-card ${guide.theme}`} key={guide.slug}>
              <p className="card-eyebrow">
                <span className="motor-art-slot">
                  <img className={`motor-art motor-art-${guide.slug}`} src={guide.slug === 'kraken' ? krakenArt : revMotorArt} alt="" />
                </span>
                {guide.eyebrow}
              </p>
              <h3>{guide.title}</h3>
              <p>{guide.description}</p>
              <Link className="card-link" to={`/guides/${guide.slug}`}>
                <span>Open guide</span><PixelArrow direction="right" />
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
            <a key={resource.label} href={resource.href} target="_blank" rel="noreferrer">{resource.label} <PixelArrow direction="external" /></a>
          ))}
        </nav>
      </section>
    </main>
  );
}

