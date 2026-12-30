import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Menu, X, ArrowUpRight, FileText, Cpu } from 'lucide-react';
import { profile } from '../data/profile';
import { SoundToggle } from './ui/SoundToggle';
import { sound } from '../utils/audioEngine';

export function Header({
  activeSection,
  currentPath,
  onNavigate,
  onNavigateRoute,
  onOpenCmdK,
  onOpenConnect,
  onOpenResume,
  onOpenExhibition,
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Ordered strictly top-to-bottom matching Home page sections
  const navItems = [
    { id: 'overview', label: 'Overview' },
    { id: 'deep-dives', label: 'Deep Dives' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Systems' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'about', label: 'About' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isNavItemActive = (item) => {
    if (currentPath.startsWith('/deep-dives') && item.id === 'deep-dives') return true;
    if (currentPath === '/photography' && item.id === 'gallery') return true;
    if (currentPath === '/about' && item.id === 'about') return true;
    if (currentPath === '/') {
      return activeSection === item.id;
    }
    return false;
  };

  const handleNavClick = (item) => {
    sound.playClick();
    setMobileMenuOpen(false);

    if (currentPath !== '/') {
      if (item.id === 'gallery') {
        onNavigateRoute('/photography');
        return;
      }
      if (item.id === 'about') {
        onNavigateRoute('/about');
        return;
      }
      if (item.id === 'overview') {
        onNavigateRoute('/');
        return;
      }
      onNavigateRoute(`/#${item.id}`);
      return;
    }

    onNavigate(item.id);
  };

  const isResumeActive = currentPath === '/resume';

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-center px-3 sm:px-6 pt-3 sm:pt-5 pointer-events-none print:hidden"
      >
        <div
          className={`pointer-events-auto w-full max-w-5xl px-3 sm:px-4 py-2 rounded-full transition-all duration-300 flex items-center justify-between gap-2 border ${
            isScrolled
              ? 'bg-[#040814]/88 backdrop-blur-2xl border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.6)]'
              : 'bg-[#040814]/70 backdrop-blur-xl border-white/10 shadow-lg'
          }`}
        >
          {/* Left Monogram Brand */}
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onNavigateRoute('/');
            }}
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-full shrink-0"
            aria-label="Go to Home Overview"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 via-indigo-500 to-cyan-400 p-[1px] shadow-sm shrink-0">
              <div className="w-full h-full bg-black rounded-full flex items-center justify-center font-mono font-bold text-xs text-white group-hover:scale-105 transition-transform">
                {profile.personal.initials}
              </div>
            </div>
            <span className="hidden xl:inline text-xs font-semibold text-white tracking-tight group-hover:text-blue-400 transition-colors">
              {profile.personal.preferredName}
            </span>
          </button>

          {/* Center Navigation Pill (Page Sections in Exact Scroll Order) */}
          <nav
            className="hidden md:flex items-center gap-0.5 lg:gap-1 bg-white/[0.03] p-1 rounded-full border border-white/5"
            aria-label="Main Navigation"
          >
            {navItems.map((item) => {
              const isActive = isNavItemActive(item);
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleNavClick(item)}
                  className={`relative px-2 lg:px-3 py-1.5 text-xs font-medium rounded-full transition-colors duration-200 whitespace-nowrap focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    isActive ? 'text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-white/10 rounded-full border border-white/10 shadow-[0_0_12px_rgba(255,255,255,0.1)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Separate Action Circles & Pills */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Separate Resume Circle / Pill */}
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setMobileMenuOpen(false);
                onNavigateRoute('/resume');
              }}
              aria-label="Open Complete Resume"
              title="Resume"
              className={`h-8 w-8 lg:w-auto lg:px-3 rounded-full border flex items-center justify-center gap-1.5 text-xs font-medium transition-all shrink-0 focus-visible:ring-2 focus-visible:ring-blue-500 ${
                isResumeActive
                  ? 'bg-white text-black border-white font-semibold shadow-[0_0_16px_rgba(255,255,255,0.25)]'
                  : 'bg-white/5 hover:bg-white/10 border-white/10 text-zinc-200 hover:text-white'
              }`}
            >
              <FileText size={13} />
              <span className="hidden lg:inline">Resume</span>
            </button>

            <SoundToggle />

            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onOpenCmdK();
              }}
              aria-label="Open Command Search (Cmd+K or Ctrl+K)"
              title="Search (⌘K)"
              className="flex items-center justify-center gap-1.5 h-8 w-8 lg:w-auto lg:px-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-400 hover:text-white text-xs font-mono transition-all duration-200 focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <Search size={13} />
              <kbd className="hidden lg:inline text-[10px] text-zinc-300">⌘K</kbd>
            </button>

            <button
              type="button"
              onClick={() => {
                sound.playWhoosh();
                onOpenConnect();
              }}
              className="hidden md:inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full bg-blue-500 hover:bg-blue-400 text-black font-semibold text-xs shadow-[0_0_16px_rgba(59,130,246,0.35)] transition-all hover:scale-105 active:scale-95 shrink-0 whitespace-nowrap"
            >
              <span>Connect</span>
              <ArrowUpRight size={13} />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-8 h-8 rounded-full bg-white/5 text-zinc-300 hover:text-white flex items-center justify-center transition-colors shrink-0 border border-white/10"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 top-20 z-50 md:hidden bg-[#050916]/95 backdrop-blur-2xl border border-white/15 rounded-3xl p-6 shadow-2xl print:hidden"
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => {
                const active = isNavItemActive(item);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item)}
                    className={`flex items-center justify-between p-3 rounded-2xl text-left text-sm font-medium transition-colors ${
                      active
                        ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                        : 'text-zinc-300 hover:bg-white/5'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_8px_#60a5fa]" />}
                  </button>
                );
              })}

              <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onNavigateRoute('/resume');
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-white text-black font-semibold text-xs"
                >
                  <FileText size={14} /> Complete Resume (/resume)
                </button>
                {onOpenExhibition && (
                  <button
                    type="button"
                    onClick={() => {
                      onOpenExhibition();
                      setMobileMenuOpen(false);
                    }}
                    className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-sky-500/10 text-sky-300 border border-sky-500/20 text-xs font-mono font-medium"
                  >
                    <Cpu size={14} /> Interactive 3D Exhibition
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    onOpenResume();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-white/5 text-zinc-200 text-xs font-mono"
                >
                  <FileText size={14} /> Quick Resume Modal
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onOpenCmdK();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-white/5 text-zinc-300 text-xs font-mono"
                >
                  <Search size={14} /> Search Portfolio (⌘K)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onOpenConnect();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-blue-500 text-black font-semibold text-xs"
                >
                  Connect
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
