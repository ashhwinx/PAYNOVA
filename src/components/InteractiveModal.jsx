import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, CheckCircle, Play, ArrowRight } from '@phosphor-icons/react';
import { PaystraLogo } from './PaystraLogo';

export function InteractiveModal({ modal, onClose }) {
  const modalKey = modal ? `${modal.type}-${modal.plan || ''}` : 'closed';

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (modal) window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modal, onClose]);

  return (
    <AnimatePresence>
      {modal && (
        <ModalContent key={modalKey} modal={modal} onClose={onClose} />
      )}
    </AnimatePresence>
  );
}

function ModalContent({ modal, onClose }) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#0B1B33]/45 backdrop-blur-sm flex items-center justify-center p-4"
    >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[460px] rounded-[26px] bg-white p-6 sm:p-8 shadow-[0_32px_70px_-16px_rgba(10,40,90,0.38)] border border-slate-100"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#F4F5F7] text-[#4B5563] hover:bg-[#E5E7EB] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X size={15} weight="bold" />
            </button>

            <PaystraLogo variant="dark" size="sm" />

            {modal.type === 'demo' ? (
              <div className="mt-5">
                <h3 className="font-display text-[22px] font-semibold text-[#111827] tracking-[-0.025em]">
                  Paynova Product Tour
                </h3>
                <p className="mt-1.5 text-[13.5px] text-[#6B7280]">
                  See how Paynova unifies wallets, instant global transfers, and AI
                  insights in under 90 seconds.
                </p>

                <div className="mt-5 relative rounded-[18px] overflow-hidden aspect-video paystra-hero-sky flex flex-col items-center justify-center text-white">
                  <img
                    src="/images/clouds-cta.png"
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[55%] w-full object-cover object-bottom"
                  />
                  <div className="relative z-10 flex flex-col items-center">
                    <span className="w-14 h-14 rounded-full bg-white text-[#0081F1] flex items-center justify-center shadow-[0_14px_30px_-6px_rgba(0,60,150,0.38)]">
                      <Play size={22} weight="fill" className="ml-0.5" />
                    </span>
                    <span className="mt-3 text-[12px] font-semibold tracking-wide text-white/95">
                      Interactive Walkthrough · 1:24
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="mt-5 w-full h-[44px] rounded-full bg-[#0081F1] text-white text-[12px] font-bold uppercase tracking-[0.07em] hover:bg-[#0070D4] transition-colors cursor-pointer"
                >
                  Close Preview
                </button>
              </div>
            ) : submitted ? (
              <div className="mt-6 text-center py-4">
                <span className="mx-auto w-12 h-12 rounded-full bg-[#E8F8EE] text-[#16A34A] flex items-center justify-center">
                  <CheckCircle size={26} weight="duotone" />
                </span>
                <h3 className="mt-4 font-display text-[21px] font-semibold text-[#111827]">
                  You&apos;re all set!
                </h3>
                <p className="mt-1.5 text-[13.5px] text-[#6B7280]">
                  We&apos;ve sent confirmation details to{' '}
                  <span className="font-semibold text-[#111827]">{email}</span>.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 w-full h-[44px] rounded-full bg-[#0081F1] text-white text-[12px] font-bold uppercase tracking-[0.07em] hover:bg-[#0070D4] transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5">
                <h3 className="font-display text-[22px] font-semibold text-[#111827] tracking-[-0.025em]">
                  {modal.type === 'login'
                    ? 'Welcome back to Paynova'
                    : modal.type === 'sales'
                    ? 'Talk to our sales team'
                    : modal.plan
                    ? `Start with ${modal.plan}`
                    : 'Create your Paynova account'}
                </h3>
                <p className="mt-1.5 text-[13.5px] text-[#6B7280]">
                  {modal.type === 'login'
                    ? 'Sign in to access your wallet, cards, and real-time analytics.'
                    : modal.type === 'sales'
                    ? 'Tell us about your team and we will tailor a Business plan.'
                    : 'Set up your smart digital wallet in less than two minutes.'}
                </p>

                <div className="mt-5 space-y-3.5">
                  {modal.type !== 'login' && (
                    <div>
                      <label className="block text-[12px] font-medium text-[#374151] mb-1.5">
                        Full name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Morgan"
                        className="w-full h-[44px] rounded-xl border border-slate-200 px-3.5 text-[14px] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0081F1]/25 focus:border-[#0081F1]"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-[12px] font-medium text-[#374151] mb-1.5">
                      Work or personal email
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full h-[44px] rounded-xl border border-slate-200 px-3.5 text-[14px] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0081F1]/25 focus:border-[#0081F1]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-6 w-full h-[46px] rounded-full bg-gradient-to-b from-[#1D93FF] to-[#007CEB] text-white text-[12px] font-bold uppercase tracking-[0.07em] shadow-[0_12px_26px_-8px_rgba(0,124,235,0.52)] hover:brightness-105 active:scale-[0.98] transition-all inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {modal.type === 'login'
                    ? 'Continue to Login'
                    : modal.type === 'sales'
                    ? 'Request Demo'
                    : 'Get Started Free'}
                  <ArrowRight size={14} weight="bold" />
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
  );
}
