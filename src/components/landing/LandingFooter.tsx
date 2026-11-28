// Landing Footer for Hisaab Bol
import React from 'react';
import { useApp } from '../../context/AppContext';

export const LandingFooter: React.FC = () => {
  const { enterWorkspace, startGuidedDemo } = useApp();

  return (
    <footer className="bg-[#061A14] text-[#F7F5EB]/75 py-10 px-4 sm:px-6 border-t border-[#102F25] text-xs font-mono">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-[#102F25] text-[#F7F5EB] border border-[#1B4335] flex items-center justify-center font-serif text-base font-bold">
            <span>ह</span>
          </div>
          <div className="text-left">
            <span className="font-serif text-lg font-bold text-[#F7F5EB] block leading-none">
              Hisaab Bol
            </span>
            <span className="text-[10px] text-[#77766E]">
              Voice-First Work Agreements · Delhi-NCR
            </span>
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-wrap items-center justify-center gap-5 text-[11px] text-[#F7F5EB]/80">
          <button
            onClick={() => enterWorkspace('overview')}
            className="hover:text-[#F15A24] transition-colors py-1"
          >
            Enter Workspace
          </button>
          <button
            onClick={() => enterWorkspace('voice_capture')}
            className="hover:text-[#F15A24] transition-colors py-1"
          >
            Voice Studio
          </button>
          <button
            onClick={startGuidedDemo}
            className="hover:text-[#E6A07A] transition-colors py-1"
          >
            Try Demo
          </button>
        </div>

        {/* Copyright */}
        <div className="text-[10px] text-[#77766E]">
          © {new Date().getFullYear()} Hisaab Bol
        </div>
      </div>
    </footer>
  );
};
