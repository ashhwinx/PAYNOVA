import React from 'react';
import { motion } from 'framer-motion';
import { CaretDoubleRight } from '@phosphor-icons/react';
import { PaystraMark } from './PaystraLogo';

export function CtaBanner({ onOpenModal }) {
  return (
    <section className="w-full px-2 sm:px-4 pt-10 sm:pt-12 pb-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[22px] sm:rounded-[30px] paystra-cta-sky w-full px-4 sm:px-6 py-16 sm:py-24 text-center"
      >
        {/* Dreamy top-right sunbeam cloud glow */}
        <div
          className="pointer-events-none absolute -top-12 right-0 w-[520px] h-[300px] opacity-35"
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 75% 35%, rgba(255,255,255,0.85) 0%, transparent 72%)',
          }}
        />

        {/* Crisp Photorealistic Cumulus Cloud Bank PNG along bottom (unclipped natural height!) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 w-full overflow-hidden flex items-end justify-center">
          <img
            src="/images/clouds-cta.png"
            alt=""
            aria-hidden="true"
            className="w-full min-w-[700px] sm:min-w-[1050px] h-auto block select-none"
          />
        </div>

        {/* Centered Content */}
        <div className="relative z-10 max-w-[780px] mx-auto">
          {/* Frosted App Icon Badge */}
          <div className="mx-auto mb-7 w-[64px] h-[64px] rounded-[18px] bg-white/22 backdrop-blur-md border border-white/40 shadow-[0_14px_30px_-10px_rgba(0,75,165,0.32),inset_0_1px_1px_rgba(255,255,255,0.55)] flex items-center justify-center">
            <PaystraMark className="w-7 h-7" color="#FFFFFF" />
          </div>

          <h2 className="font-display text-[26px] sm:text-[40px] lg:text-[44px] font-semibold text-white tracking-[-0.03em] leading-[1.15]">
            Your Smarter Wallet Starts Today
          </h2>

          <p className="mt-3.5 sm:mt-4 text-[13.5px] sm:text-[16px] leading-[1.58] text-white/90 max-w-[500px] mx-auto">
            Join thousands of users who trust Paynova to manage payments, track
            spending, and grow their finances with confidence.
          </p>

          <div className="mt-7 sm:mt-8 flex items-center justify-center gap-2.5 sm:gap-3.5">
            <button
              type="button"
              onClick={() => onOpenModal('get-started')}
              className="h-[42px] sm:h-[46px] px-5 sm:px-7 rounded-full bg-white text-[#0081F1] text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.06em] shadow-[0_14px_30px_-8px_rgba(0,66,162,0.32)] hover:bg-[#F3F9FF] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
            >
              Get Started
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('demo')}
              className="glass-btn h-[42px] sm:h-[46px] px-4.5 sm:px-6 rounded-full text-white text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.06em] inline-flex items-center gap-1.5 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
            >
              Watch Demo
              <CaretDoubleRight size={14} weight="bold" />
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

