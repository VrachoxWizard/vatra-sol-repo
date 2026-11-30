import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type {
  CartItem,
  Dish,
  Language,
  LocalizedText,
  PortionSize,
  ReservationPayload,
  UserProfile,
} from '../types';

const LANG_STORAGE_KEY = 'vatra-sol-lang';
const CART_STORAGE_KEY = 'vatra-sol-cart';
const USER_STORAGE_KEY = 'vatra-sol-user';

export interface AppContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (localized: LocalizedText) => string;

  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  addToCart: (dish: Dish, quantity?: number, portion?: PortionSize) => void;
  removeFromCart: (dishId: string, portion?: PortionSize) => void;
  updateQuantity: (dishId: string, quantity: number, portion?: PortionSize) => void;
  clearCart: () => void;

  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;

  isReservationOpen: boolean;
  openReservation: () => void;
  closeReservation: () => void;
  lastReservation: ReservationPayload | null;
  submitReservation: (payload: ReservationPayload) => void;

  isAuthOpen: boolean;
  openAuth: () => void;
  closeAuth: () => void;
  user: UserProfile | null;
  signIn: (profile: UserProfile) => void;
  signOut: () => void;

  toastMessage: string | null;
  showToast: (message: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

function readInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'hr' || saved === 'en') {
      return saved;
    }
  } catch {
    // ignore storage access issues
  }
  return 'hr';
}

function readInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch {
    // ignore
  }
  return [];
}

function readInitialUser(): UserProfile | null {
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as UserProfile;
    }
  } catch {
    // ignore
  }
  return null;
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(readInitialLanguage);
  const [cart, setCart] = useState<CartItem[]>(readInitialCart);
  const [user, setUser] = useState<UserProfile | null>(readInitialUser);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [lastReservation, setLastReservation] = useState<ReservationPayload | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, language);
      document.documentElement.lang = language;
    } catch {
      // ignore
    }
  }, [language]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    } catch {
      // ignore
    }
  }, [user]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => (prev === 'hr' ? 'en' : 'hr'));
  }, []);

  const t = useCallback(
    (localized: LocalizedText) => localized[language],
    [language]
  );

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  const addToCart = useCallback(
    (dish: Dish, quantity = 1, portion: PortionSize = 'standard') => {
      setCart((prev) => {
        const existingIndex = prev.findIndex(
          (item) => item.dish.id === dish.id && item.portion === portion
        );
        if (existingIndex >= 0) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + quantity,
          };
          return updated;
        }
        return [...prev, { dish, quantity, portion }];
      });
      const dishTitle = dish.name[language];
      setToastMessage(
        language === 'hr'
          ? `Dodano u košaricu: ${dishTitle}`
          : `Added to bag: ${dishTitle}`
      );
    },
    [language]
  );

  const removeFromCart = useCallback(
    (dishId: string, portion: PortionSize = 'standard') => {
      setCart((prev) =>
        prev.filter((item) => !(item.dish.id === dishId && item.portion === portion))
      );
    },
    []
  );

  const updateQuantity = useCallback(
    (dishId: string, quantity: number, portion: PortionSize = 'standard') => {
      if (quantity <= 0) {
        setCart((prev) =>
          prev.filter((item) => !(item.dish.id === dishId && item.portion === portion))
        );
        return;
      }
      setCart((prev) =>
        prev.map((item) =>
          item.dish.id === dishId && item.portion === portion
            ? { ...item, quantity }
            : item
        )
      );
    },
    []
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const unitPrice =
          item.portion === 'large' && item.dish.largePrice
            ? item.dish.largePrice
            : item.dish.price;
        return sum + unitPrice * item.quantity;
      }, 0),
    [cart]
  );

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const openReservation = useCallback(() => setIsReservationOpen(true), []);
  const closeReservation = useCallback(() => setIsReservationOpen(false), []);

  const submitReservation = useCallback((payload: ReservationPayload) => {
    setLastReservation(payload);
  }, []);

  const openAuth = useCallback(() => setIsAuthOpen(true), []);
  const closeAuth = useCallback(() => setIsAuthOpen(false), []);

  const signIn = useCallback((profile: UserProfile) => {
    setUser(profile);
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      t,
      cart,
      cartCount,
      cartSubtotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      isCartOpen,
      openCart,
      closeCart,
      isReservationOpen,
      openReservation,
      closeReservation,
      lastReservation,
      submitReservation,
      isAuthOpen,
      openAuth,
      closeAuth,
      user,
      signIn,
      signOut,
      toastMessage,
      showToast,
    }),
    [
      language,
      setLanguage,
      toggleLanguage,
      t,
      cart,
      cartCount,
      cartSubtotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      isCartOpen,
      openCart,
      closeCart,
      isReservationOpen,
      openReservation,
      closeReservation,
      lastReservation,
      submitReservation,
      isAuthOpen,
      openAuth,
      closeAuth,
      user,
      signIn,
      signOut,
      toastMessage,
      showToast,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return ctx;
}
