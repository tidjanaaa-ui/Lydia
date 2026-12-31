import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Volume2 } from 'lucide-react';
import { SECRET_MAJESTIC_LETTER } from '../data/wishesContent';
import GoldenScratchReveal from './GoldenScratchReveal';

interface SecretMajesticLetterProps {
  isOpen: boolean;
  onClose: () => void;
  onReplayPiano: () => void;
  onWaxCrack: (stage: 1 | 2 | 3) => void;
  onSealBroken: () => void;
}

function CornerFlourish({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 44"
      className={`pointer-events-none h-9 w-9 text-[#7A511D]/60 sm:h-11 sm:w-11 ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <path d="M2 42V14C2 7.4 7.4 2 14 2H42" stroke="currentColor" strokeWidth="1.2" />
      <path d="M7 36V15C7 10.6 10.6 7 15 7H36" stroke="currentColor" strokeWidth="0.7" opacity="0.75" />
      <circle cx="13" cy="13" r="1.8" fill="currentColor" opacity="0.8" />
      <path d="M2 2C9 4 12 8 13 13C8 12 4 9 2 2Z" fill="currentColor" opacity="0.28" />
    </svg>
  );
}

function renderHandwrittenParagraph(text: string) {
  const token = '« dina si khalat »';
  if (!text.includes(token)) return text;
  const parts = text.split(token);
  return parts.map((part, idx) => (
    <span key={idx}>
      {part}
      {idx < parts.length - 1 && (
        <span className="font-bold text-[#6E222C] underline decoration-[#8F5D24]/45 underline-offset-4">
          {token}
        </span>
      )}
    </span>
  ));
}

export default function SecretMajesticLetter({
  isOpen,
  onClose,
  onReplayPiano,
  onWaxCrack,
  onSealBroken,
}: SecretMajesticLetterProps) {
  const [crackCount, setCrackCount] = useState(0);
  const [isSplitting, setIsSplitting] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const splitTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    return () => {
      if (splitTimeoutRef.current !== null) {
        window.clearTimeout(splitTimeoutRef.current);
      }
    };
  }, []);

  if (!isOpen || typeof document === 'undefined') return null;

  const handleTapSeal = () => {
    if (isSplitting || isRevealed) return;
    const next = Math.min(3, crackCount + 1) as 1 | 2 | 3;
    setCrackCount(next);
    setShakeKey((k) => k + 1);
    onWaxCrack(next);

    if (next === 3) {
      setIsSplitting(true);
      splitTimeoutRef.current = window.setTimeout(() => {
        splitTimeoutRef.current = null;
        onSealBroken();
        setIsRevealed(true);
        setIsSplitting(false);
      }, 640);
    }
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="secret-letter-title"
      onClick={onClose}
      onPointerDown={(e) => e.stopPropagation()}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0C0906]/88 p-3 backdrop-blur-md sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="antique-gold-parchment relative max-h-[90dvh] w-full max-w-[840px] overflow-y-auto rounded-[8px] border border-[#9E7130]/55 text-[#2D1A0B] animate-soft-fade-up"
      >
        {/* Sticky close button */}
        <div className="pointer-events-none sticky top-0 z-20 flex justify-end px-4 pt-4 sm:px-5 sm:pt-5">
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la lettre secrète"
            className="pointer-events-auto inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#8D6224]/55 bg-[#F4E3B8]/88 text-[#3A220C] shadow-sm backdrop-blur-sm transition-colors hover:border-[#6E222C] hover:bg-[#6E222C] hover:text-[#FDF6E3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8D6224]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Inner antique framed parchment sheet */}
        <article className="relative mx-3 mb-4 mt-0 rounded-[4px] border border-[#7A511D]/35 px-6 pb-12 pt-8 sm:mx-6 sm:mb-6 sm:px-14 sm:pb-16 sm:pt-10">
          <CornerFlourish className="absolute left-2 top-2" />
          <CornerFlourish className="absolute right-2 top-2 rotate-90" />
          <CornerFlourish className="absolute bottom-2 left-2 -rotate-90" />
          <CornerFlourish className="absolute bottom-2 right-2 rotate-180" />

          {!isRevealed ? (
            /* 3-TAP REALISTIC WAX SEAL BREAKING STAGE */
            <div className="flex min-h-[420px] flex-col items-center justify-center py-6 text-center">
              <p className="font-handwriting text-[16px] tracking-[0.06em] text-[#7A511D]">
                Manuscrit scellé à la cire ancienne
              </p>

              <h2
                id="secret-letter-title"
                className="mt-3 font-calligraphy text-[clamp(2.5rem,5.6vw,3.9rem)] font-normal leading-[1.08] text-[#3B1E0A]"
              >
                Brise le sceau pour lire
              </h2>

              {/* Delicate Burgundy Silk Ribbon Band Crossing Behind the Wax Seal */}
              <div className="relative mt-10 flex w-full items-center justify-center">
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-1/2 h-9 -translate-y-1/2 border-y border-[#E4B858]/35 transition-all duration-700 ${
                    isSplitting ? 'opacity-25 scale-x-105' : 'opacity-95'
                  }`}
                  style={{
                    background:
                      'linear-gradient(180deg, #4B111A 0%, #7E2433 28%, #9B3042 50%, #681B27 78%, #3B0C14 100%)',
                    boxShadow: '0 8px 20px rgba(34, 14, 6, 0.34), inset 0 1px 0 rgba(255, 224, 210, 0.28)',
                  }}
                />

                {/* Tactile Interactive Wax Seal */}
                <button
                  key={shakeKey}
                  type="button"
                  onClick={handleTapSeal}
                  aria-label={`Briser le sceau de cire (${crackCount} sur 3)`}
                  className={`relative flex h-40 w-40 cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E222C] sm:h-44 sm:w-44 ${
                    crackCount > 0 && !isSplitting ? 'animate-seal-crack' : ''
                  }`}
                >
                  {/* Warm golden light leaking out from inside the seal as it cracks */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -inset-7 rounded-full bg-radial from-[#FFF4C4]/95 via-[#E8B84E]/48 to-transparent blur-xl transition-opacity duration-500 ${
                      crackCount === 0
                        ? 'opacity-22'
                        : crackCount === 1
                          ? 'opacity-48'
                          : crackCount === 2
                            ? 'opacity-82 scale-110'
                            : 'opacity-100 scale-150'
                    }`}
                  />

                  {/* Seal Left Half (splits cleanly away on tap 3) */}
                  <svg
                    viewBox="0 0 140 140"
                    className={`pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_18px_28px_rgba(28,10,5,0.58)] ${
                      isSplitting ? 'animate-seal-split-left' : ''
                    }`}
                    style={{ clipPath: isSplitting ? 'polygon(0 0, 52% 0, 47% 50%, 54% 100%, 0 100%)' : undefined }}
                    aria-hidden="true"
                  >
                    <defs>
                      <filter id="secretWaxMicro" x="-8%" y="-8%" width="116%" height="116%">
                        <feTurbulence
                          type="fractalNoise"
                          baseFrequency="0.65"
                          numOctaves="3"
                          seed="14"
                          result="waxNoise"
                        />
                        <feColorMatrix
                          type="matrix"
                          values="0 0 0 0 0.25  0 0 0 0 0.04  0 0 0 0 0.06  0 0 0 0.14 0"
                          in="waxNoise"
                          result="tintedWax"
                        />
                        <feComposite operator="over" in="tintedWax" in2="SourceGraphic" />
                      </filter>
                      <radialGradient id="secretSealGrad" cx="32%" cy="26%" r="74%">
                        <stop offset="0%" stopColor="#CC5867" />
                        <stop offset="28%" stopColor="#942E3D" />
                        <stop offset="68%" stopColor="#5D1620" />
                        <stop offset="100%" stopColor="#31090F" />
                      </radialGradient>
                      <radialGradient id="secretSealWell" cx="62%" cy="66%" r="68%">
                        <stop offset="0%" stopColor="#9E3544" />
                        <stop offset="56%" stopColor="#6D1E2A" />
                        <stop offset="100%" stopColor="#3E0E15" />
                      </radialGradient>
                      <linearGradient id="secretRimHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FFDDE0" stopOpacity="0.82" />
                        <stop offset="38%" stopColor="#C95967" stopOpacity="0.24" />
                        <stop offset="100%" stopColor="#26060A" stopOpacity="0.86" />
                      </linearGradient>
                      <linearGradient id="secretSealGold" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FFF4C8" />
                        <stop offset="48%" stopColor="#E6BA56" />
                        <stop offset="100%" stopColor="#9A6B1D" />
                      </linearGradient>
                    </defs>

                    <g filter="url(#secretWaxMicro)">
                      {/* Organic poured molten wax outer silhouette */}
                      <path
                        d="M70 6 C84 5 96 11 105 18 C114 24 124 32 128 45 C133 58 136 67 132 80 C128 94 124 104 114 113 C105 123 93 132 78 134 C63 136 50 134 39 127 C27 120 15 110 11 97 C6 84 4 68 8 54 C13 39 20 26 33 18 C45 9 56 7 70 6 Z"
                        fill="url(#secretSealGrad)"
                      />
                      {/* Glossy specular molten outer lip */}
                      <path
                        d="M70 12 C82 11 93 17 101 23 C109 28 118 35 122 47 C126 58 128 66 125 78 C122 89 118 98 110 107 C101 115 91 124 77 125 C64 127 52 126 42 119 C31 113 21 104 17 92 C13 80 11 67 15 55 C19 42 26 30 37 23 C48 15 58 13 70 12 Z"
                        fill="none"
                        stroke="url(#secretRimHighlight)"
                        strokeWidth="3"
                      />
                      {/* Organic poured wax beads & specular droplets */}
                      <ellipse cx="114" cy="99" rx="6.2" ry="4.4" transform="rotate(34 114 99)" fill="#7A2230" opacity="0.72" />
                      <ellipse cx="26" cy="34" rx="5.6" ry="3.4" transform="rotate(-38 26 34)" fill="#F7C9CE" opacity="0.45" />
                      <circle cx="101" cy="24" r="2.6" fill="#FFE6E8" opacity="0.4" />

                      {/* Deeply recessed central stamp well */}
                      <circle cx="70" cy="70" r="46" fill="url(#secretSealWell)" stroke="#2A070C" strokeWidth="2.1" strokeOpacity="0.78" />
                      <circle cx="70" cy="70" r="42" fill="none" stroke="url(#secretSealGold)" strokeWidth="1.7" strokeOpacity="0.78" />
                      <circle cx="70" cy="70" r="36.5" fill="none" stroke="#F8DF9C" strokeWidth="1" strokeOpacity="0.52" strokeDasharray="2 3" />

                      {/* Tiny ornamental gold crown dots */}
                      <circle cx="70" cy="37" r="1.5" fill="#FFF0B8" opacity="0.88" />
                      <circle cx="62" cy="38.5" r="1.1" fill="#E8BE62" opacity="0.74" />
                      <circle cx="78" cy="38.5" r="1.1" fill="#E8BE62" opacity="0.74" />
                      <circle cx="70" cy="103" r="1.5" fill="#FFF0B8" opacity="0.88" />
                      <circle cx="62" cy="101.5" r="1.1" fill="#E8BE62" opacity="0.74" />
                      <circle cx="78" cy="101.5" r="1.1" fill="#E8BE62" opacity="0.74" />

                      {/* Debossed monogram shadow + embossed gold foil L.T */}
                      <text
                        x="70.9"
                        y="79.2"
                        textAnchor="middle"
                        fill="#2A060B"
                        fillOpacity="0.72"
                        style={{ fontFamily: '"Pinyon Script", "Cormorant Garamond", serif', fontSize: '36px' }}
                      >
                        L.T
                      </text>
                      <text
                        x="70"
                        y="78"
                        textAnchor="middle"
                        fill="url(#secretSealGold)"
                        style={{ fontFamily: '"Pinyon Script", "Cormorant Garamond", serif', fontSize: '36px' }}
                      >
                        L.T
                      </text>
                    </g>

                    {/* Progressive hairline cracks with glowing molten gold beneath */}
                    {crackCount >= 1 && (
                      <g>
                        <path
                          d="M71 10 L66 36 L75 56 L64 78"
                          fill="none"
                          stroke="#1A0508"
                          strokeWidth={crackCount >= 2 ? 3 : 2}
                          strokeLinecap="round"
                        />
                        <path
                          d="M71 10 L66 36 L75 56 L64 78"
                          fill="none"
                          stroke="#FFEBA8"
                          strokeWidth={crackCount >= 2 ? 1.25 : 0.7}
                          strokeOpacity={crackCount >= 2 ? 0.94 : 0.56}
                        />
                      </g>
                    )}
                    {crackCount >= 2 && (
                      <g>
                        <path
                          d="M64 78 L72 104 L67 132 M66 36 L38 48 L22 40 M75 56 L104 62 L122 50 M64 78 L36 92 L24 106 M72 104 L98 112"
                          fill="none"
                          stroke="#1A0508"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                        <path
                          d="M64 78 L72 104 L67 132 M66 36 L38 48 M75 56 L104 62"
                          fill="none"
                          stroke="#FFF3C2"
                          strokeWidth="1.3"
                          strokeOpacity="0.92"
                        />
                      </g>
                    )}
                  </svg>

                  {/* Seal Right Half (matched material realism, mounted while splitting on tap 3) */}
                  {isSplitting && (
                    <svg
                      viewBox="0 0 140 140"
                      className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_18px_28px_rgba(28,10,5,0.58)] animate-seal-split-right"
                      style={{ clipPath: 'polygon(52% 0, 100% 0, 100% 100%, 54% 100%, 47% 50%)' }}
                      aria-hidden="true"
                    >
                      <defs>
                        <radialGradient id="secretSealGradRight" cx="32%" cy="26%" r="74%">
                          <stop offset="0%" stopColor="#CC5867" />
                          <stop offset="28%" stopColor="#942E3D" />
                          <stop offset="68%" stopColor="#5D1620" />
                          <stop offset="100%" stopColor="#31090F" />
                        </radialGradient>
                        <radialGradient id="secretSealWellRight" cx="62%" cy="66%" r="68%">
                          <stop offset="0%" stopColor="#9E3544" />
                          <stop offset="56%" stopColor="#6D1E2A" />
                          <stop offset="100%" stopColor="#3E0E15" />
                        </radialGradient>
                      </defs>
                      <path
                        d="M70 6 C84 5 96 11 105 18 C114 24 124 32 128 45 C133 58 136 67 132 80 C128 94 124 104 114 113 C105 123 93 132 78 134 C63 136 50 134 39 127 C27 120 15 110 11 97 C6 84 4 68 8 54 C13 39 20 26 33 18 C45 9 56 7 70 6 Z"
                        fill="url(#secretSealGradRight)"
                      />
                      <circle cx="70" cy="70" r="46" fill="url(#secretSealWellRight)" stroke="#2A070C" strokeWidth="2.1" strokeOpacity="0.78" />
                      <circle cx="70" cy="70" r="42" fill="none" stroke="#E6BA56" strokeWidth="1.7" strokeOpacity="0.78" />
                      <circle cx="70" cy="70" r="36.5" fill="none" stroke="#F8DF9C" strokeWidth="1" strokeOpacity="0.52" strokeDasharray="2 3" />
                      <text
                        x="70.9"
                        y="79.2"
                        textAnchor="middle"
                        fill="#2A060B"
                        fillOpacity="0.72"
                        style={{ fontFamily: '"Pinyon Script", "Cormorant Garamond", serif', fontSize: '36px' }}
                      >
                        L.T
                      </text>
                      <text
                        x="70"
                        y="78"
                        textAnchor="middle"
                        fill="#F8E2A2"
                        style={{ fontFamily: '"Pinyon Script", "Cormorant Garamond", serif', fontSize: '36px' }}
                      >
                        L.T
                      </text>
                    </svg>
                  )}
                </button>
              </div>

              {/* 3 minimal wax crack progress dots */}
              <div className="mt-8 flex items-center gap-3" aria-hidden="true">
                {[1, 2, 3].map((step) => (
                  <span
                    key={step}
                    className={`h-2.5 w-2.5 rounded-full border transition-all duration-300 ${
                      crackCount >= step
                        ? 'scale-110 border-[#6E222C] bg-[#6E222C]'
                        : 'border-[#7A511D]/55 bg-transparent'
                    }`}
                  />
                ))}
              </div>

              <p className="mt-4 font-handwriting text-[19px] text-[#4E2F12] sm:text-[21px]">
                {crackCount === 0 && 'Touche le sceau 3 fois pour briser la cire'}
                {crackCount === 1 && 'La cire commence à se fissurer… encore 2 fois'}
                {crackCount === 2 && 'Une lumière dorée filtre dessous… encore 1 dernière fois !'}
                {crackCount === 3 && 'Le sceau cède…'}
              </p>
            </div>
          ) : (
            /* REVEALED HANDWRITTEN ANTIQUE GOLDEN MANUSCRIPT */
            <div className="relative mx-auto max-w-[64ch] animate-soft-fade-up">
              <header className="border-b border-[#7A511D]/30 pb-7 text-center">
                <p className="font-handwriting text-[15px] tracking-[0.06em] text-[#7A511D] sm:text-[16px]">
                  {SECRET_MAJESTIC_LETTER.kicker}
                </p>

                <h2
                  id="secret-letter-title"
                  className="mt-3 font-calligraphy text-[clamp(2.65rem,6vw,4.35rem)] font-normal leading-[1.08] text-[#3B1E0A] drop-shadow-[0_1px_0_rgba(255,248,220,0.65)]"
                >
                  {SECRET_MAJESTIC_LETTER.title}
                </h2>

                <p className="mt-2 font-handwriting text-[18px] text-[#6E222C] sm:text-[21px]">
                  {SECRET_MAJESTIC_LETTER.subtitle}
                </p>
              </header>

              <div className="mt-9 space-y-6">
                {SECRET_MAJESTIC_LETTER.paragraphs.map((para) => (
                  <p
                    key={para.id}
                    className={`font-handwriting text-[19.5px] leading-[1.92] tracking-[0.008em] text-[#2C1808] sm:text-[21.5px] ${
                      para.dropCap
                        ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-calligraphy first-letter:text-[5rem] first-letter:font-normal first-letter:leading-[0.72] first-letter:text-[#6E222C]'
                        : ''
                    }`}
                  >
                    {renderHandwrittenParagraph(para.text)}
                  </p>
                ))}
              </div>

              <blockquote className="mt-11 border-y border-[#7A511D]/30 py-7 text-center">
                <p className="font-handwriting text-[clamp(1.35rem,2.4vw,1.75rem)] leading-[1.6] text-[#3B1E0A]">
                  {SECRET_MAJESTIC_LETTER.closingQuote}
                </p>
              </blockquote>

              <footer className="mt-9 flex flex-col items-center gap-7 text-center">
                <div className="flex flex-col items-center gap-2">
                  <p className="font-calligraphy text-[clamp(2rem,3.6vw,2.75rem)] leading-tight text-[#5E3A11]">
                    {SECRET_MAJESTIC_LETTER.signature}
                  </p>
                  <span
                    aria-hidden="true"
                    className="inline-block h-[1px] w-28 bg-gradient-to-r from-transparent via-[#7A511D]/60 to-transparent"
                  />
                </div>

                <div className="w-full">
                  <GoldenScratchReveal onRevealed={onReplayPiano} />
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={onReplayPiano}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#7A511D]/55 bg-[#F8EBCB]/65 px-5 py-2.5 font-ui text-[12.5px] font-medium text-[#3A220C] transition-colors hover:border-[#6E222C] hover:bg-[#F3DFAD]"
                  >
                    <Volume2 className="h-3.5 w-3.5 text-[#7A511D]" aria-hidden="true" />
                    Rejouer la mélodie au piano
                  </button>

                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex cursor-pointer items-center rounded-full bg-[#3A220C] px-6 py-2.5 font-ui text-[12.5px] font-medium text-[#FBF2DA] transition-colors hover:bg-[#6E222C]"
                  >
                    Refermer la lettre
                  </button>
                </div>
              </footer>
            </div>
          )}
        </article>
      </div>
    </div>,
    document.body
  );
}
