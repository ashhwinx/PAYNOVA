import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, AirplaneTilt, Bank, CaretRight } from '@phosphor-icons/react';
import { SectionHeader } from './SectionHeader';

const TRANSACTIONS = [
  {
    id: 'coffee',
    icon: Coffee,
    title: 'Coffee House',
    time: 'Today, 10:30 AM',
    amount: '-$4.50',
    positive: false,
  },
  {
    id: 'flight',
    icon: AirplaneTilt,
    title: 'Flight to Spain',
    time: 'Jun 30, 11:30 PM',
    amount: '-$320.00',
    positive: false,
  },
  {
    id: 'salary',
    icon: Bank,
    title: 'Salary',
    time: 'Jun 25, 09:00 AM',
    amount: '+$2,500.00',
    positive: true,
  },
];

function LogoGroup({ ariaHidden = false }) {
  return (
    <div
      aria-hidden={ariaHidden}
      className="flex items-center gap-12 sm:gap-16 lg:gap-20 pr-12 sm:pr-16 lg:pr-20 shrink-0"
    >
      {/* Epicurious */}
      <div className="flex items-center gap-2 text-[#111827] opacity-80 whitespace-nowrap">
        <span className="font-display text-[17px] font-semibold tracking-[-0.02em]">
          Epicurious
        </span>
      </div>

      {/* Acme Corp */}
      <div className="flex items-center gap-2 text-[#111827] opacity-85 whitespace-nowrap">
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current shrink-0" aria-hidden="true">
          <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" />
        </svg>
        <span className="font-display text-[16px] font-semibold tracking-[-0.02em]">
          Acme Corp
        </span>
      </div>

      {/* CloudWatch */}
      <div className="flex items-center gap-2 text-[#111827] opacity-85 whitespace-nowrap">
        <svg viewBox="0 0 24 24" className="w-5.5 h-5.5 fill-current shrink-0" aria-hidden="true">
          <path d="M6.5 19h11a4.5 4.5 0 0 0 .8-8.92A6 6 0 0 0 6.8 8.3 4.2 4.2 0 0 0 6.5 19Z" />
        </svg>
        <span className="font-display text-[16px] font-semibold tracking-[-0.02em]">
          CloudWatch
        </span>
      </div>

      {/* Nietzsche */}
      <div className="flex items-center gap-2 text-[#111827] opacity-85 whitespace-nowrap">
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="3.6" />
          <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1" />
        </svg>
        <span className="font-display text-[16px] font-semibold tracking-[-0.02em]">
          Nietzsche
        </span>
      </div>

      {/* Polymath */}
      <div className="flex items-center gap-2 text-[#111827] opacity-80 whitespace-nowrap">
        <span className="w-5 h-5 rounded-full border-2 border-current inline-block shrink-0" />
        <span className="font-display text-[16px] font-semibold tracking-[-0.02em]">
          Polymath
        </span>
      </div>
    </div>
  );
}

function PartnerLogos() {
  return (
    <div className="mt-14 pt-2 max-w-[1060px] mx-auto overflow-hidden logo-strip-mask">
      <div className="animate-logo-marquee">
        <LogoGroup />
        <LogoGroup ariaHidden />
      </div>
    </div>
  );
}

export function AboutSection({ onOpenModal }) {
  return (
    <section id="about" className="w-full px-2 sm:px-4">
      <div className="w-full bg-[#F7F7F8] rounded-[22px] sm:rounded-[30px] py-14 sm:py-22 px-4 sm:px-8 overflow-hidden">
        <div className="max-w-[1200px] mx-auto">
        <SectionHeader
          eyebrow="About Us"
          title="Built for Better Finance"
          subtitle="We believe managing your finances should be simple, secure, and accessible. Our platform combines intelligent technology with seamless payment experiences to help individuals and businesses take control of their money with confidence."
        />

        {/* Bento Grid */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 max-w-[1060px] mx-auto items-stretch">
          {/* Left Column Stats */}
          <div className="lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-5">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45 }}
              className="bg-white rounded-[18px] sm:rounded-[22px] p-4.5 sm:p-7 flex flex-col justify-between min-h-[126px] sm:min-h-[195px] border border-slate-100/80 shadow-[0_6px_20px_-10px_rgba(17,24,39,0.06)]"
            >
              <p className="font-display text-[28px] sm:text-[42px] font-medium tracking-[-0.03em] text-[#111827] tabular-nums leading-none">
                500K+
              </p>
              <p className="text-[12px] sm:text-[13px] font-medium text-[#6B7280] mt-5 sm:mt-8">Happy Users</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="bg-white rounded-[18px] sm:rounded-[22px] p-4.5 sm:p-7 flex flex-col justify-between min-h-[126px] sm:min-h-[195px] border border-slate-100/80 shadow-[0_6px_20px_-10px_rgba(17,24,39,0.06)]"
            >
              <p className="font-display text-[28px] sm:text-[42px] font-medium tracking-[-0.03em] text-[#111827] tabular-nums leading-none">
                $2.5B+
              </p>
              <p className="text-[12px] sm:text-[13px] font-medium text-[#6B7280] mt-5 sm:mt-8">
                Transactions Processed
              </p>
            </motion.div>
          </div>

          {/* Center Photo Card with Floating Recent Transactions Overlay */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative rounded-[24px] overflow-hidden min-h-[445px] sm:min-h-[460px] bg-[#2D94D6] shadow-[0_24px_50px_-20px_rgba(16,80,160,0.28)]"
          >
            {/* Upper Portrait Area positioned so her smiling face & headphones sit cleanly ABOVE Recent Transactions */}
            <div className="absolute inset-x-0 top-0 h-[76%] overflow-hidden">
              <img
                src="/images/about-woman.jpg"
                alt="Happy Paynova customer using headphones and smiling"
                className="w-full h-full object-cover object-[50%_58%]"
                style={{ filter: 'hue-rotate(12deg) saturate(1.12) brightness(1.03)' }}
              />
            </div>
            {/* Soft blue top atmospheric glaze */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(24,132,248,0.12) 0%, rgba(24,132,248,0.0) 40%, rgba(16,82,162,0.45) 100%)',
              }}
            />

            {/* Floating Recent Transactions Card */}
            <div className="absolute left-3.5 right-3.5 sm:left-4.5 sm:right-4.5 bottom-3.5 sm:bottom-4.5 bg-white rounded-[18px] p-3.5 px-4 shadow-[0_18px_40px_-10px_rgba(12,35,75,0.28)] border border-white">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-[13px] font-semibold text-[#111827]">
                  Recent Transactions
                </h3>
                <button
                  type="button"
                  onClick={() => onOpenModal('get-started')}
                  className="text-[11px] font-semibold text-[#0081F1] hover:text-[#0064C0] transition-colors cursor-pointer"
                >
                  View all
                </button>
              </div>

              <div className="space-y-1.5">
                {TRANSACTIONS.map((tx) => {
                  const Icon = tx.icon;
                  return (
                    <div
                      key={tx.id}
                      className="flex items-center justify-between py-1 px-1 rounded-xl hover:bg-[#F7F9FC] transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-8 h-8 rounded-full bg-[#EAF4FF] text-[#0081F1] flex items-center justify-center shrink-0">
                          <Icon size={15} weight="duotone" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[12px] font-semibold text-[#111827] truncate leading-tight">
                            {tx.title}
                          </p>
                          <p className="text-[10px] text-[#8B95A5] leading-tight mt-0.5">{tx.time}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <span
                          className={`text-[12px] font-semibold tabular-nums ${
                            tx.positive ? 'text-[#16A34A]' : 'text-[#EF4444]'
                          }`}
                        >
                          {tx.amount}
                        </span>
                        <CaretRight size={13} weight="bold" className="text-[#9CA3AF]" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Column Stats */}
          <div className="lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-5">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: 0.04 }}
              className="bg-white rounded-[18px] sm:rounded-[22px] p-4.5 sm:p-7 flex flex-col justify-between min-h-[126px] sm:min-h-[195px] border border-slate-100/80 shadow-[0_6px_20px_-10px_rgba(17,24,39,0.06)]"
            >
              <p className="font-display text-[28px] sm:text-[42px] font-medium tracking-[-0.03em] text-[#111827] tabular-nums leading-none">
                4.9/5
              </p>
              <p className="text-[12px] sm:text-[13px] font-medium text-[#6B7280] mt-5 sm:mt-8">
                Average User Rating
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="bg-white rounded-[18px] sm:rounded-[22px] p-4.5 sm:p-7 flex flex-col justify-between min-h-[126px] sm:min-h-[195px] border border-slate-100/80 shadow-[0_6px_20px_-10px_rgba(17,24,39,0.06)]"
            >
              <p className="font-display text-[28px] sm:text-[42px] font-medium tracking-[-0.03em] text-[#111827] tabular-nums leading-none">
                120+
              </p>
              <p className="text-[12px] sm:text-[13px] font-medium text-[#6B7280] mt-5 sm:mt-8">
                Banking Partners
              </p>
            </motion.div>
          </div>
        </div>

        {/* Partner Logos Strip */}
        <PartnerLogos />
        </div>
      </div>
    </section>
  );
}

