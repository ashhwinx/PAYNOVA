import React from 'react';
import { motion } from 'framer-motion';
import { Check } from '@phosphor-icons/react';
import { SectionHeader } from './SectionHeader';

const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'Perfect for individuals',
    price: '$0',
    period: '/month',
    highlighted: false,
    cta: 'Get Started',
    modalType: 'get-started',
    features: [
      'Digital Wallet',
      'Instant Transfers',
      'Transaction History',
      'Basic Spending Insights',
      'Bank-Level Security',
      'Email Support',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    badge: 'Most Popular',
    tagline: 'Best for professionals',
    price: '$9',
    period: '/month',
    highlighted: true,
    cta: 'Get Started',
    modalType: 'get-started',
    features: [
      'Everything in Starter',
      'AI Financial Insights',
      'Unlimited Transfers',
      'Smart Budget Planner',
      'Priority Support',
      'Advanced Analytics',
    ],
  },
  {
    id: 'business',
    name: 'Business',
    tagline: 'For growing teams',
    price: '$29',
    period: '/month',
    highlighted: false,
    cta: 'Contact Sales',
    modalType: 'sales',
    features: [
      'Everything in Pro',
      'Multi-User Access',
      'Team Expense Management',
      'API Integrations',
      'Dedicated Account Manager',
      'Custom Financial Reports',
    ],
  },
];

export function PricingSection({ onOpenModal }) {
  return (
    <section id="pricing" className="py-16 sm:py-22 lg:py-26 px-4 sm:px-6 max-w-[1160px] mx-auto">
      <SectionHeader
        eyebrow="Pricing Plan"
        title="Simple Pricing for Everyone"
        subtitle={
          <>
            Choose a plan that fits your financial needs, whether you&apos;re just
            getting started or managing business payments.
          </>
        }
      />

      <div className="mt-12 sm:mt-14 grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
        {PLANS.map((plan, idx) => (
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className={`relative rounded-[22px] sm:rounded-[24px] p-6 sm:p-8 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 ${
              plan.highlighted
                ? 'paystra-pricing-pro text-white border-[5px] border-white ring-1 ring-[#BFDBFE]/60'
                : 'bg-white text-[#111827] border border-slate-200/75 shadow-[0_14px_34px_-18px_rgba(17,24,39,0.08)]'
            }`}
          >
            <div>
              {/* Header row */}
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3
                    className={`font-display text-[22px] font-semibold tracking-[-0.02em] ${
                      plan.highlighted ? 'text-white' : 'text-[#111827]'
                    }`}
                  >
                    {plan.name}
                  </h3>
                  <p
                    className={`text-[13px] mt-1 ${
                      plan.highlighted ? 'text-white/85' : 'text-[#6B7280]'
                    }`}
                  >
                    {plan.tagline}
                  </p>
                </div>
                {plan.badge && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full border border-white/45 bg-white/15 backdrop-blur-sm text-[11px] font-medium text-white shrink-0">
                    {plan.badge}
                  </span>
                )}
              </div>

              {/* Price */}
              <div className="mt-8 mb-7 flex items-baseline justify-center gap-1">
                <span
                  className={`font-display text-[48px] sm:text-[62px] font-semibold tracking-[-0.04em] leading-none tabular-nums ${
                    plan.highlighted ? 'text-white' : 'text-[#111827]'
                  }`}
                >
                  {plan.price}
                </span>
                <span
                  className={`text-[14px] font-medium ${
                    plan.highlighted ? 'text-white/85' : 'text-[#8B95A5]'
                  }`}
                >
                  {plan.period}
                </span>
              </div>

              {/* Divider */}
              <div
                className={`h-px w-full mb-7 ${
                  plan.highlighted ? 'bg-white/30' : 'bg-slate-100'
                }`}
              />

              {/* Feature list */}
              <ul className="space-y-3.5">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-3">
                    <span
                      className={`w-[20px] h-[20px] rounded-full flex items-center justify-center shrink-0 ${
                        plan.highlighted
                          ? 'bg-white text-[#1B8DFD]'
                          : 'bg-[#0E86FA] text-white'
                      }`}
                    >
                      <Check size={12} weight="bold" />
                    </span>
                    <span
                      className={`text-[14px] font-medium ${
                        plan.highlighted ? 'text-white/95' : 'text-[#374151]'
                      }`}
                    >
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action button */}
            <button
              type="button"
              onClick={() => onOpenModal(plan.modalType, plan.name)}
              className={`mt-9 w-full h-[46px] rounded-full text-[12px] font-bold uppercase tracking-[0.07em] transition-all active:scale-[0.98] cursor-pointer ${
                plan.highlighted
                  ? 'bg-white text-[#0081F1] shadow-[0_12px_26px_-8px_rgba(0,68,162,0.32)] hover:bg-[#F2F8FF]'
                  : 'bg-white text-[#0081F1] border border-[#CBE4FE] hover:bg-[#F2F8FF] hover:border-[#8BC5FC]'
              }`}
            >
              {plan.cta}
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

