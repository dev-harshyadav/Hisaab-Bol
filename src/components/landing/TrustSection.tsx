// Section 9: Trust and Transparency
// "Record hona aur confirm hona alag hai."
import React from 'react';
import { ShieldCheck, User, Wrench, CheckCircle2, AlertCircle, FileText } from 'lucide-react';

export const TrustSection: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 px-4 sm:px-6 bg-[#F8F5EC] relative overflow-hidden text-left">
      <div className="max-w-6xl mx-auto">
        <div className="text-left max-w-2xl space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#EFEAE2] border border-[#E8E2D5] text-xs font-mono text-[#10271F]">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Mutual Transparency, Not Legal Bureaucracy</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-[#10271F] leading-[1.05]">
            Record hona aur confirm hona <br />
            <span className="italic font-normal text-[#E85B27]">alag hai.</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#17221D]/80 leading-relaxed">
            Hisaab Bol is not a legal arbitration court or complex contract service. It is a shared,
            living memory so that both parties have agreed to the exact same terms before the first
            wire is clipped.
          </p>
        </div>

        {/* 3-Tier Transparency Flow Diagram */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {/* Tier 1 */}
          <div className="p-7 rounded-3xl bg-[#FDFBF7] border border-[#E8E2D5] shadow-hisaab-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-[#E8E2D5] mb-4">
                <span className="text-xs font-mono font-bold text-stone-400">STAGE 01</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-blue-100 text-blue-900 font-bold">
                  Worker Reported
                </span>
              </div>
              <div className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-800 flex items-center justify-center mb-3">
                <Wrench className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#10271F] mb-2">
                Worker Side Recorded
              </h3>
              <p className="text-xs font-sans text-stone-600 leading-relaxed">
                Electrician captures the discussion. Extracted numbers are verified by the worker, but
                are strictly labeled “Awaiting Customer Confirmation”.
              </p>
            </div>
            <div className="pt-4 border-t border-[#E8E2D5] text-[11px] font-mono text-stone-400 mt-6">
              One-sided record only
            </div>
          </div>

          {/* Tier 2 */}
          <div className="p-7 rounded-3xl bg-[#FDFBF7] border border-[#E8E2D5] shadow-hisaab-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-[#E8E2D5] mb-4">
                <span className="text-xs font-mono font-bold text-stone-400">STAGE 02</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-bold">
                  Customer Reviewed
                </span>
              </div>
              <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mb-3">
                <User className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#10271F] mb-2">
                Customer Link Verification
              </h3>
              <p className="text-xs font-sans text-stone-600 leading-relaxed">
                Customer opens the zero-install mobile link. They inspect labour charges, confirm that
                materials are separate, and verify the agreed deadline.
              </p>
            </div>
            <div className="pt-4 border-t border-[#E8E2D5] text-[11px] font-mono text-stone-400 mt-6">
              Can request correction or clarify
            </div>
          </div>

          {/* Tier 3 */}
          <div className="p-7 rounded-3xl bg-[#10271F] text-[#F8F5EC] border border-[#1E3B30] shadow-hisaab-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-[#1E3B30] mb-4">
                <span className="text-xs font-mono font-bold text-[#F6A84B]">STAGE 03</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-900 text-emerald-300 font-bold border border-emerald-700">
                  Both Confirmed ✓
                </span>
              </div>
              <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mb-3">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#F8F5EC] mb-2">
                Mutual Truth Established
              </h3>
              <p className="text-xs font-sans text-[#CADBD0] leading-relaxed">
                Both parties have separately confirmed the identical version. Status locks into “Both
                Confirmed”. Any subsequent change creates a separate amendment.
              </p>
            </div>
            <div className="pt-4 border-t border-[#1E3B30] text-[11px] font-mono text-emerald-400 mt-6 font-bold">
              Shared mutual memory
            </div>
          </div>
        </div>

        {/* Disclaimer Note */}
        <div className="mt-8 p-4 rounded-2xl bg-[#EFEAE2] border border-[#E8E2D5] text-xs font-mono text-stone-600 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-base">ℹ️</span>
            <span>
              Hisaab Bol is designed to build mutual trust and transparent records between workers and
              households, not for legal arbitration.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

