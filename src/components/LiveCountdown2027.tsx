import { useEffect, useState } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  reached: boolean;
}

const TARGET_YEAR = 2027;
const TARGET_TIMESTAMP = new Date(TARGET_YEAR, 0, 1, 0, 0, 0, 0).getTime();

function computeTimeLeft(): TimeLeft {
  const now = Date.now();
  const diff = TARGET_TIMESTAMP - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, reached: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, reached: false };
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export default function LiveCountdown2027() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => computeTimeLeft());

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(computeTimeLeft());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (timeLeft.reached) {
    return (
      <div className="flex flex-col items-center gap-1.5 text-center">
        <span className="font-ui text-[11px] tracking-[0.22em] text-[#E4C47C] uppercase">
          Minuit est arrivé · Bienvenue en 2027
        </span>
      </div>
    );
  }

  const units = [
    { value: pad2(timeLeft.days), label: timeLeft.days <= 1 ? 'jour' : 'jours' },
    { value: pad2(timeLeft.hours), label: timeLeft.hours <= 1 ? 'heure' : 'heures' },
    { value: pad2(timeLeft.minutes), label: timeLeft.minutes <= 1 ? 'minute' : 'minutes' },
    { value: pad2(timeLeft.seconds), label: timeLeft.seconds <= 1 ? 'seconde' : 'secondes' },
  ];

  return (
    <div
      aria-live="polite"
      aria-label="Compte à rebours en direct avant 2027"
      className="flex flex-col items-center gap-2.5"
    >
      <span className="font-ui text-[11px] tracking-[0.22em] text-[#E4C47C]/90 uppercase">
        Avant minuit · Fin de l’année 2026
      </span>

      <div className="flex items-baseline gap-3 sm:gap-5">
        {units.map((unit, idx) => (
          <div key={unit.label} className="flex items-baseline gap-3 sm:gap-5">
            <div className="flex flex-col items-center min-w-[44px] sm:min-w-[54px]">
              <span className="font-display text-[28px] font-medium leading-none text-[#FBF2DA] tabular-nums sm:text-[34px]">
                {unit.value}
              </span>
              <span className="mt-1 font-ui text-[10px] tracking-[0.14em] text-[#E4C47C]/72 uppercase">
                {unit.label}
              </span>
            </div>
            {idx < units.length - 1 && (
              <span
                aria-hidden="true"
                className="font-display text-[22px] text-[#E4C47C]/45 -translate-y-2.5"
              >
                :
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
