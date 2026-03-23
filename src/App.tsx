import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Portfolio } from './pages/Portfolio';
import { AIAds } from './pages/AIAds';
import { CreateAIAd } from './pages/CreateAIAd';
import { ModelProfile } from './pages/ModelProfile';
import { Gallery } from './pages/Gallery';
import { Contact } from './pages/Contact';
import { Admin } from './pages/Admin';
import { AnimatePresence, motion } from 'framer-motion';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Footer = () => (
  <footer className="py-20 px-6 border-t border-white/5 bg-surface/10">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
      <div className="text-center md:text-left">
        <h2 className="font-serif text-3xl font-bold gold-gradient tracking-tighter mb-4">AURA</h2>
        <p className="text-muted text-xs font-light tracking-widest uppercase">Luxury Faces. Powerful Stories.</p>
      </div>

      <div className="flex gap-12 text-center md:text-left">
        <div className="space-y-4">
          <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-gold">Navigation</p>
          <ul className="space-y-2">
            <li><Link to="/portfolio" className="text-xs text-muted hover:text-white transition-colors">Portfolio</Link></li>
            <li><Link to="/ai-advertisements" className="text-xs text-muted hover:text-white transition-colors">AI Ads</Link></li>
            <li><Link to="/model" className="text-xs text-muted hover:text-white transition-colors">Model</Link></li>
          </ul>
        </div>
        <div className="space-y-4">
          <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-gold">Social</p>
          <ul className="space-y-2">
            <li><a href="#" className="text-xs text-muted hover:text-white transition-colors">Instagram</a></li>
            <li><a href="#" className="text-xs text-muted hover:text-white transition-colors">Twitter</a></li>
            <li><a href="#" className="text-xs text-muted hover:text-white transition-colors">Vimeo</a></li>
          </ul>
        </div>
      </div>

      <div className="text-center md:text-right">
        <p className="text-[10px] text-muted uppercase tracking-widest mb-2">© 2024 Aura Cinematic</p>
        <p className="text-[10px] text-muted/50 uppercase tracking-widest">Designed for Excellence</p>
      </div>
    </div>
  </footer>
);

const PageTransition = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/portfolio" element={<PageTransition><Portfolio /></PageTransition>} />
        <Route path="/ai-advertisements" element={<PageTransition><AIAds /></PageTransition>} />
        <Route path="/create-ai-ad" element={<PageTransition><CreateAIAd /></PageTransition>} />
        <Route path="/model" element={<PageTransition><ModelProfile /></PageTransition>} />
        <Route path="/gallery" element={<PageTransition><Gallery /></PageTransition>} />
        <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
        <Route path="/admin" element={<PageTransition><Admin /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <AnimatedRoutes />
        </main>
        <Footer />
      </div>
    </Router>
  );
}
