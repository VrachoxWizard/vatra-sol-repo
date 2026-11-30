export type Language = 'hr' | 'en';

export const ROUTES = {
  HOME: '/',
  MENU: '/jelovnik',
  ABOUT: '/o-nama',
  CONTACT: '/kontakt',
} as const;

export type DishCategory =
  | 'predjela'
  | 'tjestenina'
  | 'glavna'
  | 'salate'
  | 'deserti'
  | 'pica';

export type DietaryTag = 'vegetarian' | 'gluten-free' | 'signature' | 'spicy';

export type PortionSize = 'standard' | 'large';

export interface LocalizedText {
  hr: string;
  en: string;
}

export interface Dish {
  id: string;
  slug: string;
  category: DishCategory;
  name: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  ingredients: {
    hr: string[];
    en: string[];
  };
  price: number;
  largePrice?: number;
  image: string;
  prepTime: string;
  calories?: number;
  dietaryTags: DietaryTag[];
  featured: boolean;
  chefNote?: LocalizedText;
}

export interface CartItem {
  dish: Dish;
  quantity: number;
  portion: PortionSize;
}

export interface UserProfile {
  name: string;
  email: string;
}

export type SeatingZone = 'glavna-sala' | 'terasa' | 'chefov-stol';

export interface ReservationPayload {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  zone: SeatingZone;
  notes?: string;
}

export interface GuestReview {
  id: string;
  author: string;
  role: LocalizedText;
  rating: number;
  quote: LocalizedText;
  avatar: string;
  date: LocalizedText;
}

export interface CulinaryPillar {
  id: string;
  iconName: 'flame' | 'wheat' | 'leaf' | 'wine' | 'award' | 'sparkles';
  title: LocalizedText;
  description: LocalizedText;
  metric?: string;
}

export interface TimelineMilestone {
  year: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  highlight: LocalizedText;
}

export interface TeamMember {
  id: string;
  name: string;
  role: LocalizedText;
  bio: LocalizedText;
  specialty: LocalizedText;
  image: string;
}

export interface SourcingStat {
  id: string;
  value: string;
  label: LocalizedText;
  detail: LocalizedText;
}

export interface ShellTranslations {
  nav: {
    home: string;
    menu: string;
    about: string;
    contact: string;
    signUp: string;
    signedInAs: string;
    signOut: string;
    openCart: string;
    bookTable: string;
    languageLabel: string;
  };
  footer: {
    tagline: string;
    exploreTitle: string;
    visitTitle: string;
    hoursTitle: string;
    address: string;
    phone: string;
    email: string;
    hoursWeek: string;
    hoursWeekend: string;
    hoursSunday: string;
    bookCta: string;
    rights: string;
    craftedIn: string;
  };
  cart: {
    title: string;
    emptyTitle: string;
    emptySubtitle: string;
    browseMenu: string;
    portionStandard: string;
    portionLarge: string;
    subtotal: string;
    serviceNote: string;
    checkout: string;
    clear: string;
    remove: string;
    addedToast: string;
    orderConfirmedTitle: string;
    orderConfirmedBody: string;
    orderAnother: string;
  };
  reservation: {
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    dateLabel: string;
    timeLabel: string;
    guestsLabel: string;
    zoneLabel: string;
    zones: Record<SeatingZone, string>;
    notesLabel: string;
    notesPlaceholder: string;
    submit: string;
    confirmedTitle: string;
    confirmedBody: string;
    close: string;
  };
  auth: {
    titleSignUp: string;
    titleSignIn: string;
    subtitle: string;
    tabSignUp: string;
    tabSignIn: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    submitSignUp: string;
    submitSignIn: string;
    welcomeTitle: string;
    welcomeBody: string;
    continueBtn: string;
  };
  categories: {
    all: string;
    predjela: string;
    tjestenina: string;
    glavna: string;
    salate: string;
    deserti: string;
    pica: string;
  };
  dietary: {
    vegetarian: string;
    'gluten-free': string;
    signature: string;
    spicy: string;
  };
  common: {
    currency: string;
    reviewsLabel: string;
    addToCart: string;
    added: string;
    viewMenu: string;
    bookTable: string;
    close: string;
  };
}
