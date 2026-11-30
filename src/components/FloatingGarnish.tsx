import React from 'react';

const BasilLeafSvg: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 80 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="basilGrad" x1="12" y1="10" x2="68" y2="88" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#65b832" />
        <stop offset="55%" stopColor="#3f8f1c" />
        <stop offset="100%" stopColor="#235b0d" />
      </linearGradient>
    </defs>
    <path
      d="M42 6C24 22 10 42 14 66C17 82 30 90 42 93C54 90 67 80 68 62C69 40 56 20 42 6Z"
      fill="url(#basilGrad)"
    />
    <path
      d="M42 12C41 38 41 64 42 92"
      stroke="#8ad954"
      strokeOpacity="0.5"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M42 36C34 32 26 32 21 37M42 54C33 50 24 51 18 57M42 42C50 37 57 37 62 42M42 60C51 56 58 57 64 62"
      stroke="#8ad954"
      strokeOpacity="0.35"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

export const FloatingGarnish: React.FC = () => {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      {/* Top-right blurred basil accent (matches ui.webp corner) */}
      <div className="animate-float-slow absolute -right-3 top-6 hidden opacity-80 blur-[2px] sm:block">
        <BasilLeafSvg className="h-16 w-14 rotate-[24deg] drop-shadow-[0_14px_18px_rgba(0,0,0,0.6)]" />
      </div>

      {/* Bottom-left blurred basil accent (matches ui.webp corner) */}
      <div className="animate-float-reverse absolute -left-3 bottom-16 hidden opacity-80 blur-[2.5px] sm:block">
        <BasilLeafSvg className="h-20 w-16 -rotate-[18deg] drop-shadow-[0_14px_18px_rgba(0,0,0,0.65)]" />
      </div>
    </div>
  );
};

export default FloatingGarnish;
