// Section 6: Payment Experience — Full-Width Dark Forest Ledger Band (Breaks 2-Col Monotony)
import React, { useState, useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../utils/gsapConfig';
import { IndianRupee, PlusCircle, RotateCcw } from 'lucide-react';
import { sounds } from '../../utils/soundEffects';

export const PaymentStorySection: React.FC = () => {
  const [secondPaymentRecorded, setSecondPaymentRecorded] = useState(false);
  const [displayPayments, setDisplayPayments] = useState(500);
  const [displayBalance, setDisplayBalance] = useState(2000);

  const sectionRef = useRef<HTMLElement | null>(null);
  const numRef = useRef({ payments: 500, balance: 2000 });

  useEffect(() => {
    const targetPayments = secondPaymentRecorded ? 1500 : 500;
    const targetBalance = secondPaymentRecorded ? 1000 : 2000;

    if (prefersReducedMotion()) {
      setDisplayPayments(targetPayments);
      setDisplayBalance(targetBalance);
      return;
    }

    const tween = gsap.to(numRef.current, {
      payments: targetPayments,
      balance: targetBalance,
      duration: 0.65,
      ease: 'power2.out',
      onUpdate: () => {
        setDisplayPayments(Math.round(numRef.current.payments));
        setDisplayBalance(Math.round(numRef.current.balance));
      },
    });

    return () => {
      tween.kill();
    };
  }, [secondPaymentRecorded]);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.payment-reveal',
        { y: 20, opacity: 0 },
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
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleSimulatePayment = () => {
    setSecondPaymentRecorded(true);
    sounds.playSuccess();
  };

  const handleReset = () => {
    setSecondPaymentRecorded(false);
    sounds.playUpdate();
  };

  const progressPercent = Math.round((displayPayments / 2500) * 100);

  return (
    <section
      ref={sectionRef}
      className="py-20 sm:py-28 px-4 sm:px-6 bg-[#09251C] text-[#F7F5EB] relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Top Row: Headline + Action */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 text-left">
          <div className="space-y-3 max-w-xl">
            <div className="payment-reveal inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#102F25] border border-[#1B4335] text-[11px] font-mono uppercase tracking-wider text-[#E6A07A] font-semibold">
              <IndianRupee className="w-3.5 h-3.5 text-[#F15A24]" />
              <span>Payment Records</span>
            </div>

            <h2 className="payment-reveal font-serif text-[clamp(2.25rem,6vw,4rem)] font-bold tracking-tight text-[#F7F5EB] leading-[1.0]">
              Payments recorded. <br />
              <span className="italic font-normal text-[#F15A24]">Balance calculated.</span>
            </h2>

            <p className="payment-reveal font-sans text-sm sm:text-base text-[#F7F5EB]/75 leading-relaxed">
              Agreement preserved. Log cash or UPI acknowledgments as work progresses so neither
              side has to guess what remains.
            </p>
          </div>

          <div className="payment-reveal self-start md:self-end">
            {!secondPaymentRecorded ? (
              <button
                type="button"
                onClick={handleSimulatePayment}
                className="px-6 py-4 rounded-full bg-[#F15A24] hover:bg-[#d94d1a] text-white font-sans font-bold text-sm flex items-center space-x-2 shadow-hisaab-lg transition-all touch-target"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Record ₹1,000 Payment</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleReset}
                className="px-5 py-3.5 rounded-full bg-[#102F25] hover:bg-[#173F32] border border-[#1B4335] text-[#F7F5EB] font-mono text-xs font-semibold flex items-center space-x-2 transition-colors touch-target"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#E6A07A]" />
                <span>Reset to Advance Only</span>
              </button>
            )}
          </div>
        </div>

        {/* Full-Width Oversized Ledger Numbers */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left" aria-live="polite">
          <div className="p-6 rounded-3xl bg-[#102F25] border border-[#1B4335] space-y-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#E6A07A] block">
              Agreement
            </span>
            <span className="font-serif text-4xl sm:text-5xl font-bold text-[#F7F5EB] tabular-nums block">
              ₹2,500
            </span>
            <span className="text-xs font-mono text-[#F7F5EB]/60 block">Original labour agreed</span>
          </div>

          <div className="p-6 rounded-3xl bg-[#102F25] border border-[#1B4335] space-y-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#E6A07A] block">
              {secondPaymentRecorded ? 'Total Recorded Paid' : 'Advance'}
            </span>
            <span className="font-serif text-4xl sm:text-5xl font-bold text-[#6BC59A] tabular-nums block">
              ₹{displayPayments.toLocaleString('en-IN')}
            </span>
            <span className="text-xs font-mono text-[#F7F5EB]/60 block">
              {secondPaymentRecorded ? '₹500 advance + ₹1,000 received' : 'Initial advance logged'}
            </span>
          </div>

          <div className="p-6 rounded-3xl bg-[#F7F5EB] text-[#09251C] border border-[#E2DEC9] space-y-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#77766E] block font-bold">
              Remaining Balance
            </span>
            <span className="font-serif text-4xl sm:text-5xl font-bold text-[#F15A24] tabular-nums block">
              ₹{displayBalance.toLocaleString('en-IN')}
            </span>
            <span className="text-xs font-mono text-[#77766E] block">
              Due upon completion
            </span>
          </div>
        </div>

        {/* Progress Track */}
        <div className="space-y-2.5 text-left">
          <div className="h-2.5 w-full rounded-full bg-[#102F25] overflow-hidden">
            <div
              className="h-full bg-[#F15A24] transition-all duration-500 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#F7F5EB]/65">
            <span>{progressPercent}% of agreed labour recorded</span>
            <span>Records of payments only — not online payment processing</span>
          </div>
        </div>
      </div>
    </section>
  );
};
