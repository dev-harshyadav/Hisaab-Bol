// Workspace Page 8: Settings & Preferences
import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import {
  Settings,
  User,
  Volume2,
  Globe,
  Wifi,
  WifiOff,
  RotateCcw,
  ShieldCheck,
  Check,
  Save,
} from 'lucide-react';
import { sounds } from '../../../utils/soundEffects';

export const SettingsPage: React.FC = () => {
  const {
    isOfflineSimulated,
    toggleOfflineSimulation,
    resetAllDemoData,
  } = useApp();

  const [workerName, setWorkerName] = useState('Rajesh Kumar (Mistri Ji)');
  const [workerTrade, setWorkerTrade] = useState('Residential Electrician');
  const [location, setLocation] = useState('Delhi-NCR (East & South Delhi)');
  const [phone, setPhone] = useState('+91 98101 23456');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    sounds.playSuccess();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 text-left">
      <div>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#10271F]">
          Settings & Preferences
        </h2>
        <p className="font-sans text-xs sm:text-sm text-[#88857D] mt-0.5">
          Manage your trade identity, spoken languages, audio alerts, and demo data
        </p>
      </div>

      {/* 1. Worker Profile Information */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#FDFBF7] border border-[#E8E2D5] shadow-hisaab-sm space-y-6">
        <div className="flex items-center space-x-3 pb-4 border-b border-[#E8E2D5]">
          <div className="w-10 h-10 rounded-2xl bg-[#10271F] text-[#F8F5EC] flex items-center justify-center font-serif text-base font-bold">
            R
          </div>
          <div>
            <h3 className="font-serif text-xl font-bold text-[#10271F]">
              Electrician Profile
            </h3>
            <span className="text-xs font-mono text-[#88857D]">
              Displayed on agreements and customer share deeds
            </span>
          </div>
        </div>

        <form onSubmit={handleSaveProfile} className="space-y-4 text-xs font-mono">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[#88857D] uppercase font-bold text-[10px] mb-1">
                Full Name:
              </label>
              <input
                type="text"
                value={workerName}
                onChange={e => setWorkerName(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-[#EFEAE2] border border-[#E8E2D5] font-sans font-bold text-[#10271F] focus:outline-none focus:ring-2 focus:ring-[#10271F]"
              />
            </div>

            <div>
              <label className="block text-[#88857D] uppercase font-bold text-[10px] mb-1">
                Trade / Profession:
              </label>
              <input
                type="text"
                value={workerTrade}
                onChange={e => setWorkerTrade(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-[#EFEAE2] border border-[#E8E2D5] font-sans font-bold text-[#10271F] focus:outline-none focus:ring-2 focus:ring-[#10271F]"
              />
            </div>

            <div>
              <label className="block text-[#88857D] uppercase font-bold text-[10px] mb-1">
                Operating Region:
              </label>
              <input
                type="text"
                value={location}
                onChange={e => setLocation(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-[#EFEAE2] border border-[#E8E2D5] font-sans font-medium text-[#10271F] focus:outline-none focus:ring-2 focus:ring-[#10271F]"
              />
            </div>

            <div>
              <label className="block text-[#88857D] uppercase font-bold text-[10px] mb-1">
                Contact Phone:
              </label>
              <input
                type="text"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-[#EFEAE2] border border-[#E8E2D5] font-mono font-medium text-[#10271F] focus:outline-none focus:ring-2 focus:ring-[#10271F]"
              />
            </div>
          </div>

          <div className="pt-2 flex items-center space-x-3">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full bg-[#10271F] hover:bg-[#1E3B30] text-white font-mono text-xs font-bold flex items-center space-x-1.5 shadow-hisaab-sm"
            >
              <Save className="w-3.5 h-3.5 text-[#F6A84B]" />
              <span>Save Changes</span>
            </button>
            {savedSuccess && (
              <span className="text-emerald-700 font-bold flex items-center space-x-1">
                <Check className="w-4 h-4" />
                <span>Profile updated!</span>
              </span>
            )}
          </div>
        </form>
      </div>

      {/* 2. Voice & Language Preferences */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#FDFBF7] border border-[#E8E2D5] shadow-hisaab-sm space-y-4 text-xs font-mono">
        <h3 className="font-serif text-xl font-bold text-[#10271F]">
          Speech Recognition & Language
        </h3>

        <div className="space-y-3">
          <div className="p-3.5 rounded-2xl bg-[#EFEAE2] flex items-center justify-between">
            <div>
              <span className="font-bold text-[#10271F] block">Primary Dialect</span>
              <span className="text-[11px] text-[#88857D]">Automatic language switching enabled</span>
            </div>
            <span className="px-3 py-1 rounded-full bg-white text-[#10271F] font-bold border border-[#E8E2D5]">
              Hinglish (hi-IN / en-IN)
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#EFEAE2] flex items-center justify-between">
            <div>
              <span className="font-bold text-[#10271F] block">Audio Sound Effects</span>
              <span className="text-[11px] text-[#88857D]">Synthesized Web Audio tones for mic and confirmations</span>
            </div>
            <span className="text-emerald-700 font-bold">Enabled ✓</span>
          </div>
        </div>
      </div>

      {/* 3. Offline Testing Simulator */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#FDFBF7] border border-[#E8E2D5] shadow-hisaab-sm space-y-4 text-xs font-mono">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-serif text-xl font-bold text-[#10271F]">
              Offline Site Simulator
            </h3>
            <span className="text-[11px] text-[#88857D]">
              Simulate network disconnection on remote basements and construction sites
            </span>
          </div>

          <button
            onClick={toggleOfflineSimulation}
            className={`px-4 py-2 rounded-full font-bold flex items-center space-x-1.5 transition-all ${
              isOfflineSimulated
                ? 'bg-amber-500 text-white shadow-hisaab-sm'
                : 'bg-[#EFEAE2] text-[#10271F] hover:bg-stone-200'
            }`}
          >
            {isOfflineSimulated ? (
              <>
                <WifiOff className="w-4 h-4" />
                <span>Simulated Offline</span>
              </>
            ) : (
              <>
                <Wifi className="w-4 h-4 text-emerald-700" />
                <span>Online (Normal)</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 4. Demo Data Reset */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#EFEAE2] border border-[#E8E2D5] space-y-3 text-xs font-mono">
        <h3 className="font-serif text-xl font-bold text-[#10271F]">
          Reset Demo Data
        </h3>
        <p className="text-[11px] text-[#88857D]">
          Restore the pristine initial state for hackathon judges (Sharma ji 3 fans agreement v1.0).
        </p>
        <button
          onClick={resetAllDemoData}
          className="px-5 py-2.5 rounded-full bg-white hover:bg-stone-100 text-[#10271F] border border-[#E8E2D5] font-bold flex items-center space-x-2"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#E85B27]" />
          <span>Reset All Scenarios</span>
        </button>
      </div>
    </div>
  );
};

