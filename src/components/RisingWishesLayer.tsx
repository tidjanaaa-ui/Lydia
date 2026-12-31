import { useEffect, useRef, useState } from 'react';
import { THOUSAND_SKY_WISHES } from '../data/skyWishes1000';

interface RisingWishItem {
  id: number;
  laneIdx: number;
  text: string;
  durationMs: number;
  createdAt: number;
}

interface RisingWishesLayerProps {
  active: boolean;
  onWishClick: (e: React.MouseEvent<HTMLButtonElement>, wishIdx: number) => void;
}

/**
 * Two spacious side lanes positioned strictly outside the centered countdown,
 * crescent moon focal point, and envelope so complete poetic wishes wrap cleanly
 * and NEVER overlap each other or the main content.
 */
const LANE_CONFIGS = [
  {
    className:
      'left-3 sm:left-[3%] lg:left-[3.5%] max-w-[40vw] sm:max-w-[230px] lg:max-w-[270px] text-left opacity-55 sm:opacity-100',
  },
  {
    className:
      'right-3 sm:right-[3%] lg:right-[3.5%] max-w-[40vw] sm:max-w-[230px] lg:max-w-[270px] text-right opacity-55 sm:opacity-100',
  },
];

const RISE_DURATION_MS = 18500;
const SPAWN_INTERVAL_PER_LANE_MS = 6800;

export default function RisingWishesLayer({ active, onWishClick }: RisingWishesLayerProps) {
  const [items, setItems] = useState<RisingWishItem[]>([]);
  const cursorRef = useRef(0);
  const idRef = useRef(1);

  useEffect(() => {
    if (!active) {
      setItems([]);
      return;
    }

    const reducedMotion =
      typeof window !== 'undefined' &&
      (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);

    if (reducedMotion) return;

    const spawnInLane = (laneIdx: number) => {
      const idx = cursorRef.current % THOUSAND_SKY_WISHES.length;
      cursorRef.current += 1;
      const now = Date.now();
      const id = idRef.current++;

      const newItem: RisingWishItem = {
        id,
        laneIdx,
        text: THOUSAND_SKY_WISHES[idx],
        durationMs: RISE_DURATION_MS,
        createdAt: now,
      };

      setItems((prev) => {
        const alive = prev.filter((item) => now - item.createdAt < item.durationMs + 400);
        return [...alive, newItem];
      });
    };

    const timers: number[] = [];

    LANE_CONFIGS.forEach((_, laneIdx) => {
      const initialDelay = 250 + laneIdx * 3400;
      const startTimer = window.setTimeout(() => {
        spawnInLane(laneIdx);
        const interval = window.setInterval(() => {
          spawnInLane(laneIdx);
        }, SPAWN_INTERVAL_PER_LANE_MS);
        timers.push(interval);
      }, initialDelay);
      timers.push(startTimer);
    });

    return () => {
      timers.forEach((t) => {
        window.clearTimeout(t);
        window.clearInterval(t);
      });
    };
  }, [active]);

  if (!active) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      {items.map((item) => {
        const lane = LANE_CONFIGS[item.laneIdx];
        return (
          <button
            key={item.id}
            type="button"
            onClick={(e) => onWishClick(e, item.id)}
            style={{
              animationDuration: `${item.durationMs}ms`,
            }}
            className={`animate-wish-rise pointer-events-auto absolute bottom-0 cursor-pointer font-display text-[14.5px] italic leading-[1.35] text-[#F4E4BE]/82 drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)] transition-colors hover:text-[#FFF8DE] sm:text-[17px] lg:text-[18px] ${lane.className}`}
          >
            {item.text}
          </button>
        );
      })}
    </div>
  );
}
