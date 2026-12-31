import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Volume2, Flame, Gift, Lock } from 'lucide-react';

const BIRTHDAY_PHOTO_SRC = '/assets/aistudio/IMG_20261231_165613_758_4e2fe168.jpg';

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
  isUnlocked: boolean;
  isToday: boolean;
}

function computeBirthdayCountdown(): CountdownState {
  const now = new Date();
  const target = new Date(2027, 1, 8, 0, 0, 0, 0); // 8 février 2027 à 00h00
  const diff = target.getTime() - now.getTime();

  const isSameDay =
    now.getFullYear() === 2027 && now.getMonth() === 1 && now.getDate() === 8;

  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isUnlocked: true,
      isToday: isSameDay,
    };
  }

  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;

  return { days, hours, minutes, seconds, isUnlocked: false, isToday: false };
}

export default function BirthdaySurpriseModal({
  isOpen,
  onClose,
  onPlayBirthdayPiano,
  onCelebrate,
}: BirthdaySurpriseModalProps) {
  const [countdown, setCountdown] = useState<CountdownState>(computeBirthdayCountdown);
  const [candleBlown, setCandleBlown] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);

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
          {!countdown.isUnlocked ? (
            /* LOCKED STATE — strictly sealed until February 8, 2027 */
            <div className="py-6 sm:py-10">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#8D6224]/55 bg-gradient-to-br from-[#FFF0B8] via-[#D8AC50] to-[#8F6318] shadow-[0_12px_30px_rgba(68,42,10,0.32)]">
                <Lock className="h-8 w-8 text-[#3A220C]" aria-hidden="true" />
              </div>

              <p className="mt-6 font-ui text-[11px] tracking-[0.22em] text-[#7A511D] uppercase">
                Surprise verrouillée · 8 février 2027
              </p>

              <h2
                id="birthday-surprise-title"
                className="mt-3 font-calligraphy text-[clamp(2.5rem,5.5vw,3.9rem)] font-normal leading-[1.1] text-[#3B1E0A]"
              >
                Un peu de patience, Lyddie
              </h2>

              <p className="mx-auto mt-5 max-w-md font-handwriting text-[20px] leading-[1.85] text-[#2C1808] sm:text-[22px]">
                L’anniversaire sera disponible à partir du 8 février 2027. Reviens ouvrir cette
                surprise le jour de ta fête.
              </p>

              {/* Sealed Vintage Keepsake Envelope containing her childhood photo (visible even before Feb 8!) */}
              <div className="mx-auto mt-8 flex max-w-[320px] flex-col items-center">
                <div className="relative w-full overflow-hidden rounded-[8px] border border-[#B48A45]/75 bg-gradient-to-b from-[#F9F0DB] via-[#F0DFBA] to-[#E4CCA0] px-4 pb-4 pt-5 shadow-[0_22px_50px_rgba(52,30,8,0.28),inset_0_0_24px_rgba(122,81,29,0.12)]">
                  {/* Envelope triangular back flap peeking behind the photo */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-20 opacity-45"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(164,122,52,0.28) 0%, transparent 100%)',
                      clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                    }}
                  />

                  {/* Childhood photo tucked visibly inside the sealed envelope */}
                  <div className="relative mx-auto w-[86%] overflow-hidden rounded-[5px] border-2 border-[#FFF8E6] bg-[#2D1F14] shadow-[0_10px_24px_rgba(32,16,4,0.34)] aspect-[4/5]">
                    {!photoFailed ? (
                      <img
                        src={BIRTHDAY_PHOTO_SRC}
                        alt="Souvenir d’enfance précieux de Lyddie Takem"
                        referrerPolicy="no-referrer"
                        onError={() => setPhotoFailed(true)}
                        className="h-full w-full object-cover object-[50%_20%]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center p-4 text-center">
                        <span className="font-calligraphy text-2xl text-[#F4D992]">
                          Lyddie Takem
                        </span>
                      </div>
                    )}
                    {/* Delicate translucent vellum envelope pocket rising across the lower portion */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-[#E8D2A6]/96 via-[#F2E2BE]/80 to-transparent"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%] border-t border-[#C49B54]/45"
                      style={{
                        background:
                          'linear-gradient(135deg, rgba(247,235,206,0.72) 0%, rgba(232,208,158,0.88) 100%)',
                        clipPath: 'polygon(0 18%, 50% 0, 100% 18%, 100% 100%, 0 100%)',
                      }}
                    />
                  </div>

                  {/* Realistic Burgundy Wax Seal fastening the envelope shut */}
                  <div
                    aria-hidden="true"
                    className="relative z-10 mx-auto -mt-7 flex h-14 w-14 items-center justify-center rounded-full border border-[#F6D585]/55 bg-[radial-gradient(circle_at_32%_28%,#C4495A_0%,#852332_52%,#420C14_100%)] shadow-[0_8px_18px_rgba(32,6,12,0.48),inset_0_2px_4px_rgba(255,214,218,0.38)]"
                  >
                    <span className="font-calligraphy text-[21px] leading-none text-[#FFF0BE]">
                      L.T
                    </span>
                  </div>

                  <p className="mt-2.5 font-handwriting text-[15px] text-[#5E3A11]">
                    Souvenir scellé en attendant le 8 février
                  </p>
                </div>
              </div>

              {/* Live Countdown until Unlock */}
              <div className="mx-auto mt-7 max-w-lg rounded-[6px] border border-[#7A511D]/30 bg-[#FBF2D7]/55 px-5 py-5">
                <p className="font-ui text-[11px] tracking-[0.16em] text-[#7A511D] uppercase">
                  Ouverture automatique dans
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
              </div>

              <button
                type="button"
                onClick={onClose}
                className="mt-9 cursor-pointer rounded-full bg-[#3A220C] px-7 py-2.5 font-ui text-[12.5px] font-medium text-[#FBF2DA] transition-colors hover:bg-[#6E222C]"
              >
                Fermer et attendre le 8 février
              </button>
            </div>
          ) : (
            /* UNLOCKED STATE — accessible starting February 8, 2027 */
            <>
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
                {countdown.isToday
                  ? 'Aujourd’hui est ton grand jour : joyeux anniversaire, Lyddie Takem !'
                  : 'Pour ton anniversaire, Lyddie Takem'}
              </p>

              {/* Unsealed Antique-Gold Framed Childhood Portrait */}
              <div className="mx-auto mt-7 flex max-w-[270px] flex-col items-center">
                <div className="w-full overflow-hidden rounded-[8px] border-2 border-[#B48A45]/80 bg-[#2C1E12] p-2 shadow-[0_18px_42px_rgba(52,30,8,0.28)]">
                  <div className="aspect-[4/5] overflow-hidden rounded-[4px]">
                    {!photoFailed ? (
                      <img
                        src={BIRTHDAY_PHOTO_SRC}
                        alt="Souvenir d’enfance précieux de Lyddie Takem"
                        referrerPolicy="no-referrer"
                        onError={() => setPhotoFailed(true)}
                        className="h-full w-full object-cover object-[50%_20%]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center p-4 text-center">
                        <span className="font-calligraphy text-2xl text-[#F4D992]">
                          Lyddie Takem
                        </span>
                      </div>
                    )}
                  </div>
                </div>
                <p className="mt-2.5 font-handwriting text-[15.5px] text-[#6E222C]">
                  Déjà une reine toute petite…
                </p>
              </div>

              <div className="mx-auto mt-7 max-w-[60ch] space-y-5 text-left">
                <p className="font-handwriting text-[19.5px] leading-[1.88] text-[#2C1808] sm:text-[21px]">
                  À peine un mois après minuit et les feux d’artifice de 2027, la vie t’a réservé
                  une seconde fête sous la brise douce de février : le 8, le jour précieux où tu es
                  venue embellir ce monde.
                </p>
                <p className="font-handwriting text-[19.5px] leading-[1.88] text-[#2C1808] sm:text-[21px]">
                  Pour cette nouvelle bougie, je prie que Dieu couvre ton chemin de paix, de santé
                  et d’élévation. Que ta grâce naturelle, ton esprit brillant et ton cœur immense
                  ne connaissent que la lumière, la réussite et les plus belles bénédictions.
                </p>
              </div>

              <div className="mx-auto mt-10 flex max-w-md flex-col items-center rounded-[6px] border border-[#7A511D]/30 bg-[#F8EBCB]/50 px-6 py-7">
                <div className="relative flex h-24 w-20 flex-col items-center justify-end" aria-hidden="true">
                  <div
                    className={`mb-0.5 transition-all duration-700 ${
                      candleBlown
                        ? 'scale-0 opacity-0 -translate-y-4'
                        : 'scale-100 opacity-100 animate-candle-glow'
                    }`}
                  >
                    <div className="relative mx-auto h-8 w-5">
                      <div className="absolute inset-0 rounded-full bg-radial from-[#FFF7C2] via-[#F2AE30] to-transparent blur-[3px]" />
                      <div className="absolute bottom-0 left-1/2 h-7 w-3.5 -translate-x-1/2 rounded-[50%_50%_50%_50%/65%_65%_35%_35%] bg-gradient-to-t from-[#E67E22] via-[#FFD86B] to-[#FFFDF0]" />
                    </div>
                  </div>
                  {candleBlown && (
                    <div className="mb-2 h-8 w-1.5 rounded-full bg-[#7A511D]/25 blur-[2px] animate-soft-fade-up" />
                  )}
                  <div className="h-2.5 w-[2px] rounded-full bg-[#3A220C]" />
                  <div className="h-12 w-7 rounded-t-[3px] border border-[#B08338]/45 bg-gradient-to-r from-[#E6D4A8] via-[#FCF4DE] to-[#DCC087] shadow-inner" />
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
                      « Que chaque souhait que tu viens de garder en silence fleurisse avant même
                      ton prochain 8 février, ma fleur rare. »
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
                  Joyeux anniversaire, Lyddie Takem.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="cursor-pointer rounded-full bg-[#3A220C] px-6 py-2.5 font-ui text-[12.5px] font-medium text-[#FBF2DA] transition-colors hover:bg-[#6E222C]"
                >
                  Refermer la surprise
                </button>
              </footer>
            </>
          )}
        </article>
      </div>
    </div>,
    document.body
  );
}
