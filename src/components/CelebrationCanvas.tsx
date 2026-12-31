import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

export interface CelebrationCanvasHandle {
  triggerGrandExplosion: (originX: number, originY: number) => void;
  triggerFireworkBurst: (x: number, y: number) => void;
  triggerPetalShower: (x: number, y: number, count?: number) => void;
  launchWishLantern: (x: number) => void;
}

interface CelebrationCanvasProps {
  mode: 'midnight' | 'explosion' | 'ambient';
  onFireworkLaunch?: () => void;
  onFireworkExplode?: (scale: number) => void;
}

interface Star {
  x: number;
  y: number;
  size: number;
  alpha: number;
  phase: number;
  speed: number;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  trail: { x: number; y: number }[];
  kind: 'chrysanthemum' | 'willow' | 'peony';
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
  gravity: number;
  drag: number;
  trail: { x: number; y: number }[];
  twinkle: boolean;
}

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  tilt: number;
  vTilt: number;
  swayPhase: number;
  swaySpeed: number;
  color: string;
  highlight: string;
  alpha: number;
  decay: number;
  kind: 'petal' | 'goldLeaf' | 'ribbon';
}

interface ShockRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  lineWidth: number;
  color: string;
}

interface Lantern {
  x: number;
  y: number;
  vy: number;
  size: number;
  phase: number;
  alpha: number;
}

const MAX_SPARKS = 560;
const MAX_PETALS = 190;
const MAX_ROCKETS = 8;
const MAX_RINGS = 12;
const MAX_LANTERNS = 12;

const FIREWORK_PALETTES = [
  ['#FFF4D2', '#F3D487', '#D6A84E', '#C9963B'],
  ['#FFE8E6', '#F4C2C2', '#E59FA8', '#D1838E'],
  ['#FFFFFF', '#F7E7BD', '#E6C37A', '#C8A158'],
  ['#FBEAD6', '#EAC6A0', '#D9A773', '#E9BFC5'],
];

const PETAL_COLORS = [
  { fill: '#F7ECEC', highlight: '#FFFFFF' },
  { fill: '#F2C9CE', highlight: '#FBE4E7' },
  { fill: '#E5AEB6', highlight: '#F6D3D8' },
  { fill: '#B04A5A', highlight: '#D87A88' },
  { fill: '#7F2D3A', highlight: '#B55564' },
  { fill: '#E8C97E', highlight: '#FFF2CC' },
  { fill: '#D4AC56', highlight: '#F8E3A3' },
];

const CelebrationCanvas = forwardRef<CelebrationCanvasHandle, CelebrationCanvasProps>(
  ({ mode, onFireworkLaunch, onFireworkExplode }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const modeRef = useRef(mode);
    const onFireworkLaunchRef = useRef(onFireworkLaunch);
    const onFireworkExplodeRef = useRef(onFireworkExplode);
    const timeoutsRef = useRef<number[]>([]);
    modeRef.current = mode;
    onFireworkLaunchRef.current = onFireworkLaunch;
    onFireworkExplodeRef.current = onFireworkExplode;

    const scheduleTimeout = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        timeoutsRef.current = timeoutsRef.current.filter((t) => t !== id);
        fn();
      }, ms);
      timeoutsRef.current.push(id);
    };

    const stateRef = useRef<{
      width: number;
      height: number;
      stars: Star[];
      rockets: Rocket[];
      sparks: Spark[];
      petals: Petal[];
      rings: ShockRing[];
      lanterns: Lantern[];
      lastAutoFirework: number;
      lastAmbientPetal: number;
      reducedMotion: boolean;
    }>({
      width: 0,
      height: 0,
      stars: [],
      rockets: [],
      sparks: [],
      petals: [],
      rings: [],
      lanterns: [],
      lastAutoFirework: 0,
      lastAmbientPetal: 0,
      reducedMotion: false,
    });

    const spawnFireworkExplosion = (
      x: number,
      y: number,
      kind: 'chrysanthemum' | 'willow' | 'peony' = 'chrysanthemum',
      scale = 1
    ) => {
      const s = stateRef.current;
      const palette = FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];
      const count = Math.floor((kind === 'willow' ? 58 : kind === 'peony' ? 50 : 64) * scale);

      if (s.rings.length < MAX_RINGS) {
        s.rings.push({
          x,
          y,
          radius: 6,
          maxRadius: 90 * scale,
          alpha: 0.5,
          lineWidth: 1.6,
          color: palette[1],
        });
      }

      // Enforce hard cap by evicting oldest sparks cleanly
      const overflow = s.sparks.length + count + 12 - MAX_SPARKS;
      if (overflow > 0) {
        s.sparks.splice(0, overflow);
      }

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speedBase = kind === 'willow' ? 1.9 : 2.7;
        const speed = (speedBase + Math.random() * 3.6) * scale;
        const color = palette[Math.floor(Math.random() * palette.length)];

        s.sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.96,
          decay: kind === 'willow' ? 0.009 + Math.random() * 0.006 : 0.013 + Math.random() * 0.01,
          size: kind === 'peony' ? 2.1 + Math.random() * 1.4 : 1.5 + Math.random() * 1.2,
          color,
          gravity: kind === 'willow' ? 0.068 : 0.048,
          drag: kind === 'willow' ? 0.968 : 0.974,
          trail: [],
          twinkle: Math.random() > 0.55,
        });
      }

      for (let i = 0; i < 12; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 1.8 * scale;
        s.sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.92,
          decay: 0.022 + Math.random() * 0.012,
          size: 1.4 + Math.random() * 1.0,
          color: '#FFF9E8',
          gravity: 0.028,
          drag: 0.95,
          trail: [],
          twinkle: true,
        });
      }
    };

    const spawnPetals = (originX: number, originY: number, count: number, explosive = false) => {
      const s = stateRef.current;
      const overflow = s.petals.length + count - MAX_PETALS;
      if (overflow > 0) {
        s.petals.splice(0, overflow);
      }

      for (let i = 0; i < count; i++) {
        const swatch = PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)];
        const isGold = swatch.fill === '#E8C97E' || swatch.fill === '#D4AC56';
        const isRibbon = explosive && Math.random() > 0.9;

        let vx = (Math.random() - 0.5) * 2.0;
        let vy = -Math.random() * 1.2 + 0.6;

        if (explosive) {
          const angle = Math.random() * Math.PI * 2;
          const biasUp = Math.sin(angle) > 0 ? 0.55 : 1.2;
          const speed = 3.0 + Math.random() * 13.5;
          vx = Math.cos(angle) * speed * 1.02;
          vy = Math.sin(angle) * speed * biasUp - 3.2;
        }

        s.petals.push({
          x: originX + (explosive ? (Math.random() - 0.5) * 52 : (Math.random() - 0.5) * 80),
          y: originY + (explosive ? (Math.random() - 0.5) * 28 : (Math.random() - 0.5) * 20),
          vx,
          vy,
          size: isGold ? 5 + Math.random() * 6 : isRibbon ? 13 + Math.random() * 10 : 8 + Math.random() * 9,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.14,
          tilt: Math.random() * Math.PI * 2,
          vTilt: 0.04 + Math.random() * 0.08,
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.02 + Math.random() * 0.025,
          color: swatch.fill,
          highlight: swatch.highlight,
          alpha: 0.95,
          decay: explosive ? 0.002 + Math.random() * 0.002 : 0.003 + Math.random() * 0.003,
          kind: isRibbon ? 'ribbon' : isGold ? 'goldLeaf' : 'petal',
        });
      }
    };

    const spawnRocket = (startX?: number, targetYRatio?: number) => {
      const s = stateRef.current;
      if (s.rockets.length >= MAX_ROCKETS) return;
      const currentMode = modeRef.current;

      let x = startX ?? s.width * (0.08 + Math.random() * 0.84);
      let targetY = s.height * (targetYRatio ?? 0.06 + Math.random() * 0.14);

      if (startX === undefined) {
        const leftSide = Math.random() < 0.5;
        if (currentMode === 'explosion') {
          x = leftSide
            ? s.width * (0.06 + Math.random() * 0.11)
            : s.width * (0.83 + Math.random() * 0.11);
          targetY = s.height * (0.1 + Math.random() * 0.36);
        } else {
          x = leftSide
            ? s.width * (0.08 + Math.random() * 0.2)
            : s.width * (0.72 + Math.random() * 0.2);
          targetY = s.height * (0.06 + Math.random() * 0.15);
        }
      }

      const distance = Math.max(120, s.height + 10 - targetY);
      const gravity = 0.068;
      const vy = -Math.sqrt(2 * gravity * distance) * (1.02 + Math.random() * 0.03);
      const kinds: ('chrysanthemum' | 'willow' | 'peony')[] = ['chrysanthemum', 'willow', 'peony'];

      s.rockets.push({
        x,
        y: s.height + 10,
        vx: (Math.random() - 0.5) * 0.6,
        vy,
        targetY,
        trail: [],
        kind: kinds[Math.floor(Math.random() * kinds.length)],
      });
      onFireworkLaunchRef.current?.();
    };

    useImperativeHandle(ref, () => ({
      triggerGrandExplosion: (originX: number, originY: number) => {
        const s = stateRef.current;
        const w = s.width;
        const h = s.height;

        if (s.rings.length < MAX_RINGS) {
          s.rings.push(
            { x: originX, y: originY, radius: 14, maxRadius: Math.max(w, h) * 0.5, alpha: 0.8, lineWidth: 3.5, color: '#FFF2C8' },
            { x: originX, y: originY, radius: 6, maxRadius: Math.max(w, h) * 0.35, alpha: 0.65, lineWidth: 2, color: '#E8B8C0' }
          );
        }

        spawnPetals(originX, originY, s.reducedMotion ? 35 : 140, true);
        spawnFireworkExplosion(originX, originY, 'chrysanthemum', 1.2);

        const salvoPositions = [
          { delay: 260, x: w * 0.1, y: h * 0.22, kind: 'willow' as const, scale: 1.05 },
          { delay: 390, x: w * 0.9, y: h * 0.2, kind: 'chrysanthemum' as const, scale: 1.05 },
          { delay: 720, x: w * 0.08, y: h * 0.52, kind: 'peony' as const, scale: 0.92 },
          { delay: 860, x: w * 0.92, y: h * 0.5, kind: 'willow' as const, scale: 0.92 },
          { delay: 1180, x: w * 0.14, y: h * 0.12, kind: 'peony' as const, scale: 0.98 },
          { delay: 1340, x: w * 0.86, y: h * 0.11, kind: 'chrysanthemum' as const, scale: 0.98 },
        ];

        salvoPositions.forEach((salvo) => {
          scheduleTimeout(() => {
            spawnFireworkExplosion(salvo.x, salvo.y, salvo.kind, salvo.scale);
            onFireworkExplodeRef.current?.(salvo.scale * 0.72);
          }, salvo.delay);
        });

        scheduleTimeout(() => {
          spawnPetals(w * 0.18, h * 0.1, s.reducedMotion ? 10 : 32, false);
          spawnPetals(w * 0.82, h * 0.1, s.reducedMotion ? 10 : 32, false);
        }, 560);

        for (let i = 0; i < 6; i++) {
          scheduleTimeout(() => {
            if (s.lanterns.length >= MAX_LANTERNS) return;
            const sideX = i % 2 === 0 ? w * (0.06 + Math.random() * 0.16) : w * (0.78 + Math.random() * 0.16);
            s.lanterns.push({
              x: sideX,
              y: h + 30,
              vy: 0.85 + Math.random() * 0.6,
              size: 10 + Math.random() * 11,
              phase: Math.random() * Math.PI * 2,
              alpha: 0.82,
            });
          }, i * 280);
        }
      },

      triggerFireworkBurst: (x: number, y: number) => {
        const kinds: ('chrysanthemum' | 'willow' | 'peony')[] = ['chrysanthemum', 'willow', 'peony'];
        spawnFireworkExplosion(x, y, kinds[Math.floor(Math.random() * kinds.length)], 1.0);
        spawnPetals(x, y, 22, true);
      },

      triggerPetalShower: (x: number, y: number, count = 24) => {
        spawnPetals(x, y, count, true);
      },

      launchWishLantern: (x: number) => {
        const s = stateRef.current;
        if (s.lanterns.length < MAX_LANTERNS) {
          s.lanterns.push({
            x,
            y: s.height - 60,
            vy: 1.4 + Math.random() * 0.5,
            size: 17,
            phase: Math.random() * Math.PI * 2,
            alpha: 0.92,
          });
        }
        spawnFireworkExplosion(x, s.height * 0.14, 'peony', 0.9);
        spawnPetals(x, s.height * 0.45, 22, true);
      },
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const s = stateRef.current;
      s.reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
        const w = window.innerWidth;
        const h = window.innerHeight;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        s.width = w;
        s.height = h;

        const starCount = Math.min(90, Math.floor((w * h) / 16000));
        s.stars = Array.from({ length: starCount }, () => ({
          x: Math.random() * w,
          y: Math.random() * h * 0.85,
          size: Math.random() * 1.5 + 0.4,
          alpha: Math.random() * 0.5 + 0.18,
          phase: Math.random() * Math.PI * 2,
          speed: 0.008 + Math.random() * 0.014,
        }));
      };

      resize();
      window.addEventListener('resize', resize);

      if (!s.reducedMotion) {
        scheduleTimeout(() => spawnFireworkExplosion(s.width * 0.15, s.height * 0.12, 'willow', 0.9), 450);
        scheduleTimeout(() => spawnFireworkExplosion(s.width * 0.85, s.height * 0.1, 'peony', 0.92), 1400);
      }

      let rafId = 0;

      const render = (time: number) => {
        rafId = window.requestAnimationFrame(render);
        if (document.hidden) return;

        ctx.clearRect(0, 0, s.width, s.height);
        const currentMode = modeRef.current;

        // 1. Twinkling stars
        if (currentMode === 'midnight' || currentMode === 'explosion') {
          for (const star of s.stars) {
            star.phase += star.speed;
            const twinkle = 0.45 + 0.55 * Math.sin(star.phase);
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(251, 244, 224, ${star.alpha * twinkle})`;
            ctx.fill();
          }
        }

        // 2. Calm auto fireworks strictly outside reading text zones
        if (!s.reducedMotion) {
          const interval = currentMode === 'explosion' ? 2600 : currentMode === 'midnight' ? 2800 : 12000;
          if (currentMode !== 'ambient' && time - s.lastAutoFirework > interval) {
            s.lastAutoFirework = time;
            spawnRocket();
          }

          if (currentMode === 'ambient' && time - s.lastAmbientPetal > 2400 && s.petals.length < 14) {
            s.lastAmbientPetal = time;
            spawnPetals(Math.random() * s.width, -24, 1, false);
          }
        }

        // 3. Wish Lanterns
        for (let i = s.lanterns.length - 1; i >= 0; i--) {
          const l = s.lanterns[i];
          l.phase += 0.02;
          l.y -= l.vy;
          l.x += Math.sin(l.phase) * 0.4;
          if (l.y < -50) {
            s.lanterns.splice(i, 1);
            continue;
          }
          const grad = ctx.createRadialGradient(l.x, l.y, 1, l.x, l.y, l.size * 2.2);
          grad.addColorStop(0, `rgba(255, 238, 190, ${l.alpha * 0.8})`);
          grad.addColorStop(0.4, `rgba(232, 178, 92, ${l.alpha * 0.32})`);
          grad.addColorStop(1, 'rgba(232, 178, 92, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(l.x, l.y, l.size * 2.2, 0, Math.PI * 2);
          ctx.fill();
        }

        // 4. Soft shockwave rings
        for (let i = s.rings.length - 1; i >= 0; i--) {
          const ring = s.rings[i];
          ring.radius += (ring.maxRadius - ring.radius) * 0.085 + 2.2;
          ring.alpha *= 0.93;
          if (ring.alpha < 0.02) {
            s.rings.splice(i, 1);
            continue;
          }
          ctx.save();
          ctx.beginPath();
          ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
          ctx.strokeStyle = ring.color;
          ctx.globalAlpha = ring.alpha;
          ctx.lineWidth = ring.lineWidth;
          ctx.stroke();
          ctx.restore();
        }

        // 5. Ascending rockets
        for (let i = s.rockets.length - 1; i >= 0; i--) {
          const r = s.rockets[i];
          r.trail.push({ x: r.x, y: r.y });
          if (r.trail.length > 10) r.trail.shift();

          r.x += r.vx;
          r.y += r.vy;
          r.vy += 0.068;

          for (let t = 0; t < r.trail.length; t++) {
            const pt = r.trail[t];
            const ratio = t / r.trail.length;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 1.9 * ratio, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 228, 158, ${ratio * 0.78})`;
            ctx.fill();
          }

          if (r.y <= r.targetY || r.vy >= -0.35) {
            spawnFireworkExplosion(r.x, r.y, r.kind, 0.96);
            onFireworkExplodeRef.current?.(0.55);
            s.rockets.splice(i, 1);
          }
        }

        // 6. Firework sparks
        for (let i = s.sparks.length - 1; i >= 0; i--) {
          const sp = s.sparks[i];
          sp.trail.push({ x: sp.x, y: sp.y });
          if (sp.trail.length > 5) sp.trail.shift();

          sp.vx *= sp.drag;
          sp.vy = sp.vy * sp.drag + sp.gravity;
          sp.x += sp.vx;
          sp.y += sp.vy;
          sp.alpha -= sp.decay;

          if (sp.alpha <= 0.015) {
            s.sparks.splice(i, 1);
            continue;
          }

          const twinkleFactor = sp.twinkle && Math.random() > 0.74 ? 0.42 : 1;
          const alpha = sp.alpha * twinkleFactor;

          if (sp.trail.length > 1) {
            ctx.strokeStyle = sp.color;
            ctx.globalAlpha = alpha * 0.48;
            ctx.lineWidth = sp.size * 0.8;
            ctx.beginPath();
            ctx.moveTo(sp.trail[0].x, sp.trail[0].y);
            for (let t = 1; t < sp.trail.length; t++) {
              ctx.lineTo(sp.trail[t].x, sp.trail[t].y);
            }
            ctx.stroke();
          }

          ctx.globalAlpha = alpha;
          ctx.fillStyle = sp.color;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        // 7. Fluttering petals & gold leaf
        for (let i = s.petals.length - 1; i >= 0; i--) {
          const p = s.petals[i];
          p.swayPhase += p.swaySpeed;
          p.tilt += p.vTilt;
          p.rotation += p.vRot;

          p.vx *= 0.968;
          p.vx += Math.sin(p.swayPhase) * 0.05;
          p.vy = p.vy * 0.965 + 0.065;
          if (p.vy > 2.2) p.vy = 2.2;

          p.x += p.vx;
          p.y += p.vy;

          if (p.y > s.height + 60) {
            s.petals.splice(i, 1);
            continue;
          }

          p.alpha -= p.decay;
          if (p.alpha <= 0.015) {
            s.petals.splice(i, 1);
            continue;
          }

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.scale(1, Math.max(0.2, Math.abs(Math.cos(p.tilt))));
          ctx.globalAlpha = Math.min(1, p.alpha * (currentMode === 'ambient' ? 0.56 : 0.85));

          if (p.kind === 'goldLeaf') {
            ctx.fillStyle = Math.cos(p.tilt) > 0 ? p.highlight : p.color;
            ctx.fillRect(-p.size * 0.5, -p.size * 0.35, p.size, p.size * 0.7);
          } else if (p.kind === 'ribbon') {
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size * 0.55, -1.8, p.size * 1.1, 3.6);
          } else {
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.moveTo(0, -p.size * 0.6);
            ctx.bezierCurveTo(p.size * 0.95, -p.size * 0.55, p.size * 0.9, p.size * 0.68, 0, p.size * 0.85);
            ctx.bezierCurveTo(-p.size * 0.9, p.size * 0.68, -p.size * 0.95, -p.size * 0.55, 0, -p.size * 0.6);
            ctx.fill();
          }

          ctx.restore();
        }
      };

      rafId = window.requestAnimationFrame(render);

      return () => {
        window.removeEventListener('resize', resize);
        window.cancelAnimationFrame(rafId);
        timeoutsRef.current.forEach((id) => window.clearTimeout(id));
        timeoutsRef.current = [];
      };
    }, []);

    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 h-full w-full"
      />
    );
  }
);

CelebrationCanvas.displayName = 'CelebrationCanvas';

export default CelebrationCanvas;
