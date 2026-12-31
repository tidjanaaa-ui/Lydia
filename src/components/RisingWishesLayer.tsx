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
 * Side lanes strictly positioned OUTSIDE the center countdown/headline/envelope zone
 * so floating wishes NEVER obstruct the main text or each other.
 */
const LANE_CONFIGS = [
  // Left outer lane (visible on all sizes, ultra-clean beside envelope on md+)
  {
    className:
      'left-3 sm:left-[3%] lg:left-[3.5%] max-w-[42vw] sm:max-w-[180px] lg:max-w-[215px] text-left opacity-55 sm:opacity-100',
  },
  // Right outer lane
  {
    className:
      'right-3 sm:right-[3%] lg:right-[3.5%] max-w-[42vw] sm:max-w-[180px] lg:max-w-[215px] text-right opacity-55 sm:opacity-100',
  },
  // Left inner lane (large desktop only, strictly clear of centered envelope)
  {
    className: 'left-[13%] xl:left-[14.5%] max-w-[185px] text-left hidden xl:block',
  },
  // Right inner lane (large desktop only, strictly clear of centered envelope)
  {
    className: 'right-[13%] xl:right-[14.5%] max-w-[185px] text-right hidden xl:block',
  },
];

const RISE_DURATION_MS = 15000;
const SPAWN_INTERVAL_PER_LANE_MS = 5200; // Guarantees ~35% vertical gap between consecutive wishes in each lane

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

    // Seed each lane with staggered starts so wishes gracefully rise right away with zero overlap
    LANE_CONFIGS.forEach((_, laneIdx) => {
      const initialDelay = 180 + laneIdx * 1300;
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
            className={`animate-wish-rise pointer-events-auto absolute bottom-0 cursor-pointer whitespace-nowrap truncate font-display text-[14px] italic text-[#F4E4BE]/76 transition-colors hover:text-[#FFF6D6] sm:text-[17px] lg:text-[18.5px] ${lane.className}`}
            title={item.text}
          >
            {item.text}
          </button>
        );
      })}
    </div>
  );
}
