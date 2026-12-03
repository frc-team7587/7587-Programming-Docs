import teamLogo from '../img/pixel-7587-logo.png';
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
      <p className="eyebrow">404 / PAGE NOT FOUND</p>
      <h1>This page does not exist yet.</h1>
      <Link to="/">Return to the handbook home</Link>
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

