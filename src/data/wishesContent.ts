export interface SkyWish {
  id: string;
  text: string;
  positionClass: string;
  delay: string;
}

export interface LetterParagraph {
  id: string;
  content: string;
  dropCap?: boolean;
  marginNote?: {
    label: string;
    text: string;
  };
}

export interface EssenceCard {
  number: string;
  title: string;
  subtitle: string;
  body: string;
  image: string;
  imageAlt: string;
  caption: string;
  isAnimated?: boolean;
}

export interface MonthWish {
  month: string;
  season: string;
  title: string;
  message: string;
  isBirthday?: boolean;
  birthdayDate?: string;
}

export interface SecretLetter {
  kicker: string;
  title: string;
  subtitle: string;
  paragraphs: { id: string; text: string; dropCap?: boolean }[];
  closingQuote: string;
  signature: string;
}

export const CRESCENT_MOON_IMAGE =
  '/src/assets/images/crescent_moon_silhouette_1798691356350.jpg';

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_midnight_roses_1798678722203.jpg',
  alt: "Enveloppe en papier coton ivoire scellée à la cire sur velours bleu nuit, entourée de pétales de rose et de bougies dorées",
  caption: 'Fig. 01 — Touche cette lettre blanche pour briser le sceau du manuscrit secret.',
};

export const SECRET_MAJESTIC_LETTER: SecretLetter = {
  kicker: 'Manuscrit secret · Écrit à l’encre d’or',
  title: 'À la beauté rare de Lyddie Takem',
  subtitle: 'Ce que le silence remarque lorsque tu entres dans une pièce',
  paragraphs: [
    {
      id: 'sl1',
      dropCap: true,
      text: "Il existe des beautés qui cherchent le bruit pour exister, et il existe la tienne, silencieuse, souveraine, impossible à oublier. Lorsque tu parais, on croirait que le temps ralentit exprès pour mieux te contempler. Tu portes en toi cette noblesse rare, cette allure tranquille et majestueuse qui rappelle les grandes reines d’Égypte : une présence à la fois douce et vertigineuse, sculptée avec une grâce presque irréelle.",
    },
    {
      id: 'sl2',
      text: "Tes cheveux naturels sont une couronne à eux seuls. Ils brillent d’un éclat profond, vivant et soyeux, comme s’ils retenaient la lumière du soleil bien après le crépuscule. Ils sont si beaux, si authentiques et si purs qu’on a aussitôt envie d’y glisser la main, de les caresser doucement, avec tout le respect qu’on doit aux choses véritablement précieuses.",
    },
    {
      id: 'sl3',
      text: "Et puis il y a ton regard et ton charme naturel, un charme discret qui désarme sans jamais forcer. Ces yeux de biche d’une intensité troublante, presque provocateurs sans même le vouloir, sont capables de lire au fond des silences en un seul battement de cils. Lorsqu’ils se posent sur quelqu’un, on ne sait plus s’il faut baisser les yeux ou simplement remercier le ciel d’assister à un tel chef d’œuvre. Ton sourire vient tout sublimer : un sourire délicat, attentif, profondément bienveillant, qui réchauffe tout ce qu’il effleure.",
    },
    {
      id: 'sl4',
      text: "Mais ce qui bouleverse le plus chez toi, Lyddie, c’est que ta splendeur ne s’arrête jamais à l’apparence. Tu possèdes une intelligence fine, lumineuse et limpide, de celles qui comprennent les nuances avant même qu’elles ne soient prononcées. À cela s’ajoute une véritable grandeur d’âme : tu avances avec droiture, courage et dignité, restant loyale, calme et solide même dans les moments exigeants, sans jamais céder à la petitesse. Ton cœur pur et immense sait aimer, écouter et donner avec une sincérité devenue si rare en ce monde.",
    },
    {
      id: 'sl5',
      text: "La façon dont tu agis, dont tu tiens ta tête, dont tu parles est d’une douceur et d’une délicatesse impressionnantes. Je me souviens même d’un instant simple, presque banal pour le reste du monde, que je n’ai jamais oublié : le privilège de te regarder manger. Même là, tu faisais de la vie un art. Le mouvement délicat de tes lèvres, la retenue élégante de chaque geste, la douceur presque musicale avec laquelle tu mâchais et savourais, on aurait dit que tu jouais une mélodie presque parfaite, un prélude de piano invisible où chaque note tombait exactement à sa juste place.",
    },
    {
      id: 'sl6',
      text: "À vrai dire, si je devais oser une toute petite taquinerie au milieu de ce portrait presque trop parfait, ce serait ce fameux « dina si khalat ».",
    },
    {
      id: 'sl7',
      text: "Tu es une œuvre d’art vivante, Lyddie, de celles qui rappellent pourquoi la vie vaut la peine d’être admirée. Pour cette année 2027, je souhaite que chaque miroir te renvoie l’éclat exact de ta beauté, que ton esprit brillant et ton cœur généreux soient toujours honorés, et que la vie te traite avec la même majesté et la même tendresse que tu offres au simple fait d’exister.",
    },
  ],
  closingQuote:
    '« Elle est cette fleur rare dans le jardin. Elle n’a pas encore éclos, mais je vois déjà d’ici toute la splendeur de cette fleur presque parfaite. »',
  signature: 'Avec une admiration émerveillée, pour toujours, 2027.',
};

export const SKY_WISHES: SkyWish[] = [
  {
    id: 'w1',
    text: 'Une paix profonde',
    positionClass: 'top-[14%] left-[6%] md:left-[10%]',
    delay: '0s',
  },
  {
    id: 'w2',
    text: 'Des rires vrais',
    positionClass: 'top-[22%] right-[6%] md:right-[11%]',
    delay: '1.8s',
  },
  {
    id: 'w3',
    text: 'La santé & la grâce',
    positionClass: 'bottom-[24%] left-[5%] md:left-[9%]',
    delay: '3.2s',
  },
  {
    id: 'w4',
    text: 'De grandes réussites',
    positionClass: 'bottom-[18%] right-[6%] md:right-[10%]',
    delay: '4.6s',
  },
  {
    id: 'w5',
    text: 'Des cœurs loyaux',
    positionClass: 'top-[48%] left-[4%] md:left-[6%] hidden sm:block',
    delay: '2.4s',
  },
  {
    id: 'w6',
    text: 'De doux matins',
    positionClass: 'top-[46%] right-[4%] md:right-[6%] hidden sm:block',
    delay: '5.5s',
  },
];

export const LETTER_PARAGRAPHS: LetterParagraph[] = [
  {
    id: 'p1',
    dropCap: true,
    content:
      "Certaines années passent sans laisser beaucoup de traces, d'autres nous transforment silencieusement. À l'heure où 2026 s'efface doucement derrière les lumières de minuit, je ne voulais pas t'envoyer un message banal copié à la hâte. Tu mérites des mots qui prennent leur temps, des mots vrais, écrits avec le cœur pour une personne qui compte infiniment.",
    marginNote: {
      label: 'Note I',
      text: 'Écrit à l’aube de 2027, pour que tu te souviennes à quel point ta présence éclaire.',
    },
  },
  {
    id: 'p2',
    content:
      "Chère Lyddie, ce qui frappe le plus chez toi, c'est cette manière rare d'être à la fois forte et profondément humaine. Tu traverses les journées exigeantes, les imprévus et les fatigues que personne ne voit toujours, sans jamais perdre ta douceur ni ta dignité. On ne le dit pas assez souvent aux personnes solides : le monde est plus léger quand on a la chance de croiser quelqu'un comme toi.",
  },
  {
    id: 'p3',
    content:
      "Je te souhaite une année 2027 à ton image : généreuse, élégante, sincère et pleine de belles surprises. Je te souhaite des matins où tu te réveilles sans pression, des projets qui s'ouvrent devant toi plus grand que tu n'osais l'espérer, et des victoires que tu prendras enfin le temps de savourer pleinement, sans minimiser le chemin que tu as parcouru pour les mériter.",
    marginNote: {
      label: 'Note II',
      text: 'Que tes efforts silencieux deviennent enfin des réussites éclatantes.',
    },
  },
  {
    id: 'p4',
    content:
      "Je te souhaite surtout d'être entourée de personnes qui te respectent autant que tu sais aimer les autres. Des amitiés claires, sans détour, où tu n'as jamais besoin de porter de masque ni de te faire petite. Des bras rassurants quand la semaine a été longue, et des éclats de rire si francs qu'ils effacent tout ce qui pesait.",
  },
  {
    id: 'p5',
    content:
      "Si 2027 devait apporter quelques virages inattendus, parce que la vraie vie en garde toujours en réserve, n'oublie jamais ta propre valeur. Tu es une femme remarquable, intelligente, lumineuse et irremplaçable. Je suis sincèrement fier et reconnaissant de t'avoir dans ma vie, Lyddie. Que cette nouvelle année t'apporte ses plus belles merveilles.",
    marginNote: {
      label: 'Note III',
      text: 'Puisses-tu ne jamais douter de la belle lumière que tu portes en toi.',
    },
  },
];

export const ESSENCE_CARDS: EssenceCard[] = [
  {
    number: '01',
    title: 'Ta force tranquille',
    subtitle: 'Résilience & sérénité',
    body: "Tu sais garder le cap même quand tout s'accélère autour de toi. Sans bruit, sans chercher à impressionner, tu avances avec une assurance qui force le respect et rassure ceux qui t'aiment.",
    image: '/src/assets/images/essence_real_strength_1798691355421.jpg',
    imageAlt: "Terrasse baignée de soleil matinal face à l'océan, vase en céramique garni de roses blanches et de rameaux d'olivier",
    caption: 'Fig. 02 — La grâce calme des matins face à la mer.',
  },
  {
    number: '02',
    title: 'Ta lumière contagieuse',
    subtitle: 'Aura dorée & esprit d’aventure',
    body: "Il y a dans ta façon de rire, de rêver et de rayonner une énergie spectaculaire, digne d'une grande scène d'anime. Une simple discussion avec toi illumine aussitôt l'atmosphère autour de toi.",
    image: '/src/assets/images/essence_jojo_anime_1798691356660.jpg',
    imageAlt: "Illustration animée dramatique dorée inspirée d'une esthétique baroque, boussole ancienne lumineuse, ruban bordeaux et pétales scintillants",
    caption: 'Fig. 03 — Édition animée dorée · Un clin d’œil à ton univers.',
    isAnimated: true,
  },
  {
    number: '03',
    title: 'La rareté de ton cœur',
    subtitle: 'Loyauté & authenticité',
    body: "Dans une époque où tout va vite et où les promesses s'effacent parfois facilement, ta sincérité est un trésor. Quand tu tiens à quelqu'un, tu es là vraiment, et cela n'a pas de prix.",
    image: '/src/assets/images/essence_real_heart_1798691357490.jpg',
    imageAlt: 'Lettres en papier coton nouées d’un ruban bordeaux près d’un sceau en cire dorée, d’un stylo en laiton, de roses blanches et d’une bougie allumée',
    caption: 'Fig. 04 — Ce qui demeure fidèle au fil du temps.',
  },
];

export const MONTH_WISHES_2027: MonthWish[] = [
  {
    month: 'Janvier',
    season: 'Saison sèche',
    title: 'La douceur des alizés',
    message:
      "Sous la brise fraîche de janvier au Sénégal, que tes premiers jours de 2027 soient calmes, alignés et pleins de clarté. Que tu commences cette année légère, confiante et profondément entourée.",
  },
  {
    month: 'Février',
    season: '8 février · Anniversaire',
    title: 'Le mois où le monde t’a reçue',
    message:
      "Février n’est pas un mois ordinaire : sous le ciel clair et doux de la saison sèche, le 8 février célèbre ta naissance, Lyddie Takem. Un double bonheur pour bien commencer 2027. Ouvre la surprise secrète ci dessous réservée à ce jour si précieux.",
    isBirthday: true,
    birthdayDate: '8 février 2027',
  },
  {
    month: 'Mars',
    season: 'Saison sèche',
    title: "L'audace qui s'éveille",
    message:
      "Sous le soleil doré de mars, que les graines que tu as plantées patiemment commencent à germer. Ose dire oui à cette idée qui te fait battre le cœur un peu plus vite.",
  },
  {
    month: 'Avril',
    season: 'Saison sèche',
    title: 'Une santé rayonnante',
    message:
      "Je te souhaite un souffle nouveau, un corps reposé et un esprit apaisé au rythme des belles fins d’après midi dorées. Prends soin de toi avec la même bienveillance que tu offres aux autres.",
  },
  {
    month: 'Mai',
    season: 'Saison sèche',
    title: 'Des dimanches vraiment heureux',
    message:
      'Que tu trouves des parenthèses de vraie liberté : un bon repas partagé dans la téranga, le goût sucré des mangues de saison, le vent de l’océan et zéro urgence à régler.',
  },
  {
    month: 'Juin',
    season: 'Fin de saison sèche',
    title: 'La fierté du chemin parcouru',
    message:
      "À la moitié de l'année, avant l'arrivée des premières pluies, je te souhaite de regarder en arrière avec un grand sourire, fière de tout ce que tu auras bâti avec courage et grâce.",
  },
  {
    month: 'Juillet',
    season: 'Hivernage',
    title: "La bénédiction des premières pluies",
    message:
      "Comme les premières pluies de l'hivernage qui apaisent et rafraîchissent la terre du Sénégal, que juillet t'apporte un merveilleux renouveau, des voyages et de belles découvertes.",
  },
  {
    month: 'Août',
    season: 'Hivernage',
    title: "L'abondance & la sérénité",
    message:
      "Aussi généreux que les ciels d'août, que tes finances, ton temps, ta paix et tes bénédictions se multiplient avec équilibre. Profite pleinement de tout ce que tu crées.",
  },
  {
    month: 'Septembre',
    season: 'Hivernage',
    title: 'Un élan clair et déterminé',
    message:
      "Que ce mois t'ouvre des portes qui semblaient fermées hier. Ta persévérance et ton intelligence méritent des opportunités à la hauteur de ton talent.",
  },
  {
    month: 'Octobre',
    season: 'Fin d’hivernage',
    title: 'L’air purifié & les réponses douces',
    message:
      "Comme la clarté qui revient après la saison des pluies, que les doutes laissent place à des certitudes apaisantes et que tout s'aligne avec une fluidité étonnante.",
  },
  {
    month: 'Novembre',
    season: 'Saison sèche',
    title: 'La chaleur des liens vrais',
    message:
      'Quand la fraîcheur du soir revient doucement, que tes moments soient remplis de fous rires, de souvenirs précieux et de personnes loyales qui te rappellent combien tu es essentielle.',
  },
  {
    month: 'Décembre',
    season: 'Saison sèche',
    title: 'Une fin d’année inoubliable',
    message:
      "Dans la douce fraîcheur des nuits de décembre, quand viendra le moment de refermer 2027, puisses tu dire tout bas avec émotion : « Quelle belle année j'ai vécue. »",
  },
];

export const WISH_PROMPTS: string[] = [
  'Oser un projet qui me tient vraiment à cœur depuis longtemps.',
  'Voyager dans un endroit où je ne suis encore jamais allée.',
  'Prendre davantage soin de mon repos, de ma santé et de ma paix.',
];
