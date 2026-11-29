// Reusable SVG illustrations for CorCPR — no external image dependencies.

export function CprHeroIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 720 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="CPR training demonstration"
    >
      <defs>
        <linearGradient id="heroBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF0EF" />
          <stop offset="100%" stopColor="#F5C5C1" />
        </linearGradient>
        <linearGradient id="skinG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F8C9A0" />
          <stop offset="100%" stopColor="#E8A87C" />
        </linearGradient>
        <linearGradient id="shirtG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#991B2B" />
          <stop offset="100%" stopColor="#7A1622" />
        </linearGradient>
      </defs>

      {/* Background */}
      <rect width="720" height="440" rx="24" fill="url(#heroBg)" />

      {/* Floor line */}
      <line x1="60" y1="380" x2="660" y2="380" stroke="#991B2B" strokeWidth="1.5" strokeOpacity="0.2" />

      {/* Person on floor (lying) */}
      <ellipse cx="380" cy="372" rx="180" ry="10" fill="#991B2B" fillOpacity="0.08" />
      {/* Body */}
      <rect x="250" y="330" width="220" height="40" rx="20" fill="url(#shirtG)" />
      {/* Head */}
      <circle cx="240" cy="350" r="22" fill="url(#skinG)" />
      {/* Legs */}
      <rect x="460" y="335" width="140" height="18" rx="9" fill="#3B3B3B" />
      <rect x="460" y="356" width="140" height="18" rx="9" fill="#2E2E2E" />

      {/* Rescuer (kneeling) */}
      <ellipse cx="180" cy="372" rx="60" ry="8" fill="#991B2B" fillOpacity="0.1" />
      {/* Knees */}
      <rect x="150" y="330" width="50" height="50" rx="12" fill="#D92332" />
      {/* Torso */}
      <path d="M165 330 L195 280 L230 280 L255 330 Z" fill="url(#shirtG)" />
      {/* Arms reaching to chest */}
      <rect x="225" y="285" width="60" height="14" rx="7" fill="url(#skinG)" transform="rotate(20 225 285)" />
      <rect x="235" y="290" width="55" height="13" rx="6" fill="url(#skinG)" transform="rotate(25 235 290)" />
      {/* Hands on chest */}
      <circle cx="345" cy="345" r="12" fill="url(#skinG)" />
      {/* Head */}
      <circle cx="200" cy="265" r="20" fill="url(#skinG)" />
      {/* Hair */}
      <path d="M182 258 Q200 240 218 258 L218 262 Q200 250 182 262 Z" fill="#262326" />

      {/* Compression motion arrows */}
      <g opacity="0.7">
        <path d="M345 310 L345 325 M340 320 L345 325 L350 320" stroke="#D92332" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M345 365 L345 350 M340 355 L345 350 L350 355" stroke="#D92332" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>

      {/* Heart pulse icon floating */}
      <g transform="translate(560 90)">
        <circle cx="0" cy="0" r="36" fill="#991B2B" />
        <path d="M-14 -2 H-8 L-5 -10 L0 8 L4 -6 L7 -2 H14" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>

      {/* AED box */}
      <g transform="translate(80 100)" opacity="0.85">
        <rect x="0" y="0" width="70" height="50" rx="8" fill="#F16B64" />
        <rect x="8" y="8" width="54" height="20" rx="4" fill="white" />
        <path d="M16 18 H22 L25 12 L30 26 L33 16 H38 L40 14 L43 18 H54" stroke="#991B2B" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <circle cx="58" cy="40" r="6" fill="#FFF9F5" />
        <circle cx="58" cy="40" r="2.5" fill="#991B2B" />
      </g>

      {/* Ornament accent */}
      <g transform="translate(40 360)" opacity="0.2">
        <path d="M0 10 C0 6 -3 4 -3 0 C-3 -3 -1 -5 2 -5 C5 -5 7 -3 7 0 C7 4 0 6 0 10" stroke="#991B2B" strokeWidth="1" fill="none" />
      </g>
    </svg>
  );
}

export function ChainOfSurvivalIcon({ step, className = "" }: { step: number; className?: string }) {
  const colors = ["#991B2B", "#D92332", "#F16B64", "#F8A87C"];
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" role="img">
      <circle cx="24" cy="24" r="22" fill={colors[step % 4]} fillOpacity="0.12" />
      <circle cx="24" cy="24" r="16" fill={colors[step % 4]} />
      <text
        x="24"
        y="29"
        textAnchor="middle"
        fontSize="16"
        fontWeight="700"
        fill="white"
        fontFamily="Manrope, sans-serif"
      >
        {step + 1}
      </text>
    </svg>
  );
}

export function CompressionCircle({ active, className = "" }: { active: boolean; className?: string }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {active && (
        <span className="cc-pulse-ring absolute h-24 w-24 rounded-full border-4 border-burgundy-400" />
      )}
      <div
        className={`relative flex h-24 w-24 items-center justify-center rounded-full transition-all duration-200 ${
          active ? "scale-95 bg-burgundy-500" : "scale-100 bg-burgundy-400"
        }`}
      >
        <svg viewBox="0 0 32 32" className="h-10 w-10 text-white" fill="none">
          <path
            d="M16 28S4 20 4 12.5C4 8 7.5 4 12 4C14 4 15.5 5 16 6.5C16.5 5 18 4 20 4C24.5 4 28 8 28 12.5C28 20 16 28 16 28Z"
            fill="currentColor"
          />
          <path
            d="M8 15H12L14 11L17 19L19 15H24"
            stroke="#991B2B"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
