// Header component with Indian trade theme, demo controls, and sync status
import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Mic,
  Sparkles,
  RefreshCw,
  Wifi,
  WifiOff,
  UserCheck,
  Wrench,
  RotateCcw,
  Volume2,
  VolumeX,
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
    activeJob,
  } = useApp();

  return (
    <header className="bg-gradient-to-r from-orange-600 via-orange-700 to-amber-700 text-white shadow-lg sticky top-0 z-40">
      {/* Top Banner: Notice & Offline simulation */}
      {isOfflineSimulated && (
        <div className="bg-amber-500 text-amber-950 px-4 py-1.5 text-xs font-semibold flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <WifiOff className="w-4 h-4 animate-pulse text-red-900" />
            <span>OFFLINE SIMULATION ACTIVE: Changes preserved locally (Not Synced).</span>
          </div>
          <button
            onClick={toggleOfflineSimulation}
            className="underline hover:text-white text-xs font-bold"
          >
            Reconnect
          </button>
        </div>
      )}

      {/* Main Header Container */}
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Brand / Logo */}
        <div
          onClick={() => navigate('home')}
          className="flex items-center space-x-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform">
            <div className="relative">
              <Mic className="w-5 h-5 text-amber-300 animate-pulse" />
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-orange-700" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-extrabold tracking-tight font-serif text-white">
                Hisaab Bol
              </h1>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-amber-400/25 border border-amber-300/40 text-amber-200">
                PROTOTYPE
              </span>
            </div>
            <p className="text-xs text-orange-200/90 hidden sm:block">
              Voice-First Shared Work Agreements • Delhi-NCR
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-2">
          {/* Audio Speaking Indicator */}
          {isSpeaking && (
            <button
              onClick={stopSpeaking}
              title="Stop speech playback"
              className="px-2.5 py-1.5 bg-red-500/80 hover:bg-red-600 rounded-xl text-xs font-medium flex items-center space-x-1.5 animate-pulse shadow-md"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Speaking</span>
              <VolumeX className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Reset Demo */}
          <button
            onClick={resetAllDemoData}
            title="Reset to clean demo data"
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white/90 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Toggle Offline Simulation */}
          <button
            onClick={toggleOfflineSimulation}
            title={isOfflineSimulated ? 'Reconnect internet' : 'Simulate offline drop'}
            className={`p-2 rounded-xl text-xs font-medium transition-colors ${
              isOfflineSimulated
                ? 'bg-amber-400 text-amber-950 font-bold'
                : 'bg-white/10 hover:bg-white/20 text-white/90'
            }`}
          >
            {isOfflineSimulated ? <WifiOff className="w-4 h-4" /> : <Wifi className="w-4 h-4" />}
          </button>

          {/* Customer View Switcher */}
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
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all shadow-sm ${
              isCustomerView
                ? 'bg-emerald-500 text-white ring-2 ring-emerald-300'
                : 'bg-white/15 hover:bg-white/25 text-white'
            }`}
          >
            {isCustomerView ? (
              <>
                <UserCheck className="w-3.5 h-3.5 text-white" />
                <span>Customer View</span>
              </>
            ) : (
              <>
                <Wrench className="w-3.5 h-3.5 text-amber-300" />
                <span className="hidden sm:inline">Worker View</span>
                <span className="sm:hidden">Worker</span>
              </>
            )}
          </button>

          {/* PLAY DEMO BUTTON */}
          <button
            onClick={startGuidedDemo}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all shadow-md transform active:scale-95 ${
              isDemoRunning
                ? 'bg-amber-300 text-amber-950 ring-2 ring-amber-400 animate-bounce'
                : 'bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 hover:brightness-105'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-orange-900" />
            <span>Play Demo</span>
          </button>
        </div>
      </div>
    </header>
  );
};
