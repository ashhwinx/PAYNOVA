import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X, ShieldCheck, Zap, Sparkles, BarChart3, BookOpen, HelpCircle, Users, FileCode2 } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PaystraLogo } from './PaystraLogo';

const FEATURE_LINKS = [
  { label: 'Smart Wallet', desc: 'Organize cards & balances', href: '#features', icon: ShieldCheck },
  { label: 'Instant Transfers', desc: 'Send funds in seconds', href: '#features', icon: Zap },
  { label: 'AI Spending Insights', desc: 'Smart savings tips', href: '#features', icon: Sparkles },
  { label: 'Real-Time Analytics', desc: 'Live cash flow charts', href: '#features', icon: BarChart3 },
];

const RESOURCE_LINKS = [
  { label: 'Help Center', desc: 'Guides & quick answers', href: '#pricing', icon: HelpCircle },
  { label: 'Documentation', desc: 'Developer APIs & SDKs', href: '#footer', icon: FileCode2 },
  { label: 'Community', desc: 'Connect with Paynova users', href: '#about', icon: Users },
  { label: 'Blog & Insights', desc: 'Modern finance stories', href: '#footer', icon: BookOpen },
];

export function Navbar({ onOpenModal }) {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleMenu = (name) => {
    setOpenMenu((prev) => (prev === name ? null : name));
  };

  return (
    <header ref={navRef} className="relative z-30 w-full max-w-[1320px] mx-auto px-4 sm:px-8 pt-4 sm:pt-5">
      <nav className="glass-nav rounded-full h-[58px] px-4 sm:px-6 flex items-center justify-between">
        {/* Left: Brand Logo */}
        <a
          href="#home"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-full"
          aria-label="Paynova Home"
        >
          <PaystraLogo variant="light" size="md" />
        </a>

        {/* Center: Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-7 lg:gap-9">
          <a
            href="#home"
            className="inline-flex items-center h-9 text-[11.5px] font-medium leading-none uppercase tracking-[0.09em] text-white hover:text-white/80 transition-colors"
          >
            Home
          </a>
          <a
            href="#about"
            className="inline-flex items-center h-9 text-[11.5px] font-medium leading-none uppercase tracking-[0.09em] text-white/90 hover:text-white transition-colors"
          >
            About
          </a>

          {/* Features Dropdown */}
          <div className="relative flex items-center">
            <button
              type="button"
              onClick={() => toggleMenu('features')}
              className="inline-flex items-center gap-1 h-9 text-[11.5px] font-medium leading-none uppercase tracking-[0.09em] text-white/90 hover:text-white transition-colors cursor-pointer"
            >
              Features
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openMenu === 'features' ? 'rotate-180' : ''
                }`}
              />
            </button>
            <AnimatePresence>
              {openMenu === 'features' && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-1/2 -translate-x-1/2 top-[calc(100%+18px)] w-[270px] rounded-2xl bg-white p-2 shadow-[0_24px_48px_-14px_rgba(10,55,115,0.28)] border border-slate-100"
                >
                  {FEATURE_LINKS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={() => setOpenMenu(null)}
                        className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#F4F8FF] transition-colors group"
                      >
                        <span className="w-8 h-8 rounded-lg bg-[#EAF4FF] text-[#0081F1] flex items-center justify-center shrink-0 group-hover:bg-[#0081F1] group-hover:text-white transition-colors">
                          <Icon className="w-4 h-4" />
                        </span>
                        <span>
                          <span className="block text-[13px] font-semibold text-[#111827]">
                            {item.label}
                          </span>
                          <span className="block text-[11.5px] text-[#6B7280]">{item.desc}</span>
                        </span>
                      </a>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Resources Dropdown */}
          <div className="relative flex items-center">
            <button
              type="button"
              onClick={() => toggleMenu('resources')}
              className="inline-flex items-center gap-1 h-9 text-[11.5px] font-medium leading-none uppercase tracking-[0.09em] text-white/90 hover:text-white transition-colors cursor-pointer"
            >
              Resources
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openMenu === 'resources' ? 'rotate-180' : ''
                }`}
              />
            </button>
            <AnimatePresence>
              {openMenu === 'resources' && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-1/2 -translate-x-1/2 top-[calc(100%+18px)] w-[260px] rounded-2xl bg-white p-2 shadow-[0_24px_48px_-14px_rgba(10,55,115,0.28)] border border-slate-100"
                >
                  {RESOURCE_LINKS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={() => setOpenMenu(null)}
                        className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#F4F8FF] transition-colors group"
                      >
                        <span className="w-8 h-8 rounded-lg bg-[#EAF4FF] text-[#0081F1] flex items-center justify-center shrink-0 group-hover:bg-[#0081F1] group-hover:text-white transition-colors">
                          <Icon className="w-4 h-4" />
                        </span>
                        <span>
                          <span className="block text-[13px] font-semibold text-[#111827]">
                            {item.label}
                          </span>
                          <span className="block text-[11.5px] text-[#6B7280]">{item.desc}</span>
                        </span>
                      </a>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Login CTA + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenModal('login')}
            className="hidden sm:inline-flex items-center justify-center h-[38px] px-6 rounded-full bg-white text-[#0081F1] text-[11.5px] font-bold uppercase tracking-[0.07em] shadow-[0_8px_20px_-6px_rgba(0,60,150,0.25)] hover:bg-[#F4F9FF] active:scale-[0.98] transition-all cursor-pointer"
          >
            Login
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mt-2.5 rounded-2xl bg-white p-4 shadow-[0_24px_50px_-14px_rgba(10,55,115,0.28)] border border-slate-100 flex flex-col gap-2"
          >
            {[
              { label: 'Home', href: '#home' },
              { label: 'Why Paynova', href: '#why' },
              { label: 'About', href: '#about' },
              { label: 'Features', href: '#features' },
              { label: 'Pricing', href: '#pricing' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-xl text-[14px] font-medium text-[#111827] hover:bg-[#F4F8FF] hover:text-[#0081F1] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenModal('login');
              }}
              className="mt-2 w-full h-[42px] rounded-full bg-[#0081F1] text-white text-[12px] font-bold uppercase tracking-[0.07em] hover:bg-[#0073DC] transition-colors cursor-pointer"
            >
              Login
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

