import React from 'react';
import { motion } from 'framer-motion';

export function SectionHeader({ eyebrow, title, subtitle, light = false, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`text-center max-w-[680px] mx-auto ${className}`}
    >
      <div className="inline-flex items-center gap-3 mb-3.5">
        <span
          className={`h-px w-6 ${
            light
              ? 'bg-gradient-to-r from-transparent to-white/65'
              : 'bg-gradient-to-r from-transparent to-[#2E90FA]/60'
          }`}
        />
        <span
          className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${
            light ? 'text-white/90' : 'text-[#2E90FA]'
          }`}
        >
          {eyebrow}
        </span>
        <span
          className={`h-px w-6 ${
            light
              ? 'bg-gradient-to-l from-transparent to-white/65'
              : 'bg-gradient-to-l from-transparent to-[#2E90FA]/60'
          }`}
        />
      </div>

      <h2
        className={`font-display text-[28px] sm:text-[40px] lg:text-[44px] font-semibold tracking-[-0.03em] leading-[1.14] px-1 ${
          light ? 'text-white' : 'text-[#111827]'
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-3.5 sm:mt-4 text-[13.5px] sm:text-[15.5px] leading-[1.58] max-w-[560px] mx-auto px-1 ${
            light ? 'text-white/85' : 'text-[#5B6472]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

