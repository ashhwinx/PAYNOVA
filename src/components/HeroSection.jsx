import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CaretDoubleRight,
  Bank,
  Info,
  Wallet,
  CreditCard,
  TrendUp,
  Check,
  X,
  CurrencyDollar,
  WifiHigh,
} from '@phosphor-icons/react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { Navbar } from './Navbar';

const BALANCE_DATA = [
  { label: '1 Dec', val: 14 },
  { label: '4 Dec', val: 28 },
  { label: '8 Dec', val: 22 },
  { label: '12 Dec', val: 40 },
  { label: '16 Dec', val: 31 },
  { label: '20 Dec', val: 49 },
  { label: '24 Dec', val: 46 },
  { label: '28 Dec', val: 68 },
];

const EXPENSE_ITEMS = [
  { label: 'Shopping', amount: '$1,450', pct: '(32%)', width: 64 },
  { label: 'Transport', amount: '$1,120', pct: '(25%)', width: 48 },
  { label: 'Food & Dining', amount: '$890', pct: '(20%)', width: 38 },
  { label: 'Others', amount: '$670', pct: '(15%)', width: 26 },
];

function BalanceTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg bg-[#111827] text-white px-2.5 py-1 text-[10px] font-medium shadow-lg tabular-nums">
      {label}: ${payload[0].value}K
    </div>
  );
}

export function HeroSection({ onOpenModal }) {
  const [showToast, setShowToast] = useState(true);

  return (
    <section id="home" className="w-full px-2 sm:px-4 pt-2 sm:pt-4">
      <div className="relative overflow-hidden rounded-[22px] sm:rounded-[30px] paystra-hero-sky w-full">
        {/* Subtle top sky highlight */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 45% at 50% 22%, rgba(255,255,255,0.16) 0%, transparent 72%)',
          }}
        />

        {/* Crisp Photorealistic Cumulus Cloud Bank PNG along bottom */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 w-full overflow-hidden flex items-end justify-center">
          <img
            src="/images/clouds-hero.png"
            alt=""
            aria-hidden="true"
            className="w-full min-w-[720px] sm:min-w-[1100px] h-auto block select-none"
          />
        </div>

        {/* Navbar inside hero */}
        <Navbar onOpenModal={onOpenModal} />

        {/* Hero Copy */}
        <div className="relative z-10 text-center max-w-[780px] mx-auto px-4 sm:px-5 pt-9 sm:pt-13 pb-5 sm:pb-8">
          <div className="inline-flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-5">
            <span className="h-px w-5 sm:w-7 bg-gradient-to-r from-transparent to-white/75" />
            <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.15em] text-white/95">
              Simply Better Finance
            </span>
            <span className="h-px w-5 sm:w-7 bg-gradient-to-l from-transparent to-white/75" />
          </div>

          <h1 className="font-display text-[32px] sm:text-[50px] lg:text-[62px] font-semibold text-white tracking-[-0.035em] leading-[1.08] drop-shadow-[0_4px_20px_rgba(0,68,158,0.18)]">
            Manage Every Dollar
            <br />
            with Confidence
          </h1>

          <p className="mt-4 sm:mt-5 text-[14px] sm:text-[16.5px] leading-[1.58] text-white/90 max-w-[540px] mx-auto font-normal px-1">
            Track your finances, automate everyday payments, and gain real-time
            insights through a beautifully designed financial platform.
          </p>

          <div className="mt-6 sm:mt-8 flex items-center justify-center gap-2.5 sm:gap-3.5">
            <button
              type="button"
              onClick={() => onOpenModal('get-started')}
              className="h-[42px] sm:h-[46px] px-5 sm:px-7 rounded-full bg-white text-[#0081F1] text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.06em] shadow-[0_14px_30px_-8px_rgba(0,66,162,0.34)] hover:bg-[#F3F9FF] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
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

        {/* Hero Floating Dashboard UI Collage */}
        <div className="relative z-10 max-w-[960px] mx-auto px-3 sm:px-8 pt-6 sm:pt-12 pb-12 sm:pb-20">
          <div className="relative">
            {/* Floating top-left Bank Icon Badge (desktop/tablet) */}
            <div className="hidden sm:flex animate-float-badge absolute -top-9 -left-9 z-30 w-[68px] h-[68px] rounded-full bg-white border-[4px] border-white shadow-[0_18px_36px_-8px_rgba(0,70,160,0.28)] items-center justify-center">
              <div className="w-full h-full rounded-full bg-[#EAF4FF] flex items-center justify-center text-[#1284F8]">
                <Bank size={26} weight="duotone" />
              </div>
            </div>

            {/* Floating top-right Virtual Debit Card (desktop) */}
            <div className="hidden lg:block animate-float-right absolute -top-[96px] -right-[108px] z-30 w-[216px] rounded-[20px] p-4 virtual-card-glass text-white border-[3.5px] border-white">
              <div className="flex items-center justify-between">
                <div className="w-8 h-5.5 rounded-[5px] border border-white/75 bg-white/20 flex items-center justify-center">
                  <div className="w-4.5 h-3 border border-white/75 rounded-[2px]" />
                </div>
                <WifiHigh size={16} weight="bold" className="rotate-90 text-white/90" />
              </div>
              <div className="mt-6">
                <p className="text-[10px] font-medium text-white/85 tracking-wide">
                  Available Balance
                </p>
                <p className="text-[22px] font-display font-bold tracking-[-0.02em] tabular-nums leading-tight mt-0.5">
                  $5,482.00
                </p>
              </div>
              <div className="mt-3.5 flex items-center justify-between text-[10px] font-semibold text-white/90 tracking-[0.12em]">
                <span>•••• 4829</span>
                <span>09/28</span>
              </div>
            </div>

            {/* Translucent Frosted Backing Tray behind the 3 crisp white cards */}
            <div className="relative z-10 rounded-[20px] sm:rounded-[24px] p-2 sm:p-2.5 bg-white/30 backdrop-blur-[8px] border border-white/60 shadow-[0_30px_65px_-22px_rgba(0,66,160,0.34)]">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-2.5">
                {/* CARD 1: Total Balance */}
                <div className="bg-white rounded-[16px] sm:rounded-[18px] p-4 sm:p-5 shadow-[0_12px_28px_-12px_rgba(10,55,120,0.16)] flex flex-col justify-between min-h-[196px] sm:min-h-[214px]">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-6.5 h-6.5 rounded-[8px] bg-[#EAF4FF] text-[#0E85FA] flex items-center justify-center">
                          <Wallet size={14} weight="duotone" />
                        </span>
                        <span className="text-[12px] font-semibold text-[#374151]">
                          Total Balance
                        </span>
                      </div>
                      <Info size={14} className="text-[#9CA3AF]" />
                    </div>

                    <div className="mt-3 flex items-center gap-2">
                      <span className="text-[22px] sm:text-[24px] font-display font-bold text-[#111827] tracking-[-0.03em] tabular-nums leading-none">
                        $54,858
                      </span>
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#E7F8EE] text-[#15803D] text-[10px] font-bold tabular-nums">
                        +4.1%
                      </span>
                    </div>
                  </div>

                  <div className="h-[100px] sm:h-[104px] w-full mt-2 -ml-1">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={BALANCE_DATA} margin={{ top: 8, right: 4, left: -24, bottom: 0 }}>
                        <defs>
                          <linearGradient id="heroBalanceGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#1A8EFF" stopOpacity={0.3} />
                            <stop offset="100%" stopColor="#1A8EFF" stopOpacity={0.02} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid stroke="#EEF2F6" strokeDasharray="3 3" vertical={false} />
                        <XAxis
                          dataKey="label"
                          tick={{ fontSize: 9, fill: '#94A3B8' }}
                          axisLine={false}
                          tickLine={false}
                          ticks={['1 Dec', '16 Dec', '28 Dec']}
                        />
                        <YAxis
                          tick={{ fontSize: 9, fill: '#94A3B8' }}
                          axisLine={false}
                          tickLine={false}
                          ticks={[0, 40, 80]}
                          domain={[0, 82]}
                          tickFormatter={(v) => (v === 0 ? '0' : `${v}K`)}
                        />
                        <Tooltip content={<BalanceTooltip />} />
                        <Area
                          type="monotone"
                          dataKey="val"
                          stroke="#1A8EFF"
                          strokeWidth={2.2}
                          fill="url(#heroBalanceGrad)"
                          isAnimationActive={false}
                          dot={false}
                          activeDot={{ r: 4, fill: '#1A8EFF', stroke: '#fff', strokeWidth: 2 }}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* CARD 2: Monthly Expenses */}
                <div className="bg-white rounded-[16px] sm:rounded-[18px] p-4 sm:p-5 shadow-[0_12px_28px_-12px_rgba(10,55,120,0.16)] flex flex-col justify-between min-h-[196px] sm:min-h-[214px]">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-6.5 h-6.5 rounded-[8px] bg-[#EAF4FF] text-[#0E85FA] flex items-center justify-center">
                          <CreditCard size={14} weight="duotone" />
                        </span>
                        <span className="text-[12px] font-semibold text-[#374151]">
                          Monthly Expenses
                        </span>
                      </div>
                      <Info size={14} className="text-[#9CA3AF]" />
                    </div>

                    <div className="mt-3 flex items-center gap-2">
                      <span className="text-[22px] sm:text-[24px] font-display font-bold text-[#111827] tracking-[-0.03em] tabular-nums leading-none">
                        $4,521
                      </span>
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#FEECEC] text-[#DC2626] text-[10px] font-bold tabular-nums">
                        -2.1%
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    {EXPENSE_ITEMS.map((item) => (
                      <div key={item.label} className="space-y-1">
                        <div className="flex items-center justify-between text-[11px] gap-2">
                          <span className="text-[#4B5563] font-medium truncate">{item.label}</span>
                          <span className="tabular-nums shrink-0">
                            <span className="font-bold text-[#111827]">{item.amount}</span>{' '}
                            <span className="text-[#94A3B8] text-[10px]">{item.pct}</span>
                          </span>
                        </div>
                        <div className="h-[4px] w-full rounded-full bg-[#EEF2F6] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#0C82F8] to-[#52AEFF]"
                            style={{ width: `${item.width}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CARD 3: Plan to Income */}
                <div className="bg-white rounded-[16px] sm:rounded-[18px] p-4 sm:p-5 shadow-[0_12px_28px_-12px_rgba(10,55,120,0.16)] flex flex-col justify-between min-h-[196px] sm:min-h-[214px]">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-6.5 h-6.5 rounded-[8px] bg-[#EAF4FF] text-[#0E85FA] flex items-center justify-center">
                          <TrendUp size={14} weight="bold" />
                        </span>
                        <span className="text-[12px] font-semibold text-[#374151]">
                          Plan to Income
                        </span>
                      </div>
                      <Info size={14} className="text-[#9CA3AF]" />
                    </div>

                    <div className="mt-3 flex items-center gap-2">
                      <span className="text-[22px] sm:text-[24px] font-display font-bold text-[#111827] tracking-[-0.03em] tabular-nums leading-none">
                        $7,225
                      </span>
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#E7F8EE] text-[#15803D] text-[10px] font-bold tabular-nums">
                        +1.8%
                      </span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center justify-between text-[11px] mb-2">
                      <span className="text-[#64748B]">
                        Target: <span className="font-bold text-[#111827] tabular-nums">$10,000</span>
                      </span>
                      <span className="font-bold text-[#111827] tabular-nums">72%</span>
                    </div>

                    {/* Vertical Striped Tick Meter */}
                    <div className="relative h-[46px] sm:h-[50px] w-full rounded-[6px] overflow-hidden striped-gray-ticks">
                      <div
                        className="absolute inset-y-0 left-0 striped-blue-ticks"
                        style={{ width: '72%' }}
                      />
                    </div>

                    <div className="mt-3 py-1.5 px-2.5 rounded-lg bg-[#EFF6FF] text-center">
                      <span className="text-[10.5px] font-semibold text-[#2563EB]">
                        72% of monthly goal achieved
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile-only compact Payment Successful toast below tray */}
            <AnimatePresence>
              {showToast && (
                <motion.div
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  className="sm:hidden mt-3 relative flex items-center gap-3 bg-white rounded-[16px] px-3.5 py-3 shadow-[0_16px_32px_-12px_rgba(12,62,130,0.3)] border border-slate-100"
                >
                  <button
                    type="button"
                    onClick={() => setShowToast(false)}
                    aria-label="Dismiss payment notification"
                    className="absolute top-2.5 right-3 text-[#9CA3AF] hover:text-[#4B5563] cursor-pointer"
                  >
                    <X size={13} weight="bold" />
                  </button>
                  <span className="w-9 h-9 rounded-full bg-gradient-to-b from-[#1A8FFD] to-[#49ACFF] text-white flex items-center justify-center shrink-0 ring-4 ring-[#EAF4FF]">
                    <Check size={16} weight="bold" />
                  </span>
                  <div className="min-w-0 flex-1 pr-5">
                    <p className="text-[12px] font-bold text-[#111827] leading-tight">
                      Payment Successful
                    </p>
                    <p className="text-[10px] text-[#64748B] leading-tight mt-0.5 truncate">
                      Your transfer has been completed
                    </p>
                  </div>
                  <p className="text-[14px] font-display font-bold text-[#111827] tabular-nums shrink-0 pr-4">
                    $250.00
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Desktop Floating bottom-left Payment Successful Toast */}
            <AnimatePresence>
              {showToast && (
                <motion.div
                  initial={{ opacity: 1, scale: 1, rotate: -6 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  className="hidden sm:flex animate-float-left absolute -bottom-8 -left-11 z-30 items-center gap-3 bg-white rounded-[18px] px-4 py-3.5 shadow-[0_22px_44px_-12px_rgba(12,62,130,0.34)] border border-slate-100 w-[262px]"
                >
                  <button
                    type="button"
                    onClick={() => setShowToast(false)}
                    aria-label="Dismiss payment notification"
                    className="absolute top-2.5 right-3 text-[#9CA3AF] hover:text-[#4B5563] transition-colors cursor-pointer"
                  >
                    <X size={13} weight="bold" />
                  </button>
                  <span className="w-11 h-11 rounded-full bg-gradient-to-b from-[#1A8FFD] to-[#49ACFF] text-white flex items-center justify-center shrink-0 shadow-[0_8px_18px_-6px_rgba(24,139,253,0.65)] ring-4 ring-[#EAF4FF]">
                    <Check size={20} weight="bold" />
                  </span>
                  <div className="min-w-0 pr-3">
                    <p className="text-[12.5px] font-bold text-[#111827] leading-tight">
                      Payment Successful
                    </p>
                    <p className="text-[10px] text-[#64748B] leading-tight mt-0.5 whitespace-nowrap">
                      Your transfer has been completed
                    </p>
                    <p className="text-[16px] font-display font-bold text-[#111827] tabular-nums mt-1 leading-none">
                      $250.00
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Floating bottom-right Dollar Coin Badge */}
            <div className="hidden sm:flex animate-float-badge absolute -bottom-7 -right-4 z-30 w-[64px] h-[64px] rounded-full bg-white shadow-[0_18px_36px_-10px_rgba(0,70,160,0.3)] border-[4px] border-white items-center justify-center">
              <div className="w-full h-full rounded-full bg-gradient-to-b from-[#2B99FF] to-[#0078EA] flex items-center justify-center text-white shadow-inner">
                <CurrencyDollar size={22} weight="bold" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
