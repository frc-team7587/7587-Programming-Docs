import PixelArrow from '../PixelArrow';
import { Link } from 'react-router-dom';

// Add a repository here to display another card on the Examples page.
const examples = [
  {
    team: 'Team 7587 · Metuchen Momentum',
    title: 'Practice designs',
    description: 'Our 2026–27 practice projects include moving one motor, setting up a simple swerve drive, and rewriting Larry, our 2026 robot, to use Kraken motors in place of the original REV setup.',
    url: 'https://github.com/frc-team7587/26-27-Practice-Designs',
    theme: 'orange',
  },
  {
    team: 'Team 5000 · Hammerheads',
    title: '2026 Rebuilt robot',
    description: 'Explore the code the Hammerheads wrote for their 2026 Rebuilt competition robot.',
    url: 'https://github.com/hammerheads5000/2026Rebuilt',
    theme: 'green',
  },
  {
    team: 'LUNATECS',
    title: '2026 competition robot',
    description: 'Browse the LUNATECS competition robot code for the 2026 season.',
    url: 'https://github.com/LUNATECS/FRC-2026-CompetitionRobot',
    theme: 'green',
  },
];

export default function ExamplesPage() {
  return (
    <main className="page-shell guide-page">
      <Link className="back-link" to="/"><PixelArrow direction="left" /> Home</Link>
      <h1>Code examples</h1>
      <div className="guide-grid examples-grid">
        {examples.map(example => (
          <article key={example.url} className={`guide-card ${example.theme}`}>
            <p className="card-eyebrow">{example.team}</p>
            <h2>{example.title}</h2>
            <p>{example.description}</p>
            <a className="card-link" href={example.url} target="_blank" rel="noreferrer"
              aria-label={`View ${example.team} repository on GitHub (opens in a new tab)`}>
              View on GitHub <PixelArrow direction="external" />
            </a>
          </article>
        ))}
      </div>
    </main>
  );
}
