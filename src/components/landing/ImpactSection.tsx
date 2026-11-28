// Section 9: Impact Section — "Chhote kaam. Badi clarity."
import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../utils/gsapConfig';
import { CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

const INTENDED_VALUES = [
  {
    title: 'Shared agreement',
    desc: 'One clear record that both the independent worker and customer can read and confirm.',
  },
  {
    title: 'Clear scope',
    desc: 'Work items, labour charges, material ownership, and deadlines structured in plain terms.',
  },
  {
    title: 'Easier follow-up',
    desc: 'Share one browser link over WhatsApp so both sides refer to the exact same record.',
  },
  {
    title: 'Payment visibility',
    desc: 'Advances and subsequent payments are logged clearly alongside remaining balances.',
  },
  {
    title: 'Separate approval for additional work',
    desc: 'Extra sockets, fans, or repairs are proposed as explicit amendments rather than silent edits.',
  },
  {
    title: 'Better access to agreed information',
    desc: 'Ask a simple question later instead of digging through old chats or handwritten notes.',
  },
];

export const ImpactSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.impact-reveal',
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.09,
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
      id="impact"
      ref={sectionRef}
      className="py-20 sm:py-28 px-4 sm:px-6 bg-[#EEEBDD] border-t border-[#E2DEC9] relative overflow-hidden text-left"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Editorial Impact Statement */}
          <div className="lg:col-span-5 space-y-5">
            <div className="impact-reveal inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#F7F5EB] border border-[#E2DEC9] text-[11px] font-mono uppercase tracking-wider text-[#09251C] font-semibold">
              <Zap className="w-3.5 h-3.5 text-[#F15A24]" />
              <span>Designed for Bharat’s Trades</span>
            </div>

            <h2 className="impact-reveal font-serif text-[clamp(2.5rem,7vw,4.5rem)] font-bold tracking-tight text-[#09251C] leading-[0.96]">
              Chhote kaam. <br />
              <span className="italic font-normal text-[#F15A24]">Badi clarity.</span>
            </h2>

            <p className="impact-reveal font-sans text-sm sm:text-base text-[#09251C]/75 leading-relaxed">
              Starting with independent residential electricians in Delhi-NCR, Hisaab Bol aims to
              make everyday spoken agreements dependable for both skilled workers and households.
            </p>

            {/* Mutual Transparency Note */}
            <div className="impact-reveal p-5 rounded-3xl bg-[#09251C] text-[#F7F5EB] space-y-2">
              <div className="flex items-center space-x-2 text-xs font-mono text-[#E6A07A] uppercase font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>Core Principle</span>
              </div>
              <p className="font-serif text-lg sm:text-xl leading-snug">
                “Record hona aur confirm hona alag hai.”
              </p>
              <p className="text-xs font-sans text-[#F7F5EB]/75 leading-relaxed">
                A spoken note only becomes a mutual agreement when both the electrician and the
                customer confirm the same version.
              </p>
            </div>
          </div>

          {/* Right: Intended Value List */}
          <div className="lg:col-span-7 space-y-3">
            {INTENDED_VALUES.map((item, idx) => (
              <div
                key={item.title}
                className="impact-reveal p-5 rounded-2xl bg-[#F7F5EB] border border-[#E2DEC9] flex items-start space-x-3.5 shadow-hisaab-sm"
              >
                <div className="w-7 h-7 rounded-full bg-[#EEEBDD] border border-[#E2DEC9] text-[#F15A24] flex items-center justify-center shrink-0 mt-0.5 font-mono text-xs font-bold">
                  0{idx + 1}
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif text-xl font-bold text-[#09251C] flex items-center space-x-2">
                    <span>{item.title}</span>
                  </h3>
                  <p className="text-xs sm:text-sm font-sans text-[#77766E] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

