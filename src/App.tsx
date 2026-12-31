import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, ChevronDown, RotateCcw } from 'lucide-react';
import CelebrationCanvas, { CelebrationCanvasHandle } from './components/CelebrationCanvas';
import LuxuryEnvelope from './components/LuxuryEnvelope';
import EditorialLetter from './components/EditorialLetter';
import LiveCountdown2027 from './components/LiveCountdown2027';
import RisingWishesLayer from './components/RisingWishesLayer';
import {
  playBirthdayPiano,
  playChimeSound,
  playFireworkSound,
  playGrandCelebrationSound,
  playRealisticFireworkExplosion,
  playRealisticFireworkLaunch,
  playSecretLetterPiano,
  startBackgroundMusic,
  stopBackgroundMusic,
} from './utils/celebrationAudio';

type Stage = 'arrival' | 'exploding' | 'letter';

export default function App() {
  const [stage, setStage] = useState<Stage>('arrival');
  const [isOpeningEnvelope, setIsOpeningEnvelope] = useState(false);
  const [showGrandBanner, setShowGrandBanner] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [flashBurstPos, setFlashBurstPos] = useState<{ x: number; y: number; id: number } | null>(
    null
  );
  const canvasRef = useRef<CelebrationCanvasHandle | null>(null);

  // Sync gentle looping piano background music with sound toggle
  useEffect(() => {
    if (!soundEnabled) {
      stopBackgroundMusic();
      return;
    }
    const unlockMusic = () => {
      startBackgroundMusic(true);
    };
    window.addEventListener('pointerdown', unlockMusic, { once: true });
    window.addEventListener('keydown', unlockMusic, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlockMusic);
      window.removeEventListener('keydown', unlockMusic);
    };
  }, [soundEnabled]);

  useEffect(() => {
    return () => stopBackgroundMusic();
  }, []);

  const handleOpenEnvelope = (originX: number, originY: number) => {
    if (isOpeningEnvelope) return;
    setIsOpeningEnvelope(true);

    // Slight dramatic pause as the wax seal lifts and the flap starts opening in 3D
    window.setTimeout(() => {
      setStage('exploding');
      setFlashBurstPos({ x: originX, y: originY, id: Date.now() });
      canvasRef.current?.triggerGrandExplosion(originX, originY);
      playGrandCelebrationSound(soundEnabled);
    }, 340);

    // Reveal the iconic headline right inside the golden storm of petals
    window.setTimeout(() => {
      setShowGrandBanner(true);
    }, 620);
  };

  const handleEnterLetter = () => {
    setStage('letter');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // One graceful golden petal shower as the archival letter appears
    window.setTimeout(() => {
      canvasRef.current?.triggerPetalShower(window.innerWidth / 2, 120, 38);
      playChimeSound(soundEnabled, 3);
    }, 180);
  };

  const handleReplayExplosion = () => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight * 0.48;
    setFlashBurstPos({ x: cx, y: cy, id: Date.now() });
    canvasRef.current?.triggerGrandExplosion(cx, cy);
    playGrandCelebrationSound(soundEnabled);
  };

  const handleReplayEnvelope = () => {
    setShowGrandBanner(false);
    setIsOpeningEnvelope(false);
    setFlashBurstPos(null);
    setStage('arrival');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleGlobalPointerExplode = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;
    // Do not intercept interactive controls, links, text fields, or dialog buttons
    if (target.closest('button, a, input, textarea, [role="button"], [role="dialog"]')) return;
    canvasRef.current?.triggerFireworkBurst(e.clientX, e.clientY);
    playFireworkSound(soundEnabled);
  };

  const handleWishChipClick = (e: React.MouseEvent<HTMLButtonElement>, idx: number) => {
    const rect = e.currentTarget.getBoundingClientRect();
    canvasRef.current?.triggerPetalShower(rect.left + rect.width / 2, rect.top + rect.height / 2, 22);
    canvasRef.current?.triggerFireworkBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
    playChimeSound(soundEnabled, idx);
  };

  const canvasMode =
    stage === 'letter' ? 'ambient' : stage === 'exploding' ? 'explosion' : 'midnight';

  return (
    <div
      onPointerDown={handleGlobalPointerExplode}
      className="relative min-h-screen overflow-x-clip"
    >
      {/* Persistent GPU-friendly Fireworks & Petal Physics Canvas */}
      <CelebrationCanvas
        ref={canvasRef}
        mode={canvasMode}
        onFireworkLaunch={() => playRealisticFireworkLaunch(soundEnabled, 0.018)}
        onFireworkExplode={(scale) => playRealisticFireworkExplosion(soundEnabled, scale)}
      />

      {/* ACT I & II: Midnight Velvet Arrival, Interactive Envelope & Grand Explosion */}
      {stage !== 'letter' && (
        <div
          className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#070A12] via-[#0D1322] to-[#131829] px-4 py-14 text-[#FBF9F5]"
        >
          {/* Ambient warm celestial glow behind center */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-radial from-[#C9A45C]/12 via-[#7F2D3A]/5 to-transparent"
          />

          {/* Subtle sound control top right */}
          <button
            type="button"
            onClick={() => {
              setSoundEnabled((prev) => {
                const next = !prev;
                if (next) startBackgroundMusic(true);
                else stopBackgroundMusic();
                return next;
              });
            }}
            aria-label={soundEnabled ? 'Couper la musique' : 'Activer la musique'}
            className="fixed right-5 top-5 z-40 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#FBF9F5]/20 bg-[#0D1322]/70 px-4 py-2 font-ui text-[12px] text-[#FBF9F5]/85 backdrop-blur-md transition-colors hover:border-[#E4C47C]/60 hover:text-[#FBF2DA]"
          >
            {soundEnabled ? (
              <>
                <Volume2 className="h-3.5 w-3.5 text-[#E4C47C]" aria-hidden="true" />
                <span className="hidden sm:inline">Musique douce</span>
              </>
            ) : (
              <>
                <VolumeX className="h-3.5 w-3.5 text-[#FBF9F5]/60" aria-hidden="true" />
                <span className="hidden sm:inline">Son coupé</span>
              </>
            )}
          </button>

          {/* Expanding golden light flash ring right from the envelope */}
          {flashBurstPos && (
            <div
              key={flashBurstPos.id}
              aria-hidden="true"
              style={{ left: flashBurstPos.x, top: flashBurstPos.y }}
              className="animate-gold-ring pointer-events-none fixed z-20 h-[260px] w-[260px] rounded-full bg-radial from-[#FFF5D6]/85 via-[#E4C47C]/45 to-transparent blur-md"
            />
          )}

          {/* Rising Wishes Layer: 1,000 unique wishes gliding upward in non-overlapping side lanes */}
          <RisingWishesLayer
            active={stage === 'arrival'}
            onWishClick={handleWishChipClick}
          />

          {/* Centerpiece Act I: Live Synchronized Countdown, Arrival Heading & Luxury Wax-Sealed Envelope */}
          {!showGrandBanner && (
            <div
              className={`relative z-20 flex w-full max-w-3xl flex-col items-center text-center transition-all duration-700 ${
                stage === 'exploding' ? 'scale-105 opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            >
              <div className="mb-2">
                <LiveCountdown2027 />
              </div>

              <h1 className="mt-4 font-display text-[clamp(2.5rem,5.8vw,4.9rem)] font-medium leading-[1.06] text-[#FBF9F5]">
                Bonne Année <span className="italic text-[#F1D89B] tabular-nums">2027</span>
              </h1>

              <p className="mt-3 max-w-lg font-body text-[16px] leading-relaxed text-[#E9E2D4]/80 sm:text-[17px]">
                Une lettre scellée avec affection t’attend pour ce passage vers une nouvelle année,{' '}
                <span className="text-[#FBF2DA] font-medium">Lyddie Takem</span>.
              </p>

              <div className="mt-10 w-full sm:mt-12">
                <LuxuryEnvelope isOpening={isOpeningEnvelope} onOpen={handleOpenEnvelope} />
              </div>

              <p className="mt-10 font-ui text-[11px] tracking-[0.14em] text-[#FBF9F5]/38">
                Clique n’importe où dans le ciel pour lancer un feu d’artifice
              </p>
            </div>
          )}

          {/* Centerpiece Act II: Grand Explosion Reveal ("Bienvenue dans l’année 2027, mes merveilles") */}
          {showGrandBanner && (
            <div className="relative z-40 flex max-w-3xl flex-col items-center rounded-[28px] bg-[#090C14]/72 px-7 py-10 text-center backdrop-blur-[6px] ring-1 ring-[#E4C47C]/18 sm:px-12 sm:py-12">
              <p className="animate-soft-fade-up font-ui text-[12px] tracking-[0.24em] text-[#E4C47C] uppercase">
                Minuit vient de sonner · Pour Lyddie Takem
              </p>

              <h1 className="animate-reveal-title mt-5 font-display text-[clamp(2.65rem,6.5vw,5.4rem)] font-medium leading-[1.08] text-[#FBF9F5] drop-shadow-[0_12px_40px_rgba(0,0,0,0.65)]">
                Bienvenue dans l’année 2027,{' '}
                <span className="block italic text-[#F4DA9C]">mes merveilles</span>
              </h1>

              <div
                className="animate-soft-fade-up mx-auto my-7 h-px w-24 bg-[#E4C47C]/65"
                style={{ animationDelay: '220ms' }}
              />

              <p
                className="animate-soft-fade-up max-w-2xl font-body text-[17px] leading-[1.82] text-[#F5EFE2]/92 sm:text-[19px]"
                style={{ animationDelay: '320ms' }}
              >
                Que chaque instant de cette nouvelle année rayonne aussi fort que la femme rare,
                généreuse et extraordinaire que tu es. Des rires vrais, une paix immense, de belles
                victoires et tout l’amour que tu mérites t’attendent derrière ces premières étoiles.
              </p>

              <div
                className="animate-soft-fade-up mt-11 flex flex-wrap items-center justify-center gap-4"
                style={{ animationDelay: '480ms' }}
              >
                <button
                  type="button"
                  onClick={handleEnterLetter}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E4C47C] px-8 py-3.5 font-ui text-[13.5px] font-semibold text-[#111520] shadow-[0_10px_38px_rgba(228,196,124,0.34)] transition-all duration-200 hover:bg-[#F4DDA5] hover:scale-[1.02] whitespace-nowrap shrink-0"
                >
                  Découvrir ma lettre
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleReplayExplosion}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#FBF2DA]/35 bg-[#0D1322]/55 px-6 py-3.5 font-ui text-[13px] font-medium text-[#FBF2DA] backdrop-blur-sm transition-colors hover:border-[#E4C47C] hover:bg-[#E4C47C]/15 whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Rejouer l’explosion
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ACT III: Full Warm Archival Editorial Letter & Keepsake Experience */}
      {stage === 'letter' && (
        <EditorialLetter
          soundEnabled={soundEnabled}
          onToggleSound={() => {
            setSoundEnabled((prev) => {
              const next = !prev;
              if (next) startBackgroundMusic(true);
              else stopBackgroundMusic();
              return next;
            });
          }}
          onFireworkBurst={(x, y) => {
            canvasRef.current?.triggerFireworkBurst(x, y);
            playFireworkSound(soundEnabled);
          }}
          onPetalShower={(x, y, count) => {
            canvasRef.current?.triggerPetalShower(x, y, count);
          }}
          onLaunchLantern={(x) => {
            canvasRef.current?.launchWishLantern(x);
          }}
          onReplayEnvelope={handleReplayEnvelope}
          onChime={(offset = 0) => playChimeSound(soundEnabled, offset)}
          onPlaySecretPiano={() => playSecretLetterPiano(soundEnabled)}
          onPlayBirthdayPiano={() => playBirthdayPiano(soundEnabled)}
        />
      )}
    </div>
  );
}
