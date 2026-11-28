// Section 2: The Problem — Dark Forest Editorial Section with Smooth Scroll Convergence
import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap, prefersReducedMotion } from '../../utils/gsapConfig';
import { HelpCircle, ArrowRight, FileCheck2 } from 'lucide-react';

const QUESTION_FRAGMENTS = [
  { text: '“₹2,000?”', tag: 'Quoted', align: 'self-start' },
  { text: '“₹2,500 bola tha.”', tag: 'Memory Drift', align: 'self-end' },
  { text: '“Material included?”', tag: 'Materials', align: 'self-start' },
  { text: '“Extra sockets?”', tag: 'Scope', align: 'self-end' },
  { text: '“Advance kitna?”', tag: 'Payment', align: 'self-start' },
];

export const ProblemSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [organized, setOrganized] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.problem-reveal',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.problem-frag',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            once: true,
            onEnter: () => {
              setTimeout(() => setOrganized(true), 850);
            },
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="problem"
      ref={sectionRef}
      className="py-20 sm:py-28 px-4 sm:px-6 bg-[#09251C] text-[#F7F5EB] relative overflow-hidden text-left"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Editorial Problem Narrative */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            <div className="problem-reveal inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#102F25] border border-[#1B4335] text-[11px] font-mono uppercase tracking-wider text-[#E6A07A]">
              <span>The Reality on Site</span>
            </div>

            <h2 className="problem-reveal font-serif text-[clamp(2.35rem,7vw,4.5rem)] font-bold tracking-tight text-[#F7F5EB] leading-[0.96]">
              Kaam toh ho jaata hai. <br />
              <span className="italic font-normal text-[#F15A24]">Confusion baad mein hoti hai.</span>
            </h2>

            <p className="problem-reveal font-sans text-sm sm:text-base text-[#F7F5EB]/75 leading-relaxed max-w-lg">
              Most residential work is agreed verbally while standing in a hallway or holding tools.
              Days later, memories drift — leaving workers and homeowners trying to recall exact
              rates, material terms, and advances.
            </p>

            <div className="problem-reveal pt-2">
              <button
                type="button"
                onClick={() => setOrganized(!organized)}
                className="inline-flex items-center space-x-2 px-5 py-3 rounded-full bg-[#102F25] hover:bg-[#173F32] border border-[#1B4335] text-xs font-mono font-semibold text-[#F7F5EB] transition-colors touch-target"
              >
                <span>{organized ? 'Show scattered questions' : 'Organize into one shared record'}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#F15A24]" />
              </button>
            </div>
          </div>

          {/* Right: Conversation Fragments Organizing Into One Shared Record */}
          <div className="lg:col-span-6 rounded-3xl bg-[#102F25]/85 border border-[#1B4335] p-5 sm:p-8 shadow-hisaab-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#1B4335] text-[11px] font-mono">
              <span className="text-[#E6A07A] uppercase tracking-wider font-semibold">
                {organized ? 'Organized Shared Record' : 'Unrecorded Verbal Questions'}
              </span>
              <span className="text-[#F7F5EB]/55">
                {organized ? '5/5 Terms Clarified' : 'Memory Drift'}
              </span>
            </div>

            <div className="flex flex-col space-y-2.5 py-1">
              {QUESTION_FRAGMENTS.map((frag) => (
                <motion.div
                  key={frag.text}
                  layout
                  transition={{ type: 'spring', stiffness: 250, damping: 25 }}
                  className={`problem-frag flex items-center justify-between gap-3 px-4 py-3 rounded-2xl border transition-colors ${
                    organized
                      ? 'w-full bg-[#09251C] border-[#1B4335]'
                      : `${frag.align} w-[92%] sm:w-[82%] bg-[#09251C]/95 border-[#F15A24]/35`
                  }`}
                >
                  <div className="flex items-center space-x-2.5 min-w-0">
                    {organized ? (
                      <FileCheck2 className="w-4 h-4 text-[#6BC59A] shrink-0" />
                    ) : (
                      <HelpCircle className="w-4 h-4 text-[#F15A24] shrink-0" />
                    )}
                    <span className="font-serif text-sm sm:text-lg text-[#F7F5EB] leading-snug">
                      {frag.text}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#102F25] text-[#E6A07A] shrink-0">
                    {frag.tag}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#1B4335] flex items-center justify-between text-xs font-mono text-[#E6A07A]">
              <span>Verbal agreements deserve a shared memory.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
