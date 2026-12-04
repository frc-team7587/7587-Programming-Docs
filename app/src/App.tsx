import teamLogo from '../img/pixel-7587-logo.png';
import brokenRobot from '../img/robots/2026/pixel-2026-robot-broken.png';
import { useEffect } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ExamplesPage from './pages/ExamplesPage';
import MotorGuide from './pages/MotorGuide';
import Settings from './Settings';
import PixelCursor from './components/PixelCursor';

function NotFoundPage() {
  return (
    <main className="page-shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">ERROR 404</p>
          <h1>Page offline.</h1>
          <p className="hero-description">We couldn’t find a handbook page at this address.</p>
          <Link className="card-link" to="/">Back to handbook</Link>
        </div>
        <div className="hero-art"><img className="robot-art" src={brokenRobot} alt="Broken Team 7587 robot" /></div>
      </section>
    </main>
  );
}

export default function App() {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === '/' && location.hash === '#resources') {
      document.getElementById('resources')?.scrollIntoView({ block: 'start' });
    }
  }, [location]);

  return (
    <>
      <PixelCursor />
      <header className="site-header">
        <Link className="brand" to="/" aria-label="Team 7587 Programming home">
          <img className="team-logo" src={teamLogo} alt="" /><span><span className="brand-divider"> / </span><small>PROGRAMMING</small></span>
        </Link>
        <div className="header-actions">
          <Link className="header-link" to="/examples" aria-current={location.pathname === '/examples' ? 'page' : undefined}>Examples</Link>
          <Link className="header-link" to="/#resources">Resources</Link>
          <Settings />
        </div>
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/examples" element={<ExamplesPage />} />
        <Route path="/guides/kraken" element={<MotorGuide platform="Kraken" />} />
        <Route path="/guides/rev" element={<MotorGuide platform="REV" />} />
        {/* ADD A PAGE ROUTE HERE when you create another guide page. */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <footer className="site-footer">FRC TEAM 7587 <span>•</span> PROGRAMMING HANDBOOK</footer>
    </>
  );
}

