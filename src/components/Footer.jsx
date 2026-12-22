import React from 'react';
import { MapPin, EnvelopeSimple, Phone } from '@phosphor-icons/react';
import { PaystraLogo } from './PaystraLogo';

const FOOTER_COLUMNS = [
  {
    heading: 'Product',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Mobile App', href: '#features' },
      { label: 'Security', href: '#why' },
      { label: 'Pricing', href: '#pricing' },
    ],
  },
  {
    heading: 'Programs',
    links: [
      { label: 'About Us', href: '#about' },
      { label: 'Careers', href: '#about' },
      { label: 'Blog', href: '#about' },
      { label: 'Press', href: '#about' },
      { label: 'Contact', href: '#footer' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Help Center', href: '#pricing' },
      { label: 'API Documentation', href: '#features' },
      { label: 'Community', href: '#about' },
    ],
  },
];

function SocialIcon({ label, children }) {
  return (
    <a
      href="#footer"
      aria-label={label}
      className="w-9 h-9 rounded-full bg-[#F4F5F7] text-[#374151] hover:bg-[#EAF4FF] hover:text-[#0081F1] transition-colors flex items-center justify-center"
    >
      {children}
    </a>
  );
}

export function Footer() {
  return (
    <footer id="footer" className="bg-white pt-16 sm:pt-20 pb-8 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        {/* Top Row: Brand info + 3 link columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <a href="#home" aria-label="Paynova Home">
              <PaystraLogo variant="dark" size="md" />
            </a>

            <p className="mt-4 text-[13.5px] leading-[1.6] text-[#6B7280] max-w-[330px]">
              Manage your money with confidence through secure payments, intelligent
              insights, and a beautifully simple digital wallet.
            </p>

            <ul className="mt-6 space-y-2.5 text-[13px] text-[#374151] font-medium">
              <li className="flex items-center gap-2.5">
                <MapPin size={16} weight="duotone" className="text-[#111827] shrink-0" />
                <span>123 Paynova, New York, USA</span>
              </li>
              <li className="flex items-center gap-2.5">
                <EnvelopeSimple size={16} weight="duotone" className="text-[#111827] shrink-0" />
                <a href="mailto:support@paynova.com" className="hover:text-[#0081F1] transition-colors">
                  support@paynova.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} weight="duotone" className="text-[#111827] shrink-0" />
                <a href="tel:+18001234567" className="hover:text-[#0081F1] transition-colors tabular-nums">
                  +1 (800) 123-4567
                </a>
              </li>
            </ul>

            {/* Social Circle Buttons */}
            <div className="mt-6 flex items-center gap-2.5">
              <SocialIcon label="Instagram">
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </SocialIcon>
              <SocialIcon label="Facebook">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </SocialIcon>
              <SocialIcon label="YouTube">
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" />
                  <path d="M10.5 9.5l4.5 2.5-4.5 2.5v-5z" fill="currentColor" stroke="none" />
                </svg>
              </SocialIcon>
              <SocialIcon label="X">
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </SocialIcon>
            </div>
          </div>

          {/* Right Link Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 lg:pl-16">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h4 className="text-[13px] font-medium text-[#8B95A5] mb-4">
                  {col.heading}
                </h4>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-[13.5px] font-medium text-[#1F2937] hover:text-[#0081F1] transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Giant Watermark Wordmark */}
        <div className="mt-12 sm:mt-16 pt-2 flex justify-center overflow-hidden">
          <span
            aria-hidden="true"
            className="paystra-watermark font-display font-medium text-[clamp(62px,20vw,295px)] whitespace-nowrap"
          >
            Paynova
          </span>
        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#6B7280]">
          <p>© 2026 Paynova. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#footer" className="hover:text-[#111827] transition-colors">
              Privacy Policy
            </a>
            <a href="#footer" className="hover:text-[#111827] transition-colors">
              Terms &amp; Condition
            </a>
            <a href="#footer" className="hover:text-[#111827] transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

