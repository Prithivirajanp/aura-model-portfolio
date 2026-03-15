import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../utils/cn';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'AI Ads', path: '/ai-advertisements' },
  { name: 'Model', path: '/model' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 md:px-12 py-6",
        scrolled ? "bg-bg/80 backdrop-blur-lg py-4 border-b border-white/5" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center transition-transform duration-500 group-hover:rotate-[360deg]">
            <Zap size={20} className="text-bg" fill="currentColor" />
          </div>
          <span className="font-serif text-2xl font-bold tracking-tighter gold-gradient">AURA</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <Link 
              key={item.name} 
              to={item.path}
              className={cn(
                "nav-link",
                location.pathname === item.path && "active"
              )}
            >
              {item.name}
            </Link>
          ))}
          <Link to="/create-ai-ad" className="gold-button">
            Create AI Ad
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-gold"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-bg border-b border-white/5 p-8 md:hidden flex flex-col gap-6 items-center glass"
          >
            {navItems.map((item) => (
              <Link 
                key={item.name} 
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "nav-link text-lg",
                  location.pathname === item.path && "active"
                )}
              >
                {item.name}
              </Link>
            ))}
            <Link 
              to="/create-ai-ad" 
              onClick={() => setIsOpen(false)}
              className="gold-button w-full text-center"
            >
              Create AI Ad
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
