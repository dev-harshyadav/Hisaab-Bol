// Section 8: Mobile Product Showcase — Multi-Screen Horizontal Snap Gallery
// Breaks layout repetition & displays real Hisaab Bol mobile screens side-by-side without duplicating a lone phone frame
import React, { useEffect, useRef } from 'react';
import { useApp, WorkspacePage } from '../../context/AppContext';
import { gsap, prefersReducedMotion } from '../../utils/gsapConfig';
import {
  ListChecks,
  Mic,
  FileText,
  Clock,
  IndianRupee,
  UserCheck,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

interface ShowcaseCard {
  id: string;
  label: string;
  title: string;
  workspaceTarget: WorkspacePage;
  icon: React.ComponentType<{ className?: string }>;
  content: React.ReactNode;
}

const SHOWCASE_CARDS: ShowcaseCard[] = [
  {
    id: 'list',
    label: 'Agreement list',
    title: 'Active Jobs Ledger',
    workspaceTarget: 'agreements',
    icon: ListChecks,
    content: (
      <div className="space-y-2 text-left">
        {[
          { name: 'Sharma Ji', scope: '5 Fans, 8 Lights', bal: '₹1,400 due', status: 'Confirmed' },
          { name: 'Verma Sahab', scope: 'MCB & Wiring', bal: '₹1,800 due', status: 'Pending' },
          { name: 'Pooja Ji', scope: '4 Lights, 1 Fan', bal: '₹500 due', status: 'Confirmed' },
        ].map((item) => (
          <div
            key={item.name}
            className="p-2.5 rounded-xl bg-[#EEEBDD] border border-[#E2DEC9] flex items-center justify-between text-xs"
          >
            <div>
              <div className="font-serif text-sm font-bold text-[#09251C]">{item.name}</div>
              <div className="text-[10px] font-mono text-[#77766E]">{item.scope}</div>
            </div>
            <div className="text-right font-mono">
              <div className="text-[11px] font-bold text-[#F15A24] tabular-nums">{item.bal}</div>
              <div className="text-[9px] text-[#164E3B]">{item.status}</div>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 'capture',
    label: 'Voice capture',
    title: 'Voice Studio',
    workspaceTarget: 'voice_studio',
    icon: Mic,
    content: (
      <div className="p-4 rounded-2xl bg-[#09251C] text-[#F7F5EB] text-center space-y-3">
        <div className="w-12 h-12 rounded-full bg-[#F15A24] mx-auto flex items-center justify-center">
          <Mic className="w-5 h-5 text-white" />
        </div>
        <p className="text-xs font-serif italic text-left text-[#F7F5EB]/90">
          “Sharma ji ke ghar 5 fans aur 8 lights lagane hain. Labour 2500. Material customer ka.”
        </p>
      </div>
    ),
  },
  {
    id: 'review',
    label: 'Agreement review',
    title: 'Agreement Deed',
    workspaceTarget: 'deed_review',
    icon: FileText,
    content: (
      <div className="p-3.5 rounded-2xl bg-[#EEEBDD] border border-[#E2DEC9] space-y-2 text-left text-xs font-mono">
        <div className="flex justify-between font-bold text-[#09251C]">
          <span>Sharma Ji · v1.0</span>
          <span className="text-[#164E3B]">Verified</span>
        </div>
        <div className="p-2 rounded-lg bg-[#F7F5EB] border border-[#E2DEC9] tabular-nums">
          5 Fans + 8 Lights · ₹2,500
        </div>
        <div className="p-2 rounded-lg bg-[#F7F5EB] border border-[#E2DEC9]">
          Material: Customer Supplied
        </div>
      </div>
    ),
  },
  {
    id: 'timeline',
    label: 'Amendment timeline',
    title: 'Amendment Log',
    workspaceTarget: 'changes',
    icon: Clock,
    content: (
      <div className="space-y-2 text-left text-xs font-mono">
        <div className="p-2.5 rounded-xl bg-[#EEEBDD] border border-[#E2DEC9] tabular-nums">
          v1.0 Confirmed · ₹2,500
        </div>
        <div className="p-2.5 rounded-xl bg-[#F7F5EB] border-2 border-[#F15A24]/50">
          <span className="text-[#F15A24] font-bold block tabular-nums">+4 Extra Sockets (+₹400)</span>
          <span className="text-[10px] text-[#77766E] tabular-nums">Approved → ₹2,900</span>
        </div>
      </div>
    ),
  },
  {
    id: 'payments',
    label: 'Payment records',
    title: 'Payments & Balances',
    workspaceTarget: 'payments',
    icon: IndianRupee,
    content: (
      <div className="space-y-2 text-left text-xs font-mono tabular-nums">
        <div className="p-2.5 rounded-xl bg-[#09251C] text-[#F7F5EB] flex justify-between items-center">
          <span>Balance</span>
          <span className="font-serif text-lg font-bold text-[#F15A24]">₹1,000</span>
        </div>
        <div className="p-2 rounded-xl bg-[#EEEBDD] border border-[#E2DEC9] flex justify-between">
          <span>Advance</span>
          <span className="font-bold text-[#164E3B]">₹500</span>
        </div>
        <div className="p-2 rounded-xl bg-[#EEEBDD] border border-[#E2DEC9] flex justify-between">
          <span>2nd Payment</span>
          <span className="font-bold text-[#164E3B]">₹1,000</span>
        </div>
      </div>
    ),
  },
  {
    id: 'customer',
    label: 'Customer confirmation',
    title: 'Customer Link View',
    workspaceTarget: 'awaiting',
    icon: UserCheck,
    content: (
      <div className="p-3.5 rounded-2xl bg-[#EEEBDD] border border-[#E2DEC9] space-y-2.5 text-left">
        <div className="text-[10px] font-mono text-[#77766E]">Zero-install browser link</div>
        <div className="font-serif text-base font-bold text-[#09251C] tabular-nums">
          5 Fans, 8 Lights · ₹2,500
        </div>
        <div className="w-full py-2 rounded-full bg-[#164E3B] text-[#F7F5EB] text-[11px] font-mono font-bold flex items-center justify-center space-x-1">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Hisaab Manzoor Hai</span>
        </div>
      </div>
    ),
  },
];

export const MobileShowcaseSection: React.FC = () => {
  const { enterWorkspace } = useApp();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.showcase-card',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 sm:py-28 px-4 sm:px-6 bg-[#F7F5EB] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 text-left">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#EEEBDD] border border-[#E2DEC9] text-[11px] font-mono uppercase tracking-wider text-[#13251D] font-semibold">
              <span>Mobile-First Workspace</span>
            </div>

            <h2 className="font-serif text-[clamp(2.25rem,6.5vw,4.1rem)] font-bold tracking-tight text-[#09251C] leading-[0.98]">
              Designed for one thumb <br />
              <span className="italic font-normal text-[#F15A24]">on a busy workday.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => enterWorkspace('overview')}
            className="self-start md:self-end px-6 py-3.5 rounded-full bg-[#09251C] hover:bg-[#102F25] text-[#F7F5EB] font-sans font-bold text-sm inline-flex items-center space-x-2 shadow-hisaab-md transition-all touch-target"
          >
            <span>Open Full Workspace</span>
            <ArrowRight className="w-4 h-4 text-[#E6A07A]" />
          </button>
        </div>

        {/* Mobile Swipe Hint */}
        <div className="flex md:hidden items-center justify-between text-[11px] font-mono text-[#77766E]">
          <span>Swipe horizontally to explore screens</span>
          <span>→</span>
        </div>

        {/* Swipeable Snap Gallery on Mobile, Clean 3-Column Screen Grid on Desktop */}
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-2">
          {SHOWCASE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                className="showcase-card min-w-[280px] sm:min-w-[310px] md:min-w-0 snap-center rounded-3xl bg-[#F7F5EB] border border-[#E2DEC9] shadow-hisaab-md p-5 flex flex-col justify-between space-y-4 hover:border-[#09251C]/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-[#E2DEC9] mb-4">
                    <div className="flex items-center space-x-2 text-left">
                      <div className="w-8 h-8 rounded-xl bg-[#EEEBDD] text-[#09251C] flex items-center justify-center">
                        <Icon className="w-4 h-4 text-[#F15A24]" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono uppercase text-[#77766E] block">
                          {card.label}
                        </span>
                        <h3 className="font-serif text-lg font-bold text-[#09251C] leading-none">
                          {card.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {card.content}
                </div>

                <button
                  type="button"
                  onClick={() => enterWorkspace(card.workspaceTarget)}
                  className="w-full py-2.5 rounded-full bg-[#EEEBDD] hover:bg-[#09251C] text-[#09251C] hover:text-[#F7F5EB] font-mono text-xs font-semibold flex items-center justify-center space-x-1.5 transition-colors touch-target"
                >
                  <span>Open {card.label}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
