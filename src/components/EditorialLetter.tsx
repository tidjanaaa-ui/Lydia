import { useEffect, useState } from 'react';
import { Download, RotateCcw, Check, Trash2, Send, Gift } from 'lucide-react';
import {
  ESSENCE_CARDS,
  HERO_IMAGE,
  LETTER_PARAGRAPHS,
  MONTH_WISHES_2027,
  WISH_PROMPTS,
} from '../data/wishesContent';
import { downloadKeepsakeCard } from '../utils/generateKeepsakeCard';
import SecretMajesticLetter from './SecretMajesticLetter';
import BirthdaySurpriseModal from './BirthdaySurpriseModal';
import RealisticGift3D from './RealisticGift3D';

interface SavedWish {
  id: string;
  text: string;
  createdAt: string;
  fulfilled: boolean;
}

interface EditorialLetterProps {
  onFireworkBurst: (x: number, y: number) => void;
  onPetalShower: (x: number, y: number, count?: number) => void;
  onLaunchLantern: (x: number) => void;
  onReplayEnvelope: () => void;
  onChime: (pitchOffset?: number) => void;
  onPlaySecretPiano: () => void;
  onPlayBirthdayPiano: () => void;
  onWaxCrack: (stage: 1 | 2 | 3) => void;
}

const STORAGE_KEY = 'lyddie_takam_2027_wishes_v1';

function SafeImage({
  src,
  alt,
  className,
  fallbackTitle,
}: {
  src: string;
  alt: string;
  className: string;
  fallbackTitle: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EDE4D3] via-[#E4D7C1] to-[#D8C5A5] p-8 text-center ${className}`}
      >
        <span className="font-ui text-[10px] tracking-[0.22em] text-[#7D6333] uppercase">
          Édition 2027
        </span>
        <p className="mt-2 font-display text-2xl italic text-[#2A231B]">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export default function EditorialLetter({
  onFireworkBurst,
  onPetalShower,
  onLaunchLantern,
  onReplayEnvelope,
  onChime,
  onPlaySecretPiano,
  onPlayBirthdayPiano,
  onWaxCrack,
}: EditorialLetterProps) {
  const [selectedMonthIdx, setSelectedMonthIdx] = useState<number>(0);
  const [openedMonths, setOpenedMonths] = useState<Set<number>>(() => new Set([0]));
  const [wishInput, setWishInput] = useState('');
  const [savedWishes, setSavedWishes] = useState<SavedWish[]>([]);
  const [cardDownloaded, setCardDownloaded] = useState(false);
  const [readProgress, setReadProgress] = useState(0);
  const [secretLetterOpen, setSecretLetterOpen] = useState(false);
  const [birthdayModalOpen, setBirthdayModalOpen] = useState(false);

  // Load persisted personal wishes from localStorage
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setSavedWishes(parsed);
        }
      }
    } catch {
      // Ignore storage access errors in restricted frames
    }
  }, []);

  // Track subtle reading progress bar
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      setReadProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const persistWishes = (next: SavedWish[]) => {
    setSavedWishes(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const isBirthdayUnlocked = () =>
    new Date().getTime() >= new Date(2027, 1, 8, 0, 0, 0, 0).getTime();

  const handleSelectMonth = (idx: number, event: React.MouseEvent<HTMLButtonElement>) => {
    setSelectedMonthIdx(idx);
    setOpenedMonths((prev) => {
      const next = new Set(prev);
      next.add(idx);
      return next;
    });
    const rect = event.currentTarget.getBoundingClientRect();
    const isBirthdayMonth = Boolean(MONTH_WISHES_2027[idx]?.isBirthday);
    onPetalShower(
      rect.left + rect.width / 2,
      rect.top + rect.height / 2,
      isBirthdayMonth && isBirthdayUnlocked() ? 44 : 24
    );
    if (isBirthdayMonth && isBirthdayUnlocked()) {
      onFireworkBurst(rect.left + rect.width / 2, Math.max(120, rect.top - 40));
      onPlayBirthdayPiano();
    } else {
      onChime(idx % 7);
    }
  };

  const handleOpenBirthdaySurprise = () => {
    if (isBirthdayUnlocked()) {
      onPlayBirthdayPiano();
      onFireworkBurst(window.innerWidth * 0.5, window.innerHeight * 0.25);
      onPetalShower(window.innerWidth / 2, window.innerHeight * 0.4, 48);
    } else {
      onWaxCrack(1);
    }
    setBirthdayModalOpen(true);
  };

  const handleAddWish = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = wishInput.trim();
    if (!trimmed) return;

    const newWish: SavedWish = {
      id: `${Date.now()}`,
      text: trimmed,
      createdAt: new Date().toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
      fulfilled: false,
    };

    persistWishes([newWish, ...savedWishes]);
    setWishInput('');
    onLaunchLantern(window.innerWidth * (0.3 + Math.random() * 0.4));
    onChime(5);
  };

  const handleToggleWishFulfilled = (id: string, e: React.MouseEvent<HTMLButtonElement>) => {
    const next = savedWishes.map((item) =>
      item.id === id ? { ...item, fulfilled: !item.fulfilled } : item
    );
    const updatedItem = next.find((item) => item.id === id);
    persistWishes(next);
    if (updatedItem?.fulfilled) {
      const rect = e.currentTarget.getBoundingClientRect();
      onPetalShower(rect.left + rect.width / 2, rect.top + rect.height / 2, 32);
      onChime(7);
    }
  };

  const handleDeleteWish = (id: string) => {
    persistWishes(savedWishes.filter((item) => item.id !== id));
  };

  const handleLaunchCelebration = (e: React.MouseEvent<HTMLButtonElement>) => {
    const x = window.innerWidth * (0.25 + Math.random() * 0.5);
    const y = window.innerHeight * (0.2 + Math.random() * 0.35);
    onFireworkBurst(x, y);
    const rect = e.currentTarget.getBoundingClientRect();
    onPetalShower(rect.left + rect.width / 2, rect.bottom, 22);
    onChime(4);
  };

  const handleDownloadCard = () => {
    downloadKeepsakeCard();
    setCardDownloaded(true);
    onPetalShower(window.innerWidth / 2, window.innerHeight * 0.5, 42);
    onChime(6);
    window.setTimeout(() => setCardDownloaded(false), 3200);
  };

  const handleOpenSecretLetter = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onPetalShower(rect.left + rect.width / 2, rect.top + rect.height / 2, 26);
    setSecretLetterOpen(true);
  };

  const activeMonth = MONTH_WISHES_2027[selectedMonthIdx];

  return (
    <div className="min-h-screen bg-[#FBF9F5] paper-grain text-[#1C1917]">
      {/* Subtle 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-[#E5DEC9] bg-[#FBF9F5]/92 backdrop-blur-md">
        {/* Reading depth hairline progress */}
        <div
          aria-hidden="true"
          className="h-[2px] bg-gradient-to-r from-[#B08D44] via-[#E4C47C] to-[#7F2D3A] transition-all duration-150"
          style={{ width: `${readProgress}%` }}
        />
        <div className="mx-auto flex max-w-[1200px] items-center justify-center px-6 py-4">
          {/* Clean centered navigation links */}
          <nav className="flex items-center gap-6 sm:gap-9 font-ui text-[13px] font-medium text-[#5C554D] overflow-x-auto">
            <a
              href="#lettre"
              className="hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0"
            >
              La Lettre
            </a>
            <a
              href="#essence"
              className="hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0"
            >
              Ce que tu es
            </a>
            <a
              href="#douze-mois"
              className="hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0"
            >
              12 Mois
            </a>
            <a
              href="#carnet-voeux"
              className="hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0"
            >
              Tes Vœux
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* ACT III - SECTION 1: Editorial Hero Split */}
        <section className="border-b border-[#E5DEC9]">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-stretch gap-10 px-6 py-16 lg:grid-cols-12 lg:gap-14 lg:py-24">
            <div className="flex flex-col justify-center lg:col-span-6">
              <h1 className="font-display text-[clamp(2.6rem,4.8vw,4.35rem)] font-medium leading-[1.06] tracking-tight text-[#1C1917]">
                Bienvenue dans l’année 2027,{' '}
                <span className="italic font-normal text-[#7F2D3A]">mes merveilles.</span>
              </h1>

              <p className="mt-6 max-w-xl font-body text-[17px] leading-[1.78] text-[#443E37]">
                Pour toi, <strong className="font-semibold text-[#1C1917]">Lyddie Takem</strong>,
                une femme lumineuse, sincère et rare. Que ces douze nouveaux mois t’offrent autant
                de beauté, de sérénité et de joie que tu en répands autour de toi.
              </p>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <figure className="h-full">
                <button
                  type="button"
                  onClick={handleOpenSecretLetter}
                  aria-label="Ouvrir la lettre secrète cachée sous la lettre blanche"
                  className="group relative block w-full cursor-pointer overflow-hidden rounded-[6px] border border-[#E2D9C7] bg-[#EDE5D6] text-left transition-all duration-300 hover:border-[#B08D44] hover:shadow-[0_18px_50px_rgba(28,25,23,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D44] lg:h-[470px]"
                >
                  <SafeImage
                    src={HERO_IMAGE.src}
                    alt={HERO_IMAGE.alt}
                    fallbackTitle="Bonne Année 2027 — Lyddie Takem"
                    className="h-full w-full object-cover aspect-[16/10] lg:aspect-auto transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  {/* Subtle refined bottom scrim prompt */}
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#090C14]/80 via-[#090C14]/30 to-transparent px-5 pb-4 pt-12">
                    <span className="font-display text-[17px] italic text-[#FBF2DA] sm:text-[19px]">
                      Touche cette lettre blanche…
                    </span>
                    <span className="font-ui text-[11px] tracking-[0.12em] text-[#E4C47C] uppercase underline underline-offset-4 decoration-[#E4C47C]/60 whitespace-nowrap shrink-0">
                      Ouvrir
                    </span>
                  </div>
                </button>
                <figcaption className="mt-3 font-display text-[14px] italic text-[#6E655A]">
                  {HERO_IMAGE.caption}
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* SECTION 2: La Grande Lettre (Asymmetric Reading Canvas with Margin Notes) */}
        <section id="lettre" className="py-20 lg:py-28">
          <div className="mx-auto max-w-[1120px] px-6">
            <div className="border-b border-[#E5DEC9] pb-8">
              <p className="font-ui text-[12px] tracking-[0.14em] text-[#8C6D32] uppercase">
                01. La Grande Lettre · À cœur ouvert
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-tight text-[#1C1917]">
                À toi, Lyddie Takem
              </h2>
            </div>

            <div className="mt-12 space-y-10">
              {LETTER_PARAGRAPHS.map((para) => (
                <div
                  key={para.id}
                  className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12 items-start"
                >
                  <div className="lg:col-span-8">
                    <p
                      className={`font-body text-[17px] leading-[1.9] text-[#2B2621] max-w-[68ch] ${
                        para.dropCap
                          ? 'first-letter:float-left first-letter:mr-3.5 first-letter:mt-1 first-letter:font-display first-letter:text-[4.2rem] first-letter:font-semibold first-letter:leading-[0.82] first-letter:text-[#7F2D3A]'
                          : ''
                      }`}
                    >
                      {para.content}
                    </p>
                  </div>

                  {para.marginNote && (
                    <aside className="lg:col-span-4 lg:pt-2">
                      <div className="border-t border-[#E5DEC9] pt-4">
                        <p className="font-ui text-[11px] font-medium tracking-[0.16em] text-[#8C6D32] uppercase">
                          {para.marginNote.label}
                        </p>
                        <p className="mt-2 font-display text-[19px] italic leading-snug text-[#5C554D]">
                          « {para.marginNote.text} »
                        </p>
                      </div>
                    </aside>
                  )}
                </div>
              ))}
            </div>

            {/* Centered Pull Quote with Hairline Top/Bottom Dividers */}
            <blockquote className="my-20 border-y border-[#DFD5C0] py-12 text-center">
              <p className="mx-auto max-w-3xl font-display text-[clamp(1.65rem,3vw,2.5rem)] italic font-medium leading-[1.35] text-[#1C1917]">
                « Que cette nouvelle année te rende en centuple la douceur, la force et la lumière
                que tu as offertes sans compter. »
              </p>
              <footer className="mt-5 font-ui text-[12px] tracking-[0.14em] text-[#8C6D32] uppercase">
                Pour une femme vraiment extraordinaire
              </footer>
            </blockquote>
          </div>
        </section>

        {/* SECTION 3: Ce qui te rend si précieuse (Curated Photographic Triptych) */}
        <section id="essence" className="border-y border-[#E5DEC9] bg-[#F4EFE6] py-20 lg:py-28">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="flex flex-col justify-between gap-4 border-b border-[#DDD4C1] pb-8 md:flex-row md:items-end">
              <div>
                <p className="font-ui text-[12px] tracking-[0.14em] text-[#8C6D32] uppercase">
                  02. Portrait sincère
                </p>
                <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] font-medium text-[#1C1917]">
                  Ce qui te rend si spéciale
                </h2>
              </div>
              <p className="max-w-md font-body text-[15px] leading-relaxed text-[#5C554D]">
                Trois vérités simples que les personnes qui ont la chance de te connaître remarquent
                tout de suite.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-12">
              {ESSENCE_CARDS.map((card) => (
                <article key={card.number} className="flex flex-col">
                  <figure>
                    <div
                      className={`relative overflow-hidden rounded-[6px] border aspect-[4/3] ${
                        card.isAnimated
                          ? 'border-[#C9A45C] bg-[#16121A] shadow-[0_14px_38px_rgba(201,164,92,0.28)]'
                          : 'border-[#DDD4C1] bg-[#E8DFCE]'
                      }`}
                    >
                      <SafeImage
                        src={card.image}
                        alt={card.imageAlt}
                        fallbackTitle={card.title}
                        className={`h-full w-full object-cover ${
                          card.isAnimated
                            ? 'animate-anime-card'
                            : 'transition-transform duration-700 hover:scale-[1.03]'
                        }`}
                      />
                      {card.isAnimated && (
                        <div
                          aria-hidden="true"
                          className="animate-anime-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[#FFF0B8]/38 to-transparent"
                        />
                      )}
                    </div>
                    <figcaption className="mt-3 font-display text-[13px] italic text-[#6E655A]">
                      {card.caption}
                    </figcaption>
                  </figure>

                  <div className="mt-5 flex items-baseline gap-2.5">
                    <span className="font-display text-lg font-medium text-[#9A7B3E] tabular-nums">
                      {card.number}.
                    </span>
                    <h3 className="font-display text-[28px] font-medium leading-tight text-[#1C1917]">
                      {card.title}
                    </h3>
                  </div>

                  <p className="mt-1 font-ui text-[12px] tracking-[0.06em] text-[#7F2D3A]">
                    {card.subtitle}
                  </p>

                  <p className="mt-4 font-body text-[15.5px] leading-[1.78] text-[#443E37]">
                    {card.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: Douze Mois de Merveilles (Interactive 2027 Calendar) */}
        <section id="douze-mois" className="py-20 lg:py-28">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="border-b border-[#E5DEC9] pb-8">
              <p className="font-ui text-[12px] tracking-[0.14em] text-[#8C6D32] uppercase">
                03. Douze promesses · Janvier à Décembre 2027
              </p>
              <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-medium text-[#1C1917]">
                  Un souhait pour chaque mois de ton année
                </h2>
                <p className="font-ui text-[13px] text-[#6E655A] tabular-nums">
                  {openedMonths.size} / 12 mois ouverts
                </p>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Month Selection Grid */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-5">
                {MONTH_WISHES_2027.map((item, idx) => {
                  const isActive = idx === selectedMonthIdx;
                  const isOpened = openedMonths.has(idx);
                  const isBirthday = Boolean(item.isBirthday);
                  return (
                    <button
                      key={item.month}
                      type="button"
                      onClick={(e) => handleSelectMonth(idx, e)}
                      className={`cursor-pointer rounded-[6px] border px-4 py-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D44] ${
                        isActive
                          ? isBirthday
                            ? 'border-[#B08D44] bg-[#6E222C] text-[#FBF9F5] shadow-[0_10px_28px_rgba(110,34,44,0.28)]'
                            : 'border-[#1C1917] bg-[#1C1917] text-[#FBF9F5]'
                          : isBirthday
                            ? 'border-[#C9A45C] bg-[#FBF2DA] text-[#3B1E0A] hover:border-[#6E222C] hover:bg-[#F7E6BC]'
                            : isOpened
                              ? 'border-[#D5C9B2] bg-[#F4EFE6] text-[#1C1917] hover:border-[#9A7B3E]'
                              : 'border-[#E5DEC9] bg-[#FBF9F5] text-[#443E37] hover:border-[#B08D44] hover:bg-[#F7F2E9]'
                      }`}
                    >
                      <span
                        className={`flex items-center gap-1.5 font-ui text-[11px] tabular-nums ${
                          isActive
                            ? 'text-[#F1D89B]'
                            : isBirthday
                              ? 'text-[#6E222C] font-medium'
                              : 'text-[#8C6D32]'
                        }`}
                      >
                        <span>{String(idx + 1).padStart(2, '0')}</span>
                        {isBirthday && (
                          <>
                            <span aria-hidden="true">·</span>
                            <Gift className="h-3 w-3 shrink-0" aria-hidden="true" />
                            <span>8 fév.</span>
                          </>
                        )}
                      </span>
                      <span className="mt-1 block font-display text-[22px] font-medium leading-tight">
                        {item.month}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Revealed Monthly Wish Panel */}
              <div className="lg:col-span-7">
                <div
                  className={`flex h-full flex-col justify-between rounded-[6px] border p-8 sm:p-12 ${
                    activeMonth.isBirthday
                      ? 'border-[#C9A45C]/80 bg-gradient-to-br from-[#FBF5E4] via-[#F7ECCE] to-[#F3E2BA] shadow-[0_18px_50px_rgba(140,109,50,0.14)]'
                      : 'border-[#E2D9C7] bg-[#F7F3EB]'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DFD5C0] pb-5 font-ui text-[12px] tracking-[0.12em] text-[#8C6D32] uppercase">
                      <span className={activeMonth.isBirthday ? 'text-[#6E222C] font-semibold' : ''}>
                        {activeMonth.month} 2027 · {activeMonth.season}
                      </span>
                      <span className="tabular-nums">
                        Mois {String(selectedMonthIdx + 1).padStart(2, '0')} sur 12
                      </span>
                    </div>

                    <h3
                      key={activeMonth.month}
                      className="mt-8 font-display text-[clamp(1.9rem,3vw,2.7rem)] italic font-medium leading-tight text-[#1C1917] animate-soft-fade-up"
                    >
                      {activeMonth.title}
                    </h3>

                    <p
                      key={`msg-${activeMonth.month}`}
                      className="mt-5 font-body text-[17px] leading-[1.85] text-[#352F29] animate-soft-fade-up"
                    >
                      {activeMonth.message}
                    </p>

                    {activeMonth.isBirthday && (
                      <div className="mt-8 animate-soft-fade-up">
                        <button
                          type="button"
                          onClick={handleOpenBirthdaySurprise}
                          className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#6E222C] px-7 py-3.5 font-ui text-[13px] font-medium text-[#FDF6E3] shadow-[0_10px_28px_rgba(110,34,44,0.28)] transition-all duration-200 hover:bg-[#521820] hover:scale-[1.02] whitespace-nowrap shrink-0"
                        >
                          <Gift className="h-4 w-4 text-[#F3D487]" aria-hidden="true" />
                          Ouvrir la double surprise du 8 février
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Always-Visible Fixed Mysterious Birthday Surprise Trigger (reveals sealed photo only on click!) */}
            <div className="mt-12 rounded-[10px] border border-[#C9A45C]/75 bg-gradient-to-br from-[#FBF5E4] via-[#F5E7C3] to-[#EBD5A3] px-7 py-10 text-center shadow-[0_24px_65px_rgba(122,81,29,0.14)] sm:px-12 sm:py-12">
              <p className="inline-flex items-center gap-2 font-ui text-[11.5px] font-semibold tracking-[0.16em] text-[#6E222C] uppercase">
                <Gift className="h-3.5 w-3.5" aria-hidden="true" />
                Double surprise · 8 février 2027
              </p>

              <button
                type="button"
                onClick={handleOpenBirthdaySurprise}
                aria-label="Ouvrir la surprise pour ton anniversaire"
                className="group mx-auto mt-7 block w-full max-w-[260px] cursor-pointer rounded-[8px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E222C]"
              >
                {/* Mysterious CLOSED antique cotton envelope sealed with a burgundy wax medallion */}
                <div className="relative aspect-[1.52/1] w-full overflow-hidden rounded-[6px] border border-[#B88F46]/70 bg-gradient-to-b from-[#FAF2DF] via-[#F1E2BF] to-[#E2C894] shadow-[0_22px_48px_rgba(52,30,8,0.24)] transition-transform duration-300 group-hover:-translate-y-1.5">
                  <svg
                    viewBox="0 0 300 198"
                    className="h-full w-full"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <polygon points="0,0 150,112 0,198" fill="#EBDAAD" />
                    <polygon points="300,0 150,112 300,198" fill="#E3CE9E" />
                    <polygon points="0,198 150,94 300,198" fill="#F4E6C6" />
                    <polygon points="0,0 150,118 300,0" fill="#FBF3DF" />
                    <polyline
                      points="0,0 150,118 300,0"
                      fill="none"
                      stroke="#C49B54"
                      strokeOpacity="0.65"
                      strokeWidth="1.5"
                    />
                  </svg>
                  {/* Glossy Burgundy Wax Seal */}
                  <div
                    aria-hidden="true"
                    className="absolute left-1/2 top-[56%] flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#F6D585]/65 bg-[radial-gradient(circle_at_32%_28%,#C4495A_0%,#852332_52%,#420C14_100%)] shadow-[0_8px_20px_rgba(32,6,12,0.48),inset_0_2px_4px_rgba(255,214,218,0.38)] transition-transform duration-300 group-hover:scale-105"
                  >
                    <span className="font-calligraphy text-[20px] leading-none text-[#FFF0BE]">
                      L.T
                    </span>
                  </div>
                </div>
              </button>

              <h3 className="mt-7 font-display text-[clamp(1.95rem,3.4vw,2.75rem)] font-medium leading-tight text-[#2B1A0E]">
                Surprise pour ton anniversaire
              </h3>
              <p className="mx-auto mt-3 max-w-md font-body text-[15.5px] leading-[1.8] text-[#4A3828]">
                Un souvenir précieux y est gardé secret… appuie pour découvrir ce qui t’attend.
              </p>

              <button
                type="button"
                onClick={handleOpenBirthdaySurprise}
                className="mt-7 inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#6E222C] px-8 py-3.5 font-ui text-[13px] font-medium text-[#FDF6E3] shadow-[0_10px_28px_rgba(110,34,44,0.28)] transition-all duration-200 hover:bg-[#521820] hover:scale-[1.02] whitespace-nowrap shrink-0"
              >
                <Gift className="h-4 w-4 text-[#F3D487]" aria-hidden="true" />
                Surprise pour ton anniversaire
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 5: Ton Carnet de Souhaits 2027 (localStorage-persisted interactive vault) */}
        <section id="carnet-voeux" className="border-t border-[#E5DEC9] bg-[#F4EFE6] py-20 lg:py-28">
          <div className="mx-auto max-w-[960px] px-6">
            <div className="text-center">
              <p className="font-ui text-[12px] tracking-[0.14em] text-[#8C6D32] uppercase">
                04. Ton espace personnel
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] font-medium text-[#1C1917]">
                Ton carnet de souhaits pour 2027
              </h2>
              <p className="mx-auto mt-4 max-w-xl font-body text-[16px] leading-relaxed text-[#5C554D]">
                Écris ici les rêves, promesses et projets que tu souhaites confier à cette nouvelle
                année. Chaque souhait déclenche une lanterne dorée et reste enregistré sur cet
                appareil pour que tu puisses y revenir tout au long de 2027.
              </p>
            </div>

            <form
              onSubmit={handleAddWish}
              className="mt-10 rounded-[6px] border border-[#DDD4C1] bg-[#FBF9F5] p-6 sm:p-8"
            >
              <label
                htmlFor="wish-input"
                className="block font-display text-[22px] italic text-[#1C1917]"
              >
                Mon souhait pour 2027…
              </label>
              <textarea
                id="wish-input"
                value={wishInput}
                onChange={(e) => setWishInput(e.target.value)}
                rows={3}
                placeholder="Écris un rêve, un objectif ou une douceur que tu te souhaites cette année…"
                className="mt-3 w-full resize-none rounded-[4px] border border-[#DFD5C0] bg-[#FAF7F1] px-4 py-3 font-body text-[16px] text-[#1C1917] placeholder:text-[#968C7F] focus:border-[#9A7B3E] focus:outline-none focus:ring-1 focus:ring-[#9A7B3E]"
              />

              <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                  {WISH_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => setWishInput(prompt)}
                      className="cursor-pointer font-ui text-[12px] text-[#6E655A] underline decoration-[#C9B899] underline-offset-4 hover:text-[#1C1917] hover:decoration-[#7F2D3A] transition-colors text-left"
                    >
                      Idée : « {prompt.slice(0, 26)}… »
                    </button>
                  ))}
                </div>

                <button
                  type="submit"
                  disabled={!wishInput.trim()}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#7F2D3A] px-6 py-2.5 font-ui text-[13px] font-medium text-[#FBF9F5] transition-colors hover:bg-[#61212B] disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap shrink-0"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  Sceller mon souhait
                </button>
              </div>
            </form>

            {/* Saved Wishes List */}
            <div className="mt-8">
              {savedWishes.length === 0 ? (
                <p className="py-8 text-center font-display text-[19px] italic text-[#7A7064]">
                  Ton carnet n’attend que tes premiers mots pour s’illuminer.
                </p>
              ) : (
                <ul className="divide-y divide-[#DDD4C1] border-y border-[#DDD4C1]">
                  {savedWishes.map((wish) => (
                    <li
                      key={wish.id}
                      className="flex items-start justify-between gap-4 py-5"
                    >
                      <div className="flex items-start gap-3.5 min-w-0">
                        <button
                          type="button"
                          onClick={(e) => handleToggleWishFulfilled(wish.id, e)}
                          aria-label={
                            wish.fulfilled
                              ? 'Marquer ce souhait comme en attente'
                              : 'Marquer ce souhait comme réalisé'
                          }
                          className={`mt-1 flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors ${
                            wish.fulfilled
                              ? 'border-[#7F2D3A] bg-[#7F2D3A] text-[#FBF9F5]'
                              : 'border-[#B8A789] text-transparent hover:border-[#7F2D3A]'
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <div className="min-w-0">
                          <p
                            className={`font-body text-[16px] leading-relaxed break-words ${
                              wish.fulfilled
                                ? 'line-through text-[#867C70]'
                                : 'text-[#1C1917]'
                            }`}
                          >
                            {wish.text}
                          </p>
                          <p className="mt-1 font-ui text-[12px] text-[#7A7064]">
                            Scellé le {wish.createdAt}
                            {wish.fulfilled ? ' · Réalisé' : ''}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteWish(wish.id)}
                        aria-label="Supprimer ce souhait"
                        className="mt-1 shrink-0 cursor-pointer p-1.5 text-[#9A8F82] hover:text-[#7F2D3A] transition-colors"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>

        {/* SECTION 6: "Ce n’est pas encore fini…" Interactive 3D Luxury Gift */}
        <section className="relative overflow-hidden border-t border-[#E4C47C]/25 bg-gradient-to-b from-[#0C0F19] via-[#12101A] to-[#090C14] py-24 text-[#FBF9F5] lg:py-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-radial from-[#C9A45C]/12 via-[#7F2D3A]/6 to-transparent"
          />
          <div className="relative z-10 mx-auto max-w-[960px] px-6 text-center">
            <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.8rem)] italic font-medium leading-[1.12] text-[#FBF2DA]">
              Ce n’est pas encore fini…
            </h2>
            <p className="mx-auto mt-3 max-w-md font-body text-[16px] leading-relaxed text-[#E9E2D4]/78">
              Il reste une dernière attention cachée dans ce coffret.
            </p>

            <div className="mt-10">
              <RealisticGift3D
                onAnticipate={() => onWaxCrack(1)}
                onOpenGift={(x, y) => {
                  onPlaySecretPiano();
                  onFireworkBurst(x, Math.max(120, y - 90));
                  onPetalShower(x, y, 56);
                }}
              />
            </div>
          </div>
        </section>

        {/* SECTION 7: Midnight Velvet Closing Toast */}
        <footer className="relative overflow-hidden border-t border-[#E4C47C]/15 bg-[#090C14] py-24 text-[#FBF9F5] lg:py-32">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-radial from-[#C9A45C]/14 via-transparent to-transparent"
          />

          <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
            <p className="font-ui text-[12px] tracking-[0.18em] text-[#E4C47C] uppercase">
              Levons nos verres · Minuit 2027
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.2rem,4.5vw,3.9rem)] italic font-medium leading-[1.12] text-[#FBF9F5]">
              Bonne et merveilleuse année 2027, Lyddie Takem.
            </h2>
            <p className="mx-auto mt-6 max-w-xl font-body text-[16.5px] leading-[1.85] text-[#E8E2D6]/85">
              Merci d’être cette personne authentique, généreuse et lumineuse. Je te souhaite la
              paix dans le cœur, la santé dans la durée, la réussite dans tes projets et des
              souvenirs si beaux qu’ils te feront sourire longtemps.
            </p>

            <div className="mx-auto my-8 h-px w-20 bg-[#E4C47C]/50" />

            <p className="font-display text-[22px] italic text-[#E4C47C]">
              Avec toute mon affection et une admiration sincère.
            </p>

            {/* Primary keepsake & replay actions */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={handleDownloadCard}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E4C47C] px-7 py-3 font-ui text-[13px] font-semibold text-[#111520] transition-colors hover:bg-[#F2D79A] whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {cardDownloaded ? 'Carte téléchargée !' : 'Télécharger ma carte 2027'}
              </button>
              <button
                type="button"
                onClick={handleLaunchCelebration}
                className="inline-flex cursor-pointer items-center rounded-full border border-[#E4C47C]/50 px-6 py-3 font-ui text-[13px] font-medium text-[#FBF2DA] transition-colors hover:bg-[#E4C47C]/15 whitespace-nowrap shrink-0"
              >
                Feux d’artifice
              </button>
              <button
                type="button"
                onClick={onReplayEnvelope}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#FBF9F5]/25 px-6 py-3 font-ui text-[13px] font-medium text-[#FBF9F5]/85 transition-colors hover:border-[#E4C47C]/60 hover:text-[#FBF9F5] whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Revoir l’enveloppe
              </button>
            </div>

            <p className="mt-14 font-ui text-[12px] text-[#FBF9F5]/45">
              Écrit spécialement pour Lyddie Takem · Passage vers l’année 2027
            </p>
          </div>
        </footer>
      </main>

      {/* Secret Majestic Letter sealed with 3-tap wax breaking */}
      <SecretMajesticLetter
        isOpen={secretLetterOpen}
        onClose={() => setSecretLetterOpen(false)}
        onWaxCrack={onWaxCrack}
        onSealBroken={() => {
          onPlaySecretPiano();
          onFireworkBurst(window.innerWidth * 0.5, window.innerHeight * 0.28);
          onPetalShower(window.innerWidth / 2, window.innerHeight * 0.45, 56);
        }}
        onReplayPiano={() => {
          onPlaySecretPiano();
          onPetalShower(window.innerWidth / 2, window.innerHeight * 0.3, 24);
        }}
      />

      {/* Double Surprise Modal for Lyddie Takem's Birthday (locked until 8 février 2027) */}
      <BirthdaySurpriseModal
        isOpen={birthdayModalOpen}
        onClose={() => setBirthdayModalOpen(false)}
        onPlayBirthdayPiano={onPlayBirthdayPiano}
        onCelebrate={(x, y) => {
          onFireworkBurst(x, Math.max(120, y - 80));
          onPetalShower(x, y, 52);
        }}
      />
    </div>
  );
}
