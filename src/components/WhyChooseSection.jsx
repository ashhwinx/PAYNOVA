import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Lightning,
  Sparkle,
  Globe,
  ChartLineUp,
  Wallet,
} from '@phosphor-icons/react';
import { SectionHeader } from './SectionHeader';

const BENEFITS = [
  {
    id: 'security',
    icon: ShieldCheck,
    title: 'Bank-Level Security',
    description:
      'Protect every payment with advanced encryption and multi-layer security.',
  },
  {
    id: 'transfers',
    icon: Lightning,
    title: 'Instant Transfers',
    description:
      'Send and receive money in seconds with fast, reliable, and seamless transactions.',
  },
  {
    id: 'ai',
    icon: Sparkle,
    title: 'AI Smart Insights',
    description:
      'Get personalized recommendations to track spending and improve your financial habits.',
  },
  {
    id: 'global',
    icon: Globe,
    title: 'Global Payments',
    description:
      'Pay merchants and transfer funds across multiple countries with ease.',
  },
  {
    id: 'tracking',
    icon: ChartLineUp,
    title: 'Real-Time Tracking',
    description:
      'Monitor your balance, payments, and transaction history instantly from one place.',
  },
  {
    id: 'wallet',
    icon: Wallet,
    title: 'All-in-One Wallet',
    description:
      'Manage cards, payments, savings, and digital assets in one secure wallet.',
  },
];

export function WhyChooseSection() {
  const [activeId, setActiveId] = useState('transfers');

  return (
    <section id="why" className="py-20 sm:py-24 lg:py-28 px-4 sm:px-6 max-w-[1160px] mx-auto">
      <SectionHeader
        eyebrow="Why Paynova"
        title="Why People Choose Paynova?"
        subtitle={
          <>
            Everything you need to manage your money securely, seamlessly, and
            smarter—designed to simplify every financial journey.
          </>
        }
      />

      <div className="mt-12 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {BENEFITS.map((item, idx) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;
          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              onMouseEnter={() => setActiveId(item.id)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className={`group text-left rounded-[22px] p-7 min-h-[250px] flex flex-col justify-between transition-all duration-300 cursor-pointer border ${
                isActive
                  ? 'paystra-feature-card-active border-transparent text-white -translate-y-0.5'
                  : 'bg-[#F7F7F8] border-transparent text-[#111827] hover:bg-[#F1F5F9]'
              }`}
            >
              {/* Icon Badge (Phosphor Icons) */}
              <div
                className={`w-[54px] h-[54px] rounded-full flex items-center justify-center transition-colors duration-300 ${
                  isActive
                    ? 'bg-white/20 border border-white/30 text-white backdrop-blur-sm'
                    : 'bg-[#ECEEF1] text-[#374151] group-hover:bg-[#E1EBF7] group-hover:text-[#0081F1]'
                }`}
              >
                <Icon size={24} weight="duotone" />
              </div>

              {/* Copy */}
              <div className="mt-14">
                <h3
                  className={`font-display text-[20px] font-semibold tracking-[-0.02em] ${
                    isActive ? 'text-white' : 'text-[#111827]'
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`mt-2.5 text-[13.5px] leading-[1.58] ${
                    isActive ? 'text-white/90' : 'text-[#5B6472]'
                  }`}
                >
                  {item.description}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
