// Sticky Adaptive Landing Header for Hisaab Bol
import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  Menu,
  X,
  Radio,
  ExternalLink,
} from 'lucide-react';

export const LandingHeader: React.FC = () => {
  const { enterWorkspace, startGuidedDemo } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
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
          ? 'bg-[#F8F5EC]/90 backdrop-blur-md border-b border-[#E8E2D5] py-3 shadow-hisaab-sm'
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Left: Hisaab Bol Logo */}
        <div
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center space-x-3 cursor-pointer group select-none"
        >
          <div className="w-9 h-9 rounded-xl bg-[#10271F] text-[#F8F5EC] border border-[#1E3B30] flex items-center justify-center font-serif text-lg font-bold shadow-hisaab-sm group-hover:scale-105 transition-transform">
            <span>ह</span>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="font-serif text-2xl font-bold tracking-tight text-[#17221D]">
              Hisaab Bol
            </span>
          </div>
        </div>

        {/* Middle: Status Pill */}
        <div className="hidden lg:flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#EFEAE2]/80 border border-[#E8E2D5] text-xs font-mono text-[#17221D]/80 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-[#E85B27] animate-pulse" />
          <span>Voice-first agreements · Built for Bharat</span>
        </div>

        {/* Right: Navigation Links & Actions */}
        <div className="hidden md:flex items-center space-x-6 text-xs font-mono font-medium text-[#17221D]/80">
          <button
            onClick={() => scrollToSection('how-it-works')}
            className="hover:text-[#E85B27] transition-colors"
          >
            How it works
          </button>
          <button
            onClick={() => scrollToSection('story')}
            className="hover:text-[#E85B27] transition-colors"
          >
            Why Hisaab Bol
          </button>
          <button
            onClick={() => scrollToSection('demo')}
            className="hover:text-[#E85B27] transition-colors"
          >
            Interactive Demo
          </button>
          <button
            onClick={startGuidedDemo}
            className="flex items-center space-x-1 text-[#E85B27] hover:text-[#c5491c] font-bold transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Try Demo</span>
          </button>

          {/* Primary CTA: Enter Workspace */}
          <button
            onClick={() => enterWorkspace('home')}
            className="px-4 py-2 rounded-full bg-[#10271F] hover:bg-[#1E3B30] text-[#F8F5EC] font-sans font-bold text-xs flex items-center space-x-1.5 shadow-hisaab-sm hover:shadow-glow-green transition-all"
          >
            <span>Enter Workspace</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex md:hidden items-center space-x-2">
          <button
            onClick={() => enterWorkspace('home')}
            className="px-3 py-1.5 rounded-full bg-[#10271F] text-[#F8F5EC] font-mono text-[11px] font-bold"
          >
            Workspace
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-[#10271F] hover:bg-[#EFEAE2]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden bg-[#F8F5EC] border-b border-[#E8E2D5] px-5 py-4 space-y-3 font-mono text-xs shadow-hisaab-md"
        >
          <div className="flex items-center space-x-2 py-1 text-[#88857D]">
            <Radio className="w-3.5 h-3.5 text-[#E85B27]" />
            <span>Built for Independent Electricians</span>
          </div>
          <button
            onClick={() => scrollToSection('how-it-works')}
            className="block w-full text-left py-2 text-[#17221D] font-medium"
          >
            How it works
          </button>
          <button
            onClick={() => scrollToSection('story')}
            className="block w-full text-left py-2 text-[#17221D] font-medium"
          >
            Why Hisaab Bol
          </button>
          <button
            onClick={() => scrollToSection('demo')}
            className="block w-full text-left py-2 text-[#17221D] font-medium"
          >
            Interactive Demo
          </button>
          <button
            onClick={startGuidedDemo}
            className="block w-full text-left py-2 text-[#E85B27] font-bold"
          >
            ✦ Launch Guided Demo
          </button>
          <button
            onClick={() => enterWorkspace('home')}
            className="w-full py-3 rounded-full bg-[#10271F] text-[#F8F5EC] font-bold flex items-center justify-center space-x-2 shadow-hisaab-sm"
          >
            <span>Open Dedicated Workspace</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      )}
    </header>
  );
};
