import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getSlotById } from '../data/slots';

export type ActiveOverlay =
  | null
  | 'mobile-menu'
  | 'search'
  | 'add-to-bag'
  | 'quick-shop'
  | 'promo-details'
  | 'region'
  | 'live-chat'
  | 'film';

export interface BagItem {
  key: string;
  slotId: string;
  title: string;
  collection: string;
  department: string;
  colorLabel: string;
  colorHex: string;
  size: string;
  quantity: number;
}

export interface StoreContextValue {
  bag: BagItem[];
  bagCount: number;
  addToBag: (slotId: string, size: string, colorLabel: string, colorHex: string, openDrawer?: boolean) => void;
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
}

const StoreContext = createContext<StoreContextValue | null>(null);

const BAG_STORAGE_KEY = 'ms_bag_v1';
const WISHLIST_STORAGE_KEY = 'ms_wishlist_v1';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage?.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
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
  const [bag, setBag] = useState<BagItem[]>(() => readStorage<BagItem[]>(BAG_STORAGE_KEY, []));
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage<string[]>(WISHLIST_STORAGE_KEY, [])
  );
  const [activeOverlay, setActiveOverlay] = useState<ActiveOverlay>(null);
  const [quickShopSlotId, setQuickShopSlotId] = useState<string | null>(null);
  const [lastAddedItem, setLastAddedItem] = useState<BagItem | null>(null);
  const [accountMode, setAccountMode] = useState<'guest' | 'member'>('member');
  const [region, setRegion] = useState<string>('US English');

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
      const key = `${slotId}__${colorLabel}__${size}`;
      const newItem: BagItem = {
        key,
        slotId,
        title: slot.title,
        collection: slot.collection,
        department: slot.departmentLabel,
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

  const value = useMemo<StoreContextValue>(
    () => ({
      bag,
      bagCount,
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
    }),
    [
      bag,
      bagCount,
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
