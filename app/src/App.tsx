import { Link, Route, Routes } from 'react-router-dom';
import { guides } from './data/guides';
import HomePage from './pages/HomePage';
import KrakenGuidePage from './pages/KrakenGuidePage';
import RevGuidePage from './pages/RevGuidePage';

function NotFoundPage() {
  return (
    <main className="page-shell">
      <p className="eyebrow">404 / PAGE NOT FOUND</p>
      <h1>This page does not exist yet.</h1>
      <Link to="/">Return to the handbook home</Link>
    </main>
  );
}

export default function App() {
  return (
    <>
      <header className="site-header">
        <Link className="brand" to="/" aria-label="Team 7587 Programming home">
          <span className="brand-mark" aria-hidden="true">↗</span>
          <span><strong>7587</strong><span className="brand-divider"> / </span><small>PROGRAMMING</small></span>
        </Link>
        <Link className="header-link" to="/#resources">Resources ↗</Link>
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/guides/kraken" element={<KrakenGuidePage />} />
        <Route path="/guides/rev" element={<RevGuidePage />} />
        {/* ADD A PAGE ROUTE HERE when you create another guide page. */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <footer className="site-footer">FRC TEAM 7587 <span>•</span> PROGRAMMING HANDBOOK</footer>
    </>
  );
}
