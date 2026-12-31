import { useRef } from 'react';

interface LuxuryEnvelopeProps {
  isOpening: boolean;
  onOpen: (originX: number, originY: number) => void;
}

export default function LuxuryEnvelope({ isOpening, onOpen }: LuxuryEnvelopeProps) {
  const envelopeRef = useRef<HTMLDivElement | null>(null);

  const handleActivate = () => {
    if (isOpening) return;
    const rect = envelopeRef.current?.getBoundingClientRect();
    const originX = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const originY = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;
    onOpen(originX, originY);
  };

  return (
    <div className="envelope-stage relative mx-auto w-full max-w-[440px] select-none px-4 sm:max-w-[500px]">
      {/* Warm golden aura underneath the envelope */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-6 rounded-[40%] bg-radial from-[#E4C47C]/25 via-[#C9A45C]/8 to-transparent blur-2xl transition-opacity duration-700 ${
          isOpening ? 'opacity-100 scale-125' : 'opacity-70 animate-candle-glow'
        }`}
      />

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
          isOpening ? '' : 'animate-envelope-float'
        }`}
      >
        {/* Envelope Base Geometry (aspect ~1.52:1) */}
        <div className="relative aspect-[1.52/1] w-full rounded-[6px] shadow-[0_32px_90px_rgba(0,0,0,0.68),0_0_0_1px_rgba(228,196,124,0.28)]">
          {/* Inner dark-gold lined envelope back */}
          <div className="absolute inset-0 rounded-[6px] bg-gradient-to-b from-[#2A2218] via-[#1C1610] to-[#302619] border border-[#C9A45C]/30 overflow-hidden">
            {/* Subtle diagonal gold inner-lining lines */}
            <div
              className="absolute inset-2 opacity-20"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(45deg, rgba(228,196,124,0.45) 0, rgba(228,196,124,0.45) 1px, transparent 1px, transparent 14px)',
              }}
            />
          </div>

          {/* Inner Cream Letter Card that rises when opened */}
          <div
            className={`envelope-letter-card absolute inset-x-[6%] bottom-[6%] top-[8%] z-10 flex flex-col items-center justify-center rounded-[4px] bg-[#FBF9F5] px-6 py-4 text-center shadow-[0_8px_30px_rgba(0,0,0,0.28)] border border-[#E5D7B8] ${
              isOpening ? 'envelope-letter-rise opacity-100' : 'opacity-95'
            }`}
          >
            <span className="font-ui text-[10px] tracking-[0.22em] text-[#9A7B3E] uppercase">
              Édition 2027
            </span>
            <p className="mt-1.5 font-display text-2xl italic font-medium text-[#1C1917] sm:text-3xl">
              Mes merveilles…
            </p>
            <div className="mt-2.5 h-px w-12 bg-[#C9A45C]/60" />
            <p className="mt-2 font-body text-[11px] text-[#5C554D] sm:text-xs">
              Une année lumineuse s’ouvre devant toi.
            </p>
          </div>

          {/* Front Cotton-Paper Envelope Pocket (Left, Right, Bottom folds) */}
          <svg
            viewBox="0 0 500 328"
            className="pointer-events-none absolute inset-0 z-20 h-full w-full rounded-[6px] drop-shadow-[0_-1px_4px_rgba(28,25,23,0.12)]"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="pocketLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F8F2E7" />
                <stop offset="100%" stopColor="#EADFC9" />
              </linearGradient>
              <linearGradient id="pocketRight" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F6EFE2" />
                <stop offset="100%" stopColor="#E6D9C1" />
              </linearGradient>
              <linearGradient id="pocketBottom" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#FBF6EC" />
                <stop offset="55%" stopColor="#EFE5D2" />
                <stop offset="100%" stopColor="#E5D7BD" />
              </linearGradient>
              <linearGradient id="goldFoil" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#B89242" />
                <stop offset="50%" stopColor="#E6C87D" />
                <stop offset="100%" stopColor="#A98234" />
              </linearGradient>
            </defs>
            {/* Left Fold */}
            <polygon points="0,0 250,180 0,328" fill="url(#pocketLeft)" />
            {/* Right Fold */}
            <polygon points="500,0 250,180 500,328" fill="url(#pocketRight)" />
            {/* Bottom Fold */}
            <polygon points="0,328 250,158 500,328" fill="url(#pocketBottom)" />
            {/* Delicate Gold-Foil Seam Accents */}
            <polyline
              points="0,328 250,158 500,328"
              fill="none"
              stroke="url(#goldFoil)"
              strokeWidth="1"
              strokeOpacity="0.55"
            />
            <line
              x1="0"
              y1="0"
              x2="250"
              y2="180"
              stroke="rgba(166,133,68,0.22)"
              strokeWidth="1"
            />
            <line
              x1="500"
              y1="0"
              x2="250"
              y2="180"
              stroke="rgba(166,133,68,0.22)"
              strokeWidth="1"
            />
          </svg>

          {/* Embossed Recipient Calligraphy on Pocket Bottom */}
          <div className="pointer-events-none absolute inset-x-0 bottom-[13%] z-20 flex flex-col items-center px-6 text-center">
            <span className="font-ui text-[9px] tracking-[0.26em] text-[#8C7141] uppercase sm:text-[10px]">
              Remise en main propre à minuit
            </span>
            <span className="mt-1 font-display text-[22px] font-semibold tracking-wide text-[#2A231B] sm:text-[26px]">
              Lyddie Takem
            </span>
          </div>

          {/* 3D Animated Top Flap */}
          <div
            className={`envelope-flap absolute inset-x-0 top-0 z-30 h-[58%] ${
              isOpening ? 'envelope-flap-open' : ''
            }`}
          >
            <svg
              viewBox="0 0 500 192"
              className="h-full w-full drop-shadow-[0_12px_18px_rgba(0,0,0,0.2)]"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="flapGrad" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#FDF9F2" />
                  <stop offset="68%" stopColor="#F0E6D4" />
                  <stop offset="100%" stopColor="#E4D4BA" />
                </linearGradient>
              </defs>
              <polygon points="0,0 500,0 250,188" fill="url(#flapGrad)" />
              <polyline
                points="0,0 250,188 500,0"
                fill="none"
                stroke="#C9A45C"
                strokeWidth="1.2"
                strokeOpacity="0.65"
              />
            </svg>
          </div>

          {/* Antique Molten-Gold Wax Medallion Stamped "2027" */}
          <div
            className={`absolute left-1/2 top-[53%] z-40 -translate-x-1/2 -translate-y-1/2 transition-all duration-700 ${
              isOpening ? 'scale-125 opacity-0 -translate-y-12' : 'group-hover:scale-105'
            }`}
          >
            {/* Subtle warm antique gold halo */}
            <div
              aria-hidden="true"
              className="animate-seal-halo pointer-events-none absolute -inset-4 rounded-full bg-radial from-[#E8C56E]/55 via-[#C99B3B]/20 to-transparent blur-md"
            />
            <div className="relative h-[90px] w-[90px] sm:h-[100px] sm:w-[100px]">
              <svg
                viewBox="0 0 120 120"
                className="h-full w-full drop-shadow-[0_12px_20px_rgba(12,8,2,0.55)]"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="goldWaxBase" cx="34%" cy="28%" r="72%">
                    <stop offset="0%" stopColor="#FFF0B8" />
                    <stop offset="22%" stopColor="#E6BE62" />
                    <stop offset="56%" stopColor="#BA8B2E" />
                    <stop offset="84%" stopColor="#855E17" />
                    <stop offset="100%" stopColor="#5C3E0B" />
                  </radialGradient>
                  <radialGradient id="goldWaxWell" cx="58%" cy="62%" r="65%">
                    <stop offset="0%" stopColor="#D9AF52" />
                    <stop offset="55%" stopColor="#A67A25" />
                    <stop offset="100%" stopColor="#6D4B0E" />
                  </radialGradient>
                  <linearGradient id="goldRimHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFF4CC" stopOpacity="0.88" />
                    <stop offset="45%" stopColor="#E2B653" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#4F3409" stopOpacity="0.72" />
                  </linearGradient>
                </defs>

                {/* Organic poured molten wax outer silhouette */}
                <path
                  d="M60 6 C72 5 81 10 89 15 C97 20 106 26 109 37 C113 48 116 55 113 67 C110 78 106 87 98 95 C90 103 80 112 68 113 C55 115 44 114 34 107 C24 101 14 93 10 82 C6 71 4 58 8 46 C12 34 18 23 28 16 C38 9 48 7 60 6 Z"
                  fill="url(#goldWaxBase)"
                />
                {/* Soft melted wax pooled bulge highlight */}
                <path
                  d="M60 11 C71 10 80 15 88 20 C95 25 102 31 105 40 C108 49 110 56 108 66 C105 76 101 84 94 91 C87 98 78 106 67 107 C56 109 45 108 36 102 C27 96 19 89 15 79 C12 69 10 58 14 47 C17 36 23 26 32 20 C41 14 50 12 60 11 Z"
                  fill="none"
                  stroke="url(#goldRimHighlight)"
                  strokeWidth="2.5"
                />
                {/* Subtle organic wax drip beads */}
                <ellipse cx="98" cy="84" rx="5.5" ry="4" transform="rotate(32 98 84)" fill="#A97B23" opacity="0.65" />
                <ellipse cx="23" cy="30" rx="5" ry="3.2" transform="rotate(-38 23 30)" fill="#F3D687" opacity="0.55" />

                {/* Recessed stamped circular die well */}
                <circle cx="60" cy="60" r="39" fill="url(#goldWaxWell)" stroke="#5E400C" strokeWidth="1.4" strokeOpacity="0.65" />
                <circle cx="60" cy="60" r="35" fill="none" stroke="#F8E2A2" strokeWidth="1" strokeOpacity="0.65" strokeDasharray="1.8 2.4" />
                <circle cx="60" cy="60" r="30.5" fill="none" stroke="#FFF2C6" strokeWidth="0.9" strokeOpacity="0.45" />

                {/* Subtle antique laurel beads framing top & bottom */}
                <circle cx="60" cy="35" r="1.4" fill="#FFF0B8" opacity="0.85" />
                <circle cx="53" cy="36.2" r="1.1" fill="#F6DC93" opacity="0.7" />
                <circle cx="67" cy="36.2" r="1.1" fill="#F6DC93" opacity="0.7" />
                <circle cx="60" cy="85" r="1.4" fill="#FFF0B8" opacity="0.85" />
                <circle cx="53" cy="83.8" r="1.1" fill="#F6DC93" opacity="0.7" />
                <circle cx="67" cy="83.8" r="1.1" fill="#F6DC93" opacity="0.7" />

                {/* Embossed "2027" monogram with recessed shadow */}
                <text
                  x="60"
                  y="66.5"
                  textAnchor="middle"
                  fill="#4A3006"
                  fillOpacity="0.55"
                  style={{ fontFamily: '"Cormorant Garamond", Georgia, serif', fontSize: '26px', fontWeight: 700, fontStyle: 'italic' }}
                >
                  2027
                </text>
                <text
                  x="59.4"
                  y="65.7"
                  textAnchor="middle"
                  fill="#FFF2C4"
                  style={{ fontFamily: '"Cormorant Garamond", Georgia, serif', fontSize: '26px', fontWeight: 700, fontStyle: 'italic' }}
                >
                  2027
                </text>
              </svg>
            </div>
          </div>

          {/* Subtle gold-foil corner flourishes */}
          <div className="pointer-events-none absolute left-3 top-3 z-30 h-4 w-4 border-l border-t border-[#C9A45C]/50" />
          <div className="pointer-events-none absolute right-3 top-3 z-30 h-4 w-4 border-r border-t border-[#C9A45C]/50" />
          <div className="pointer-events-none absolute bottom-3 left-3 z-30 h-4 w-4 border-b border-l border-[#C9A45C]/50" />
          <div className="pointer-events-none absolute bottom-3 right-3 z-30 h-4 w-4 border-b border-r border-[#C9A45C]/50" />
        </div>
      </div>

      {/* Primary open button (caption removed per request) */}
      <div
        className={`mt-9 flex flex-col items-center gap-3 text-center transition-all duration-500 ${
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
