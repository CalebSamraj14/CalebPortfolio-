import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Volume2, VolumeX, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';
import { isSfxEnabled, setSfxEnabled, unlockAudio } from '../utils/soundEffects';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sfxOn, setSfxOn] = useState(isSfxEnabled());

  useEffect(() => {
    const unlock = () => unlockAudio();
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  const toggleSfx = () => {
    const next = !sfxOn;
    setSfxOn(next);
    setSfxEnabled(next);
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const offsets = NAV_ITEMS.map(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return { id, top: Infinity };
        const rect = el.getBoundingClientRect();
        return { id, top: Math.abs(rect.top - 140) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActiveSection(offsets[0].id);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 lg:px-8 pt-4 transition-all duration-300">
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto max-w-6xl rounded-2xl transition-all duration-300 ${
          scrolled || mobileOpen
            ? 'glass-panel bg-[#090b13]/95 shadow-2xl shadow-black/60 px-5 py-3'
            : 'bg-transparent px-3 py-3'
        }`}
      >
        <div className="flex items-center justify-between">
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 text-left group"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 border border-white/10 font-display text-sm font-bold text-white group-hover:border-blue-400/50 transition-colors">
              CS
            </span>
            <span className="hidden sm:block font-display text-sm font-semibold tracking-wider text-white/90 group-hover:text-white">
              {PROFILE.name}
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-3.5 py-2 text-xs font-medium tracking-wider transition-colors rounded-lg ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-white/[0.08] border border-white/10 -z-10"
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* SFX Toggle & Mobile Menu Button */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleSfx}
              aria-label={sfxOn ? 'Mute sound effects' : 'Enable sound effects'}
              title={sfxOn ? 'SFX: ON' : 'SFX: OFF'}
              className="flex h-9 items-center gap-1.5 rounded-xl glass-panel px-3 text-[11px] font-mono-tech text-slate-300 hover:text-white hover:border-blue-400/40 transition-colors"
            >
              {sfxOn ? <Volume2 size={14} className="text-blue-400" /> : <VolumeX size={14} className="text-slate-500" />}
              <span className="hidden sm:inline">{sfxOn ? 'SFX ON' : 'SFX OFF'}</span>
            </button>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden flex h-10 w-10 items-center justify-center rounded-xl glass-panel text-slate-200 hover:text-white"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: 'easeInOut' }}
              className="lg:hidden overflow-hidden mt-3 pt-3 border-t border-white/10 bg-[#090b13]/95 rounded-xl px-2"
            >
              <div className="flex flex-col gap-1 pb-2">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.id)}
                      className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-medium tracking-widest transition-colors ${
                        isActive
                          ? 'bg-blue-500/15 text-blue-300 border border-blue-500/30'
                          : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
