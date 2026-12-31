import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Volume2 } from 'lucide-react';
import { SECRET_MAJESTIC_LETTER } from '../data/wishesContent';

interface SecretMajesticLetterProps {
  isOpen: boolean;
  onClose: () => void;
  onReplayPiano: () => void;
}

function CornerFlourish({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 44"
      className={`pointer-events-none h-9 w-9 text-[#7A511D]/60 sm:h-11 sm:w-11 ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <path d="M2 42V14C2 7.4 7.4 2 14 2H42" stroke="currentColor" strokeWidth="1.2" />
      <path d="M7 36V15C7 10.6 10.6 7 15 7H36" stroke="currentColor" strokeWidth="0.7" opacity="0.75" />
      <circle cx="13" cy="13" r="1.8" fill="currentColor" opacity="0.8" />
      <path d="M2 2C9 4 12 8 13 13C8 12 4 9 2 2Z" fill="currentColor" opacity="0.28" />
    </svg>
  );
}

function renderHandwrittenParagraph(text: string) {
  const token = '« dina si khalat »';
  if (!text.includes(token)) return text;
  const parts = text.split(token);
  return parts.map((part, idx) => (
    <span key={idx}>
      {part}
      {idx < parts.length - 1 && (
        <span className="font-bold text-[#6E222C] underline decoration-[#8F5D24]/45 underline-offset-4">
          {token}
        </span>
      )}
    </span>
  ));
}

export default function SecretMajesticLetter({
  isOpen,
  onClose,
  onReplayPiano,
}: SecretMajesticLetterProps) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="secret-letter-title"
      onClick={onClose}
      onPointerDown={(e) => e.stopPropagation()}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0C0906]/86 p-3 backdrop-blur-md sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="antique-gold-parchment relative max-h-[90dvh] w-full max-w-[840px] overflow-y-auto rounded-[8px] border border-[#9E7130]/55 text-[#2D1A0B] animate-soft-fade-up"
      >
        {/* Sticky close button */}
        <div className="pointer-events-none sticky top-0 z-20 flex justify-end px-4 pt-4 sm:px-5 sm:pt-5">
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la lettre secrète"
            className="pointer-events-auto inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#8D6224]/55 bg-[#F4E3B8]/88 text-[#3A220C] shadow-sm backdrop-blur-sm transition-colors hover:border-[#6E222C] hover:bg-[#6E222C] hover:text-[#FDF6E3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8D6224]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Inner antique framed parchment sheet */}
        <article className="relative mx-3 mb-4 mt-0 rounded-[4px] border border-[#7A511D]/35 px-6 pb-12 pt-8 sm:mx-6 sm:mb-6 sm:px-14 sm:pb-16 sm:pt-10">
          {/* Four antique ink corner flourishes */}
          <CornerFlourish className="absolute left-2 top-2" />
          <CornerFlourish className="absolute right-2 top-2 rotate-90" />
          <CornerFlourish className="absolute bottom-2 left-2 -rotate-90" />
          <CornerFlourish className="absolute bottom-2 right-2 rotate-180" />

          <div className="relative mx-auto max-w-[64ch]">
            <header className="border-b border-[#7A511D]/30 pb-7 text-center">
              <p className="font-handwriting text-[15px] tracking-[0.06em] text-[#7A511D] sm:text-[16px]">
                {SECRET_MAJESTIC_LETTER.kicker}
              </p>

              <h2
                id="secret-letter-title"
                className="mt-3 font-calligraphy text-[clamp(2.65rem,6vw,4.35rem)] font-normal leading-[1.08] text-[#3B1E0A] drop-shadow-[0_1px_0_rgba(255,248,220,0.65)]"
              >
                {SECRET_MAJESTIC_LETTER.title}
              </h2>

              <p className="mt-2 font-handwriting text-[18px] text-[#6E222C] sm:text-[21px]">
                {SECRET_MAJESTIC_LETTER.subtitle}
              </p>
            </header>

            <div className="mt-9 space-y-6">
              {SECRET_MAJESTIC_LETTER.paragraphs.map((para) => (
                <p
                  key={para.id}
                  className={`font-handwriting text-[19.5px] leading-[1.92] tracking-[0.008em] text-[#2C1808] sm:text-[21.5px] ${
                    para.dropCap
                      ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-calligraphy first-letter:text-[5rem] first-letter:font-normal first-letter:leading-[0.72] first-letter:text-[#6E222C]'
                      : ''
                  }`}
                >
                  {renderHandwrittenParagraph(para.text)}
                </p>
              ))}
            </div>

            <blockquote className="mt-11 border-y border-[#7A511D]/30 py-7 text-center">
              <p className="font-handwriting text-[clamp(1.35rem,2.4vw,1.75rem)] leading-[1.6] text-[#3B1E0A]">
                {SECRET_MAJESTIC_LETTER.closingQuote}
              </p>
            </blockquote>

            <footer className="mt-9 flex flex-col items-center gap-7 text-center">
              <div className="flex flex-col items-center gap-2">
                <p className="font-calligraphy text-[clamp(2rem,3.6vw,2.75rem)] leading-tight text-[#5E3A11]">
                  {SECRET_MAJESTIC_LETTER.signature}
                </p>
                <span
                  aria-hidden="true"
                  className="inline-block h-[1px] w-28 bg-gradient-to-r from-transparent via-[#7A511D]/60 to-transparent"
                />
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={onReplayPiano}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#7A511D]/55 bg-[#F8EBCB]/65 px-5 py-2.5 font-ui text-[12.5px] font-medium text-[#3A220C] transition-colors hover:border-[#6E222C] hover:bg-[#F3DFAD]"
                >
                  <Volume2 className="h-3.5 w-3.5 text-[#7A511D]" aria-hidden="true" />
                  Rejouer la mélodie au piano
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex cursor-pointer items-center rounded-full bg-[#3A220C] px-6 py-2.5 font-ui text-[12.5px] font-medium text-[#FBF2DA] transition-colors hover:bg-[#6E222C]"
                >
                  Refermer la lettre
                </button>
              </div>
            </footer>
          </div>
        </article>
      </div>
    </div>,
    document.body
  );
}
