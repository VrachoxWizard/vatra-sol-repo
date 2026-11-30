import type { Language, ShellTranslations } from '../types';

export interface AppTranslations extends ShellTranslations {
  home: {
    heroHeadlineLine1: string;
    heroHeadlineLine2: string;
    heroHeadlineLine3: string;
    heroHeadlineFull: string;
    heroSubtitle: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    reviewsBadgeCount: string;
    reviewsRatingText: string;
    featuredEyebrow: string;
    featuredTitle: string;
    featuredSubtitle: string;
    featuredViewAll: string;
    prevSlideLabel: string;
    nextSlideLabel: string;
    pillarsEyebrow: string;
    pillarsTitle: string;
    pillarsSubtitle: string;
    spotlightEyebrow: string;
    spotlightTitle: string;
    spotlightDescription: string;
    spotlightCourseLabel: string;
    spotlightPrice: string;
    spotlightHighlights: string[];
    spotlightCtaMenu: string;
    spotlightCtaBook: string;
    reviewsEyebrow: string;
    reviewsTitle: string;
    reviewsSubtitle: string;
  };
  menu: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    dietaryFilterLabel: string;
    clearFilters: string;
    showingCount: string;
    emptyTitle: string;
    emptySubtitle: string;
    spotlightBadge: string;
    spotlightTitle: string;
    spotlightCta: string;
    inspectDish: string;
    prepTimeLabel: string;
    caloriesLabel: string;
    ingredientsLabel: string;
    chefNoteLabel: string;
    portionLabel: string;
    standardPortion: string;
    largePortion: string;
    quantityLabel: string;
    addToOrder: string;
  };
  about: {
    eyebrow: string;
    title: string;
    subtitle: string;
    storyEyebrow: string;
    storyTitle: string;
    storyParagraphs: string[];
    statBadgeValue: string;
    statBadgeLabel: string;
    pillarsEyebrow: string;
    pillarsTitle: string;
    pillarsSubtitle: string;
    timelineEyebrow: string;
    timelineTitle: string;
    timelineHint: string;
    teamEyebrow: string;
    teamTitle: string;
    teamSubtitle: string;
    specialtyLabel: string;
    sourcingEyebrow: string;
    sourcingTitle: string;
    ctaTitle: string;
    ctaSubtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    reservationCardTitle: string;
    reservationCardSubtitle: string;
    timeSlotLabel: string;
    guestsSuffixSingle: string;
    guestsSuffixPlural: string;
    reservationSuccessNote: string;
    newReservationBtn: string;
    inquiryTitle: string;
    inquirySubtitle: string;
    inquiryNameLabel: string;
    inquiryNamePlaceholder: string;
    inquiryEmailLabel: string;
    inquiryEmailPlaceholder: string;
    inquirySubjectLabel: string;
    inquirySubjectPlaceholder: string;
    inquiryMessageLabel: string;
    inquiryMessagePlaceholder: string;
    inquirySubmit: string;
    inquirySentTitle: string;
    inquirySentBody: string;
    inquirySendAnother: string;
    infoTitle: string;
    addressLabel: string;
    phoneLabel: string;
    emailLabel: string;
    hoursLabel: string;
    mapBadge: string;
    mapTitle: string;
    mapSubtitle: string;
    mapLandmarks: string[];
    mapDirectionsCta: string;
  };
}

export const translations: Record<Language, AppTranslations> = {
  hr: {
    nav: {
      home: 'Početna',
      menu: 'Jelovnik',
      about: 'O nama',
      contact: 'Kontakt',
      signUp: 'Prijava',
      signedInAs: 'Prijavljeni kao',
      signOut: 'Odjava',
      openCart: 'Otvori košaricu',
      bookTable: 'Rezerviraj stol',
      languageLabel: 'Jezik',
    },
    footer: {
      tagline:
        'Suvremena hrvatska kuhinja nadahnuta otvorenom vatrom, jadranskim cvijetom soli i sezonskim plodovima domaćih OPG-ova.',
      exploreTitle: 'Istražite',
      visitTitle: 'Posjetite nas',
      hoursTitle: 'Radno vrijeme',
      address: 'Ulica Nikole Tesle 14, 10000 Zagreb',
      phone: '+385 1 4820 910',
      email: 'rezervacije@vatraisol.hr',
      hoursWeek: 'Uto – Čet: 17:00 – 23:30',
      hoursWeekend: 'Pet – Sub: 12:30 – 00:30',
      hoursSunday: 'Nedjelja: 12:30 – 22:00 (Pon zatvoreno)',
      bookCta: 'Rezerviraj stol',
      rights: '© 2026 Vatra & Sol. Sva prava pridržana.',
      craftedIn: 'Oblikovano s poštovanjem prema vatri i soli u Zagrebu',
    },
    cart: {
      title: 'Vaša narudžba',
      emptyTitle: 'Košarica je trenutno prazna',
      emptySubtitle:
        'Odaberite jela iz našeg sezonskog jelovnika i doživite Vatra & Sol u udobnosti vlastitog doma.',
      browseMenu: 'Pogledaj jelovnik',
      portionStandard: 'Standardna porcija',
      portionLarge: 'Chefova porcija',
      subtotal: 'Ukupno',
      serviceNote: 'Uključuje PDV i održivu termo-ambalažu.',
      checkout: 'Potvrdi narudžbu',
      clear: 'Isprazni',
      remove: 'Ukloni',
      addedToast: 'Dodano u košaricu',
      orderConfirmedTitle: 'Narudžba je zaprimljena!',
      orderConfirmedBody:
        'Naša kuhinja već priprema vaša jela na otvorenoj vatri. Predviđeno vrijeme preuzimanja ili dostave: 25–35 minuta.',
      orderAnother: 'Naruči ponovno',
    },
    reservation: {
      title: 'Rezerviraj stol',
      subtitle:
        'Osigurajte svoje mjesto uz otvoreno ognjište i pomno biranu kartu hrvatskih i svjetskih vina.',
      nameLabel: 'Ime i prezime',
      namePlaceholder: 'Ana Kovačević',
      emailLabel: 'E-pošta',
      emailPlaceholder: 'ana.kovacevic@primjer.hr',
      phoneLabel: 'Broj telefona',
      phonePlaceholder: '+385 91 234 5678',
      dateLabel: 'Datum',
      timeLabel: 'Vrijeme',
      guestsLabel: 'Broj gostiju',
      zoneLabel: 'Zona sjedenja',
      zones: {
        'glavna-sala': 'Glavna sala',
        terasa: 'Zimska terasa',
        'chefov-stol': 'Chefov stol',
      },
      notesLabel: 'Posebne želje ili alergije',
      notesPlaceholder: 'Proslava godišnjice, bez glutena, vinska pratnja...',
      submit: 'Potvrdi rezervaciju',
      confirmedTitle: 'Stol je rezerviran',
      confirmedBody:
        'Veselimo se vašem dolasku u Vatra & Sol. Detalje rezervacije poslali smo na vašu e-poštu.',
      close: 'Zatvori',
    },
    auth: {
      titleSignUp: 'Pridružite se klubu',
      titleSignIn: 'Dobrodošli natrag',
      subtitle:
        'Ostvarite prioritetne rezervacije za Chefov stol, pozivnice na vinske večeri i brže naručivanje.',
      tabSignUp: 'Registracija',
      tabSignIn: 'Prijava',
      nameLabel: 'Ime i prezime',
      namePlaceholder: 'Luka Horvat',
      emailLabel: 'E-pošta',
      emailPlaceholder: 'luka.horvat@primjer.hr',
      passwordLabel: 'Lozinka',
      passwordPlaceholder: '••••••••',
      submitSignUp: 'Kreiraj račun',
      submitSignIn: 'Prijavi se',
      welcomeTitle: 'Dobrodošli u Vatra & Sol',
      welcomeBody:
        'Vaš članski profil je aktivan. Prioritetne rezervacije i spremljene adrese sada su vam dostupni.',
      continueBtn: 'Nastavi',
    },
    categories: {
      all: 'Sve',
      predjela: 'Predjela',
      tjestenina: 'Tjestenina',
      glavna: 'Glavna jela',
      salate: 'Salate',
      deserti: 'Deserti',
      pica: 'Pića',
    },
    dietary: {
      vegetarian: 'Vegetarijansko',
      'gluten-free': 'Bez glutena',
      signature: 'Chefova preporuka',
      spicy: 'Pikantno',
    },
    common: {
      currency: '€',
      reviewsLabel: 'Recenzije',
      addToCart: 'Dodaj u košaricu',
      added: 'Dodano',
      viewMenu: 'Pogledaj jelovnik',
      bookTable: 'Rezerviraj stol',
      close: 'Zatvori',
    },
    home: {
      heroHeadlineLine1: 'Nije to samo',
      heroHeadlineLine2: 'Hrana, To je',
      heroHeadlineLine3: 'Doživljaj.',
      heroHeadlineFull: 'Nije to samo Hrana, To je Doživljaj.',
      heroSubtitle:
        'Autorski susret žara hrastova drva, ručno rađene tjestenine i jadranskog cvijeta soli u srcu Zagreba.',
      heroPrimaryCta: 'Pogledaj jelovnik',
      heroSecondaryCta: 'Rezerviraj stol',
      reviewsBadgeCount: '45+',
      reviewsRatingText: '4.9 od 5 • 380+ gostiju',
      featuredEyebrow: 'Izdvojeno iz kuhinje',
      featuredTitle: 'Preporuke današnjeg jelovnika',
      featuredSubtitle:
        'Pomno izbalansirani tanjuri koji spajaju tehniku otvorene vatre i najfinije sezonske namirnice.',
      featuredViewAll: 'Cijeli jelovnik',
      prevSlideLabel: 'Prethodna jela',
      nextSlideLabel: 'Sljedeća jela',
      pillarsEyebrow: 'Filozofija okusa',
      pillarsTitle: 'Tri stupa naše kuhinje',
      pillarsSubtitle:
        'Svaki tanjur počinje poštovanjem prema izvornoj namirnici, strpljivim zrenjem i preciznim dodirom žara.',
      spotlightEyebrow: 'Chefov degustacijski izbor',
      spotlightTitle: 'Večera u 6 sljedova uz otvoreno ognjište',
      spotlightDescription:
        'Doživite sezonski slijed kreacija chefa Marka Babića — od ručno kosanog tartara i kvarnerskih škampa do 45 dana odležanog ribeyea pečenog na granama vinove loze.',
      spotlightCourseLabel: 'Degustacijski meni • Po osobi',
      spotlightPrice: '98.00 €',
      spotlightHighlights: [
        'Pozdrav iz kuhinje uz pjenušac s Plešivice',
        'Ručno valjani pappardelle s crnim istarskim tartufom',
        'Odležani rez ili divlji jadranski brancin s gradela',
        'Opcija sparivanja vrhunskih hrvatskih vina (+48 €)',
      ],
      spotlightCtaMenu: 'Istraži jelovnik',
      spotlightCtaBook: 'Rezerviraj Chefov stol',
      reviewsEyebrow: 'Glasovi naših gostiju',
      reviewsTitle: 'Zašto nam se gosti vraćaju',
      reviewsSubtitle:
        'Iskustva ljubitelja gastronomije koji su s nama podijelili večeri uz vatru, vino i razgovor.',
    },
    menu: {
      eyebrow: 'Sezonski jelovnik • Jesen / Zima',
      title: 'Okusi oblikovani vatrom i solju',
      subtitle:
        'Od ručno rađene tjestenine do odležanih rezova i svježeg ulova iz Jadrana — svako jelo pripremamo po narudžbi.',
      searchPlaceholder: 'Pretraži jela ili sastojke (npr. tartuf, brancin, pesto)...',
      dietaryFilterLabel: 'Prehrambene preferencije',
      clearFilters: 'Poništi filtre',
      showingCount: 'Prikazano jela',
      emptyTitle: 'Nema jela prema odabranim kriterijima',
      emptySubtitle:
        'Pokušajte ukloniti dio filtara ili pretražiti drugi sastojak.',
      spotlightBadge: 'Chefova preporuka tjedna',
      spotlightTitle: '45 dana suho odležani Black Angus Ribeye',
      spotlightCta: 'Detalji i narudžba',
      inspectDish: 'Detalji jela',
      prepTimeLabel: 'Vrijeme pripreme',
      caloriesLabel: 'Energetska vrijednost',
      ingredientsLabel: 'Ključni sastojci',
      chefNoteLabel: 'Bilješka chefa',
      portionLabel: 'Odabir porcije',
      standardPortion: 'Standardna',
      largePortion: 'Chefova (+35%)',
      quantityLabel: 'Količina',
      addToOrder: 'Dodaj u narudžbu',
    },
    about: {
      eyebrow: 'Naša priča',
      title: 'Gdje se susreću kontinentalni žar i dah Jadrana',
      subtitle:
        'Vatra & Sol rođena je iz želje da tradicionalne hrvatske namirnice dobiju suvremeni, intimni i beskompromisno precizan okvir.',
      storyEyebrow: 'Od prvog plamena do danas',
      storyTitle: 'Kuhinja bez prečaca, vođena sezonom',
      storyParagraphs: [
        'Kada smo otvorili vrata u Ulici Nikole Tesle, cilj nam je bio stvoriti prostor u kojem tamni ambijent, prigušeno svjetlo i otvoreno ognjište stavljaju fokus isključivo na tanjur i društvo za stolom.',
        'Naša tjestenina mijesi se svakog jutra od brašna slavonske pšenice i domaćih jaja, dok riba stiže izravno s jutarnjih koča u zadarskom i kvarnerskom akvatoriju. Sol beremo iz ninskih solana, a meso odležavamo u vlastitim komorama do savršene mekoće.',
      ],
      statBadgeValue: '100%',
      statBadgeLabel: 'Domaći OPG dobavljači i ručna izrada',
      pillarsEyebrow: 'Načela rada',
      pillarsTitle: 'Kulinarska filozofija',
      pillarsSubtitle: 'Tri vrijednosti koje definiraju svaki slijed u našoj kuhinji.',
      timelineEyebrow: 'Naš put',
      timelineTitle: 'Prekretnice koje su nas oblikovale',
      timelineHint: 'Odaberite godinu za detalje poglavlja',
      teamEyebrow: 'Ljudi iza okusa',
      teamTitle: 'Upoznajte naš autorski tim',
      teamSubtitle:
        'Strastveni chefovi, sommelieri i majstori tjestenine koji svake večeri stvaraju doživljaj za pamćenje.',
      specialtyLabel: 'Specijalnost',
      sourcingEyebrow: 'Podrijetlo i kvaliteta',
      sourcingTitle: 'Brojke koje jamče svježinu',
      ctaTitle: 'Spremni za večer uz vatru i vino?',
      ctaSubtitle:
        'Rezervirajte svoj stol u glavnoj sali ili na Chefovom stolu te prepustite večer našem timu.',
      ctaPrimary: 'Rezerviraj stol',
      ctaSecondary: 'Pogledaj jelovnik',
    },
    contact: {
      eyebrow: 'Rezervacije i kontakt',
      title: 'Rezervirajte svoje mjesto za stolom',
      subtitle:
        'Bilo da planirate intimnu večeru za dvoje, poslovni ručak ili privatno vinsko kušanje, rado ćemo vas ugostiti.',
      reservationCardTitle: 'Online rezervacija stola',
      reservationCardSubtitle:
        'Odaberite datum, željeni termin i zonu sjedenja — potvrda stiže trenutačno.',
      timeSlotLabel: 'Dostupni termini',
      guestsSuffixSingle: 'gost',
      guestsSuffixPlural: 'gostiju',
      reservationSuccessNote:
        'Vaša rezervacija je zabilježena. Za izmjene nas kontaktirajte telefonom najmanje 3 sata prije dolaska.',
      newReservationBtn: 'Nova rezervacija',
      inquiryTitle: 'Pošaljite nam upit',
      inquirySubtitle:
        'Planirate privatnu proslavu, degustaciju za veću grupu ili imate pitanje o alergenima? Pišite nam izravno.',
      inquiryNameLabel: 'Ime i prezime',
      inquiryNamePlaceholder: 'Ivana Kovač',
      inquiryEmailLabel: 'E-pošta',
      inquiryEmailPlaceholder: 'ivana@primjer.hr',
      inquirySubjectLabel: 'Predmet upita',
      inquirySubjectPlaceholder: 'Privatna večera / Vinska degustacija',
      inquiryMessageLabel: 'Poruka',
      inquiryMessagePlaceholder: 'Napišite željene datume, broj osoba i ostale detalje...',
      inquirySubmit: 'Pošalji poruku',
      inquirySentTitle: 'Poruka je uspješno poslana',
      inquirySentBody:
        'Hvala na javljanju. Naš voditelj sale odgovorit će vam unutar nekoliko sati.',
      inquirySendAnother: 'Pošalji novu poruku',
      infoTitle: 'Lokacija i informacije',
      addressLabel: 'Adresa',
      phoneLabel: 'Telefon',
      emailLabel: 'E-pošta',
      hoursLabel: 'Radno vrijeme',
      mapBadge: 'Donji Grad • Zagreb',
      mapTitle: 'Ulica Nikole Tesle 14',
      mapSubtitle: 'Dvije minute hoda od Cvjetnog trga i Zrinjevca.',
      mapLandmarks: ['Cvjetni trg • 2 min', 'Park Zrinjevac • 3 min', 'Garaža Cvjetni • 150 m'],
      mapDirectionsCta: 'Otvori u Google Kartama',
    },
  },
  en: {
    nav: {
      home: 'Home',
      menu: 'Menu',
      about: 'About Us',
      contact: 'Contact',
      signUp: 'Sign Up',
      signedInAs: 'Signed in as',
      signOut: 'Sign Out',
      openCart: 'Open bag',
      bookTable: 'Book A Table',
      languageLabel: 'Language',
    },
    footer: {
      tagline:
        'Contemporary Croatian gastronomy inspired by live oak fire, Adriatic fleur de sel, and small-farm seasonal harvests.',
      exploreTitle: 'Explore',
      visitTitle: 'Visit Us',
      hoursTitle: 'Opening Hours',
      address: 'Nikole Tesle 14, 10000 Zagreb, Croatia',
      phone: '+385 1 4820 910',
      email: 'reservations@vatraisol.hr',
      hoursWeek: 'Tue – Thu: 5:00 PM – 11:30 PM',
      hoursWeekend: 'Fri – Sat: 12:30 PM – 12:30 AM',
      hoursSunday: 'Sunday: 12:30 PM – 10:00 PM (Mon closed)',
      bookCta: 'Book A Table',
      rights: '© 2026 Vatra & Sol. All rights reserved.',
      craftedIn: 'Crafted with fire and sea salt in the heart of Zagreb',
    },
    cart: {
      title: 'Your Order',
      emptyTitle: 'Your bag is currently empty',
      emptySubtitle:
        'Explore our seasonal menu and bring the Vatra & Sol dining experience straight to your table.',
      browseMenu: 'View Menu',
      portionStandard: 'Standard portion',
      portionLarge: "Chef's portion",
      subtotal: 'Subtotal',
      serviceNote: 'Includes VAT and sustainable thermal packaging.',
      checkout: 'Place Order',
      clear: 'Clear',
      remove: 'Remove',
      addedToast: 'Added to bag',
      orderConfirmedTitle: 'Order Confirmed!',
      orderConfirmedBody:
        'Our kitchen has fired up your dishes. Estimated pickup or courier readiness: 25–35 minutes.',
      orderAnother: 'Order More',
    },
    reservation: {
      title: 'Book A Table',
      subtitle:
        'Reserve your evening beside the open hearth and our curated Croatian & European wine cellar.',
      nameLabel: 'Full Name',
      namePlaceholder: 'Ana Kovačević',
      emailLabel: 'Email Address',
      emailPlaceholder: 'ana@example.com',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '+385 91 234 5678',
      dateLabel: 'Date',
      timeLabel: 'Time',
      guestsLabel: 'Guests',
      zoneLabel: 'Seating Zone',
      zones: {
        'glavna-sala': 'Main Dining Room',
        terasa: 'Garden Terrace',
        'chefov-stol': "Chef's Counter",
      },
      notesLabel: 'Special Requests & Allergies',
      notesPlaceholder: 'Anniversary celebration, gluten-free, wine pairing...',
      submit: 'Confirm Reservation',
      confirmedTitle: 'Table Reserved',
      confirmedBody:
        'We look forward to welcoming you at Vatra & Sol. Your reservation summary has been sent to your email.',
      close: 'Close',
    },
    auth: {
      titleSignUp: 'Join the Table',
      titleSignIn: 'Welcome Back',
      subtitle:
        'Unlock priority access to the Chef’s Counter, private wine dinners, and effortless ordering.',
      tabSignUp: 'Sign Up',
      tabSignIn: 'Sign In',
      nameLabel: 'Full Name',
      namePlaceholder: 'Luka Horvat',
      emailLabel: 'Email Address',
      emailPlaceholder: 'luka@example.com',
      passwordLabel: 'Password',
      passwordPlaceholder: '••••••••',
      submitSignUp: 'Create Account',
      submitSignIn: 'Sign In',
      welcomeTitle: 'Welcome to Vatra & Sol',
      welcomeBody:
        'Your membership profile is active. Priority table bookings and saved checkout details are now ready.',
      continueBtn: 'Continue',
    },
    categories: {
      all: 'All',
      predjela: 'Starters',
      tjestenina: 'Pasta',
      glavna: 'Mains',
      salate: 'Salads',
      deserti: 'Desserts',
      pica: 'Drinks',
    },
    dietary: {
      vegetarian: 'Vegetarian',
      'gluten-free': 'Gluten-Free',
      signature: "Chef's Signature",
      spicy: 'Spicy',
    },
    common: {
      currency: '€',
      reviewsLabel: 'Reviews',
      addToCart: 'Add to Bag',
      added: 'Added',
      viewMenu: 'View Menu',
      bookTable: 'Book A Table',
      close: 'Close',
    },
    home: {
      heroHeadlineLine1: "It's not just",
      heroHeadlineLine2: "Food, It's an",
      heroHeadlineLine3: 'Experience.',
      heroHeadlineFull: "It's not just Food, It's an Experience.",
      heroSubtitle:
        'An editorial union of oak-wood embers, hand-rolled pasta, and Adriatic fleur de sel in downtown Zagreb.',
      heroPrimaryCta: 'View Menu',
      heroSecondaryCta: 'Book A Table',
      reviewsBadgeCount: '45+',
      reviewsRatingText: '4.9 out of 5 • 380+ diners',
      featuredEyebrow: 'From the Hearth',
      featuredTitle: "Tonight's Featured Plates",
      featuredSubtitle:
        'Balanced plates crafted over live fire using seasonal Adriatic seafood, heritage grains, and aged cuts.',
      featuredViewAll: 'Full Menu',
      prevSlideLabel: 'Previous dishes',
      nextSlideLabel: 'Next dishes',
      pillarsEyebrow: 'Culinary Ethos',
      pillarsTitle: 'Three Pillars of Our Kitchen',
      pillarsSubtitle:
        'Every course begins with provenance, patient aging, and the unmistakable kiss of wood smoke.',
      spotlightEyebrow: "Chef's Tasting Menu",
      spotlightTitle: 'Six-Course Fire & Salt Experience',
      spotlightDescription:
        'Follow Chef Marko Babić through an intimate six-act seasonal tasting — from hand-cut beef tartare and Kvarner scampi to 45-day dry-aged ribeye seared over vine cuttings.',
      spotlightCourseLabel: 'Tasting Menu • Per Guest',
      spotlightPrice: '98.00 €',
      spotlightHighlights: [
        'Welcome pour of Plešivica traditional-method sparkling wine',
        'Hand-cut pappardelle tossed with Istrian black truffle',
        'Dry-aged ribeye or wild Adriatic sea bass over white embers',
        'Curated Croatian & European wine pairing option (+48 €)',
      ],
      spotlightCtaMenu: 'Explore Menu',
      spotlightCtaBook: "Reserve Chef's Counter",
      reviewsEyebrow: 'Guest Voices',
      reviewsTitle: 'Memorable Evenings Shared',
      reviewsSubtitle:
        'Notes from food lovers, critics, and regulars who gathered around our tables.',
    },
    menu: {
      eyebrow: 'Seasonal Menu • Autumn / Winter',
      title: 'Flavors Shaped by Fire & Salt',
      subtitle:
        'From morning-rolled pastas to dry-aged cuts and line-caught Adriatic fish — every dish is cooked to order.',
      searchPlaceholder: 'Search dishes or ingredients (e.g. truffle, sea bass, pesto)...',
      dietaryFilterLabel: 'Dietary Preferences',
      clearFilters: 'Reset Filters',
      showingCount: 'Dishes shown',
      emptyTitle: 'No dishes match your current filters',
      emptySubtitle:
        'Try clearing one of the dietary tags or searching for another ingredient.',
      spotlightBadge: "Chef's Spotlight",
      spotlightTitle: '45-Day Dry-Aged Black Angus Ribeye',
      spotlightCta: 'Inspect & Order',
      inspectDish: 'Dish Details',
      prepTimeLabel: 'Prep Time',
      caloriesLabel: 'Energy',
      ingredientsLabel: 'Key Ingredients',
      chefNoteLabel: "Chef's Note",
      portionLabel: 'Portion Size',
      standardPortion: 'Standard',
      largePortion: "Chef's (+35%)",
      quantityLabel: 'Quantity',
      addToOrder: 'Add to Order',
    },
    about: {
      eyebrow: 'Our Story',
      title: 'Where Continental Embers Meet the Adriatic Breeze',
      subtitle:
        'Vatra & Sol was founded to frame classic Croatian ingredients in an intimate, moody, and uncompromisingly precise dining room.',
      storyEyebrow: 'From First Spark to Today',
      storyTitle: 'A Kitchen Without Shortcuts',
      storyParagraphs: [
        'When we opened our doors on Nikole Tesle Street, our vision was clear: let dim architectural lighting, matte charcoal textures, and an open wood-fired hearth place full attention on the plate and the company around it.',
        'Our pasta is rolled every morning from Slavonian heritage wheat and pasture-raised eggs, while wild seafood arrives daily from morning boats across Zadar and Kvarner. We finish dishes with hand-harvested Nin fleur de sel and age prime cuts in-house.',
      ],
      statBadgeValue: '100%',
      statBadgeLabel: 'Local Artisan Farms & Daily Scratch Craft',
      pillarsEyebrow: 'Core Principles',
      pillarsTitle: 'Culinary Philosophy',
      pillarsSubtitle: 'Three convictions that guide every dish leaving the pass.',
      timelineEyebrow: 'Heritage Timeline',
      timelineTitle: 'Milestones That Shaped Us',
      timelineHint: 'Select a year to explore each chapter',
      teamEyebrow: 'The Makers',
      teamTitle: 'Meet Our Culinary & Wine Team',
      teamSubtitle:
        'Dedicated chefs, sommeliers, and pasta artisans bringing warmth and precision to every evening.',
      specialtyLabel: 'Signature Craft',
      sourcingEyebrow: 'Provenance & Numbers',
      sourcingTitle: 'Craft Measured in Detail',
      ctaTitle: 'Ready for an Evening Around the Hearth?',
      ctaSubtitle:
        'Book your table in the main room or at the Chef’s Counter and let our team host your night.',
      ctaPrimary: 'Book A Table',
      ctaSecondary: 'Explore Menu',
    },
    contact: {
      eyebrow: 'Reservations & Inquiries',
      title: 'Reserve Your Place at the Table',
      subtitle:
        'Whether planning an intimate dinner for two, an executive lunch, or a private cellar tasting, we look forward to hosting you.',
      reservationCardTitle: 'Instant Table Reservation',
      reservationCardSubtitle:
        'Choose your preferred date, seating time, and dining zone — confirmation is immediate.',
      timeSlotLabel: 'Available Seatings',
      guestsSuffixSingle: 'guest',
      guestsSuffixPlural: 'guests',
      reservationSuccessNote:
        'Your table is confirmed. Please call us at least 3 hours ahead for any schedule changes.',
      newReservationBtn: 'Book Another Table',
      inquiryTitle: 'Send a Direct Inquiry',
      inquirySubtitle:
        'Planning a private dining event, group tasting menu, or dietary accommodation? Write to us directly.',
      inquiryNameLabel: 'Full Name',
      inquiryNamePlaceholder: 'Ivana Kovač',
      inquiryEmailLabel: 'Email Address',
      inquiryEmailPlaceholder: 'ivana@example.com',
      inquirySubjectLabel: 'Subject',
      inquirySubjectPlaceholder: 'Private Dinner / Wine Tasting',
      inquiryMessageLabel: 'Message',
      inquiryMessagePlaceholder: 'Share your preferred dates, party size, and any special notes...',
      inquirySubmit: 'Send Message',
      inquirySentTitle: 'Message Received',
      inquirySentBody:
        'Thank you for reaching out. Our maître d’ will reply within a few hours.',
      inquirySendAnother: 'Send Another Inquiry',
      infoTitle: 'Location & Hours',
      addressLabel: 'Address',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      hoursLabel: 'Hours',
      mapBadge: 'Lower Town • Zagreb',
      mapTitle: 'Nikole Tesle Street 14',
      mapSubtitle: 'Two minutes on foot from Cvjetni Square and Zrinjevac Park.',
      mapLandmarks: ['Cvjetni Square • 2 min', 'Zrinjevac Park • 3 min', 'Cvjetni Garage • 150 m'],
      mapDirectionsCta: 'Open in Google Maps',
    },
  },
};
