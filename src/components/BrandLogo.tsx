import React from 'react';
import { Medium } from '../types';

interface BrandLogoProps {
  medium: Medium;
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ medium, compact = false }) => {
  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {/* Custom Crest Emblem SVG — Sharp on all Retina & Mobile screens */}
      <span className="relative flex items-center justify-center shrink-0">
        <svg
          width={compact ? 38 : 44}
          height={compact ? 38 : 44}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="drop-shadow-xs"
        >
          <defs>
            <linearGradient id="scShieldGrad" x1="8" y1="6" x2="56" y2="60" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1D4ED8" />
              <stop offset="55%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
            <linearGradient id="scGoldGrad" x1="16" y1="12" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
            <linearGradient id="scLeafGrad" x1="14" y1="36" x2="50" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>

          {/* Academic Crest Shield */}
          <path
            d="M32 4L54 11.5V29.5C54 44.2 44.6 54.8 32 60C19.4 54.8 10 44.2 10 29.5V11.5L32 4Z"
            fill="url(#scShieldGrad)"
            stroke="#FFFFFF"
            strokeWidth="2.5"
          />
          {/* Inner subtle gold rim */}
          <path
            d="M32 7.8L50.5 14V29.2C50.5 41.8 42.5 51 32 55.8C21.5 51 13.5 41.8 13.5 29.2V14L32 7.8Z"
            stroke="url(#scGoldGrad)"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />

          {/* Graduation Cap */}
          <path d="M32 14L47 20.5L32 27L17 20.5L32 14Z" fill="url(#scGoldGrad)" />
          <path d="M23 23.8V28.5C23 30.8 27 32.5 32 32.5C37 32.5 41 30.8 41 28.5V23.8L32 27.6L23 23.8Z" fill="#FEF08A" />
          <path d="M45.5 21.5V29" stroke="#FDE047" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="45.5" cy="30.2" r="1.8" fill="#FB923C" />

          {/* Open Textbook */}
          <path
            d="M17.5 34.5C22.2 33.4 27.5 34.6 31.3 37.8V48.5C27.5 45.7 22.4 44.6 17.5 45.5V34.5Z"
            fill="#FFFFFF"
          />
          <path
            d="M46.5 34.5C41.8 33.4 36.5 34.6 32.7 37.8V48.5C36.5 45.7 41.6 44.6 46.5 45.5V34.5Z"
            fill="#EFF6FF"
          />
          <path d="M32 37.6V48.8" stroke="#1D4ED8" strokeWidth="1.5" strokeLinecap="round" />

          {/* "10" Emerald Star Emblem at bottom */}
          <rect x="23" y="45" width="18" height="10.5" rx="5.25" fill="url(#scLeafGrad)" stroke="#FFFFFF" strokeWidth="1.4" />
          <text
            x="32"
            y="52.6"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="7.6"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            10th
          </text>
        </svg>
      </span>

      {/* Wordmark + 100% FREE Tag */}
      <span className="flex flex-col items-start leading-none text-left min-w-0">
        <span className="flex items-center gap-1.5 flex-wrap">
          <span className="font-display text-sm sm:text-base font-extrabold tracking-tight text-slate-900 whitespace-nowrap">
            {medium === 'hi' ? 'शर्मा क्लासेस' : 'Sharma Classes'}
          </span>
          <span className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-extrabold tracking-wide whitespace-nowrap">
            100% FREE
          </span>
        </span>
        <span className="text-[11px] font-semibold text-blue-700 tracking-tight mt-0.5 whitespace-nowrap">
          {medium === 'hi' ? 'फॉर 10th क्लास · स्मार्ट लर्निंग' : 'for 10th Class · All Boards'}
        </span>
      </span>
    </span>
  );
};
