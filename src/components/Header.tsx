// Editorial Header Component for Hisaab Bol
import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Sparkles,
  Wifi,
  WifiOff,
  UserCheck,
  Wrench,
  RotateCcw,
  Volume2,
  VolumeX,
  ExternalLink,
} from 'lucide-react';

export const Header: React.FC = () => {
  const {
    currentScreen,
    navigate,
    isCustomerView,
    setIsCustomerView,
    isOfflineSimulated,
    toggleOfflineSimulation,
    startGuidedDemo,
    isDemoRunning,
    resetAllDemoData,
    isSpeaking,
    stopSpeaking,
  } = useApp();

  return (
    <header className="sticky top-0 z-40 bg-paper-base/90 backdrop-blur-md border-b border-paper-border transition-colors">
      {/* Offline Alert Strip */}
      {isOfflineSimulated && (
        <div className="bg-saffron-50 border-b border-saffron-200 px-4 py-1.5 text-xs text-saffron-900 font-mono flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <WifiOff className="w-3.5 h-3.5 text-saffron-600 animate-pulse" />
            <span>OFFLINE SIMULATION: Preserving draft locally in storage (Not Synced).</span>
          </div>
          <button
            onClick={toggleOfflineSimulation}
            className="underline font-bold text-saffron-700 hover:text-saffron-950 text-[11px]"
          >
            Reconnect Network
          </button>
        </div>
      )}

      {/* Main Bar */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand & Editorial Identity */}
        <div
          onClick={() => navigate('home')}
          className="flex items-center space-x-3 cursor-pointer group select-none"
        >
          <div className="w-9 h-9 rounded-xl bg-ink-900 text-paper-light border border-ink-700 flex items-center justify-center font-serif text-lg font-bold shadow-paper-sm group-hover:scale-105 transition-transform">
            <span>ह</span>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-serif text-2xl font-bold tracking-tight text-ink-950 leading-none">
                Hisaab Bol
              </span>
              <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-full bg-saffron-100 text-saffron-700 font-semibold border border-saffron-200/60">
                PROTOTYPE
              </span>
            </div>
            <p className="text-[11px] font-sans text-stone-500 hidden sm:block tracking-tight mt-0.5">
              Voice-First Shared Work Agreements • Delhi-NCR
            </p>
          </div>
        </div>

        {/* Worker Badge */}
        <div className="hidden lg:flex items-center space-x-2 px-3 py-1 rounded-full bg-paper-soft border border-paper-border text-xs text-ink-700">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span className="font-medium">Rajesh Kumar</span>
          <span className="text-stone-400">•</span>
          <span className="text-stone-500">Residential Electrician</span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-2">
          {/* Active Speech Playback Button */}
          {isSpeaking && (
            <button
              onClick={stopSpeaking}
              title="Stop audio read-back"
              className="px-2.5 py-1.5 rounded-full bg-red-100 text-red-800 border border-red-200 text-xs font-mono font-semibold flex items-center space-x-1.5 animate-pulse"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Speaking</span>
              <VolumeX className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Reset Demo Button */}
          <button
            onClick={resetAllDemoData}
            title="Reset to clean demonstration scenario"
            className="p-2 rounded-full hover:bg-paper-soft text-stone-500 hover:text-ink-900 border border-transparent hover:border-paper-border transition-all"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Offline Simulation Toggle */}
          <button
            onClick={toggleOfflineSimulation}
            title={isOfflineSimulated ? 'Reconnect Network' : 'Simulate Connection Drop'}
            className={`p-2 rounded-full text-xs font-mono transition-all border ${
              isOfflineSimulated
                ? 'bg-amber-100 border-amber-300 text-amber-900 font-bold'
                : 'hover:bg-paper-soft text-stone-500 hover:text-ink-900 border-transparent hover:border-paper-border'
            }`}
          >
            {isOfflineSimulated ? <WifiOff className="w-4 h-4" /> : <Wifi className="w-4 h-4" />}
          </button>

          {/* Switch to Customer View / Worker View Toggle */}
          <button
            onClick={() => {
              const nextState = !isCustomerView;
              setIsCustomerView(nextState);
              if (nextState) {
                navigate('customer_review');
              } else {
                navigate('agreement_review');
              }
            }}
            className={`px-3 py-1.5 rounded-full text-xs font-mono font-semibold flex items-center space-x-1.5 transition-all shadow-paper-sm ${
              isCustomerView
                ? 'bg-emerald-900 text-paper-light border border-emerald-700'
                : 'bg-paper-light hover:bg-paper-soft text-ink-800 border border-paper-border'
            }`}
          >
            {isCustomerView ? (
              <>
                <UserCheck className="w-3.5 h-3.5 text-emerald-300" />
                <span>Customer View</span>
              </>
            ) : (
              <>
                <Wrench className="w-3.5 h-3.5 text-saffron-500" />
                <span className="hidden sm:inline">Worker Studio</span>
                <span className="sm:hidden">Worker</span>
              </>
            )}
          </button>

          {/* PLAY DEMO BUTTON — National Hackathon Showcase */}
          <button
            onClick={startGuidedDemo}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold flex items-center space-x-1.5 transition-all shadow-paper-sm ${
              isDemoRunning
                ? 'bg-saffron-500 text-white ring-2 ring-saffron-400 animate-pulse'
                : 'bg-ink-900 hover:bg-ink-800 text-paper-light border border-ink-700 hover:shadow-glow-forest'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Play Demo</span>
          </button>
        </div>
      </div>
    </header>
  );
};
