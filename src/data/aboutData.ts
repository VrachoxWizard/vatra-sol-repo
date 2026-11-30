import type {
  CulinaryPillar,
  GuestReview,
  SourcingStat,
  TeamMember,
  TimelineMilestone,
} from '../types';

function makeMonogramAvatar(initials: string, accent: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160">
    <defs>
      <radialGradient id="g" cx="35%" cy="30%" r="75%">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.95"/>
        <stop offset="100%" stop-color="#191919" stop-opacity="1"/>
      </radialGradient>
    </defs>
    <rect width="160" height="160" rx="80" fill="url(#g)"/>
    <circle cx="80" cy="80" r="76" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="2"/>
    <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="Georgia, serif" font-size="52" font-weight="600" letter-spacing="2">${initials}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const CULINARY_PILLARS: CulinaryPillar[] = [
  {
    id: 'open-fire',
    iconName: 'flame',
    metric: '420°C',
    title: {
      hr: 'Žar hrastova drva',
      en: 'White Oak Embers',
    },
    description: {
      hr: 'Naše otvoreno ognjište koristi isključivo suho drvo slavonskog hrasta i loze za čist, dubok dim koji poštuje delikatan okus ribe i odležanog mesa.',
      en: 'Our custom hearth burns seasoned Slavonian oak and aged vine cuttings, imparting clean aromatic smoke to line-caught fish and dry-aged cuts.',
    },
  },
  {
    id: 'artisan-pasta',
    iconName: 'wheat',
    metric: '06:30',
    title: {
      hr: 'Jutarnja tjestenina',
      en: 'Daily Rolled Pasta',
    },
    description: {
      hr: 'Svakog jutra u 06:30 ručno mijesimo pappardelle i raviole od kameno mljevene pšenice, zlatnih žumanjaka i svježeg bilja iz našeg vrta.',
      en: 'Every morning at 6:30 AM our pasta bench folds heritage stone-milled wheat, pasture-raised yolks, and fresh garden herbs by hand.',
    },
  },
  {
    id: 'adriatic-salt',
    iconName: 'leaf',
    metric: '100% HR',
    title: {
      hr: 'Jadranski terroir i sol',
      en: 'Adriatic Terroir & Salt',
    },
    description: {
      hr: 'Od ninskog cvijeta soli i motovunskih tartufa do kvarnerskih škampa — surađujemo izravno s 24 mala hrvatska ribara, uljara i OPG-a.',
      en: 'From hand-harvested Nin fleur de sel and Motovun truffles to Kvarner scampi, we partner directly with 24 Croatian family farms and boats.',
    },
  },
];

export const GUEST_REVIEWS: GuestReview[] = [
  {
    id: 'rev-1',
    author: 'Elena Kovačić',
    role: {
      hr: 'Gastronomska kritičarka',
      en: 'Culinary Critic',
    },
    rating: 5,
    quote: {
      hr: 'Pappardelle s crnim tartufom imaju savršenu teksturu, a odležani ribeye nosi čistu aromu vatre bez imalo težine. Zagreb je dobio restoran svjetske klase.',
      en: 'The black truffle pappardelle has unforgettable silkiness, and the dry-aged ribeye carries clean oak smoke without overpowering the beef. World-class dining in Zagreb.',
    },
    avatar: makeMonogramAvatar('EK', '#8b151b'),
    date: {
      hr: 'Studeni 2026.',
      en: 'November 2026',
    },
  },
  {
    id: 'rev-2',
    author: 'Damir Petrović',
    role: {
      hr: 'Stalni gost • Chefov stol',
      en: 'Regular • Chef’s Counter',
    },
    rating: 5,
    quote: {
      hr: 'Sjediti za Chefovim stolom i gledati preciznost s kojom se dovršava jadranski brancin poseban je ritual. Vinska karta s dalmatinskim etiketama je besprijekorna.',
      en: 'Sitting at the Chef’s Counter while wild sea bass comes off the coals is pure theatre. The sommelier’s Dalmatian pairings elevated every single course.',
    },
    avatar: makeMonogramAvatar('DP', '#4a3520'),
    date: {
      hr: 'Listopad 2026.',
      en: 'October 2026',
    },
  },
  {
    id: 'rev-3',
    author: 'Claire Bennett',
    role: {
      hr: 'Putopisna urednica, London',
      en: 'Travel Editor, London',
    },
    rating: 5,
    quote: {
      hr: 'Tamni, intimni ambijent i topla usluga čine Vatra & Sol nezaobilaznom adresom. Tart od tamne čokolade sa smokvom i cvijetom soli jedan je od najboljih deserata godine.',
      en: 'Moody architectural warmth paired with genuinely attentive hospitality. The dark chocolate and fig tart with sea salt gelato was a highlight of my trip.',
    },
    avatar: makeMonogramAvatar('CB', '#5d1c24'),
    date: {
      hr: 'Rujan 2026.',
      en: 'September 2026',
    },
  },
  {
    id: 'rev-4',
    author: 'Ivan Jurković',
    role: {
      hr: 'Ljubitelj vina i gastronomije',
      en: 'Wine Collector',
    },
    rating: 5,
    quote: {
      hr: 'Od dimljenog Negronija za dobrodošlicu do zadnjeg zalogaja raviola s pestom, sve odiše mjerom, karakterom i poštovanjem prema domaćem sastojku.',
      en: 'From the smoked rosemary Negroni welcome to the final bite of basil pesto ravioli, every detail balances bold fire with quiet restraint.',
    },
    avatar: makeMonogramAvatar('IJ', '#31363f'),
    date: {
      hr: 'Studeni 2026.',
      en: 'November 2026',
    },
  },
];

export const HERITAGE_TIMELINE: TimelineMilestone[] = [
  {
    year: '2018',
    title: {
      hr: 'Prva iskra u Istri',
      en: 'The First Spark in Istria',
    },
    subtitle: {
      hr: 'Istraživanje starih recepata i ognjišta',
      en: 'Foraging, hearth trials & local growers',
    },
    description: {
      hr: 'Chef Marko Babić proveo je godinu dana putujući od Motovuna do Pelješca, učeći tradicionalne tehnike sušenja, soljenja i kuhanja na otvorenom plamenu uz lokalne obitelji.',
      en: 'Chef Marko Babić spent a year traveling from Motovun to Pelješac, documenting heritage wood-fire methods, salt curing, and heirloom grain milling alongside family producers.',
    },
    highlight: {
      hr: '18 partnerskih OPG-ova od prvog dana',
      en: '18 founding artisan farm partnerships',
    },
  },
  {
    year: '2020',
    title: {
      hr: 'Otvaranje u Ulici Nikole Tesle',
      en: 'Opening on Nikole Tesle Street',
    },
    subtitle: {
      hr: 'Intimna sala s 36 mjesta u srcu Zagreba',
      en: 'An intimate 36-seat hearth room in Zagreb',
    },
    description: {
      hr: 'Usred zagrebačkog Donjeg Grada otvaramo Vatra & Sol — restoran zamišljen oko ručno zidanog ognjišta, mramornih ploha i otvorene radionice tjestenine.',
      en: 'In Zagreb’s Lower Town we opened Vatra & Sol around a custom-built brick hearth, matte basalt counters, and a glass-fronted fresh pasta studio.',
    },
    highlight: {
      hr: 'Prvi jelovnik s 10 autorskih jela',
      en: 'Inaugural 10-dish seasonal tasting menu',
    },
  },
  {
    year: '2023',
    title: {
      hr: 'Vlastita komora za suho zrenje',
      en: 'In-House Dry-Aging Cellar',
    },
    subtitle: {
      hr: 'Precizna kontrola zrenja i vinski podrum',
      en: 'Salt-wall aging & expanded Croatian cellar',
    },
    description: {
      hr: 'Uvodimo himalajsku solnu komoru za 45-dnevno zrenje mesa te proširujemo podrum na više od 220 etiketa prirodnih i klasičnih vina iz Hrvatske i Europe.',
      en: 'We built our Himalayan salt-brick aging room for 45-day cuts and expanded our subterranean cellar past 220 labels focused on indigenous Croatian varietals.',
    },
    highlight: {
      hr: '220+ vinskih etiketa u podrumu',
      en: '220+ curated cellar selections',
    },
  },
  {
    year: '2026',
    title: {
      hr: 'Novo poglavlje: Chefov stol i terasa',
      en: 'Chef’s Counter & Garden Terrace',
    },
    subtitle: {
      hr: 'Šest sljedova uz izravni kontakt s vatrom',
      en: 'Six-course fire counter & year-round terrace',
    },
    description: {
      hr: 'Predstavljamo intimni Chefov stol za šest gostiju i zimsku vrtnu terasu s vlastitim začinskim gredicama, spajajući dostojanstvo fine dininga i toplinu doma.',
      en: 'We unveiled our intimate 6-seat Chef’s Counter and all-season herb terrace, bridging the precision of fine dining with the warmth of shared hospitality.',
    },
    highlight: {
      hr: 'Ocjena 4.9/5 prema više od 380 recenzija',
      en: '4.9/5 rating across 380+ guest reviews',
    },
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'marko-babic',
    name: 'Marko Babić',
    role: {
      hr: 'Glavni chef i suvlasnik',
      en: 'Executive Chef & Co-Founder',
    },
    bio: {
      hr: 'Nakon iskustva u kuhinjama Beča i Kopenhagena, Marko se vratio u Zagreb kako bi hrvatskim namirnicama dao suvremeni izraz kroz disciplinu otvorene vatre.',
      en: 'Following stints in Vienna and Copenhagen, Marko returned to Zagreb to channel Nordic-trained precision into open-fire Croatian gastronomy.',
    },
    specialty: {
      hr: 'Suho zrenje mesa i umaci na bazi žara',
      en: 'Dry-aging & live-ember reductions',
    },
    image: makeMonogramAvatar('MB', '#9e131b'),
  },
  {
    id: 'lucija-maric',
    name: 'Lucija Marić',
    role: {
      hr: 'Voditeljica radionice tjestenine i slastica',
      en: 'Head of Pasta & Pastry',
    },
    bio: {
      hr: 'Majstorica ručne tjestenine školovana u Bologni, zadužena za svilenkaste pappardelle, raviole i deserte koji spajaju tamnu čokoladu s morskom soli.',
      en: 'Trained in Bologna’s traditional sfoglia craft, Lucija leads our morning pasta bench and composes desserts balancing dark cacao with Adriatic salt.',
    },
    specialty: {
      hr: 'Ručno valjani pappardelle i ganache tartovi',
      en: 'Hand-rolled sfoglia & Valrhona tarts',
    },
    image: makeMonogramAvatar('LM', '#5c241c'),
  },
  {
    id: 'petar-novak',
    name: 'Petar Novak',
    role: {
      hr: 'Glavni sommelier i voditelj sale',
      en: 'Head Sommelier & Maître d’',
    },
    bio: {
      hr: 'Poznavatelj autohtonih hrvatskih sorti od Plešivice do Pelješca, kreator vinske karte s fokusom na biodinamičke i obiteljske vinarije.',
      en: 'A champion of indigenous Croatian grapes from Plešivica to Pelješac, curating rare vintages and small-production biodynamic cellars.',
    },
    specialty: {
      hr: 'Jantarne Malvazije i stari Dingač',
      en: 'Amphora Malvazija & aged Plavac Mali',
    },
    image: makeMonogramAvatar('PN', '#2c3038'),
  },
];

export const SOURCING_STATS: SourcingStat[] = [
  {
    id: 'stat-farms',
    value: '24',
    label: {
      hr: 'Lokalna OPG-a i ribara',
      en: 'Local Farms & Boats',
    },
    detail: {
      hr: 'Izravna dnevna dostava bez posrednika',
      en: 'Direct daily harvest without intermediaries',
    },
  },
  {
    id: 'stat-aging',
    value: '45',
    label: {
      hr: 'Dana suhog zrenja',
      en: 'Days Dry-Aged',
    },
    detail: {
      hr: 'U vlastitoj komori obloženoj himalajskom soli',
      en: 'In our temperature-controlled salt chamber',
    },
  },
  {
    id: 'stat-wines',
    value: '220+',
    label: {
      hr: 'Vinskih etiketa',
      en: 'Cellar Labels',
    },
    detail: {
      hr: 'Naglasak na hrvatske autohtone sorte',
      en: 'Focused on indigenous Croatian varietals',
    },
  },
  {
    id: 'stat-rating',
    value: '4.9★',
    label: {
      hr: 'Ocjena gostiju',
      en: 'Guest Rating',
    },
    detail: {
      hr: 'Temeljeno na više od 380 potvrđenih osvrta',
      en: 'Across 380+ verified dining reviews',
    },
  },
];
