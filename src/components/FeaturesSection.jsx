import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CaretRight,
  Check,
  ArrowsDownUp,
  Sparkle,
  DotsThreeVertical,
} from '@phosphor-icons/react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  AreaChart,
  Area,
  ReferenceArea,
  ReferenceDot,
  XAxis,
  YAxis,
} from 'recharts';
import { SectionHeader } from './SectionHeader';

const AI_BAR_DATA = [
  { name: 'W1', val: 14 },
  { name: 'W2', val: 22 },
  { name: 'W3', val: 34 },
  { name: 'W4', val: 56 },
  { name: 'W5', val: 70 },
  { name: 'W6', val: 96 },
];

const CASHFLOW_DATA = [
  { x: 0, v: 36 },
  { x: 1, v: 52 },
  { x: 2, v: 46 },
  { x: 3, v: 30 },
  { x: 4, v: 42 },
  { x: 5, v: 78 },
  { x: 6, v: 72 },
  { x: 7, v: 55 },
  { x: 8, v: 64 },
  { x: 9, v: 86 },
  { x: 10, v: 70 },
];

export function FeaturesSection() {
  const [selectedCard, setSelectedCard] = useState('apple');
  const [transferPulse, setTransferPulse] = useState(false);

  const handleTransferDemo = () => {
    setTransferPulse(true);
    setTimeout(() => setTransferPulse(false), 900);
  };

  return (
    <section id="features" className="py-20 sm:py-24 lg:py-28 px-4 sm:px-6 max-w-[1160px] mx-auto">
      <SectionHeader
        eyebrow="Features"
        title={
          <>
            Powerful Features,
            <br />
            Built for Everyday Finance
          </>
        }
        subtitle={
          <>
            Everything you need to pay, save, track, and manage your finances with
            confidence — all within one beautifully designed digital wallet.
          </>
        }
      />

      <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* 1. Smart Wallet Management */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="bg-[#F7F7F8] rounded-[22px] sm:rounded-[26px] p-5 sm:p-8 flex flex-col justify-between min-h-[395px] sm:min-h-[465px] overflow-hidden"
        >
          {/* Visual Mockup */}
          <div className="relative flex items-center justify-center pt-4 sm:pt-5 pb-8 sm:pb-10 flex-1">
            {/* Fanned Back Cards */}
            <div className="absolute w-[220px] sm:w-[278px] h-[238px] sm:h-[256px] rounded-[22px] bg-white/80 border border-white shadow-[0_14px_30px_-14px_rgba(17,24,39,0.09)] -rotate-[8deg] translate-y-2.5" />
            <div className="absolute w-[220px] sm:w-[278px] h-[238px] sm:h-[256px] rounded-[22px] bg-white/90 border border-white shadow-[0_14px_30px_-14px_rgba(17,24,39,0.09)] rotate-[7deg] translate-y-2.5" />

            {/* Front Wallet Card */}
            <div className="relative z-10 w-full max-w-[275px] sm:max-w-[295px] bg-white rounded-[20px] sm:rounded-[22px] p-4.5 sm:p-5 shadow-[0_22px_48px_-16px_rgba(17,24,39,0.12)] border border-slate-100">
              <p className="text-[11px] font-medium text-[#8B95A5]">Total Balance</p>
              <p className="font-display text-[26px] font-semibold text-[#111827] tracking-[-0.03em] tabular-nums mt-0.5">
                $12,480.00
              </p>

              <p className="text-[11px] font-medium text-[#8B95A5] mt-4 mb-2.5">Cards</p>

              <div className="space-y-2.5">
                {/* VISA */}
                <button
                  type="button"
                  onClick={() => setSelectedCard('visa')}
                  className={`w-full h-[46px] rounded-[12px] px-3.5 flex items-center justify-between text-white transition-all cursor-pointer ${
                    selectedCard === 'visa' ? 'ring-2 ring-[#0081F1] ring-offset-2' : ''
                  }`}
                  style={{
                    background: 'linear-gradient(135deg, #1E90FF 0%, #0972E8 100%)',
                  }}
                >
                  <span className="font-display font-extrabold italic text-[14px] tracking-wider">
                    VISA
                  </span>
                  <div className="flex items-center gap-1.5 text-[10.5px] sm:text-[11px] font-medium tracking-[0.08em] tabular-nums">
                    <span>•••• 2413</span>
                    <CaretRight size={13} weight="bold" className="text-white/80" />
                  </div>
                </button>

                {/* Mastercard */}
                <button
                  type="button"
                  onClick={() => setSelectedCard('mastercard')}
                  className={`w-full h-[46px] rounded-[12px] px-3.5 flex items-center justify-between text-white transition-all cursor-pointer ${
                    selectedCard === 'mastercard' ? 'ring-2 ring-[#1E3A8A] ring-offset-2' : ''
                  }`}
                  style={{
                    background: 'linear-gradient(135deg, #2B4FB5 0%, #172B69 100%)',
                  }}
                >
                  <span className="flex items-center">
                    <span className="w-4.5 h-4.5 rounded-full bg-[#EB001B] inline-block" />
                    <span className="w-4.5 h-4.5 rounded-full bg-[#F79E1B]/90 inline-block -ml-2" />
                  </span>
                  <div className="flex items-center gap-1.5 text-[10.5px] sm:text-[11px] font-medium tracking-[0.08em] tabular-nums">
                    <span>•••• 4512</span>
                    <CaretRight size={13} weight="bold" className="text-white/80" />
                  </div>
                </button>

                {/* Apple Pay */}
                <button
                  type="button"
                  onClick={() => setSelectedCard('apple')}
                  className={`w-full h-[46px] rounded-[12px] px-3.5 flex items-center justify-between bg-[#F7F8FA] border transition-all cursor-pointer ${
                    selectedCard === 'apple'
                      ? 'border-[#0081F1]/40 bg-[#F2F8FF]'
                      : 'border-slate-200/70'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#111827]" aria-hidden="true">
                      <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
                    </svg>
                    <span className="text-[12.5px] font-semibold text-[#111827]">Apple Pay</span>
                  </div>
                  <span
                    className={`w-4.5 h-4.5 rounded-full flex items-center justify-center transition-colors ${
                      selectedCard === 'apple'
                        ? 'bg-[#0081F1] text-white'
                        : 'border border-slate-300 text-transparent'
                    }`}
                  >
                    <Check size={10} weight="bold" />
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Caption */}
          <div>
            <h3 className="font-display text-[22px] sm:text-[24px] font-semibold text-[#111827] tracking-[-0.025em]">
              Smart Wallet Management
            </h3>
            <p className="mt-2.5 text-[14px] leading-[1.6] text-[#5B6472] max-w-[440px]">
              Organize your cards, balances, and payment methods in one secure digital
              wallet, for effortless everyday transactions.
            </p>
          </div>
        </motion.div>

        {/* 2. Instant Money Transfers */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="bg-[#F7F7F8] rounded-[22px] sm:rounded-[26px] p-5 sm:p-8 flex flex-col justify-between min-h-[395px] sm:min-h-[465px] overflow-hidden"
        >
          {/* Visual Mockup */}
          <div className="relative flex flex-col items-center justify-center pt-5 pb-10 flex-1">
            <div className="relative w-full max-w-[330px] flex flex-col items-center">
              {/* Vertical dashed connector line */}
              <div className="absolute top-[56px] bottom-[84px] left-1/2 -translate-x-1/2 border-l-2 border-dashed border-[#4BA8FF]/55" />

              {/* From You Card */}
              <div className="relative z-10 w-full bg-white rounded-[18px] p-3.5 px-4 shadow-[0_14px_34px_-12px_rgba(17,24,39,0.1)] border border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src="/images/avatar-you.jpg"
                    alt="You"
                    className="w-10.5 h-10.5 rounded-full object-cover object-top ring-2 ring-[#EAF4FF]"
                  />
                  <div>
                    <p className="text-[10.5px] text-[#8B95A5] font-medium">From</p>
                    <p className="text-[13.5px] font-semibold text-[#111827] leading-tight">
                      You
                    </p>
                  </div>
                </div>
                <span className="text-[14px] font-display font-bold text-[#EF4444] tabular-nums">
                  -$250
                </span>
              </div>

              {/* Center Swap / Send Button */}
              <button
                type="button"
                onClick={handleTransferDemo}
                aria-label="Replay instant transfer animation"
                className={`relative z-20 -my-2.5 w-11 h-11 rounded-full bg-gradient-to-b from-[#2B99FF] to-[#007AEA] text-white flex items-center justify-center shadow-[0_10px_24px_-6px_rgba(0,122,234,0.65)] ring-4 ring-[#F7F7F8] hover:scale-105 active:scale-95 transition-transform cursor-pointer ${
                  transferPulse ? 'rotate-180 duration-500' : 'duration-300'
                }`}
              >
                <ArrowsDownUp size={18} weight="bold" />
              </button>

              {/* To Anna Smith Card */}
              <div className="relative z-10 w-full bg-white rounded-[18px] p-3.5 px-4 shadow-[0_14px_34px_-12px_rgba(17,24,39,0.1)] border border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src="/images/avatar-anna.jpg"
                    alt="Anna Smith"
                    className="w-10.5 h-10.5 rounded-full object-cover object-top ring-2 ring-[#EAF4FF]"
                  />
                  <div>
                    <p className="text-[10.5px] text-[#8B95A5] font-medium">To</p>
                    <p className="text-[13.5px] font-semibold text-[#111827] leading-tight">
                      Anna Smith
                    </p>
                  </div>
                </div>
                <span className="text-[14px] font-display font-bold text-[#16A34A] tabular-nums">
                  +$250
                </span>
              </div>

              {/* Transfer Successful Pill */}
              <motion.div
                animate={transferPulse ? { scale: [1, 1.08, 1] } : { scale: 1 }}
                className="relative z-10 mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-b from-[#2B99FF] to-[#0A84F8] text-white shadow-[0_14px_28px_-8px_rgba(10,132,248,0.58)]"
              >
                <span className="w-4.5 h-4.5 rounded-full bg-white/25 flex items-center justify-center">
                  <Check size={11} weight="bold" />
                </span>
                <span className="text-[12.5px] font-semibold tracking-[-0.01em]">
                  Transfer Successful!
                </span>
              </motion.div>
            </div>
          </div>

          {/* Caption */}
          <div>
            <h3 className="font-display text-[22px] sm:text-[24px] font-semibold text-[#111827] tracking-[-0.025em]">
              Instant Money Transfers
            </h3>
            <p className="mt-2.5 text-[14px] leading-[1.6] text-[#5B6472] max-w-[440px]">
              Send money instantly to friends, businesses, or international accounts with
              just a few taps.
            </p>
          </div>
        </motion.div>

        {/* 3. AI Spending Insights */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="bg-[#F7F7F8] rounded-[22px] sm:rounded-[26px] p-5 sm:p-8 flex flex-col justify-between min-h-[395px] sm:min-h-[465px] overflow-hidden"
        >
          {/* Visual Mockup */}
          <div className="relative flex items-center justify-center pt-4 sm:pt-5 pb-8 sm:pb-10 flex-1">
            <div className="relative w-full max-w-[280px] sm:max-w-[295px]">
              {/* Stacked shadow layers beneath */}
              <div className="absolute -bottom-3 inset-x-4 h-8 rounded-[20px] bg-white/75 border border-white shadow-[0_12px_28px_-14px_rgba(17,24,39,0.08)]" />
              <div className="absolute -bottom-1.5 inset-x-2 h-8 rounded-[20px] bg-white/90 border border-white shadow-[0_12px_28px_-14px_rgba(17,24,39,0.08)]" />

              {/* Main AI Card */}
              <div className="relative z-10 bg-white rounded-[22px] p-5 shadow-[0_22px_48px_-16px_rgba(17,24,39,0.12)] border border-slate-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkle size={16} weight="duotone" className="text-[#0081F1]" />
                    <span className="text-[12.5px] font-semibold text-[#111827]">
                      AI Insight
                    </span>
                  </div>
                  <DotsThreeVertical size={17} weight="bold" className="text-[#9CA3AF]" />
                </div>

                <div className="mt-4">
                  <p className="text-[13px] font-semibold text-[#111827] leading-snug">
                    Dining expenses
                  </p>
                  <p className="text-[13px] font-medium text-[#4B5563] leading-snug">
                    increased by{' '}
                    <span className="font-semibold text-[#16A34A] tabular-nums">12%</span>
                  </p>
                </div>

                {/* Ascending Recharts Bar Chart */}
                <div className="h-[88px] w-full mt-3">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={AI_BAR_DATA} barCategoryGap="22%" margin={{ top: 4, right: 2, left: 2, bottom: 0 }}>
                      <Bar dataKey="val" radius={[5, 5, 2, 2]} isAnimationActive={false}>
                        {AI_BAR_DATA.map((entry, idx) => (
                          <Cell
                            key={entry.name}
                            fill={
                              idx === AI_BAR_DATA.length - 1
                                ? '#0E86FA'
                                : idx === AI_BAR_DATA.length - 2
                                ? '#AED6FE'
                                : idx >= 2
                                ? '#D3E8FE'
                                : '#EAF0F7'
                            }
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="mt-3 pt-3 border-t border-slate-100 pr-12">
                  <p className="text-[11px] font-medium text-[#8B95A5]">Potential Savings</p>
                  <p className="mt-0.5 flex items-baseline gap-1">
                    <span className="font-display text-[22px] font-bold text-[#111827] tabular-nums tracking-[-0.03em]">
                      $180
                    </span>
                    <span className="text-[11px] text-[#8B95A5] font-medium">/month</span>
                  </p>
                </div>
              </div>

              {/* Floating Glowing Sparkle FAB */}
              <div
                className="animate-float-badge absolute -bottom-4 -right-2 sm:-bottom-5 sm:-right-4 z-20 w-[52px] h-[52px] sm:w-[60px] sm:h-[60px] rounded-full flex items-center justify-center text-white shadow-[0_18px_36px_-8px_rgba(14,134,250,0.65)] ring-4 ring-white"
                style={{
                  background: 'linear-gradient(145deg, #5BB4FF 0%, #0C84FA 100%)',
                }}
              >
                <Sparkle size={22} weight="fill" />
              </div>
            </div>
          </div>

          {/* Caption */}
          <div>
            <h3 className="font-display text-[22px] sm:text-[24px] font-semibold text-[#111827] tracking-[-0.025em]">
              AI Spending Insights
            </h3>
            <p className="mt-2.5 text-[14px] leading-[1.6] text-[#5B6472] max-w-[440px]">
              Automatically analyze your spending habits and receive personalized
              recommendations to help you save more.
            </p>
          </div>
        </motion.div>

        {/* 4. Real-Time Analytics */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="bg-[#F7F7F8] rounded-[22px] sm:rounded-[26px] p-5 sm:p-8 flex flex-col justify-between min-h-[395px] sm:min-h-[465px] overflow-hidden"
        >
          {/* Visual Mockup */}
          <div className="relative flex items-center justify-center pt-5 pb-10 flex-1 overflow-hidden">
            {/* Left Faded Sibling Card */}
            <div className="hidden sm:flex flex-col justify-between absolute -left-8 w-[160px] h-[195px] bg-white/55 rounded-[18px] p-4 border border-white/60 opacity-60 pointer-events-none select-none">
              <div>
                <p className="text-[10px] text-[#8B95A5]">Total Revenue</p>
                <p className="font-display text-[17px] font-bold text-[#6B7280] tabular-nums mt-0.5">
                  $4.8M
                </p>
              </div>
              <div className="h-[58px] rounded-lg bg-gradient-to-t from-[#E0F0FF]/80 to-transparent" />
            </div>

            {/* Right Faded Sibling Card */}
            <div className="hidden sm:flex flex-col justify-between absolute -right-8 w-[160px] h-[195px] bg-white/55 rounded-[18px] p-4 border border-white/60 opacity-60 pointer-events-none select-none">
              <div>
                <p className="text-[10px] text-[#8B95A5]">Net Reserve</p>
                <p className="font-display text-[17px] font-bold text-[#6B7280] tabular-nums mt-0.5">
                  $2.95M
                </p>
                <p className="text-[9.5px] font-semibold text-[#16A34A]/70 mt-0.5">
                  +8.7% vs last month
                </p>
              </div>
              <div className="h-[58px] rounded-lg bg-gradient-to-t from-[#E0F0FF]/80 to-transparent" />
            </div>

            {/* Fade masks for left/right edges */}
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-16 z-10"
              style={{
                background: 'linear-gradient(to right, #F7F7F8 0%, transparent 100%)',
              }}
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 w-16 z-10"
              style={{
                background: 'linear-gradient(to left, #F7F7F8 0%, transparent 100%)',
              }}
            />

            {/* Center Crisp Analytics Card */}
            <div className="relative z-20 w-full max-w-[270px] bg-white rounded-[22px] p-5 shadow-[0_22px_48px_-14px_rgba(17,24,39,0.12)] border border-slate-100">
              <p className="text-[11.5px] font-medium text-[#8B95A5]">Net Cash Flow</p>
              <p className="font-display text-[28px] font-bold text-[#111827] tracking-[-0.03em] tabular-nums mt-0.5 leading-tight">
                $1.26M
              </p>
              <p className="text-[11px] mt-1 font-medium">
                <span className="text-[#16A34A] font-semibold tabular-nums">+19.4%</span>{' '}
                <span className="text-[#8B95A5]">vs last month</span>
              </p>

              <div className="h-[118px] w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={CASHFLOW_DATA} margin={{ top: 10, right: 4, left: 4, bottom: 0 }}>
                    <defs>
                      <linearGradient id="cashflowGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#1D8EFD" stopOpacity={0.25} />
                        <stop offset="100%" stopColor="#1D8EFD" stopOpacity={0.02} />
                      </linearGradient>
                      <linearGradient id="cashflowBand" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#0D84FA" stopOpacity={0.32} />
                        <stop offset="100%" stopColor="#0D84FA" stopOpacity={0.08} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="x" hide />
                    <YAxis domain={[0, 100]} hide />
                    <ReferenceArea x1={4.4} x2={5.7} y1={0} y2={78} fill="url(#cashflowBand)" strokeOpacity={0} />
                    <Area
                      type="monotone"
                      dataKey="v"
                      stroke="#1D8EFD"
                      strokeWidth={2.2}
                      fill="url(#cashflowGrad)"
                      isAnimationActive={false}
                      dot={false}
                    />
                    <ReferenceDot
                      x={5}
                      y={78}
                      r={4.5}
                      fill="#0C82F8"
                      stroke="#FFFFFF"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Caption */}
          <div>
            <h3 className="font-display text-[22px] sm:text-[24px] font-semibold text-[#111827] tracking-[-0.025em]">
              Real-Time Analytics
            </h3>
            <p className="mt-2.5 text-[14px] leading-[1.6] text-[#5B6472] max-w-[440px]">
              Track every payment, income, and expense through beautiful real-time
              financial reports and activity summaries.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

