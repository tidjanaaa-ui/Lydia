import { useEffect, useState } from 'react';

interface MoonWhisperProps {
  variant?: 'desktop' | 'mobile';
}

const SWEET_WHISPERS = [
  '« Tu es la plus belle fleur du jardin. »',
  '« Ton sourire éclaire même la nuit la plus calme. »',
  '« Que 2027 soit aussi douce que ton cœur, Lyddie. »',
  '« Certaines présences apaisent juste en existant. »',
  '« Tu es une âme rare et infiniment précieuse. »',
  '« Sous cette lune, je te souhaite toutes les merveilles. »',
  '« Ta grâce et ta bonté ne passent jamais inaperçues. »',
  '« N’oublie jamais la lumière que tu portes en toi. »',
  '« Chaque étoile ici ressemble un peu à ton éclat. »',
  '« Tu mérites la paix, la joie et le plus beau. »',
];

const FLOAT_CYCLE_MS = 7400;
const PAUSE_MS = 1400;

export default function MoonWhisper({ variant = 'desktop' }: MoonWhisperProps) {
  const [index, setIndex] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);
  const [active, setActive] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);

    if (prefersReduced) {
      setReduced(true);
      setActive(true);
      return;
    }

    let startTimer: number | null = null;
    let nextTimer: number | null = null;

    startTimer = window.setTimeout(() => {
      setActive(true);
      setCycleKey(1);

      const scheduleNext = () => {
        nextTimer = window.setTimeout(() => {
          setIndex((prev) => (prev + 1) % SWEET_WHISPERS.length);
          setCycleKey((k) => k + 1);
          scheduleNext();
        }, FLOAT_CYCLE_MS + PAUSE_MS);
      };

      scheduleNext();
    }, 1100);

    return () => {
      if (startTimer !== null) window.clearTimeout(startTimer);
      if (nextTimer !== null) window.clearTimeout(nextTimer);
    };
  }, []);

  if (!active) return null;

  // Desktop: originates straight at the seated man's lips and floats upward into the starry sky
  if (variant === 'desktop') {
    return (
      <div
        key={cycleKey}
        aria-live="polite"
        className={`pointer-events-none absolute right-[44.5%] top-[49%] z-20 flex max-w-[240px] origin-bottom-right -translate-y-full items-end lg:max-w-[264px] ${
          reduced ? 'opacity-100' : 'animate-moon-whisper-float'
        }`}
      >
        <div className="relative rounded-2xl rounded-br-[4px] border border-[#F5E0A6]/45 bg-[#0C111E]/86 px-4 py-2.5 text-right backdrop-blur-md shadow-[0_14px_34px_rgba(0,0,0,0.52),0_0_24px_rgba(241,216,155,0.16)]">
          <p className="font-display text-[15px] italic leading-[1.35] text-[#FFF4D6] lg:text-[16.5px]">
            {SWEET_WHISPERS[index]}
          </p>
          {/* Tapered speech tail pointing straight down-right toward the seated man's lips */}
          <svg
            viewBox="0 0 22 18"
            className="pointer-events-none absolute -right-[17px] bottom-[-4px] h-[18px] w-[22px] overflow-visible"
            aria-hidden="true"
          >
            <path
              d="M0 1 C7 3 15 9 21 17 C13 13 6 12 0 13 Z"
              fill="#0C111E"
              fillOpacity="0.88"
            />
            <path
              d="M0 1 C7 3 15 9 21 17 C13 13 6 12 0 13"
              fill="none"
              stroke="#F5E0A6"
              strokeOpacity="0.45"
              strokeWidth="1"
            />
          </svg>
        </div>
      </div>
    );
  }

  // Mobile: rises gently upward straight from the seated man's lips inside the night sky
  return (
    <div
      key={cycleKey}
      aria-live="polite"
      className={`pointer-events-none absolute right-[44.5%] top-[49%] z-20 flex w-[144px] origin-bottom-right -translate-y-full items-end sm:w-[160px] ${
        reduced ? 'opacity-100' : 'animate-moon-whisper-float'
      }`}
    >
      <div className="relative rounded-xl rounded-br-[3px] border border-[#F5E0A6]/45 bg-[#0C111E]/88 px-2.5 py-1.5 text-right backdrop-blur-md shadow-[0_10px_24px_rgba(0,0,0,0.52),0_0_18px_rgba(241,216,155,0.16)]">
        <p className="font-display text-[12px] italic leading-[1.28] text-[#FFF4D6] sm:text-[13px]">
          {SWEET_WHISPERS[index]}
        </p>
        <svg
          viewBox="0 0 18 14"
          className="pointer-events-none absolute -right-[13px] bottom-[-3px] h-[14px] w-[18px] overflow-visible"
          aria-hidden="true"
        >
          <path
            d="M0 1 C6 2.5 12 7 17 13 C10.5 10 5 9.5 0 10 Z"
            fill="#0C111E"
            fillOpacity="0.9"
          />
          <path
            d="M0 1 C6 2.5 12 7 17 13 C10.5 10 5 9.5 0 10"
            fill="none"
            stroke="#F5E0A6"
            strokeOpacity="0.45"
            strokeWidth="0.9"
          />
        </svg>
      </div>
    </div>
  );
}
