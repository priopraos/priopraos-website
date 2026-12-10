import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Header from './components/Header';
import Footer, { safeSocialLinks, type SocialLink } from './components/Footer';
import Home from './pages/Home';
import TheEngine from './pages/TheEngine';
import Global from './pages/Global';
import LocumStation from './pages/LocumStation';
import About from './pages/About';
import Contact from './pages/Contact';
import Maintenance from './pages/Maintenance';

import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import NotFound from './pages/NotFound';
import { lazy, Suspense } from 'react';

// The methods page goes live with the Locum Station data hub (16 Nov 2026): compiled in only when switched on.
const SHOW_METHODS = import.meta.env.VITE_SHOW_METHODS === '1';
const Methods = SHOW_METHODS ? lazy(() => import('./pages/Methods')) : null;

const STATUS_URL = 'https://api.locumstation.co.uk/api/prioraos-status';
const POLL_INTERVAL_MS = 60_000; // re-check every 60 s

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  const [maintenance, setMaintenance] = useState(false);
  // Footer links switched on in Locum Station's Admin; none if the status cannot be read.
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([]);

  useEffect(() => {
    let cancelled = false;

    const check = () => {
      fetch(STATUS_URL, { cache: 'no-store' })
        .then(r => r.json())
        .then(d => {
          if (cancelled) return;
          setMaintenance(!!d.maintenance_mode);
          setSocialLinks(safeSocialLinks(d.social_links));
        })
        .catch(() => {
          if (cancelled) return;
          setMaintenance(false);
          setSocialLinks([]);
        });
    };

    check();
    const interval = setInterval(check, POLL_INTERVAL_MS);
    return () => { cancelled = true; clearInterval(interval); };
  }, []);

  if (maintenance) return <Maintenance />;

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-white">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/engine" element={<TheEngine />} />
          <Route path="/global" element={<Global />} />
          <Route path="/locum-station" element={<LocumStation />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          {Methods && <Route path="/methods" element={<Suspense fallback={null}><Methods /></Suspense>} />}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer socialLinks={socialLinks} />
      </div>
    </BrowserRouter>
  );
}

export default App;
