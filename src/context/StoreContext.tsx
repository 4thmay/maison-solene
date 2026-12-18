import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getSlotById } from '../data/slots';
import type { Language } from '../i18n/translations';

export type ActiveOverlay =
  | null
  | 'mobile-menu'
  | 'search'
  | 'add-to-bag'
  | 'quick-shop'
  | 'promo-details'
  | 'region'
  | 'live-chat'
  | 'film'
  | 'gift-quiz';

export interface BagItem {
  key: string;
  slotId: string;
  sku: string;
  title: string;
  collection: string;
  department: string;
  price: number;
  image: string;
  imagePosition?: string;
  colorLabel: string;
  colorHex: string;
  size: string;
  quantity: number;
}

export interface StoreContextValue {
  bag: BagItem[];
  bagCount: number;
  bagSubtotal: number;
  addToBag: (
    slotId: string,
    size: string,
    colorLabel: string,
    colorHex: string,
    openDrawer?: boolean
  ) => void;
  updateBagQty: (key: string, qty: number) => void;
  removeBagItem: (key: string) => void;
  clearBag: () => void;
  lastAddedItem: BagItem | null;
  wishlistIds: string[];
  toggleWishlist: (slotId: string) => void;
  isWishlisted: (slotId: string) => boolean;
  activeOverlay: ActiveOverlay;
  openOverlay: (overlay: Exclude<ActiveOverlay, null>) => void;
  closeOverlay: () => void;
  quickShopSlotId: string | null;
  openQuickShop: (slotId: string) => void;
  accountMode: 'guest' | 'member';
  setAccountMode: (mode: 'guest' | 'member') => void;
  region: string;
  setRegion: (region: string) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const BAG_STORAGE_KEY = 'ms_bag_v2';
const WISHLIST_STORAGE_KEY = 'ms_wishlist_v2';
const LANG_STORAGE_KEY = 'ms_lang_v1';

function readInitialLanguage(): Language {
  try {
    const saved = window.localStorage?.getItem(LANG_STORAGE_KEY);
    return saved === 'vi' ? 'vi' : 'en';
  } catch {
    return 'en';
  }
}

function readStorageArray<T>(key: string): T[] {
  try {
    const raw = window.localStorage?.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function writeStorage(key: string, value: unknown): void {
  try {
    window.localStorage?.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private mode failures
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [bag, setBag] = useState<BagItem[]>(() => readStorageArray<BagItem>(BAG_STORAGE_KEY));
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorageArray<string>(WISHLIST_STORAGE_KEY)
  );
  const [activeOverlay, setActiveOverlay] = useState<ActiveOverlay>(null);
  const [quickShopSlotId, setQuickShopSlotId] = useState<string | null>(null);
  const [lastAddedItem, setLastAddedItem] = useState<BagItem | null>(null);
  const [accountMode, setAccountMode] = useState<'guest' | 'member'>('member');
  const [language, setLanguageState] = useState<Language>(readInitialLanguage);
  const [region, setRegionState] = useState<string>(() =>
    readInitialLanguage() === 'vi' ? 'Việt Nam · Tiếng Việt' : 'US English'
  );

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
    setRegionState((prev) => {
      if (next === 'vi') return 'Việt Nam · Tiếng Việt';
      return prev === 'Việt Nam · Tiếng Việt' ? 'US English' : prev;
    });
    try {
      window.localStorage?.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const setRegion = useCallback((nextRegion: string) => {
    setRegionState(nextRegion);
    const inferredLang: Language = nextRegion.includes('Tiếng Việt') ? 'vi' : 'en';
    setLanguageState(inferredLang);
    try {
      window.localStorage?.setItem(LANG_STORAGE_KEY, inferredLang);
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
    }
  }, [language]);

  useEffect(() => {
    writeStorage(BAG_STORAGE_KEY, bag);
  }, [bag]);

  useEffect(() => {
    writeStorage(WISHLIST_STORAGE_KEY, wishlistIds);
  }, [wishlistIds]);

  const openOverlay = useCallback((overlay: Exclude<ActiveOverlay, null>) => {
    setActiveOverlay(overlay);
  }, []);

  const closeOverlay = useCallback(() => {
    setActiveOverlay(null);
  }, []);

  const openQuickShop = useCallback((slotId: string) => {
    setQuickShopSlotId(slotId);
    setActiveOverlay('quick-shop');
  }, []);

  const addToBag = useCallback(
    (slotId: string, size: string, colorLabel: string, colorHex: string, openDrawer = false) => {
      const slot = getSlotById(slotId);
      if (!slot) return;
      const matchedSwatch = slot.swatches.find((sw) => sw.label === colorLabel);
      const key = `${slotId}__${colorLabel}__${size}`;
      const newItem: BagItem = {
        key,
        slotId,
        sku: slot.sku,
        title: slot.title,
        collection: slot.collection,
        department: slot.departmentLabel,
        price: slot.price,
        image: matchedSwatch?.image ?? slot.image,
        imagePosition: matchedSwatch?.imagePosition ?? slot.imagePosition,
        colorLabel,
        colorHex,
        size,
        quantity: 1,
      };

      setBag((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        return [newItem, ...prev];
      });
      setLastAddedItem(newItem);
      if (openDrawer) {
        setActiveOverlay('add-to-bag');
      }
    },
    []
  );

  const updateBagQty = useCallback((key: string, qty: number) => {
    if (qty <= 0) {
      setBag((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setBag((prev) => prev.map((item) => (item.key === key ? { ...item, quantity: qty } : item)));
  }, []);

  const removeBagItem = useCallback((key: string) => {
    setBag((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearBag = useCallback(() => {
    setBag([]);
  }, []);

  const toggleWishlist = useCallback((slotId: string) => {
    setWishlistIds((prev) =>
      prev.includes(slotId) ? prev.filter((id) => id !== slotId) : [slotId, ...prev]
    );
  }, []);

  const isWishlisted = useCallback(
    (slotId: string) => wishlistIds.includes(slotId),
    [wishlistIds]
  );

  const bagCount = useMemo(() => bag.reduce((sum, item) => sum + item.quantity, 0), [bag]);
  const bagSubtotal = useMemo(
    () => bag.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [bag]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      bag,
      bagCount,
      bagSubtotal,
      addToBag,
      updateBagQty,
      removeBagItem,
      clearBag,
      lastAddedItem,
      wishlistIds,
      toggleWishlist,
      isWishlisted,
      activeOverlay,
      openOverlay,
      closeOverlay,
      quickShopSlotId,
      openQuickShop,
      accountMode,
      setAccountMode,
      region,
      setRegion,
      language,
      setLanguage,
    }),
    [
      bag,
      bagCount,
      bagSubtotal,
      addToBag,
      updateBagQty,
      removeBagItem,
      clearBag,
      lastAddedItem,
      wishlistIds,
      toggleWishlist,
      isWishlisted,
      activeOverlay,
      openOverlay,
      closeOverlay,
      quickShopSlotId,
      openQuickShop,
      accountMode,
      region,
      setRegion,
      language,
      setLanguage,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
