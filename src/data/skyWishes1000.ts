import { HUNDRED_SKY_WISHES } from './skyWishes100';

/**
 * Generates and caches exactly 1,000 unique, complete, heartfelt French
 * New Year 2027 wishes for Lyddie Takem — rich, warm, and genuinely pleasant
 * to read as they glide upward across the midnight sky.
 */

const OPENINGS: string[] = [
  'Que 2027 t’apporte',
  'Je te souhaite',
  'Puisses-tu recevoir',
  'Que chaque mois t’offre',
  'Que la vie te réserve',
  'Que Dieu t’accorde',
  'Que ton chemin s’illumine d’',
  'Que ton cœur savoure',
  'Que chaque saison t’apporte',
  'Que le destin te confie',
];

const BLESSINGS: string[] = [
  'une paix profonde qui reste à tes côtés chaque matin',
  'des victoires éclatantes à la hauteur de ton grand courage',
  'une santé rayonnante et une énergie douce au quotidien',
  'des rires sincères capables d’effacer toute la fatigue',
  'de belles surprises qui font briller tes yeux de joie',
  'des amitiés loyales et claires qui protègent ta sérénité',
  'une réussite durable dans chacun de tes projets précieux',
  'des matins calmes remplis de lumière et de confiance',
  'une abondance juste et bénie dans tout ce que tu entreprends',
  'des instants suspendus qui deviennent tes plus beaux souvenirs',
  'une sérénité rare qui apaise doucement toutes tes pensées',
  'des rencontres vraies qui reconnaissent toute ta valeur',
  'une liberté heureuse où chaque choix respecte ton cœur',
  'des voyages inspirants vers des horizons qui te font rêver',
  'une grâce lumineuse qui t’accompagne dans chaque épreuve',
  'de tendres attentions pensées uniquement pour te faire sourire',
  'la fierté légitime de tout ce que tu bâtis avec élégance',
  'un repos réparateur qui rend tes journées encore plus belles',
  'des portes grandes ouvertes sur des opportunités inespérées',
  'la douceur des alizés sur chacun de tes nouveaux départs',
  'des réponses apaisantes et claires à tout ce qui t’occupe',
  'une harmonie précieuse entre ton cœur, ton esprit et tes actes',
  'la chaleur d’un foyer entouré d’amour et de bienveillance',
  'des dimanches heureux où le temps ralentit pour toi',
  'une confiance inébranlable en ton intelligence remarquable',
  'la protection constante sur tes pas et sur ceux que tu aimes',
  'des rêves longtemps gardés qui deviennent enfin réalité',
  'une joie contagieuse qui éclaire doucement toute ta route',
  'un amour vrai, profond et respectueux de ta grandeur d’âme',
  'des soirées paisibles sous les étoiles remplies de gratitude',
  'la force tranquille de rester toujours fidèle à toi-même',
  'des réussites silencieuses qui te rendent pleinement heureuse',
  'de nouvelles inspirations qui réveillent tous tes talents',
  'une prospérité sereine partagée avec ceux qui comptent',
  'des éclats de rire complices à chaque détour de l’année',
  'une clarté lumineuse pour avancer sans jamais douter',
  'des paroles douces qui relèvent et réchauffent ton cœur',
  'la bénédiction des pluies d’hivernage sur tous tes vœux',
  'une élégance naturelle qui rayonne dans chacun de tes gestes',
  'des promesses tenues et des présences vraiment sincères',
  'la beauté discrète cachée dans chaque petit moment simple',
  'un cœur léger, protégé et toujours plein d’espérance',
  'des défis relevés avec calme, noblesse et panache',
  'une patience couronnée par de merveilleuses récompenses',
  'des liens précieux qui grandissent avec loyauté et douceur',
  'une lumière dorée pour guider chacun de tes choix importants',
  'des matins sans urgence remplis de paix et de tendresse',
  'la certitude quotidienne d’être rare et infiniment précieuse',
  'un équilibre doux entre tes grands projets et ton bien-être',
  'des miracles discrets qui arrivent exactement au bon moment',
];

const ENDINGS: string[] = [
  'tout au long de 2027',
  'à chaque étape de cette nouvelle année',
];

function joinWish(opening: string, blessing: string, ending?: string): string {
  let start = opening;
  if (opening.endsWith('d’')) {
    const firstWord = blessing.split(' ')[0].toLowerCase();
    const vowelStart = /^[aeiouyàâäéèêëîïôöùûüh]/i.test(firstWord);
    start = vowelStart ? opening : opening.replace(/d’$/, 'de ');
  }
  const text = ending ? `${start}${opening.endsWith('’') ? '' : ' '}${blessing} ${ending}` : `${start}${opening.endsWith('’') ? '' : ' '}${blessing}`;
  return text.replace(/\s+/g, ' ').trim();
}

function buildThousandWishes(): string[] {
  const unique = new Set<string>();

  const add = (phrase: string) => {
    const clean = phrase.replace(/\s+/g, ' ').trim();
    if (clean && unique.size < 1000) {
      unique.add(clean);
    }
  };

  // 1. Seed with our 100 complete handcrafted wishes
  for (const w of HUNDRED_SKY_WISHES) {
    add(w);
  }

  // 2. 10 × 50 = 500 rich complete wishes
  for (const opening of OPENINGS) {
    for (const blessing of BLESSINGS) {
      add(joinWish(opening, blessing));
    }
  }

  // 3. Fill remaining up to 1,000 with gentle closing cadence
  for (const ending of ENDINGS) {
    for (const opening of OPENINGS) {
      for (const blessing of BLESSINGS) {
        if (unique.size >= 1000) break;
        add(joinWish(opening, blessing, ending));
      }
      if (unique.size >= 1000) break;
    }
    if (unique.size >= 1000) break;
  }

  const list = Array.from(unique).slice(0, 1000);

  // Keep the opening 6 handcrafted wishes first, shuffle the rest
  const head = list.slice(0, 6);
  const rest = list.slice(6);
  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [rest[i], rest[j]] = [rest[j], rest[i]];
  }

  return [...head, ...rest];
}

export const THOUSAND_SKY_WISHES: string[] = buildThousandWishes();
