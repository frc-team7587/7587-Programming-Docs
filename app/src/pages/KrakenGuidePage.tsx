import PixelArrow from '../PixelArrow';
import { Link } from 'react-router-dom';

export default function KrakenGuidePage() {
  return (
    <main className="page-shell guide-page">
      <Link className="back-link" to="/"><PixelArrow direction="left" /> All guides</Link>
      <p className="eyebrow">CTRE / PHOENIX 6</p>
      <h1>Kraken motors</h1>
      <p className="page-intro">A home for Team 7587 notes on Kraken X60 and X44 motors, Talon FX configuration, and Phoenix 6 code.</p>

      <section className="content-panel">
        <h2>Guide contents</h2>
        <p>This page is ready for the team's motor setup notes. Each topic can become its own section or a separate page as the handbook grows.</p>
        <ul>
          <li>Motor configuration and current limits</li>
          <li>Basic open-loop motor testing</li>
          <li>Phoenix 6 feedback, control requests, and examples</li>
        </ul>
        <p className="starter-note"><strong>Starter note:</strong> Add or update the guide content in <code>src/pages/KrakenGuidePage.tsx</code>.</p>
      </section>

      <a className="doc-link" href="https://v6.docs.ctr-electronics.com/en/stable/" target="_blank" rel="noreferrer">CTRE Phoenix 6 documentation <PixelArrow direction="external" /></a>
    </main>
  );
}
