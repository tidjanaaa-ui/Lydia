import { HUNDRED_SKY_WISHES } from './skyWishes100';

/**
 * Generates and caches exactly 1,000 unique, grammatically accurate, heartfelt
 * French New Year 2027 wishes for Lyddie Takem.
 * Every noun pool is strictly paired with matching gender/number adjectives so
 * every single wish reads naturally like authentic French prose.
 */

const FEM_SING_NOUNS: string[] = [
  'paix',
  'joie',
  'santé',
  'réussite',
  'sérénité',
  'lumière',
  'douceur',
  'grâce',
  'confiance',
  'force',
  'harmonie',
  'tendresse',
  'fierté',
  'abondance',
  'prospérité',
  'clarté',
  'sagesse',
  'plénitude',
  'aura',
  'vie',
];

const FEM_SING_ADJS: string[] = [
  'profonde',
  'lumineuse',
  'sincère',
  'durable',
  'éclatante',
  'apaisante',
  'radieuse',
  'précieuse',
  'tranquille',
  'rayonnante',
  'généreuse',
  'constante',
  'béni​e',
  'douce',
  'rare',
].map((s) => s.replace('\u200b', ''));

const MASC_SING_NOUNS: string[] = [
  'bonheur',
  'courage',
  'sourire',
  'chemin',
  'repos',
  'équilibre',
  'succès',
  'élan',
  'avenir',
  'amour',
  'cœur',
  'regard',
  'printemps',
  'souvenir',
  'voyage',
  'matin',
  'projet',
  'sommeil',
  'instant',
  'talent',
];

const MASC_SING_ADJS: string[] = [
  'profond',
  'lumineux',
  'sincère',
  'durable',
  'éclatant',
  'apaisant',
  'radieux',
  'précieux',
  'tranquille',
  'rayonnant',
  'généreux',
  'constant',
  'béni',
  'doux',
  'inoubliable',
];

const FEM_PLUR_NOUNS: string[] = [
  'victoires',
  'rencontres',
  'amitiés',
  'surprises',
  'réussites',
  'émotions',
  'promesses',
  'attentions',
  'saisons',
  'réponses',
  'étoiles',
  'journées',
  'découvertes',
  'années',
  'inspirations',
];

const FEM_PLUR_ADJS: string[] = [
  'sincères',
  'lumineuses',
  'mémorables',
  'précieuses',
  'douces',
  'heureuses',
  'merveilleuses',
  'fidèles',
  'éclatantes',
  'apaisantes',
];

const MASC_PLUR_NOUNS: string[] = [
  'rires',
  'voyages',
  'matins',
  'projets',
  'moments',
  'instants',
  'souvenirs',
  'chemins',
  'horizons',
  'rêves',
  'soirs',
  'dimanches',
  'succès',
  'trésors',
  'regards',
];

const MASC_PLUR_ADJS: string[] = [
  'vrais',
  'lumineux',
  'mémorables',
  'précieux',
  'doux',
  'heureux',
  'merveilleux',
  'radieux',
  'inoubliables',
  'apaisants',
];

function startsWithVowelOrSilentH(word: string): boolean {
  return /^[aeiouyàâäéèêëîïôöùûüh]/i.test(word);
}

function buildThousandWishes(): string[] {
  const unique = new Set<string>();

  const add = (phrase: string) => {
    const clean = phrase.replace(/\s+/g, ' ').trim();
    if (clean && unique.size < 1000) {
      unique.add(clean);
    }
  };

  // 1. Seed with our 100 signature handcrafted wishes
  for (const w of HUNDRED_SKY_WISHES) {
    add(w);
  }

  // 2. Feminine singular (20 × 15 = 300)
  for (const noun of FEM_SING_NOUNS) {
    for (const adj of FEM_SING_ADJS) {
      add(`Une ${noun} ${adj}`);
    }
  }

  // 3. Masculine singular (20 × 15 = 300)
  for (const noun of MASC_SING_NOUNS) {
    for (const adj of MASC_SING_ADJS) {
      add(`Un ${noun} ${adj}`);
    }
  }

  // 4. Feminine plural (15 × 10 = 150)
  for (const noun of FEM_PLUR_NOUNS) {
    for (const adj of FEM_PLUR_ADJS) {
      add(`Des ${noun} ${adj}`);
    }
  }

  // 5. Masculine plural (15 × 10 = 150)
  for (const noun of MASC_PLUR_NOUNS) {
    for (const adj of MASC_PLUR_ADJS) {
      add(`Des ${noun} ${adj}`);
    }
  }

  // 6. Safety fill (in case any handcrafted wish overlapped a generated one)
  const fillers = ['De la', 'Pour une', 'Toute la', 'Encore plus de'];
  for (const prefix of fillers) {
    for (const noun of FEM_SING_NOUNS) {
      for (const adj of FEM_SING_ADJS) {
        if (unique.size >= 1000) break;
        const prep =
          prefix === 'Encore plus de' && startsWithVowelOrSilentH(noun) ? "Encore plus d'" : `${prefix} `;
        add(`${prep}${noun} ${adj}`);
      }
      if (unique.size >= 1000) break;
    }
    if (unique.size >= 1000) break;
  }

  const list = Array.from(unique).slice(0, 1000);

  // Fisher-Yates shuffle for a rich, varied sequence right from the start
  // Keep the very first 6 handcrafted classics first, shuffle the remaining 994
  const head = list.slice(0, 6);
  const rest = list.slice(6);
  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [rest[i], rest[j]] = [rest[j], rest[i]];
  }

  return [...head, ...rest];
}

export const THOUSAND_SKY_WISHES: string[] = buildThousandWishes();
