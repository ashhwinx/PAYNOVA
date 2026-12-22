import React from 'react';

export function PaystraMark({ className = 'w-5 h-5', color = 'currentColor' }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8.5 22.5L13.2 13.8C13.8 12.7 14.9 12 16.1 12H18.8C20.9 12 22.5 10.5 22.5 8.6C22.5 6.8 21 5.5 19 5.5H12.2"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.5 18.2L9.8 10.2C10.3 9.3 11.2 8.8 12.2 8.8H16.2"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
    </svg>
  );
}

export function PaystraLogo({ variant = 'light', size = 'md' }) {
  const isLight = variant === 'light';
  const textSize = size === 'sm' ? 'text-[17px]' : size === 'lg' ? 'text-[22px]' : 'text-[19px]';
  const iconSize = size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-7 h-7' : 'w-6 h-6';

  return (
    <span className="inline-flex items-center gap-1.5 select-none">
      <PaystraMark
        className={iconSize}
        color={isLight ? '#FFFFFF' : '#111827'}
      />
      <span
        className={`${textSize} font-display font-semibold tracking-[-0.03em] ${
          isLight ? 'text-white' : 'text-[#111827]'
        }`}
      >
        Paynova
      </span>
    </span>
  );
}

