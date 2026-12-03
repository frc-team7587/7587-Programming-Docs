import PixelArrow from '../PixelArrow';
import { Link } from 'react-router-dom';

export default function RevGuidePage() {
  return (
    <main className="page-shell guide-page">
      <Link className="back-link" to="/"><PixelArrow direction="left" /> All guides</Link>
      <p className="eyebrow">REV ROBOTICS / REVLIB</p>
      <h1>REV motors</h1>
      <p className="page-intro">A home for Team 7587 notes on NEO motors, SPARK MAX controllers, and REVLib code.</p>

      <section className="content-panel">
        <h2>Guide contents</h2>
        <p>This page is ready for REV motor notes. Add setup steps, code examples, and team-specific lessons here.</p>
        <ul>
          <li>SPARK MAX setup and CAN IDs</li>
          <li>NEO motor configuration and current limits</li>
          <li>REVLib closed-loop examples</li>
        </ul>
        <p className="starter-note"><strong>Starter note:</strong> Add or update the guide content in <code>src/pages/RevGuidePage.tsx</code>.</p>
      </section>

      <a className="doc-link" href="https://docs.revrobotics.com/revlib" target="_blank" rel="noreferrer">REVLib documentation <PixelArrow direction="external" /></a>
    </main>
  );
}
