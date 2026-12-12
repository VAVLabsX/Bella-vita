import React from 'react';

interface CulinaryEmblemProps {
  type: 'alfredo' | 'quattro-formaggi';
  title: string;
  subtitle: string;
}

export const CulinaryEmblem: React.FC<CulinaryEmblemProps> = ({ type, title, subtitle }) => {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#F6F0E6] via-[#EFE6D8] to-[#E6DBC8] p-6 text-center">
      {/* Subtle double-line engraved frame */}
      <div className="pointer-events-none absolute inset-3 border border-[#4A5D3F]/20" />
      <div className="pointer-events-none absolute inset-4 border border-[#6E1D2A]/15" />

      <div className="relative z-10 flex flex-col items-center">
        {type === 'alfredo' ? (
          <svg
            viewBox="0 0 180 120"
            className="h-28 w-44 text-[#4A5D3F]"
            fill="none"
            aria-hidden="true"
          >
            {/* Artisan plate */}
            <ellipse cx="90" cy="70" rx="64" ry="26" stroke="currentColor" strokeWidth="1.25" />
            <ellipse
              cx="90"
              cy="70"
              rx="48"
              ry="18"
              stroke="currentColor"
              strokeWidth="0.8"
              strokeDasharray="2 3"
            />
            {/* Swirled handmade fettuccine ribbons */}
            <path
              d="M58 68 C66 56, 86 54, 96 63 C106 72, 120 66, 122 60"
              stroke="#6E1D2A"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M64 73 C74 60, 96 60, 108 69 C116 74, 124 70, 126 66"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path
              d="M70 64 C80 53, 102 52, 112 61"
              stroke="currentColor"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
            {/* Olive sprig garnish */}
            <path d="M90 36 Q96 24 108 20" stroke="currentColor" strokeWidth="1.1" />
            <ellipse
              cx="97"
              cy="28"
              rx="4"
              ry="2"
              transform="rotate(-32 97 28)"
              fill="currentColor"
              fillOpacity="0.25"
              stroke="currentColor"
              strokeWidth="0.9"
            />
            <ellipse
              cx="104"
              cy="23"
              rx="4"
              ry="2"
              transform="rotate(-22 104 23)"
              fill="currentColor"
              fillOpacity="0.25"
              stroke="currentColor"
              strokeWidth="0.9"
            />
          </svg>
        ) : (
          <svg
            viewBox="0 0 180 120"
            className="h-28 w-44 text-[#4A5D3F]"
            fill="none"
            aria-hidden="true"
          >
            {/* Wood pizza peel */}
            <circle cx="90" cy="64" r="36" stroke="currentColor" strokeWidth="1.25" />
            <circle
              cx="90"
              cy="64"
              r="30"
              stroke="#6E1D2A"
              strokeWidth="0.9"
              strokeDasharray="3 3"
            />
            {/* Quartered artisanal slices */}
            <line x1="90" y1="34" x2="90" y2="94" stroke="currentColor" strokeWidth="0.8" />
            <line x1="60" y1="64" x2="120" y2="64" stroke="currentColor" strokeWidth="0.8" />
            {/* Four cheese medallions */}
            <circle cx="77" cy="51" r="6" stroke="#6E1D2A" strokeWidth="1.1" fill="#FAF6F0" />
            <circle cx="103" cy="51" r="5.5" stroke="currentColor" strokeWidth="1.1" fill="#FAF6F0" />
            <circle cx="77" cy="77" r="5.5" stroke="currentColor" strokeWidth="1.1" fill="#FAF6F0" />
            <circle cx="103" cy="77" r="6" stroke="#6E1D2A" strokeWidth="1.1" fill="#FAF6F0" />
            {/* Thyme sprigs */}
            <path d="M88 22 L92 12" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
            <path d="M98 24 L105 16" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
          </svg>
        )}

        <p className="mt-2 font-serif text-lg italic text-[#6E1D2A]">{subtitle}</p>
        <p className="mt-1 text-xs tracking-wider uppercase text-[#5B5149]">
          House Menu Illustration · {title}
        </p>
      </div>
    </div>
  );
};
