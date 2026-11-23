// Landing Footer for Hisaab Bol
import React from 'react';
import { useApp } from '../../context/AppContext';

export const LandingFooter: React.FC = () => {
  const { enterWorkspace, startGuidedDemo } = useApp();

  return (
    <footer className="bg-[#04120E] text-[#CADBD0] py-12 px-4 sm:px-6 border-t border-[#1E3B30] text-xs font-mono">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-[#10271F] text-[#F8F5EC] border border-[#1E3B30] flex items-center justify-center font-serif text-base font-bold">
            <span>ह</span>
          </div>
          <div>
            <span className="font-serif text-lg font-bold text-white block leading-none">
              Hisaab Bol
            </span>
            <span className="text-[10px] text-stone-400">
              Voice-First Shared Work Agreements • Delhi-NCR
            </span>
          </div>
        </div>

        {/* Links */}
        <div className="flex items-center space-x-6 text-[11px] text-stone-300">
          <button onClick={() => enterWorkspace('home')} className="hover:text-white transition-colors">
            Workspace
          </button>
          <button onClick={() => enterWorkspace('voice_capture')} className="hover:text-white transition-colors">
            Voice Studio
          </button>
          <button onClick={startGuidedDemo} className="hover:text-[#F6A84B] transition-colors">
            Guided Demo
          </button>
          <span className="text-stone-600">|</span>
          <span className="text-stone-400">Built for National Hackathon</span>
        </div>

        {/* Copyright */}
        <div className="text-[10px] text-stone-500">
          © {new Date().getFullYear()} Hisaab Bol. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

