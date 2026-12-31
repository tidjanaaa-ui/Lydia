import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Volume2, Flame, Gift } from 'lucide-react';

interface BirthdaySurpriseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPlayBirthdayPiano: () => void;
  onCelebrate: (x: number, y: number) => void;
}

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isToday: boolean;
  isPassed: boolean;
}

function computeBirthdayCountdown(): CountdownState {
  const now = new Date();
  const target = new Date(2027, 1, 8, 0, 0, 0, 0); // 8 février 2027
  const diff = target.getTime() - now.getTime();

  const isSameDay =
    now.getFullYear() === 2027 && now.getMonth() === 1 && now.getDate() === 8;

  if (isSameDay) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isToday: true, isPassed: false };
  }

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isToday: false, isPassed: true };
  }

  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;

  return { days, hours, minutes, seconds, isToday: false, isPassed: false };
}

export default function BirthdaySurpriseModal({
  isOpen,
  onClose,
  onPlayBirthdayPiano,
  onCelebrate,
}: BirthdaySurpriseModalProps) {
  const [countdown, setCountdown] = useState<CountdownState>(computeBirthdayCountdown);
  const [candleBlown, setCandleBlown] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setCountdown(computeBirthdayCountdown());
    const timer = window.setInterval(() => {
      setCountdown(computeBirthdayCountdown());
    }, 1000);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearInterval(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') return null;

  const handleBlowCandle = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (candleBlown) return;
    setCandleBlown(true);
    const rect = e.currentTarget.getBoundingClientRect();
    onCelebrate(rect.left + rect.width / 2, rect.top + rect.height / 2);
    onPlayBirthdayPiano();
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="birthday-surprise-title"
      onClick={onClose}
      onPointerDown={(e) => e.stopPropagation()}
      className="fixed inset-0 z-[110] flex items-center justify-center bg-[#090C14]/88 p-3 backdrop-blur-md sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="antique-gold-parchment relative max-h-[90dvh] w-full max-w-[780px] overflow-y-auto rounded-[8px] border border-[#B08338]/65 text-[#2D1A0B] animate-soft-fade-up"
      >
        {/* Sticky close button */}
        <div className="pointer-events-none sticky top-0 z-20 flex justify-end px-4 pt-4 sm:px-5 sm:pt-5">
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la surprise du 8 février"
            className="pointer-events-auto inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#8D6224]/55 bg-[#F4E3B8]/88 text-[#3A220C] shadow-sm backdrop-blur-sm transition-colors hover:border-[#6E222C] hover:bg-[#6E222C] hover:text-[#FDF6E3]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <article className="relative mx-3 mb-4 rounded-[4px] border border-[#7A511D]/35 px-6 pb-12 pt-6 text-center sm:mx-6 sm:mb-6 sm:px-12 sm:pb-14 sm:pt-8">
          <p className="inline-flex items-center gap-2 font-ui text-[11px] tracking-[0.2em] text-[#7A511D] uppercase">
            <Gift className="h-3.5 w-3.5 text-[#6E222C]" aria-hidden="true" />
            Double surprise · 8 février 2027
          </p>

          <h2
            id="birthday-surprise-title"
            className="mt-3 font-calligraphy text-[clamp(2.7rem,6vw,4.3rem)] font-normal leading-[1.08] text-[#3B1E0A]"
          >
            Le jour où le Sénégal a souri
          </h2>

          <p className="mt-1 font-handwriting text-[19px] text-[#6E222C] sm:text-[21px]">
            Pour ton anniversaire, Lyddie Takem
          </p>

          {/* Synchronized Birthday Countdown */}
          <div className="mx-auto mt-8 max-w-lg rounded-[6px] border border-[#7A511D]/30 bg-[#FBF2D7]/55 px-5 py-5">
            {countdown.isToday ? (
              <p className="font-display text-2xl italic font-medium text-[#6E222C]">
                Aujourd’hui est ton grand jour : joyeux anniversaire, Lyddie Takem !
              </p>
            ) : countdown.isPassed ? (
              <p className="font-display text-xl italic text-[#3B1E0A]">
                Que la bénédiction de ce 8 février continue d’illuminer toute ton année 2027.
              </p>
            ) : (
              <>
                <p className="font-ui text-[11px] tracking-[0.16em] text-[#7A511D] uppercase">
                  Compte à rebours vers le 8 février 2027
                </p>
                <div className="mt-3 grid grid-cols-4 gap-2 sm:gap-4 tabular-nums">
                  {[
                    { value: countdown.days, label: 'Jours' },
                    { value: countdown.hours, label: 'Heures' },
                    { value: countdown.minutes, label: 'Min' },
                    { value: countdown.seconds, label: 'Sec' },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="rounded-[4px] border border-[#7A511D]/20 bg-[#F5E5B8]/65 py-2.5"
                    >
                      <span className="block font-display text-[26px] font-semibold leading-none text-[#3B1E0A] sm:text-[32px]">
                        {String(unit.value).padStart(2, '0')}
                      </span>
                      <span className="mt-1 block font-ui text-[10px] tracking-[0.12em] text-[#7A511D] uppercase">
                        {unit.label}
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Handwritten Birthday Note */}
          <div className="mx-auto mt-8 max-w-[60ch] space-y-5 text-left">
            <p className="font-handwriting text-[19.5px] leading-[1.88] text-[#2C1808] sm:text-[21px]">
              À peine un mois après minuit et les feux d’artifice de 2027, la vie t’a réservé une
              seconde fête sous la brise douce de février : le 8, le jour précieux où tu es venue
              embellir ce monde.
            </p>
            <p className="font-handwriting text-[19.5px] leading-[1.88] text-[#2C1808] sm:text-[21px]">
              Pour cette nouvelle bougie, je prie que Dieu couvre ton chemin de paix, de santé et
              d’élévation. Que ta grâce naturelle, ton esprit brillant et ton cœur immense ne
              connaissent que la lumière, la réussite et les plus belles bénédictions.
            </p>
          </div>

          {/* Interactive Birthday Candle */}
          <div className="mx-auto mt-10 flex max-w-md flex-col items-center rounded-[6px] border border-[#7A511D]/30 bg-[#F8EBCB]/50 px-6 py-7">
            <div className="relative flex h-24 w-20 flex-col items-center justify-end" aria-hidden="true">
              {/* Glowing Flame */}
              <div
                className={`mb-0.5 transition-all duration-700 ${
                  candleBlown ? 'scale-0 opacity-0 -translate-y-4' : 'scale-100 opacity-100 animate-candle-glow'
                }`}
              >
                <div className="relative mx-auto h-8 w-5">
                  <div className="absolute inset-0 rounded-full bg-radial from-[#FFF7C2] via-[#F2AE30] to-transparent blur-[3px]" />
                  <div className="absolute bottom-0 left-1/2 h-7 w-3.5 -translate-x-1/2 rounded-[50%_50%_50%_50%/65%_65%_35%_35%] bg-gradient-to-t from-[#E67E22] via-[#FFD86B] to-[#FFFDF0]" />
                </div>
              </div>
              {/* Subtle rising smoke whisper when blown */}
              {candleBlown && (
                <div className="mb-2 h-8 w-1.5 rounded-full bg-[#7A511D]/25 blur-[2px] animate-soft-fade-up" />
              )}
              {/* Wick */}
              <div className="h-2.5 w-[2px] rounded-full bg-[#3A220C]" />
              {/* Ivory Gold-Dipped Wax Candle Body */}
              <div className="h-12 w-7 rounded-t-[3px] border border-[#B08338]/45 bg-gradient-to-r from-[#E6D4A8] via-[#FCF4DE] to-[#DCC087] shadow-inner" />
              {/* Brass Plate */}
              <div className="h-2 w-16 rounded-full bg-gradient-to-r from-[#7A511D] via-[#D8B25D] to-[#7A511D]" />
            </div>

            {!candleBlown ? (
              <button
                type="button"
                onClick={handleBlowCandle}
                className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#6E222C] px-6 py-2.5 font-ui text-[13px] font-medium text-[#FDF6E3] shadow-sm transition-colors hover:bg-[#521820]"
              >
                <Flame className="h-4 w-4 text-[#F6D585]" aria-hidden="true" />
                Souffler la bougie & faire un vœu
              </button>
            ) : (
              <div className="mt-5 space-y-3 animate-soft-fade-up">
                <p className="font-handwriting text-[20px] leading-relaxed text-[#6E222C]">
                  « Que chaque souhait que tu viens de garder en silence fleurisse avant même ton
                  prochain 8 février, ma fleur rare. »
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onPlayBirthdayPiano();
                    onCelebrate(window.innerWidth / 2, window.innerHeight * 0.35);
                  }}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#7A511D]/55 bg-[#F4E3B8]/80 px-5 py-2 font-ui text-[12px] font-medium text-[#3A220C] transition-colors hover:bg-[#EDD599]"
                >
                  <Volume2 className="h-3.5 w-3.5 text-[#7A511D]" aria-hidden="true" />
                  Rejouer la mélodie d’anniversaire
                </button>
              </div>
            )}
          </div>

          <footer className="mt-9 flex flex-col items-center gap-5">
            <p className="font-calligraphy text-[2.2rem] text-[#5E3A11]">
              Joyeux anniversaire d’avance, Lyddie Takem.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-full bg-[#3A220C] px-6 py-2.5 font-ui text-[12.5px] font-medium text-[#FBF2DA] transition-colors hover:bg-[#6E222C]"
            >
              Refermer la surprise
            </button>
          </footer>
        </article>
      </div>
    </div>,
    document.body
  );
}
