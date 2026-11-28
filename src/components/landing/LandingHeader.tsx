// Navigation Bar for Hisaab Bol — Minimal, Floating Glass Transition, Accessible Mobile Drawer
import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap, prefersReducedMotion } from '../../utils/gsapConfig';
import {
  Sparkles,
  ArrowRight,
  Menu,
  X,
  Radio,
  ChevronRight,
} from 'lucide-react';

export const LandingHeader: React.FC = () => {
  const { enterWorkspace, startGuidedDemo } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  // Phase 1 Hero Entrance: Navbar appears smoothly
  useEffect(() => {
    if (prefersReducedMotion() || !headerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, {
        y: -18,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, headerRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Handle ESC key to close mobile menu
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'py-2.5 sm:py-3 px-3 sm:px-6' : 'py-3.5 sm:py-5 px-4 sm:px-6'
      }`}
    >
      <div
        className={`max-w-7xl mx-auto transition-all duration-300 flex items-center justify-between ${
          isScrolled
            ? 'bg-[#F7F5EB]/90 backdrop-blur-xl border border-[#E2DEC9] rounded-full px-4 sm:px-6 py-2 shadow-hisaab-md'
            : 'px-1 sm:px-2 py-1'
        }`}
      >
        {/* Left: Hisaab Bol Logo */}
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center space-x-2.5 cursor-pointer group select-none min-h-[44px] text-left focus:outline-none"
          aria-label="Hisaab Bol Home"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#09251C] text-[#F7F5EB] border border-[#102F25] flex items-center justify-center font-serif text-base sm:text-lg font-bold shadow-hisaab-sm group-hover:scale-105 transition-transform">
            <span>ह</span>
          </div>
          <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#09251C]">
            Hisaab Bol
          </span>
        </button>

        {/* Middle: Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center space-x-8 text-[13px] font-sans font-medium text-[#09251C]/75"
        >
          <button
            onClick={() => scrollToSection('demo')}
            className="relative py-2 hover:text-[#09251C] transition-colors group"
          >
            <span>Product</span>
            <span className="absolute bottom-1 left-0 w-0 h-[1.5px] bg-[#F15A24] transition-all duration-300 group-hover:w-full" />
          </button>
          <button
            onClick={() => scrollToSection('voice-story')}
            className="relative py-2 hover:text-[#09251C] transition-colors group"
          >
            <span>How it works</span>
            <span className="absolute bottom-1 left-0 w-0 h-[1.5px] bg-[#F15A24] transition-all duration-300 group-hover:w-full" />
          </button>
          <button
            onClick={() => scrollToSection('impact')}
            className="relative py-2 hover:text-[#09251C] transition-colors group"
          >
            <span>Impact</span>
            <span className="absolute bottom-1 left-0 w-0 h-[1.5px] bg-[#F15A24] transition-all duration-300 group-hover:w-full" />
          </button>
        </nav>

        {/* Right: Desktop Actions */}
        <div className="hidden md:flex items-center space-x-3">
          <button
            onClick={startGuidedDemo}
            className="px-4 py-2 rounded-full text-[13px] font-sans font-semibold text-[#F15A24] hover:bg-[#F15A24]/10 transition-colors flex items-center space-x-1.5 min-h-[40px]"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Try Demo</span>
          </button>

          <button
            onClick={() => enterWorkspace('overview')}
            className="px-5 py-2.5 rounded-full bg-[#09251C] hover:bg-[#102F25] text-[#F7F5EB] font-sans font-semibold text-[13px] flex items-center space-x-2 shadow-hisaab-sm hover:shadow-hisaab-md transition-all min-h-[42px]"
          >
            <span>Enter Workspace</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#E6A07A]" />
          </button>
        </div>

        {/* Mobile Header: Logo on Left, Compact Workspace Pill + Menu Button on Right */}
        <div className="flex md:hidden items-center space-x-2">
          <button
            type="button"
            onClick={() => enterWorkspace('overview')}
            className="px-3.5 py-2 rounded-full bg-[#09251C] text-[#F7F5EB] font-sans text-xs font-semibold flex items-center space-x-1 shadow-hisaab-sm touch-target"
          >
            <span>Workspace</span>
            <ArrowRight className="w-3 h-3 text-[#E6A07A]" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="w-11 h-11 rounded-full text-[#09251C] bg-[#EEEBDD] hover:bg-[#E2DEC9] border border-[#E2DEC9] flex items-center justify-center transition-colors touch-target"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="md:hidden fixed inset-0 bg-[#09251C]/35 backdrop-blur-sm z-40"
              style={{ top: isScrolled ? '68px' : '72px' }}
            />

            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="md:hidden fixed inset-x-3 top-[72px] z-50 bg-[#F7F5EB] border border-[#E2DEC9] rounded-3xl shadow-hisaab-xl p-5 font-sans max-h-[calc(100vh-90px)] overflow-y-auto"
            >
              <div className="space-y-1.5 mb-5">
                <div className="px-3 py-1 text-[11px] font-mono uppercase tracking-widest text-[#77766E] font-semibold">
                  Explore Hisaab Bol
                </div>

                <button
                  onClick={() => scrollToSection('demo')}
                  className="w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-[#09251C] font-semibold text-sm hover:bg-[#EEEBDD] transition-colors touch-target text-left"
                >
                  <span>Product</span>
                  <ChevronRight className="w-4 h-4 text-[#77766E]" />
                </button>

                <button
                  onClick={() => scrollToSection('voice-story')}
                  className="w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-[#09251C] font-semibold text-sm hover:bg-[#EEEBDD] transition-colors touch-target text-left"
                >
                  <span>How it works</span>
                  <ChevronRight className="w-4 h-4 text-[#77766E]" />
                </button>

                <button
                  onClick={() => scrollToSection('impact')}
                  className="w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-[#09251C] font-semibold text-sm hover:bg-[#EEEBDD] transition-colors touch-target text-left"
                >
                  <span>Impact</span>
                  <ChevronRight className="w-4 h-4 text-[#77766E]" />
                </button>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    startGuidedDemo();
                  }}
                  className="w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-[#F15A24] font-bold text-sm bg-[#F15A24]/10 hover:bg-[#F15A24]/15 transition-colors touch-target text-left"
                >
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-[#F15A24]" />
                    <span>Try Demo</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#F15A24]" />
                </button>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#EEEBDD] border border-[#E2DEC9] space-y-1.5 mb-4 text-left">
                <div className="flex items-center space-x-2 text-xs font-mono text-[#09251C]">
                  <Radio className="w-3.5 h-3.5 text-[#F15A24] animate-pulse" />
                  <span className="font-semibold">Built for Delhi-NCR Trades</span>
                </div>
                <p className="text-xs text-[#77766E] leading-relaxed">
                  Voice-first agreements in Hindi, Hinglish & English with zero app installation for customers.
                </p>
              </div>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  enterWorkspace('overview');
                }}
                className="w-full py-3.5 rounded-full bg-[#09251C] text-[#F7F5EB] font-sans font-bold text-sm flex items-center justify-center space-x-2 shadow-hisaab-md active:scale-98 transition-all touch-target"
              >
                <span>Enter Workspace</span>
                <ArrowRight className="w-4 h-4 text-[#E6A07A]" />
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};
