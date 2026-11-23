// Mobile-First Adaptive Landing Header for Hisaab Bol
import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  Menu,
  X,
  Radio,
  ChevronRight,
  Wrench,
  Shield,
  Layers,
} from 'lucide-react';

export const LandingHeader: React.FC = () => {
  const { enterWorkspace, startGuidedDemo } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#F8F5EC]/95 backdrop-blur-md border-b border-[#E8E2D5] py-2.5 sm:py-3 shadow-hisaab-sm'
          : 'bg-transparent py-3 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 flex items-center justify-between">
        {/* Left: Hisaab Bol Brandmark */}
        <div
          onClick={() => {
            setMobileMenuOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center space-x-2.5 cursor-pointer group select-none min-h-[44px]"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#10271F] text-[#F8F5EC] border border-[#1E3B30] flex items-center justify-center font-serif text-base sm:text-lg font-bold shadow-hisaab-sm group-hover:scale-105 transition-transform">
            <span>ह</span>
          </div>
          <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#17221D]">
            Hisaab Bol
          </span>
        </div>

        {/* Middle Status Pill (Desktop only) */}
        <div className="hidden lg:flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#EFEAE2]/80 border border-[#E8E2D5] text-xs font-mono text-[#17221D]/80 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-[#E85B27] animate-pulse" />
          <span>Voice-first agreements · Built for Bharat</span>
        </div>

        {/* Right Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6 text-xs font-mono font-medium text-[#17221D]/80">
          <button
            onClick={() => scrollToSection('demo')}
            className="hover:text-[#E85B27] transition-colors py-2"
          >
            Product
          </button>
          <button
            onClick={() => scrollToSection('how-it-works')}
            className="hover:text-[#E85B27] transition-colors py-2"
          >
            How it works
          </button>
          <button
            onClick={() => scrollToSection('problem')}
            className="hover:text-[#E85B27] transition-colors py-2"
          >
            Impact
          </button>
          <button
            onClick={startGuidedDemo}
            className="flex items-center space-x-1 text-[#E85B27] hover:text-[#c5491c] font-bold transition-colors py-2"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Try demo</span>
          </button>

          <button
            onClick={() => enterWorkspace('overview')}
            className="px-4 py-2.5 rounded-full bg-[#10271F] hover:bg-[#1E3B30] text-[#F8F5EC] font-sans font-bold text-xs flex items-center space-x-1.5 shadow-hisaab-sm hover:shadow-glow-green transition-all touch-target"
          >
            <span>Enter workspace</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Header Actions */}
        <div className="flex md:hidden items-center space-x-2">
          <button
            onClick={() => enterWorkspace('overview')}
            className="px-3.5 py-2 rounded-full bg-[#10271F] text-[#F8F5EC] font-mono text-xs font-bold shadow-hisaab-sm touch-target flex items-center justify-center space-x-1"
          >
            <span>Workspace</span>
            <ArrowRight className="w-3 h-3 text-[#F6A84B]" />
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="w-11 h-11 rounded-xl text-[#10271F] bg-[#EFEAE2]/60 hover:bg-[#EFEAE2] flex items-center justify-center transition-colors touch-target"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Full-Screen Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden fixed inset-x-0 top-[57px] bg-[#F8F5EC] border-b border-[#E8E2D5] shadow-2xl p-5 font-mono text-sm max-h-[calc(100vh-57px)] overflow-y-auto"
          >
            <div className="space-y-1 mb-6">
              <div className="px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider text-[#88857D] font-bold">
                Navigation
              </div>

              <button
                onClick={() => scrollToSection('demo')}
                className="w-full flex items-center justify-between px-3.5 py-3.5 rounded-2xl text-[#10271F] font-bold hover:bg-[#EFEAE2] transition-colors touch-target text-left"
              >
                <span>Product (Live Demo)</span>
                <ChevronRight className="w-4 h-4 text-[#88857D]" />
              </button>

              <button
                onClick={() => scrollToSection('how-it-works')}
                className="w-full flex items-center justify-between px-3.5 py-3.5 rounded-2xl text-[#10271F] font-bold hover:bg-[#EFEAE2] transition-colors touch-target text-left"
              >
                <span>How It Works (4 Steps)</span>
                <ChevronRight className="w-4 h-4 text-[#88857D]" />
              </button>

              <button
                onClick={() => scrollToSection('problem')}
                className="w-full flex items-center justify-between px-3.5 py-3.5 rounded-2xl text-[#10271F] font-bold hover:bg-[#EFEAE2] transition-colors touch-target text-left"
              >
                <span>Impact (Why Hisaab Bol)</span>
                <ChevronRight className="w-4 h-4 text-[#88857D]" />
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  startGuidedDemo();
                }}
                className="w-full flex items-center justify-between px-3.5 py-3.5 rounded-2xl text-[#E85B27] font-bold bg-[#E85B27]/10 hover:bg-[#E85B27]/20 transition-colors touch-target text-left"
              >
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-[#E85B27]" />
                  <span>Launch Guided Demo Walkthrough</span>
                </div>
                <ChevronRight className="w-4 h-4 text-[#E85B27]" />
              </button>
            </div>

            {/* Quick Context Card & Primary CTA */}
            <div className="p-4 rounded-2xl bg-[#EFEAE2] border border-[#E8E2D5] space-y-3 mb-4">
              <div className="flex items-center space-x-2 text-xs font-mono text-[#10271F]">
                <Radio className="w-3.5 h-3.5 text-[#E85B27] animate-pulse" />
                <span className="font-semibold">Delhi-NCR Residential Electricians</span>
              </div>
              <p className="text-xs text-[#88857D] font-sans">
                Voice-first agreements in Hindi, Hinglish, and English with zero app installation for customers.
              </p>
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                enterWorkspace('overview');
              }}
              className="w-full py-4 rounded-2xl bg-[#10271F] text-[#F8F5EC] font-sans font-bold text-sm flex items-center justify-center space-x-2 shadow-hisaab-md active:scale-98 transition-all touch-target"
            >
              <span>Open Dedicated Workspace</span>
              <ArrowRight className="w-4 h-4 text-[#F6A84B]" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
