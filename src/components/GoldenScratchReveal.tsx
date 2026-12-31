import { useEffect, useRef, useState } from 'react';

interface GoldenScratchRevealProps {
  onRevealed?: () => void;
}

export default function GoldenScratchReveal({ onRevealed }: GoldenScratchRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const strokeCountRef = useRef(0);
  const [percent, setPercent] = useState(0);
  const [isFullyRevealed, setIsFullyRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const paintFoil = () => {
      const rect = container.getBoundingClientRect();
      const w = Math.max(240, Math.round(rect.width));
      const h = Math.max(120, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'source-over';

      // Rich brushed antique gold foil base
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#9E7124');
      grad.addColorStop(0.24, '#E0B654');
      grad.addColorStop(0.46, '#FFF0BA');
      grad.addColorStop(0.68, '#C99535');
      grad.addColorStop(1, '#845916');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Subtle diagonal metallic brushed sheen lines
      ctx.strokeStyle = 'rgba(255, 248, 220, 0.22)';
      ctx.lineWidth = 1;
      for (let i = -h; i < w + h; i += 7) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + h * 0.65, h);
        ctx.stroke();
      }

      // Fine warm stippled gold-leaf grain
      for (let i = 0; i < 420; i++) {
        const px = (Math.sin(i * 12.9898) * 43758.5453) % 1;
        const py = (Math.sin(i * 78.233 + 1.5) * 24634.6345) % 1;
        const x = Math.abs(px) * w;
        const y = Math.abs(py) * h;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255,250,224,0.28)' : 'rgba(92,60,12,0.18)';
        ctx.fillRect(x, y, 1.5, 1.5);
      }

      // Delicate inner embossed border
      ctx.strokeStyle = 'rgba(72, 44, 8, 0.35)';
      ctx.lineWidth = 1;
      ctx.strokeRect(8, 8, w - 16, h - 16);

      // Soft embossed instruction on foil
      ctx.fillStyle = 'rgba(66, 38, 8, 0.72)';
      ctx.font = 'italic 500 18px "Cormorant Garamond", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Gratte doucement cette feuille d’or…', w / 2, h / 2 - 4);

      ctx.fillStyle = 'rgba(76, 46, 12, 0.55)';
      ctx.font = '500 10.5px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('GLISSE TON DOIGT OU TA SOURIS', w / 2, h / 2 + 20);
    };

    paintFoil();
  }, []);

  const getLocalCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const measureScratched = () => {
    const canvas = canvasRef.current;
    if (!canvas || isFullyRevealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = canvas;
    if (width === 0 || height === 0) return;

    // Sample pixels every 10px for fast responsive checking
    const data = ctx.getImageData(0, 0, width, height).data;
    let total = 0;
    let cleared = 0;
    const step = 10;

    for (let y = 0; y < height; y += step) {
      for (let x = 0; x < width; x += step) {
        total += 1;
        const idx = (y * width + x) * 4 + 3;
        if (data[idx] < 120) cleared += 1;
      }
    }

    const ratio = total > 0 ? cleared / total : 0;
    const pct = Math.round(ratio * 100);
    setPercent(pct);

    if (ratio >= 0.46) {
      setIsFullyRevealed(true);
      onRevealed?.();
    }
  };

  const scratchTo = (x: number, y: number) => {
    const canvas = canvasRef.current;
    if (!canvas || isFullyRevealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 38;

    const last = lastPointRef.current;
    if (last) {
      ctx.beginPath();
      ctx.moveTo(last.x, last.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, 20, 0, Math.PI * 2);
      ctx.fill();
    }

    lastPointRef.current = { x, y };
    strokeCountRef.current += 1;
    if (strokeCountRef.current % 6 === 0) {
      measureScratched();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isFullyRevealed) return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pt = getLocalCoords(e);
    if (pt) {
      lastPointRef.current = null;
      scratchTo(pt.x, pt.y);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || isFullyRevealed) return;
    e.stopPropagation();
    const pt = getLocalCoords(e);
    if (pt) scratchTo(pt.x, pt.y);
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    measureScratched();
  };

  return (
    <div className="mt-10 flex flex-col items-center">
      <p className="mb-3 font-handwriting text-[16px] tracking-[0.04em] text-[#7A511D]">
        Un dernier secret caché sous l’or…
      </p>

      <div
        ref={containerRef}
        className="relative h-[148px] w-full max-w-[460px] overflow-hidden rounded-[8px] border border-[#9E7130]/65 bg-gradient-to-br from-[#FFF9E8] via-[#F9EBC8] to-[#F0D89E] shadow-[inset_0_2px_18px_rgba(122,81,29,0.18),0_12px_28px_rgba(62,38,10,0.16)] sm:h-[158px]"
      >
        {/* Delicate inner frame behind the foil */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-[5px] border border-[#7A511D]/30"
        />

        {/* Hidden tender message revealed underneath the gold foil */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center select-none">
          <svg
            viewBox="0 0 28 28"
            className={`mb-1.5 h-5 w-5 text-[#6E222C]/75 transition-transform duration-700 ${
              isFullyRevealed ? 'scale-110' : 'scale-100'
            }`}
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M14 2C15.8 6.4 18.6 8.2 22 8.2C18.6 10.6 17.5 13.8 18.8 17.6C15.9 15.2 14.9 14.6 14 14.6C13.1 14.6 12.1 15.2 9.2 17.6C10.5 13.8 9.4 10.6 6 8.2C9.4 8.2 12.2 6.4 14 2Z" opacity="0.82" />
            <path d="M14 15.5V26M14 21C11 19 8.5 19.6 7.5 21.8C9.8 22.6 12.3 22 14 21ZM14 21C17 19 19.5 19.6 20.5 21.8C18.2 22.6 15.7 22 14 21Z" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          </svg>
          <p className="font-calligraphy text-[clamp(1.85rem,4.6vw,2.5rem)] leading-[1.12] text-[#6E222C] drop-shadow-[0_1px_0_rgba(255,250,235,0.85)]">
            Tu es la plus belle fleur du jardin
          </p>
        </div>

        {/* Interactive golden foil scratch-off canvas */}
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerUp}
          onClick={(e) => e.stopPropagation()}
          aria-label="Zone à gratter pour révéler le message secret"
          className={`absolute inset-0 h-full w-full touch-none transition-opacity duration-700 ${
            isFullyRevealed ? 'pointer-events-none opacity-0' : 'cursor-grab active:cursor-grabbing opacity-100'
          }`}
        />
      </div>

      {!isFullyRevealed && percent > 4 && (
        <p className="mt-2 font-ui text-[11px] tracking-[0.06em] text-[#7A511D]/78">
          Continue encore un peu… ({percent}%)
        </p>
      )}
    </div>
  );
}
