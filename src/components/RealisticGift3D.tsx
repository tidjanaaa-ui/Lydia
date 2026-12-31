import { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';

interface RealisticGift3DProps {
  onOpenGift: (x: number, y: number) => void;
  onAnticipate?: () => void;
}

const GIFT_PHOTO_SRC = '/assets/aistudio/IMG_20261231_165610_660_3a85c604.jpg';

export default function RealisticGift3D({ onOpenGift, onAnticipate }: RealisticGift3DProps) {
  const [phase, setPhase] = useState<'closed' | 'opening' | 'opened'>('closed');
  const [imgFailed, setImgFailed] = useState(false);
  const openTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
      }
    };
  }, []);

  const isLidOpen = phase === 'opening' || phase === 'opened';
  const isRevealed = phase === 'opened';

  const triggerOpen = (cx: number, cy: number) => {
    if (phase !== 'closed') return;
    onAnticipate?.();
    setPhase('opening');

    openTimerRef.current = window.setTimeout(() => {
      openTimerRef.current = null;
      onOpenGift(cx, cy);
      setPhase('opened');
    }, 520);
  };

  const handleOpen = (e: React.MouseEvent<HTMLButtonElement | HTMLDivElement>) => {
    if (phase !== 'closed') return;
    const rect = e.currentTarget.getBoundingClientRect();
    triggerOpen(rect.left + rect.width / 2, rect.top + rect.height / 2);
  };

  const handleClose = () => {
    setPhase('closed');
  };

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col items-center">
      {/* Grounded Luxury Isometric Gift Box Stage */}
      <div className="relative flex h-[310px] w-full items-center justify-center sm:h-[340px]">
        {/* Ambient golden pool glow underneath when opening */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-5 h-16 w-72 rounded-full bg-radial blur-2xl transition-all duration-1000 ${
            isLidOpen
              ? 'from-[#FFE9A6]/55 via-[#C99B3B]/22 to-transparent scale-125'
              : 'from-black/80 via-[#1A080C]/45 to-transparent scale-100'
          }`}
        />

        {/* Volumetric golden light cone beaming straight out of the open velvet box */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-[125px] left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-t from-[#FFF4C8]/80 via-[#E8BE5E]/32 to-transparent blur-2xl transition-all duration-900 ${
            isLidOpen ? 'h-56 w-64 opacity-100 scale-105' : 'h-8 w-16 opacity-0 scale-50'
          }`}
        />

        {/* Interactive Architectural Luxury Gift Box (Crisp 3-quarter perspective SVG) */}
        <div
          role="button"
          tabIndex={0}
          onClick={handleOpen}
          onKeyDown={(e) => {
            if ((e.key === 'Enter' || e.key === ' ') && phase === 'closed') {
              e.preventDefault();
              triggerOpen(window.innerWidth / 2, window.innerHeight * 0.55);
            }
          }}
          aria-label="Ouvrir la boîte cadeau"
          className={`group relative cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C47C] rounded-2xl ${
            phase === 'closed' ? 'transition-transform duration-300 hover:-translate-y-1.5' : ''
          }`}
        >
          <svg
            viewBox="0 0 360 320"
            className="h-[260px] w-[292px] overflow-visible sm:h-[296px] sm:w-[332px]"
            aria-hidden="true"
          >
            <defs>
              {/* Deep realistic crimson-burgundy velvet gradients */}
              <linearGradient id="boxFrontLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#A62338" />
                <stop offset="48%" stopColor="#7C1628" />
                <stop offset="100%" stopColor="#4F0B17" />
              </linearGradient>
              <linearGradient id="boxFrontRight" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6E1222" />
                <stop offset="55%" stopColor="#4A0B16" />
                <stop offset="100%" stopColor="#2B050C" />
              </linearGradient>
              <linearGradient id="lidTopFace" x1="15%" y1="0%" x2="85%" y2="100%">
                <stop offset="0%" stopColor="#D64159" />
                <stop offset="42%" stopColor="#A8243A" />
                <stop offset="100%" stopColor="#701324" />
              </linearGradient>
              <linearGradient id="lidLeftLip" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#BF2E46" />
                <stop offset="100%" stopColor="#781728" />
              </linearGradient>
              <linearGradient id="lidRightLip" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#7D1829" />
                <stop offset="100%" stopColor="#430913" />
              </linearGradient>

              {/* True metallic brushed champagne-gold satin ribbon gradients */}
              <linearGradient id="ribbonGold" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8E6015" />
                <stop offset="22%" stopColor="#DFB44D" />
                <stop offset="48%" stopColor="#FFF4C6" />
                <stop offset="68%" stopColor="#E6BC5A" />
                <stop offset="88%" stopColor="#A3721E" />
                <stop offset="100%" stopColor="#6E490D" />
              </linearGradient>
              <linearGradient id="ribbonGoldDark" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6D480C" />
                <stop offset="28%" stopColor="#B8892D" />
                <stop offset="52%" stopColor="#F0D182" />
                <stop offset="76%" stopColor="#9E711F" />
                <stop offset="100%" stopColor="#583908" />
              </linearGradient>
              <linearGradient id="ribbonTopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF3C2" />
                <stop offset="45%" stopColor="#E6BA56" />
                <stop offset="100%" stopColor="#9C6C1A" />
              </linearGradient>
              <radialGradient id="bowLoopLight" cx="35%" cy="28%" r="72%">
                <stop offset="0%" stopColor="#FFF8DA" />
                <stop offset="42%" stopColor="#ECC262" />
                <stop offset="78%" stopColor="#B58425" />
                <stop offset="100%" stopColor="#6E4A0F" />
              </radialGradient>
              <radialGradient id="bowLoopShade" cx="60%" cy="35%" r="70%">
                <stop offset="0%" stopColor="#F2CE74" />
                <stop offset="55%" stopColor="#B88827" />
                <stop offset="100%" stopColor="#5E3E0B" />
              </radialGradient>
              <radialGradient id="boxInteriorGlow" cx="50%" cy="55%" r="60%">
                <stop offset="0%" stopColor="#FFF9DF" />
                <stop offset="38%" stopColor="#F0C972" />
                <stop offset="78%" stopColor="#4F101B" />
                <stop offset="100%" stopColor="#24050B" />
              </radialGradient>
              <radialGradient id="floorShadow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#000000" stopOpacity="0.65" />
                <stop offset="65%" stopColor="#000000" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Realistic grounded floor contact shadow */}
            <ellipse cx="180" cy="272" rx="126" ry="26" fill="url(#floorShadow)" />

            {/* ================= BOX BASE ================= */}
            <g>
              {/* Hollow interior opening (visible once lid lifts!) */}
              <polygon
                points="180,104 282,148 180,192 78,148"
                fill="url(#boxInteriorGlow)"
                stroke="#400A13"
                strokeWidth="1.5"
              />
              {/* Soft folded ivory silk tissue paper peeking out of the open box */}
              <g
                style={{
                  opacity: isLidOpen ? 1 : 0,
                  transform: isLidOpen ? 'translateY(-14px)' : 'translateY(8px)',
                  transition: 'all 750ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <path
                  d="M96 146 L132 108 L168 134 L196 102 L236 132 L264 146 L180 182 Z"
                  fill="#FFF8E6"
                  fillOpacity="0.92"
                />
                <path
                  d="M114 148 L152 118 L184 142 L222 114 L248 148 L180 178 Z"
                  fill="#F4E2B6"
                  fillOpacity="0.88"
                />
              </g>

              {/* Left Front Face */}
              <polygon
                points="78,148 180,192 180,282 78,236"
                fill="url(#boxFrontLeft)"
              />
              {/* Right Front Face (deeply shaded for crisp 3D volume) */}
              <polygon
                points="180,192 282,148 282,236 180,282"
                fill="url(#boxFrontRight)"
              />

              {/* Crisp center vertical corner highlight */}
              <line x1="180" y1="192" x2="180" y2="282" stroke="#F8DCE0" strokeOpacity="0.24" strokeWidth="1" />

              {/* Left Vertical Gold Satin Ribbon (continuous up front-left wall) */}
              <polygon
                points="116,164 142,175 142,265 116,253"
                fill="url(#ribbonGold)"
              />
              <line x1="117.5" y1="165" x2="117.5" y2="253" stroke="#FFF6D6" strokeOpacity="0.55" strokeWidth="0.8" />
              <line x1="140.5" y1="175" x2="140.5" y2="264" stroke="#6E490D" strokeOpacity="0.55" strokeWidth="0.8" />

              {/* Right Vertical Gold Satin Ribbon (continuous up front-right wall) */}
              <polygon
                points="218,175 244,164 244,253 218,265"
                fill="url(#ribbonGoldDark)"
              />
              <line x1="219.5" y1="175" x2="219.5" y2="264" stroke="#FFF2C2" strokeOpacity="0.4" strokeWidth="0.8" />

              {/* Soft ambient shadow cast by the overhanging lid rim onto the base */}
              <polygon
                points="78,148 180,192 180,208 78,162"
                fill="#180206"
                fillOpacity={isLidOpen ? '0.08' : '0.45'}
                style={{ transition: 'fill-opacity 500ms ease' }}
              />
              <polygon
                points="180,192 282,148 282,162 180,208"
                fill="#100104"
                fillOpacity={isLidOpen ? '0.08' : '0.52'}
                style={{ transition: 'fill-opacity 500ms ease' }}
              />
            </g>

            {/* ================= HINGED OVERHANGING LID + ICONIC BOW ================= */}
            <g
              style={{
                transformOrigin: '180px 104px',
                transform: isLidOpen
                  ? 'translateY(-78px) translateX(26px) rotate(22deg) scale(0.95)'
                  : 'translateY(0px) translateX(0px) rotate(0deg) scale(1)',
                opacity: isLidOpen ? 0.35 : 1,
                transition:
                  'transform 920ms cubic-bezier(0.22, 1, 0.36, 1), opacity 800ms ease',
              }}
            >
              {/* Lid Overhanging Top Diamond */}
              <polygon
                points="180,82 292,130 180,178 68,130"
                fill="url(#lidTopFace)"
                stroke="#F5D3DB"
                strokeOpacity="0.22"
                strokeWidth="0.8"
              />
              {/* Lid Left Front Rim */}
              <polygon
                points="68,130 180,178 180,208 68,158"
                fill="url(#lidLeftLip)"
              />
              {/* Lid Right Front Rim */}
              <polygon
                points="180,178 292,130 292,158 180,208"
                fill="url(#lidRightLip)"
              />

              {/* Cross Satin Gold Ribbons on Lid Top */}
              {/* Back-right to front-left ribbon */}
              <polygon
                points="222,100 250,112 138,160 110,148"
                fill="url(#ribbonTopGrad)"
              />
              {/* Back-left to front-right ribbon */}
              <polygon
                points="110,112 138,100 250,148 222,160"
                fill="url(#ribbonTopGrad)"
              />

              {/* Lid Rim Left Vertical Ribbon */}
              <polygon
                points="110,148 138,160 138,190 110,177"
                fill="url(#ribbonGold)"
              />
              {/* Lid Rim Right Vertical Ribbon */}
              <polygon
                points="222,160 250,148 250,177 222,190"
                fill="url(#ribbonGoldDark)"
              />

              {/* Sculpted Ribbon Edge Highlights */}
              <line x1="110" y1="148" x2="110" y2="177" stroke="#FFF6D6" strokeOpacity="0.6" strokeWidth="0.8" />
              <line x1="250" y1="148" x2="250" y2="177" stroke="#6E490D" strokeOpacity="0.6" strokeWidth="0.8" />

              {/* Iconic Multi-Loop Luxury Satin Bow Seated on Top */}
              <g>
                {/* Soft bow contact shadow on top diamond */}
                <ellipse cx="180" cy="126" rx="48" ry="16" fill="#2A050B" fillOpacity="0.46" />

                {/* Graceful ribbon tails draped forward toward the front corner */}
                <path
                  d="M170 118 C158 132 146 144 134 156 L146 154 L152 163 C162 147 170 134 178 122 Z"
                  fill="url(#ribbonGold)"
                />
                <path
                  d="M190 118 C202 132 214 144 226 156 L214 154 L208 163 C198 147 190 134 182 122 Z"
                  fill="url(#ribbonGoldDark)"
                />

                {/* Back Upper Left Loop */}
                <path
                  d="M176 112 C156 80 124 62 122 86 C120 104 148 114 176 116 Z"
                  fill="url(#bowLoopShade)"
                  stroke="#FFF3C6"
                  strokeOpacity="0.4"
                  strokeWidth="0.8"
                />
                {/* Back Upper Right Loop */}
                <path
                  d="M184 112 C204 80 236 62 238 86 C240 104 212 114 184 116 Z"
                  fill="url(#bowLoopShade)"
                  stroke="#FFF3C6"
                  strokeOpacity="0.4"
                  strokeWidth="0.8"
                />

                {/* Primary Lush Front Left Loop */}
                <path
                  d="M176 114 C146 78 100 72 98 99 C96 124 142 124 176 118 Z"
                  fill="url(#bowLoopLight)"
                  stroke="#FFF8DC"
                  strokeOpacity="0.72"
                  strokeWidth="1"
                />
                {/* Inner folded depth crease on left loop */}
                <path
                  d="M168 114 C142 92 116 90 112 103 C124 112 148 114 168 116 Z"
                  fill="#7A5212"
                  fillOpacity="0.42"
                />

                {/* Primary Lush Front Right Loop */}
                <path
                  d="M184 114 C214 78 260 72 262 99 C264 124 218 124 184 118 Z"
                  fill="url(#bowLoopLight)"
                  stroke="#FFF8DC"
                  strokeOpacity="0.72"
                  strokeWidth="1"
                />
                {/* Inner folded depth crease on right loop */}
                <path
                  d="M192 114 C218 92 244 90 248 103 C236 112 212 114 192 116 Z"
                  fill="#6E480E"
                  fillOpacity="0.46"
                />

                {/* Sculpted Knotted Satin Center */}
                <ellipse
                  cx="180"
                  cy="115"
                  rx="14"
                  ry="12"
                  fill="url(#bowLoopLight)"
                  stroke="#FFF9E2"
                  strokeOpacity="0.85"
                  strokeWidth="1"
                />
              </g>
            </g>
          </svg>
        </div>
      </div>

      {/* Closed prompt OR Harmonized Revealed Keepsake (Framed Portrait + Gold-Ink Velvet Card) */}
      {!isRevealed ? (
        <button
          type="button"
          onClick={handleOpen}
          disabled={phase === 'opening'}
          className="mt-2 cursor-pointer rounded-full border border-[#E4C47C]/60 bg-[#E4C47C]/12 px-8 py-3 font-ui text-[13px] font-medium tracking-[0.06em] text-[#FBF2DA] backdrop-blur-sm transition-all duration-200 hover:bg-[#E4C47C] hover:text-[#111520] hover:shadow-[0_0_28px_rgba(228,196,124,0.4)] disabled:opacity-60 whitespace-nowrap shrink-0"
        >
          {phase === 'opening' ? 'Ouverture du coffret…' : 'Ouvrir ton cadeau'}
        </button>
      ) : (
        <div className="mt-6 w-full max-w-[880px] animate-reveal-title">
          <div className="relative overflow-hidden rounded-[10px] border border-[#D4AA4C]/70 bg-gradient-to-br from-[#171219] via-[#0F0C13] to-[#1B140C] p-6 shadow-[0_38px_100px_rgba(0,0,0,0.78),inset_0_0_70px_rgba(228,196,124,0.12)] sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-[6px] border border-[#E4C47C]/26"
            />

            <div className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
              {/* Framed Portrait of Lyddie Takem emerging from the gift box */}
              <div className="flex flex-col items-center md:col-span-5">
                <div className="relative w-full max-w-[300px] overflow-hidden rounded-[8px] border-2 border-[#D4AA4C]/80 bg-[#1B140C] p-2 shadow-[0_24px_60px_rgba(0,0,0,0.65),0_0_32px_rgba(228,196,124,0.18)]">
                  <div className="aspect-[4/5] overflow-hidden rounded-[4px] border border-[#E4C47C]/35">
                    {!imgFailed ? (
                      <img
                        src={GIFT_PHOTO_SRC}
                        alt="Portrait lumineux de Lyddie Takem sous les palmiers"
                        referrerPolicy="no-referrer"
                        onError={() => setImgFailed(true)}
                        className="h-full w-full object-cover object-[50%_68%] transition-transform duration-1000 hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#1E1610] p-6 text-center">
                        <span className="font-calligraphy text-3xl text-[#F4D992]">
                          Lyddie Takem
                        </span>
                      </div>
                    )}
                  </div>
                </div>
                <p className="mt-3 font-handwriting text-[15.5px] text-[#E4C47C]/88">
                  Mon plus beau souvenir en image
                </p>
              </div>

              {/* Shimmering Gold-Ink Closing Message */}
              <div className="text-center md:col-span-7 md:text-left">
                <p className="font-handwriting text-[15.5px] tracking-[0.06em] text-[#D8B464]">
                  Écrit à l’encre d’or · Juste pour toi
                </p>

                <h3 className="mt-2 font-calligraphy text-[clamp(2.4rem,4.8vw,3.7rem)] font-normal leading-[1.08] bg-gradient-to-r from-[#E6BD60] via-[#FFF2C2] to-[#D4A446] bg-clip-text text-transparent">
                  Pour toi, Lyddie Takem
                </h3>

                <div className="mx-auto my-5 h-[1px] w-24 bg-gradient-to-r from-transparent via-[#E4C47C]/65 to-transparent md:mx-0 md:bg-gradient-to-r md:from-[#E4C47C]/70 md:to-transparent" />

                <div className="space-y-4 font-handwriting text-[19px] leading-[1.88] text-[#F4D992] sm:text-[20.5px]">
                  <p>
                    Si ce cadeau pouvait contenir quelque chose de vrai, je n’y aurais pas mis de
                    simples objets. J’y aurais glissé tout le calme que tu mérites les jours de
                    fatigue, toute la fierté de voir la femme admirable que tu es, et cette photo
                    qui rappelle à quel point ton sourire éclaire naturellement tout autour de toi.
                  </p>
                  <p>
                    Je t’offre surtout cette promesse silencieuse pour 2027 : celle de te souhaiter
                    toujours le plus haut, le plus pur et le plus grand, avec un respect sincère et
                    une affection qui ne s’efface jamais avec le temps.
                  </p>
                  <p className="pt-1 font-calligraphy text-[2.05rem] text-[#FFE8A6]">
                    Merci d’exister exactement comme tu es.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleClose}
                  className="relative z-10 mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E4C47C]/45 px-5 py-2 font-ui text-[12px] font-medium text-[#F4D992]/88 transition-colors hover:border-[#E4C47C] hover:bg-[#E4C47C]/15"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Refermer le coffret
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
