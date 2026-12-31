import { useRef, useState } from 'react';

interface LuxuryEnvelopeProps {
  isOpening: boolean;
  onOpen: (originX: number, originY: number) => void;
  onCrack?: () => void;
}

export default function LuxuryEnvelope({ isOpening, onOpen, onCrack }: LuxuryEnvelopeProps) {
  const envelopeRef = useRef<HTMLDivElement | null>(null);
  const [sealCracking, setSealCracking] = useState(false);

  const handleActivate = () => {
    if (isOpening || sealCracking) return;
    setSealCracking(true);
    onCrack?.();

    const rect = envelopeRef.current?.getBoundingClientRect();
    const originX = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const originY = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;

    // Brief tactile moment so the user sees & hears the wax seal fracture before unfolding
    window.setTimeout(() => {
      onOpen(originX, originY);
    }, 260);
  };

  return (
    <div className="envelope-stage relative mx-auto w-full max-w-[300px] select-none px-4 sm:max-w-[350px]">
      {/* Warm golden aura underneath the envelope */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-6 rounded-[40%] bg-radial from-[#E4C47C]/24 via-[#C9A45C]/8 to-transparent blur-2xl transition-opacity duration-700 ${
          isOpening || sealCracking ? 'opacity-100 scale-125' : 'opacity-68 animate-candle-glow'
        }`}
      />

      {/* Delicate upward 3D tilt wrapper */}
      <div
        style={{
          transform: isOpening
            ? 'perspective(1100px) rotateX(0deg) translateY(-8px)'
            : 'perspective(1100px) rotateX(11deg) translateY(-6px)',
          transition: 'transform 700ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
      {/* Interactive Envelope Wrapper */}
      <div
        ref={envelopeRef}
        onClick={handleActivate}
        role="button"
        tabIndex={0}
        aria-label="Ouvrir l'enveloppe scellée pour Lyddie Takem"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleActivate();
          }
        }}
        className={`group relative cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C47C] focus-visible:ring-offset-4 focus-visible:ring-offset-[#090C14] rounded-md ${
          isOpening ? '' : sealCracking ? 'animate-seal-crack' : 'animate-envelope-float'
        }`}
      >
        {/* Envelope Base Geometry (aspect ~1.52:1) */}
        <div className="relative aspect-[1.52/1] w-full rounded-[6px] shadow-[0_32px_80px_rgba(0,0,0,0.74),0_12px_26px_rgba(0,0,0,0.48),0_0_0_1px_rgba(228,196,124,0.34)]">
          {/* Inner dark-gold lined envelope back */}
          <div className="absolute inset-0 rounded-[6px] bg-gradient-to-b from-[#2A2016] via-[#1B140E] to-[#322619] border border-[#C9A45C]/35 overflow-hidden">
            <div
              className="absolute inset-2 opacity-22"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(45deg, rgba(228,196,124,0.48) 0, rgba(228,196,124,0.48) 1px, transparent 1px, transparent 13px)',
              }}
            />
          </div>

          {/* Inner Cream Letter Card that rises when opened */}
          <div
            className={`envelope-letter-card absolute inset-x-[6%] bottom-[6%] top-[8%] z-10 flex flex-col items-center justify-center rounded-[4px] bg-gradient-to-b from-[#FFFDF8] via-[#FBF5E8] to-[#F2E7CF] px-6 py-4 text-center shadow-[0_12px_34px_rgba(0,0,0,0.32)] border border-[#DFCEA9] ${
              isOpening ? 'envelope-letter-rise opacity-100' : 'opacity-95'
            }`}
          >
            <span className="font-ui text-[10px] tracking-[0.22em] text-[#9A7B3E] uppercase">
              Pour toi
            </span>
            <p className="mt-1.5 font-display text-2xl italic font-medium text-[#1C1917] sm:text-3xl">
              Mes merveilles…
            </p>
            <div className="mt-2.5 h-px w-12 bg-[#C9A45C]/65" />
            <p className="mt-2 font-body text-[11px] text-[#5C554D] sm:text-xs">
              Une année lumineuse s’ouvre devant toi.
            </p>
          </div>

          {/* Front Cotton-Paper Envelope Pocket with Realistic Paper Grain Filter */}
          <svg
            viewBox="0 0 500 328"
            className="pointer-events-none absolute inset-0 z-20 h-full w-full rounded-[6px] drop-shadow-[0_-1px_6px_rgba(28,25,23,0.18)]"
            preserveAspectRatio="none"
          >
            <defs>
              <filter id="envPaperGrain" x="0%" y="0%" width="100%" height="100%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.82"
                  numOctaves="3"
                  seed="7"
                  result="noise"
                />
                <feColorMatrix
                  type="matrix"
                  values="0 0 0 0 0.45  0 0 0 0 0.36  0 0 0 0 0.24  0 0 0 0.085 0"
                  in="noise"
                  result="warmNoise"
                />
                <feComposite operator="over" in="warmNoise" in2="SourceGraphic" />
              </filter>
              <linearGradient id="pocketLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F8F1E4" />
                <stop offset="68%" stopColor="#EFE4CE" />
                <stop offset="100%" stopColor="#DFCFAF" />
              </linearGradient>
              <linearGradient id="pocketRight" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F6EEE0" />
                <stop offset="68%" stopColor="#E9DCBF" />
                <stop offset="100%" stopColor="#DBC9A7" />
              </linearGradient>
              <linearGradient id="pocketBottom" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#FBF6EC" />
                <stop offset="35%" stopColor="#F3E8D3" />
                <stop offset="78%" stopColor="#E8D8BC" />
                <stop offset="100%" stopColor="#DAC6A2" />
              </linearGradient>
              <linearGradient id="foldShade" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgba(64,44,18,0.16)" />
                <stop offset="100%" stopColor="rgba(64,44,18,0)" />
              </linearGradient>
              <linearGradient id="goldFoil" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#A98234" />
                <stop offset="50%" stopColor="#F1D58A" />
                <stop offset="100%" stopColor="#9C7628" />
              </linearGradient>
            </defs>

            <g filter="url(#envPaperGrain)">
              {/* Left Fold */}
              <polygon points="0,0 250,180 0,328" fill="url(#pocketLeft)" />
              {/* Right Fold */}
              <polygon points="500,0 250,180 500,328" fill="url(#pocketRight)" />
              {/* Subtle crease shadow behind bottom pocket */}
              <polygon points="0,328 250,152 500,328" fill="url(#foldShade)" />
              {/* Bottom Fold */}
              <polygon points="0,328 250,158 500,328" fill="url(#pocketBottom)" />
            </g>

            {/* Delicate Gold-Foil Seam Accents */}
            <polyline
              points="0,328 250,158 500,328"
              fill="none"
              stroke="url(#goldFoil)"
              strokeWidth="1.2"
              strokeOpacity="0.6"
            />
            <line x1="0" y1="0" x2="250" y2="180" stroke="rgba(120,88,40,0.28)" strokeWidth="1.1" />
            <line x1="500" y1="0" x2="250" y2="180" stroke="rgba(120,88,40,0.28)" strokeWidth="1.1" />
          </svg>

          {/* Subtle embossed recipient name on bottom fold */}
          <div className="pointer-events-none absolute inset-x-0 bottom-[13%] z-20 flex flex-col items-center px-4 text-center">
            <span className="font-display text-[19px] font-semibold tracking-wide text-[#2A2016] drop-shadow-[0_1px_0_rgba(255,250,238,0.85)] sm:text-[22px]">
              Lyddie Takem
            </span>
          </div>

          {/* 3D Animated Top Flap with realistic underside shadow */}
          <div
            className={`envelope-flap absolute inset-x-0 top-0 z-30 h-[58%] ${
              isOpening ? 'envelope-flap-open' : ''
            }`}
          >
            <svg
              viewBox="0 0 500 192"
              className="h-full w-full drop-shadow-[0_14px_20px_rgba(24,14,4,0.28)]"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="flapGrad" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#FDF9F1" />
                  <stop offset="60%" stopColor="#F1E5CF" />
                  <stop offset="100%" stopColor="#DFCBA6" />
                </linearGradient>
              </defs>
              <polygon points="0,0 500,0 250,188" fill="url(#flapGrad)" />
              <polyline
                points="0,0 250,188 500,0"
                fill="none"
                stroke="#C39A4A"
                strokeWidth="1.3"
                strokeOpacity="0.72"
              />
            </svg>
          </div>

          {/* Antique Molten-Gold Wax Medallion Stamped "2027" with Realistic Crack Fissures */}
          <div
            className={`absolute left-1/2 top-[53%] z-40 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
              isOpening ? 'scale-125 opacity-0 -translate-y-12' : 'group-hover:scale-105'
            }`}
          >
            <div
              aria-hidden="true"
              className="animate-seal-halo pointer-events-none absolute -inset-4 rounded-full bg-radial from-[#E8C56E]/58 via-[#C99B3B]/22 to-transparent blur-md"
            />
            <div className="relative h-[70px] w-[70px] sm:h-[78px] sm:w-[78px]">
              <svg
                viewBox="0 0 120 120"
                className="h-full w-full drop-shadow-[0_16px_26px_rgba(8,5,1,0.72)]"
                aria-hidden="true"
              >
                <defs>
                  <filter id="goldWaxMicro" x="-10%" y="-10%" width="120%" height="120%">
                    <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" result="n" />
                    <feColorMatrix
                      type="matrix"
                      values="0 0 0 0 0.35  0 0 0 0 0.22  0 0 0 0 0.05  0 0 0 0.08 0"
                      in="n"
                      result="grain"
                    />
                    <feComposite operator="over" in="grain" in2="SourceGraphic" />
                  </filter>
                  <radialGradient id="goldWaxBase" cx="32%" cy="26%" r="74%">
                    <stop offset="0%" stopColor="#FFF5C8" />
                    <stop offset="20%" stopColor="#ECC56A" />
                    <stop offset="52%" stopColor="#BA8B2E" />
                    <stop offset="82%" stopColor="#805814" />
                    <stop offset="100%" stopColor="#4F3307" />
                  </radialGradient>
                  <radialGradient id="goldWaxWell" cx="60%" cy="62%" r="65%">
                    <stop offset="0%" stopColor="#E0B658" />
                    <stop offset="50%" stopColor="#A67A25" />
                    <stop offset="100%" stopColor="#5C3E09" />
                  </radialGradient>
                  <linearGradient id="goldRimHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFF9DF" stopOpacity="0.94" />
                    <stop offset="40%" stopColor="#E2B653" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#422A05" stopOpacity="0.82" />
                  </linearGradient>
                </defs>

                <g filter="url(#goldWaxMicro)">
                  {/* Organic poured molten wax outer silhouette */}
                  <path
                    d="M60 6 C72 5 81 10 89 15 C97 20 106 26 109 37 C113 48 116 55 113 67 C110 78 106 87 98 95 C90 103 80 112 68 113 C55 115 44 114 34 107 C24 101 14 93 10 82 C6 71 4 58 8 46 C12 34 18 23 28 16 C38 9 48 7 60 6 Z"
                    fill="url(#goldWaxBase)"
                  />
                  {/* Glossy specular molten bulge highlight */}
                  <path
                    d="M60 11 C71 10 80 15 88 20 C95 25 102 31 105 40 C108 49 110 56 108 66 C105 76 101 84 94 91 C87 98 78 106 67 107 C56 109 45 108 36 102 C27 96 19 89 15 79 C12 69 10 58 14 47 C17 36 23 26 32 20 C41 14 50 12 60 11 Z"
                    fill="none"
                    stroke="url(#goldRimHighlight)"
                    strokeWidth="2.8"
                  />
                  <ellipse cx="98" cy="84" rx="5.5" ry="4" transform="rotate(32 98 84)" fill="#A97B23" opacity="0.7" />
                  <ellipse cx="23" cy="30" rx="5" ry="3.2" transform="rotate(-38 23 30)" fill="#FFF0BC" opacity="0.65" />

                  <circle cx="60" cy="60" r="39" fill="url(#goldWaxWell)" stroke="#4A3007" strokeWidth="1.6" strokeOpacity="0.72" />
                  <circle cx="60" cy="60" r="35" fill="none" stroke="#F8E2A2" strokeWidth="1.1" strokeOpacity="0.7" strokeDasharray="1.8 2.4" />
                  <circle cx="60" cy="60" r="30.5" fill="none" stroke="#FFF2C6" strokeWidth="0.9" strokeOpacity="0.48" />

                  <circle cx="60" cy="35" r="1.4" fill="#FFF0B8" opacity="0.88" />
                  <circle cx="53" cy="36.2" r="1.1" fill="#F6DC93" opacity="0.72" />
                  <circle cx="67" cy="36.2" r="1.1" fill="#F6DC93" opacity="0.72" />
                  <circle cx="60" cy="85" r="1.4" fill="#FFF0B8" opacity="0.88" />
                  <circle cx="53" cy="83.8" r="1.1" fill="#F6DC93" opacity="0.72" />
                  <circle cx="67" cy="83.8" r="1.1" fill="#F6DC93" opacity="0.72" />

                  <text
                    x="60"
                    y="66.5"
                    textAnchor="middle"
                    fill="#4A3006"
                    fillOpacity="0.64"
                    style={{ fontFamily: '"Cormorant Garamond", Georgia, serif', fontSize: '26px', fontWeight: 700, fontStyle: 'italic' }}
                  >
                    2027
                  </text>
                  <text
                    x="59.3"
                    y="65.6"
                    textAnchor="middle"
                    fill="#FFF4CC"
                    style={{ fontFamily: '"Cormorant Garamond", Georgia, serif', fontSize: '26px', fontWeight: 700, fontStyle: 'italic' }}
                  >
                    2027
                  </text>
                </g>

                {/* Crisp wax fracture lines shown on click right before opening */}
                {sealCracking && (
                  <g>
                    <path
                      d="M60 12 L56 34 L63 50 L54 71 L62 92 L58 110"
                      fill="none"
                      stroke="#2B1804"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M56 34 L34 44 L22 39 M63 50 L85 57 L98 48 M54 71 L32 82"
                      fill="none"
                      stroke="#2B1804"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                    <path
                      d="M60 12 L56 34 L63 50 L54 71 L62 92 L58 110"
                      fill="none"
                      stroke="#FFF6D6"
                      strokeWidth="0.9"
                      strokeOpacity="0.8"
                    />
                  </g>
                )}
              </svg>
            </div>
          </div>

          {/* Subtle gold-foil corner flourishes */}
          <div className="pointer-events-none absolute left-3 top-3 z-30 h-4 w-4 border-l border-t border-[#C9A45C]/55" />
          <div className="pointer-events-none absolute right-3 top-3 z-30 h-4 w-4 border-r border-t border-[#C9A45C]/55" />
          <div className="pointer-events-none absolute bottom-3 left-3 z-30 h-4 w-4 border-b border-l border-[#C9A45C]/55" />
          <div className="pointer-events-none absolute bottom-3 right-3 z-30 h-4 w-4 border-b border-r border-[#C9A45C]/55" />
        </div>
      </div>
      </div>

      {/* Primary open button (no caption underneath per request) */}
      <div
        className={`mt-7 flex flex-col items-center gap-3 text-center transition-all duration-500 ${
          isOpening ? 'opacity-0 translate-y-2 pointer-events-none' : 'opacity-100'
        }`}
      >
        <button
          type="button"
          onClick={handleActivate}
          className="cursor-pointer rounded-full border border-[#E4C47C]/55 bg-[#E4C47C]/12 px-8 py-3.5 font-ui text-[13px] font-medium tracking-[0.06em] text-[#FBF2DA] backdrop-blur-sm transition-all duration-200 hover:bg-[#E4C47C] hover:text-[#111520] hover:shadow-[0_0_32px_rgba(228,196,124,0.38)] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C47C]"
        >
          Ouvrir l’enveloppe
        </button>
      </div>
    </div>
  );
}
