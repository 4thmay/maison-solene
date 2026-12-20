import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  ALL_EMPTY_SLOTS,
  DEPARTMENT_META,
  formatPrice,
  getSlotById,
  type DepartmentSlug,
  type ProductSlot,
} from '../data/slots';
import type { Language } from '../i18n/translations';
import {
  apiAdminAgentReply,
  apiAiChat,
  apiBootstrap,
  apiCreateAppointment,
  apiCreateKnowledgeRule,
  apiCreateOrder,
  apiCreateProduct,
  apiCreatePromoCode,
  apiCreateReview,
  apiDeleteProduct,
  apiGetAnalytics,
  apiGetConversations,
  apiMarkConversationStatus,
  apiPatchProduct,
  apiRemindAbandonedCart,
  apiToggleKnowledgeRule,
  apiTogglePromoCode,
  apiTrackEvent,
  apiUpdateAppointmentStatus,
  apiUpdateOrderStatus,
  apiUpdateReviewStatus,
  type BackendStatus,
  type BusinessAnalyticsDto,
  type CustomProductDto,
} from '../services/api';
import {
  INITIAL_ABANDONED_CARTS,
  INITIAL_AI_CONVERSATIONS,
  INITIAL_APPOINTMENTS,
  INITIAL_AUDIT_LOGS,
  INITIAL_KNOWLEDGE_RULES,
  INITIAL_ORDERS,
  INITIAL_PROMO_CODES,
  INITIAL_REVIEWS,
  generateAiCustomerReply,
  getDefaultStockForSlot,
  type AbandonedCart,
  type AdminOrder,
  type AdminProductOverride,
  type AiConversation,
  type AiKnowledgeRule,
  type AuditLogEntry,
  type BoutiqueAppointment,
  type OrderStatus,
  type PaymentCategory,
  type PromoCodeItem,
  type ReviewModerationItem,
} from '../data/adminData';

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

export interface PlaceOrderPayload {
  customerName: string;
  customerEmail: string;
  city: string;
  paymentCategory: PaymentCategory;
  paymentLabel: string;
  deliveryMethod: string;
  deliveryCost: number;
  promoCode?: string;
  discountAmount?: number;
}

export interface CreateProductInput {
  title: string;
  department: DepartmentSlug;
  subcategory: string;
  collection?: string;
  price: number;
  stock: number;
  image: string;
  badge?: 'NEW ARRIVAL' | 'TRENDING' | 'SEASONAL EDIT' | '';
}

export interface AppliedPromo {
  code: string;
  discountPct: number;
}

export interface CustomerProfile {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  preferredStyle: string;
  preferredPayment: PaymentCategory;
}

export interface SavedAddress {
  id: string;
  fullName: string;
  address: string;
  city: string;
  postal: string;
  isDefault: boolean;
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
  recentlyViewedIds: string[];
  recordRecentlyViewed: (slotId: string) => void;
  customerProfile: CustomerProfile;
  updateCustomerProfile: (patch: Partial<CustomerProfile>) => void;
  savedAddresses: SavedAddress[];
  addSavedAddress: (addr: Omit<SavedAddress, 'id' | 'isDefault'> & { isDefault?: boolean }) => void;
  deleteSavedAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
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
  // Admin & Live Storefront Sync
  appliedPromo: AppliedPromo | null;
  applyPromoCode: (code: string) => AppliedPromo | null;
  clearPromoCode: () => void;
  catalogProducts: ProductSlot[];
  customProducts: ProductSlot[];
  deletedProductIds: string[];
  getEffectiveSlotById: (slotId: string | undefined) => ProductSlot | undefined;
  getProductStock: (slotId: string) => number;
  createProduct: (payload: CreateProductInput) => ProductSlot;
  deleteProduct: (slotId: string) => void;
  orders: AdminOrder[];
  placeOrder: (payload: PlaceOrderPayload) => AdminOrder;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  productOverrides: Record<string, AdminProductOverride>;
  updateProductOverride: (slotId: string, patch: AdminProductOverride) => void;
  aiConversations: AiConversation[];
  aiChatLoading: boolean;
  sendCustomerAiMessage: (text: string, currentSlotId?: string) => void;
  sendAdminAgentReply: (convId: string, text: string) => void;
  markConversationStatus: (convId: string, status: AiConversation['status']) => void;
  refreshConversations: () => Promise<void>;
  analytics: BusinessAnalyticsDto | null;
  refreshAnalytics: () => Promise<void>;
  knowledgeRules: AiKnowledgeRule[];
  toggleKnowledgeRule: (ruleId: string) => void;
  addKnowledgeRule: (topicVi: string, contentVi: string) => void;
  promoCodes: PromoCodeItem[];
  togglePromoCode: (code: string) => void;
  addPromoCode: (code: string, discountPct: number, maxUses: number) => void;
  abandonedCarts: AbandonedCart[];
  markAbandonedReminded: (cartId: string) => void;
  reviews: ReviewModerationItem[];
  submitReview: (payload: {
    slotId: string;
    productTitle: string;
    author: string;
    rating: number;
    comment: string;
  }) => void;
  updateReviewStatus: (reviewId: string, status: ReviewModerationItem['status']) => void;
  appointments: BoutiqueAppointment[];
  bookAppointment: (payload: {
    customerName: string;
    boutique: string;
    date: string;
    serviceEn: string;
    serviceVi: string;
  }) => void;
  updateAppointmentStatus: (aptId: string, status: BoutiqueAppointment['status']) => void;
  auditLogs: AuditLogEntry[];
  backendStatus: BackendStatus;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const BAG_STORAGE_KEY = 'ms_bag_v2';
const WISHLIST_STORAGE_KEY = 'ms_wishlist_v2';
const LANG_STORAGE_KEY = 'ms_lang_v1';
const ORDERS_STORAGE_KEY = 'ms_admin_orders_v1';
const OVERRIDES_STORAGE_KEY = 'ms_admin_overrides_v1';
const CONV_STORAGE_KEY = 'ms_admin_convs_v1';
const KB_STORAGE_KEY = 'ms_admin_kb_v1';
const PROMO_STORAGE_KEY = 'ms_admin_promos_v1';
const AUDIT_STORAGE_KEY = 'ms_admin_audit_v1';
const CUSTOM_PRODS_STORAGE_KEY = 'ms_admin_custom_prods_v1';
const DELETED_PRODS_STORAGE_KEY = 'ms_admin_deleted_prods_v1';
const RECENTLY_VIEWED_STORAGE_KEY = 'ms_recently_viewed_v1';
const CUSTOMER_PROFILE_STORAGE_KEY = 'ms_customer_profile_v1';
const SAVED_ADDRESSES_STORAGE_KEY = 'ms_customer_addresses_v1';

const DEFAULT_CUSTOMER_PROFILE: CustomerProfile = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  preferredStyle: '',
  preferredPayment: 'vietqr',
};

function dtoToProductSlot(dto: CustomProductDto): ProductSlot {
  const deptMeta = DEPARTMENT_META[dto.department] ?? DEPARTMENT_META.women;
  const img = dto.image || '/images/studio/01_women_sweater.jpg';
  const validBadge =
    dto.badge === 'NEW ARRIVAL' || dto.badge === 'TRENDING' || dto.badge === 'SEASONAL EDIT'
      ? dto.badge
      : undefined;
  return {
    id: dto.id,
    slotNumber: dto.slotNumber,
    sku: dto.sku,
    title: dto.title,
    collection: dto.collection || 'Maison Solène Collection',
    price: dto.price,
    priceDisplay: formatPrice(dto.price),
    department: dto.department,
    departmentLabel: deptMeta.label,
    subcategory: dto.subcategory.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'new-arrivals',
    subcategoryLabel: dto.subcategory || 'New Arrivals',
    sizePreset: dto.department === 'home' || dto.department === 'gifts' ? 'one-size' : 'apparel',
    sizes:
      dto.department === 'home' || dto.department === 'gifts'
        ? ['One Size']
        : ['XS', 'S', 'M', 'L', 'XL'],
    swatches: [
      {
        id: `${dto.id}-sw-0`,
        label: 'Midnight Navy',
        hex: '#041E3A',
        image: img,
        imagePosition: 'center 20%',
      },
    ],
    extraColorCount: 0,
    image: img,
    altImage: img,
    imagePosition: 'center 20%',
    altImagePosition: 'center 20%',
    gallery: [{ src: img, label: 'Studio View', position: 'center 20%' }],
    description: `${dto.title} crafted for Maison Solène with refined natural fibers and signature MS monogram finishing.`,
    details: [
      'Signature embroidered MS monogram crest',
      'Tailored silhouette crafted by Maison Solène Atelier',
      'Complimentary deep navy foil-stamped gift box',
    ],
    care: 'Dry clean or gentle cold hand wash.',
    origin: 'Crafted in Italy',
    badge: validBadge,
    materialCert: dto.materialCert || 'Certified Organic Natural Fiber',
    styleTag: dto.styleTag || 'New Arrival',
    rating: 4.9,
    reviewCount: 1,
    reviews: [
      {
        author: 'Maison Solène Atelier',
        date: '2026-12-20',
        rating: 5,
        title: 'Refined Craftsmanship',
        body: 'Newly released atelier piece finished with our signature MS detailing.',
      },
    ],
    sortRank: {
      recommended: 1,
      newest: 1,
      bestSeller: 5,
      priceOrder: dto.price,
      rating: 4.9,
    },
  };
}

function readInitialLanguage(): Language {
  try {
    const saved = window.localStorage?.getItem(LANG_STORAGE_KEY);
    return saved === 'vi' ? 'vi' : 'en';
  } catch {
    return 'en';
  }
}

function readStorageArray<T>(key: string, fallback: T[] = []): T[] {
  try {
    const raw = window.localStorage?.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? (parsed as T[]) : fallback;
  } catch {
    return fallback;
  }
}

function readStorageObject<T extends Record<string, unknown>>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage?.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as T) : fallback;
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

function formatNowShort(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function formatTimeHM(): string {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [bag, setBag] = useState<BagItem[]>(() => readStorageArray<BagItem>(BAG_STORAGE_KEY, []));
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorageArray<string>(WISHLIST_STORAGE_KEY, [])
  );
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() =>
    readStorageArray<string>(RECENTLY_VIEWED_STORAGE_KEY, [])
  );
  const [customerProfile, setCustomerProfile] = useState<CustomerProfile>(() => ({
    ...DEFAULT_CUSTOMER_PROFILE,
    ...readStorageObject<Partial<CustomerProfile>>(CUSTOMER_PROFILE_STORAGE_KEY, {}),
  }));
  const [savedAddresses, setSavedAddresses] = useState<SavedAddress[]>(() =>
    readStorageArray<SavedAddress>(SAVED_ADDRESSES_STORAGE_KEY, [])
  );
  const [activeOverlay, setActiveOverlay] = useState<ActiveOverlay>(null);
  const [quickShopSlotId, setQuickShopSlotId] = useState<string | null>(null);
  const [lastAddedItem, setLastAddedItem] = useState<BagItem | null>(null);
  const [accountMode, setAccountMode] = useState<'guest' | 'member'>('member');
  const [language, setLanguageState] = useState<Language>(readInitialLanguage);
  const [region, setRegionState] = useState<string>(() =>
    readInitialLanguage() === 'vi' ? 'Tiếng Việt' : 'English'
  );

  // Admin & live AI/analytics state
  const [orders, setOrders] = useState<AdminOrder[]>(() =>
    readStorageArray<AdminOrder>(ORDERS_STORAGE_KEY, INITIAL_ORDERS)
  );
  const [productOverrides, setProductOverrides] = useState<Record<string, AdminProductOverride>>(() =>
    readStorageObject<Record<string, AdminProductOverride>>(OVERRIDES_STORAGE_KEY, {})
  );
  const [aiConversations, setAiConversations] = useState<AiConversation[]>(() =>
    readStorageArray<AiConversation>(CONV_STORAGE_KEY, INITIAL_AI_CONVERSATIONS)
  );
  const [knowledgeRules, setKnowledgeRules] = useState<AiKnowledgeRule[]>(() =>
    readStorageArray<AiKnowledgeRule>(KB_STORAGE_KEY, INITIAL_KNOWLEDGE_RULES)
  );
  const [promoCodes, setPromoCodes] = useState<PromoCodeItem[]>(() =>
    readStorageArray<PromoCodeItem>(PROMO_STORAGE_KEY, INITIAL_PROMO_CODES)
  );
  const [abandonedCarts, setAbandonedCarts] = useState<AbandonedCart[]>(INITIAL_ABANDONED_CARTS);
  const [reviews, setReviews] = useState<ReviewModerationItem[]>(INITIAL_REVIEWS);
  const [appointments, setAppointments] = useState<BoutiqueAppointment[]>(INITIAL_APPOINTMENTS);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(() =>
    readStorageArray<AuditLogEntry>(AUDIT_STORAGE_KEY, INITIAL_AUDIT_LOGS)
  );
  const [customProducts, setCustomProducts] = useState<ProductSlot[]>(() =>
    readStorageArray<ProductSlot>(CUSTOM_PRODS_STORAGE_KEY, [])
  );
  const [deletedProductIds, setDeletedProductIds] = useState<string[]>(() =>
    readStorageArray<string>(DELETED_PRODS_STORAGE_KEY, [])
  );
  const [appliedPromo, setAppliedPromo] = useState<AppliedPromo | null>(null);
  const [aiChatLoading, setAiChatLoading] = useState(false);
  const [analytics, setAnalytics] = useState<BusinessAnalyticsDto | null>(null);
  const [backendStatus, setBackendStatus] = useState<BackendStatus>({
    connected: false,
    dbEngine: 'LocalStorage',
    aiEngine: 'local-rag-engine',
    geminiConfigured: false,
    productCount: 156,
  });

  // Hydrate live state from FastAPI + SQLite backend on startup (falls back seamlessly when offline)
  useEffect(() => {
    let cancelled = false;
    void apiBootstrap().then((data) => {
      if (cancelled || !data) return;
      setBackendStatus(data.backendStatus);
      if (data.orders?.length) setOrders(data.orders);
      if (data.productOverrides) setProductOverrides(data.productOverrides);
      if (Array.isArray(data.customProducts)) {
        setCustomProducts(data.customProducts.map(dtoToProductSlot));
      }
      if (Array.isArray(data.existingProductIds) && data.existingProductIds.length > 0) {
        const present = new Set(data.existingProductIds);
        const removedBase = ALL_EMPTY_SLOTS.filter((s) => !present.has(s.id)).map((s) => s.id);
        setDeletedProductIds(removedBase);
      }
      if (data.aiConversations?.length) setAiConversations(data.aiConversations);
      if (data.knowledgeRules?.length) setKnowledgeRules(data.knowledgeRules);
      if (data.promoCodes?.length) setPromoCodes(data.promoCodes);
      if (data.abandonedCarts?.length) setAbandonedCarts(data.abandonedCarts);
      if (data.reviews?.length) setReviews(data.reviews);
      if (data.appointments?.length) setAppointments(data.appointments);
      if (data.auditLogs?.length) setAuditLogs(data.auditLogs);
      if (data.analytics) setAnalytics(data.analytics);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const refreshConversations = useCallback(async () => {
    const res = await apiGetConversations();
    if (res?.conversations?.length) {
      setAiConversations(res.conversations);
    }
  }, []);

  const refreshAnalytics = useCallback(async () => {
    const res = await apiGetAnalytics();
    if (res) {
      setAnalytics(res);
    }
  }, []);

  // Poll live AI conversations every 4s while the customer chat drawer is open
  useEffect(() => {
    if (activeOverlay !== 'live-chat' || !backendStatus.connected) return;
    void refreshConversations();
    const timer = window.setInterval(() => {
      void refreshConversations();
    }, 4000);
    return () => window.clearInterval(timer);
  }, [activeOverlay, backendStatus.connected, refreshConversations]);

  const pushAudit = useCallback((actor: string, action: string, target: string) => {
    setAuditLogs((prev) => [
      {
        id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        actor,
        action,
        target,
        timestamp: formatNowShort(),
      },
      ...prev.slice(0, 49),
    ]);
  }, []);

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
    setRegionState(next === 'vi' ? 'Tiếng Việt' : 'English');
    try {
      window.localStorage?.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const setRegion = useCallback((nextRegion: string) => {
    const inferredLang: Language = nextRegion.includes('Tiếng Việt') ? 'vi' : 'en';
    setRegionState(inferredLang === 'vi' ? 'Tiếng Việt' : 'English');
    setLanguageState(inferredLang);
    try {
      window.localStorage?.setItem(LANG_STORAGE_KEY, inferredLang);
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    writeStorage(BAG_STORAGE_KEY, bag);
  }, [bag]);

  useEffect(() => {
    writeStorage(WISHLIST_STORAGE_KEY, wishlistIds);
  }, [wishlistIds]);

  useEffect(() => {
    writeStorage(RECENTLY_VIEWED_STORAGE_KEY, recentlyViewedIds);
  }, [recentlyViewedIds]);

  useEffect(() => {
    writeStorage(CUSTOMER_PROFILE_STORAGE_KEY, customerProfile);
  }, [customerProfile]);

  useEffect(() => {
    writeStorage(SAVED_ADDRESSES_STORAGE_KEY, savedAddresses);
  }, [savedAddresses]);

  useEffect(() => {
    writeStorage(ORDERS_STORAGE_KEY, orders);
  }, [orders]);

  useEffect(() => {
    writeStorage(OVERRIDES_STORAGE_KEY, productOverrides);
  }, [productOverrides]);

  useEffect(() => {
    writeStorage(CONV_STORAGE_KEY, aiConversations);
  }, [aiConversations]);

  useEffect(() => {
    writeStorage(KB_STORAGE_KEY, knowledgeRules);
  }, [knowledgeRules]);

  useEffect(() => {
    writeStorage(PROMO_STORAGE_KEY, promoCodes);
  }, [promoCodes]);

  useEffect(() => {
    writeStorage(AUDIT_STORAGE_KEY, auditLogs);
  }, [auditLogs]);

  useEffect(() => {
    writeStorage(CUSTOM_PRODS_STORAGE_KEY, customProducts);
  }, [customProducts]);

  useEffect(() => {
    writeStorage(DELETED_PRODS_STORAGE_KEY, deletedProductIds);
  }, [deletedProductIds]);

  // Merged live catalog (custom + 156 base minus deleted, with live price/title/image overrides)
  const catalogProducts = useMemo<ProductSlot[]>(() => {
    const delSet = new Set(deletedProductIds);
    const merged = [...customProducts, ...ALL_EMPTY_SLOTS].filter((s) => !delSet.has(s.id));
    return merged.map((slot) => {
      const ov = productOverrides[slot.id];
      if (!ov) return slot;
      const nextPrice = ov.price !== undefined ? ov.price : slot.price;
      const nextTitle = ov.title?.trim() ? ov.title.trim() : slot.title;
      const nextImage = ov.image?.trim() ? ov.image.trim() : slot.image;
      if (nextPrice === slot.price && nextTitle === slot.title && nextImage === slot.image) {
        return slot;
      }
      return {
        ...slot,
        title: nextTitle,
        price: nextPrice,
        priceDisplay: formatPrice(nextPrice),
        image: nextImage,
        altImage: nextImage === slot.image ? slot.altImage : nextImage,
        swatches:
          nextImage === slot.image
            ? slot.swatches
            : slot.swatches.map((sw, idx) => (idx === 0 ? { ...sw, image: nextImage } : sw)),
      };
    });
  }, [customProducts, deletedProductIds, productOverrides]);

  const getEffectiveSlotById = useCallback(
    (slotId: string | undefined): ProductSlot | undefined => {
      if (!slotId) return undefined;
      return catalogProducts.find((s) => s.id === slotId) ?? getSlotById(slotId);
    },
    [catalogProducts]
  );

  const getProductStock = useCallback(
    (slotId: string): number => {
      const ov = productOverrides[slotId];
      if (ov?.stock !== undefined) return Math.max(0, ov.stock);
      const idx = catalogProducts.findIndex((s) => s.id === slotId);
      const slot = idx >= 0 ? catalogProducts[idx] : getSlotById(slotId);
      if (!slot) return 0;
      return getDefaultStockForSlot(slot, Math.max(0, idx));
    },
    [catalogProducts, productOverrides]
  );

  const applyPromoCode = useCallback(
    (code: string): AppliedPromo | null => {
      const clean = code.trim().toUpperCase();
      const found = promoCodes.find((p) => p.code.toUpperCase() === clean && p.active);
      if (!found) {
        setAppliedPromo(null);
        return null;
      }
      const next: AppliedPromo = { code: found.code, discountPct: found.discountPct };
      setAppliedPromo(next);
      return next;
    },
    [promoCodes]
  );

  const clearPromoCode = useCallback(() => {
    setAppliedPromo(null);
  }, []);

  const createProduct = useCallback(
    (payload: CreateProductInput): ProductSlot => {
      const tempId = `custom-${payload.department}-${Date.now().toString(36)}`;
      const slotNum = 157 + customProducts.length;
      const sku = `MS-${payload.department.slice(0, 3).toUpperCase()}-${2000 + slotNum}`;
      const localSlot = dtoToProductSlot({
        id: tempId,
        sku,
        slotNumber: slotNum,
        title: payload.title.trim(),
        collection: payload.collection?.trim() || 'Maison Solène Collection',
        department: payload.department,
        subcategory: payload.subcategory.trim() || 'New Arrivals',
        price: payload.price,
        stock: payload.stock,
        active: true,
        colorKey: 'navy',
        image: payload.image.trim() || '/images/studio/01_women_sweater.jpg',
        materialCert: 'Certified Organic Natural Fiber',
        styleTag: 'New Arrival',
        badge: payload.badge || 'NEW ARRIVAL',
      });

      setCustomProducts((prev) => [localSlot, ...prev]);
      setProductOverrides((prev) => ({
        ...prev,
        [tempId]: { price: payload.price, stock: payload.stock, active: true },
      }));
      pushAudit('Admin (Kho & SP)', `Thêm sản phẩm mới: ${localSlot.title}`, sku);

      void apiCreateProduct(payload).then((res) => {
        if (!res?.product) return;
        const synced = dtoToProductSlot(res.product);
        setCustomProducts((prev) => prev.map((p) => (p.id === tempId ? synced : p)));
        setProductOverrides((prev) => {
          const copy = { ...prev };
          delete copy[tempId];
          copy[synced.id] = { price: res.product.price, stock: res.product.stock, active: res.product.active };
          return copy;
        });
      });

      return localSlot;
    },
    [customProducts.length, pushAudit]
  );

  const deleteProduct = useCallback(
    (slotId: string) => {
      setCustomProducts((prev) => prev.filter((p) => p.id !== slotId));
      setDeletedProductIds((prev) => (prev.includes(slotId) ? prev : [...prev, slotId]));
      pushAudit('Admin (Kho & SP)', 'Xóa sản phẩm khỏi danh mục', slotId);
      void apiDeleteProduct(slotId);
    },
    [pushAudit]
  );

  // Lock body scroll when any modal/drawer is open
  useEffect(() => {
    if (activeOverlay) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
    return undefined;
  }, [activeOverlay]);

  // Global ESC to close overlays
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeOverlay) {
        setActiveOverlay(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeOverlay]);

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
    (slotId: string, size: string, colorLabel: string, colorHex: string, openDrawer = true) => {
      const slot = getEffectiveSlotById(slotId);
      if (!slot) return;
      const matchedSwatch = slot.swatches.find((sw) => sw.label === colorLabel) ?? slot.swatches[0];
      const key = `${slotId}__${colorLabel}__${size}`;
      const newItem: BagItem = {
        key,
        slotId,
        sku: slot.sku,
        title: slot.title,
        collection: slot.collection,
        department: slot.departmentLabel,
        price: productOverrides[slotId]?.price ?? slot.price,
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
      void apiTrackEvent('add_to_cart', slotId, { size, colorLabel });
      if (openDrawer) {
        setActiveOverlay('add-to-bag');
      }
    },
    [productOverrides]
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

  const recordRecentlyViewed = useCallback((slotId: string) => {
    if (!slotId) return;
    setRecentlyViewedIds((prev) => [slotId, ...prev.filter((id) => id !== slotId)].slice(0, 8));
  }, []);

  const updateCustomerProfile = useCallback((patch: Partial<CustomerProfile>) => {
    setCustomerProfile((prev) => ({ ...prev, ...patch }));
  }, []);

  const addSavedAddress = useCallback(
    (addr: Omit<SavedAddress, 'id' | 'isDefault'> & { isDefault?: boolean }) => {
      const id = `addr-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`;
      setSavedAddresses((prev) => {
        const makeDefault = addr.isDefault || prev.length === 0;
        const base = makeDefault ? prev.map((a) => ({ ...a, isDefault: false })) : prev;
        return [{ ...addr, id, isDefault: makeDefault }, ...base];
      });
    },
    []
  );

  const deleteSavedAddress = useCallback((id: string) => {
    setSavedAddresses((prev) => {
      const next = prev.filter((a) => a.id !== id);
      if (next.length > 0 && !next.some((a) => a.isDefault)) {
        next[0] = { ...next[0], isDefault: true };
      }
      return next;
    });
  }, []);

  const setDefaultAddress = useCallback((id: string) => {
    setSavedAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
  }, []);

  const bagCount = useMemo(() => bag.reduce((sum, item) => sum + item.quantity, 0), [bag]);
  const bagSubtotal = useMemo(
    () => bag.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [bag]
  );

  const placeOrder = useCallback(
    (payload: PlaceOrderPayload): AdminOrder => {
      const nextNum = 1043 + orders.length;
      const orderId = `#MS-2026-${nextNum}`;
      const subtotal = bag.reduce((sum, it) => sum + it.price * it.quantity, 0);
      const promoCode = payload.promoCode ?? appliedPromo?.code;
      const discountAmount =
        payload.discountAmount ??
        (appliedPromo ? Math.round(subtotal * (appliedPromo.discountPct / 100) * 100) / 100 : 0);
      const isMobileDevice =
        typeof window !== 'undefined' && typeof window.innerWidth === 'number' && window.innerWidth < 1024;
      const newOrder: AdminOrder = {
        id: orderId,
        customerName: payload.customerName.trim() || 'Guest Client',
        customerEmail: payload.customerEmail.trim() || 'guest@maisonsolene.com',
        city: payload.city.trim() || 'TP. Hồ Chí Minh',
        createdAt: formatNowShort(),
        status: 'pending',
        paymentCategory: payload.paymentCategory,
        paymentLabel: payload.paymentLabel,
        paid: payload.paymentCategory !== 'cod',
        deliveryMethod: payload.deliveryMethod,
        deliveryCost: payload.deliveryCost,
        subtotal,
        total: Math.max(0, Math.round((subtotal - discountAmount + payload.deliveryCost) * 100) / 100),
        device: isMobileDevice ? 'Mobile' : 'Desktop',
        items: bag.map((it) => {
          const slot = getEffectiveSlotById(it.slotId);
          return {
            slotId: it.slotId,
            sku: it.sku,
            title: it.title,
            department: (slot?.department ?? 'women') as DepartmentSlug,
            price: it.price,
            size: it.size,
            colorLabel: it.colorLabel,
            quantity: it.quantity,
            image: it.image,
          };
        }),
      };
      setOrders((prev) => [newOrder, ...prev]);
      // Immediately deduct purchased quantities from live stock in UI (mirrored in SQLite by POST /api/orders)
      if (newOrder.items.length > 0) {
        setProductOverrides((prev) => {
          const next = { ...prev };
          for (const it of newOrder.items) {
            const idx = catalogProducts.findIndex((s) => s.id === it.slotId);
            const slot = idx >= 0 ? catalogProducts[idx] : getSlotById(it.slotId);
            const baseStock =
              next[it.slotId]?.stock ??
              (slot ? getDefaultStockForSlot(slot, Math.max(0, idx)) : 15);
            next[it.slotId] = {
              ...(next[it.slotId] ?? {}),
              stock: Math.max(0, baseStock - Math.max(1, it.quantity)),
            };
          }
          return next;
        });
      }
      setBag([]);
      if (promoCode) {
        setPromoCodes((prev) =>
          prev.map((p) =>
            p.code.toUpperCase() === promoCode.toUpperCase() ? { ...p, usageCount: p.usageCount + 1 } : p
          )
        );
      }
      setAppliedPromo(null);
      pushAudit('Storefront Checkout', `Đơn hàng mới (${payload.paymentLabel})`, orderId);
      void apiCreateOrder(newOrder, promoCode, discountAmount).then((res) => {
        if (!res?.order) return;
        setOrders((prev) => prev.map((o) => (o.id === orderId ? res.order : o)));
        void refreshAnalytics();
      });
      return newOrder;
    },
    [appliedPromo, bag, catalogProducts, getEffectiveSlotById, orders.length, pushAudit, refreshAnalytics]
  );

  const updateOrderStatus = useCallback(
    (orderId: string, status: OrderStatus) => {
      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId ? { ...o, status, paid: status === 'completed' ? true : o.paid } : o
        )
      );
      pushAudit('Admin (Super Admin)', `Cập nhật trạng thái đơn → ${status}`, orderId);
      void apiUpdateOrderStatus(orderId, status);
    },
    [pushAudit]
  );

  const updateProductOverride = useCallback(
    (slotId: string, patch: AdminProductOverride) => {
      setProductOverrides((prev) => ({
        ...prev,
        [slotId]: { ...(prev[slotId] ?? {}), ...patch },
      }));
      pushAudit('Admin (Kho & SP)', `Cập nhật thông tin sản phẩm (${Object.keys(patch).join(', ')})`, slotId);
      void apiPatchProduct(slotId, patch);
    },
    [pushAudit]
  );

  const sendCustomerAiMessage = useCallback(
    (text: string, currentSlotId?: string) => {
      const clean = text.trim();
      if (!clean) return;
      const now = formatTimeHM();
      const targetId = 'conv-live-guest';

      if (backendStatus.connected) {
        const tempUserId = `u-${Date.now()}`;
        setAiChatLoading(true);
        setAiConversations((prev) => {
          const exists = prev.some((c) => c.id === targetId);
          if (!exists) {
            return [
              {
                id: targetId,
                customerName: language === 'vi' ? 'Khách Truy Cập Hiện Tại' : 'Current Storefront Guest',
                customerEmail: 'guest@maisonsolene.com',
                intent: 'product-styling',
                status: 'ai-resolved',
                updatedAt: now,
                messages: [{ id: tempUserId, sender: 'customer', text: clean, timestamp: now }],
              },
              ...prev,
            ];
          }
          return prev.map((c) =>
            c.id === targetId
              ? {
                  ...c,
                  updatedAt: now,
                  messages: [...c.messages, { id: tempUserId, sender: 'customer', text: clean, timestamp: now }],
                }
              : c
          );
        });
        void apiAiChat(clean, language, targetId, currentSlotId)
          .then((res) => {
            if (res?.conversation) {
              setAiConversations((prev) => {
                const exists = prev.some((c) => c.id === res.conversation.id);
                return exists
                  ? prev.map((c) => (c.id === res.conversation.id ? res.conversation : c))
                  : [res.conversation, ...prev];
              });
              return;
            }
            const aiRes = generateAiCustomerReply(clean, language, orders, knowledgeRules);
            setAiConversations((prev) =>
              prev.map((c) =>
                c.id === targetId
                  ? {
                      ...c,
                      intent: aiRes.intent,
                      status: aiRes.escalate ? 'needs-human' : c.status,
                      updatedAt: now,
                      messages: [
                        ...c.messages,
                        { id: `a-${Date.now()}`, sender: 'ai', text: aiRes.text, timestamp: now, suggestions: aiRes.suggestions },
                      ],
                    }
                  : c
              )
            );
          })
          .finally(() => {
            setAiChatLoading(false);
          });
        return;
      }

      const aiRes = generateAiCustomerReply(clean, language, orders, knowledgeRules);
      setAiConversations((prev) => {
        const existing = prev.find((c) => c.id === targetId);
        const userMsg = { id: `u-${Date.now()}`, sender: 'customer' as const, text: clean, timestamp: now };
        const aiMsg = {
          id: `a-${Date.now() + 1}`,
          sender: 'ai' as const,
          text: aiRes.text,
          timestamp: now,
          suggestions: aiRes.suggestions,
        };
        if (!existing) {
          return [
            {
              id: targetId,
              customerName: language === 'vi' ? 'Khách Truy Cập Hiện Tại' : 'Current Storefront Guest',
              customerEmail: 'guest@maisonsolene.com',
              intent: aiRes.intent,
              status: aiRes.escalate ? 'needs-human' : 'ai-resolved',
              updatedAt: now,
              messages: [userMsg, aiMsg],
            },
            ...prev,
          ];
        }
        return prev.map((c) =>
          c.id === targetId
            ? {
                ...c,
                intent: aiRes.intent,
                status: aiRes.escalate ? 'needs-human' : c.status,
                updatedAt: now,
                messages: [...c.messages, userMsg, aiMsg],
              }
            : c
        );
      });
    },
    [backendStatus.connected, language, orders, knowledgeRules]
  );

  const sendAdminAgentReply = useCallback(
    (convId: string, text: string) => {
      const clean = text.trim();
      if (!clean) return;
      const now = formatTimeHM();
      setAiConversations((prev) =>
        prev.map((c) =>
          c.id === convId
            ? {
                ...c,
                status: 'human-replied',
                updatedAt: now,
                messages: [
                  ...c.messages,
                  { id: `ag-${Date.now()}`, sender: 'agent', text: clean, timestamp: now },
                ],
              }
            : c
        )
      );
      pushAudit('CSKH (Admin)', 'Phản hồi tiếp quản hội thoại AI', convId);
      void apiAdminAgentReply(convId, clean);
    },
    [pushAudit]
  );

  const markConversationStatus = useCallback(
    (convId: string, status: AiConversation['status']) => {
      setAiConversations((prev) => prev.map((c) => (c.id === convId ? { ...c, status } : c)));
      pushAudit('CSKH (Admin)', `Đổi trạng thái hội thoại → ${status}`, convId);
      void apiMarkConversationStatus(convId, status);
    },
    [pushAudit]
  );

  const toggleKnowledgeRule = useCallback(
    (ruleId: string) => {
      setKnowledgeRules((prev) =>
        prev.map((r) => (r.id === ruleId ? { ...r, enabled: !r.enabled } : r))
      );
      pushAudit('Admin (AI RAG)', 'Bật/tắt quy tắc kho tri thức AI', ruleId);
      void apiToggleKnowledgeRule(ruleId);
    },
    [pushAudit]
  );

  const addKnowledgeRule = useCallback(
    (topicVi: string, contentVi: string) => {
      const cleanTopic = topicVi.trim();
      const cleanContent = contentVi.trim();
      if (!cleanTopic || !cleanContent) return;
      const tempId = `kb-${Date.now()}`;
      setKnowledgeRules((prev) => [
        { id: tempId, topicEn: cleanTopic, topicVi: cleanTopic, contentEn: cleanContent, contentVi: cleanContent, enabled: true },
        ...prev,
      ]);
      pushAudit('Admin (AI RAG)', 'Thêm tri thức mới cho Chatbot AI', cleanTopic);
      void apiCreateKnowledgeRule(cleanTopic, cleanContent).then((res) => {
        if (!res?.rule) return;
        setKnowledgeRules((prev) => prev.map((r) => (r.id === tempId ? res.rule : r)));
      });
    },
    [pushAudit]
  );

  const togglePromoCode = useCallback(
    (code: string) => {
      setPromoCodes((prev) =>
        prev.map((p) => (p.code === code ? { ...p, active: !p.active } : p))
      );
      pushAudit('Admin (Khuyến Mãi)', 'Bật/tắt mã giảm giá', code);
      void apiTogglePromoCode(code);
    },
    [pushAudit]
  );

  const addPromoCode = useCallback(
    (code: string, discountPct: number, maxUses: number) => {
      const clean = code.trim().toUpperCase();
      if (!clean || discountPct <= 0 || discountPct > 80) return;
      const cappedMax = Math.max(10, maxUses);
      setPromoCodes((prev) => [
        { code: clean, discountPct, usageCount: 0, maxUses: cappedMax, expiresAt: '2027-06-30', active: true },
        ...prev.filter((p) => p.code !== clean),
      ]);
      pushAudit('Admin (Khuyến Mãi)', `Tạo mã giảm giá -${discountPct}%`, clean);
      void apiCreatePromoCode(clean, discountPct, cappedMax);
    },
    [pushAudit]
  );

  const markAbandonedReminded = useCallback(
    (cartId: string) => {
      setAbandonedCarts((prev) =>
        prev.map((c) => (c.id === cartId ? { ...c, reminded: true } : c))
      );
      pushAudit('AI Marketing', 'Gửi email nhắc giỏ hàng kèm mã SOLENE10', cartId);
      void apiRemindAbandonedCart(cartId);
    },
    [pushAudit]
  );

  const submitReview = useCallback(
    (payload: {
      slotId: string;
      productTitle: string;
      author: string;
      rating: number;
      comment: string;
    }) => {
      const cleanComment = payload.comment.trim();
      const cleanAuthor = payload.author.trim() || 'Khách Hàng Maison Solène';
      if (!cleanComment) return;
      const tempId = `rev-${Date.now()}`;
      const today = new Date().toISOString().slice(0, 10);
      const localRev: ReviewModerationItem = {
        id: tempId,
        slotId: payload.slotId,
        productTitle: payload.productTitle,
        author: cleanAuthor,
        rating: payload.rating,
        comment: cleanComment,
        date: today,
        status: 'pending',
      };
      setReviews((prev) => [localRev, ...prev]);
      pushAudit(cleanAuthor, `Gửi đánh giá ${payload.rating}★ chờ duyệt`, payload.slotId);
      void apiCreateReview({ ...payload, author: cleanAuthor, comment: cleanComment }).then((res) => {
        if (!res?.review) return;
        setReviews((prev) => prev.map((r) => (r.id === tempId ? res.review : r)));
      });
    },
    [pushAudit]
  );

  const updateReviewStatus = useCallback(
    (reviewId: string, status: ReviewModerationItem['status']) => {
      setReviews((prev) => prev.map((r) => (r.id === reviewId ? { ...r, status } : r)));
      pushAudit('Admin (CSKH)', `Duyệt đánh giá → ${status}`, reviewId);
      void apiUpdateReviewStatus(reviewId, status);
    },
    [pushAudit]
  );

  const bookAppointment = useCallback(
    (payload: {
      customerName: string;
      boutique: string;
      date: string;
      serviceEn: string;
      serviceVi: string;
    }) => {
      const cleanName = payload.customerName.trim();
      if (!cleanName || !payload.boutique.trim() || !payload.date.trim()) return;
      const tempId = `apt-${Date.now()}`;
      const localApt: BoutiqueAppointment = {
        id: tempId,
        customerName: cleanName,
        boutique: payload.boutique.trim(),
        date: payload.date.trim(),
        serviceEn: payload.serviceEn,
        serviceVi: payload.serviceVi,
        status: 'pending',
      };
      setAppointments((prev) => [localApt, ...prev]);
      pushAudit(cleanName, `Đặt lịch hẹn thử đồ tại ${payload.boutique.trim()}`, tempId);
      void apiCreateAppointment({ ...payload, customerName: cleanName }).then((res) => {
        if (!res?.appointment) return;
        setAppointments((prev) => prev.map((a) => (a.id === tempId ? res.appointment : a)));
      });
    },
    [pushAudit]
  );

  const updateAppointmentStatus = useCallback(
    (aptId: string, status: BoutiqueAppointment['status']) => {
      setAppointments((prev) => prev.map((a) => (a.id === aptId ? { ...a, status } : a)));
      pushAudit('Admin (Boutique)', `Cập nhật lịch hẹn → ${status}`, aptId);
      void apiUpdateAppointmentStatus(aptId, status);
    },
    [pushAudit]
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
      recentlyViewedIds,
      recordRecentlyViewed,
      customerProfile,
      updateCustomerProfile,
      savedAddresses,
      addSavedAddress,
      deleteSavedAddress,
      setDefaultAddress,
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
      appliedPromo,
      applyPromoCode,
      clearPromoCode,
      catalogProducts,
      customProducts,
      deletedProductIds,
      getEffectiveSlotById,
      getProductStock,
      createProduct,
      deleteProduct,
      orders,
      placeOrder,
      updateOrderStatus,
      productOverrides,
      updateProductOverride,
      aiConversations,
      aiChatLoading,
      sendCustomerAiMessage,
      sendAdminAgentReply,
      markConversationStatus,
      refreshConversations,
      analytics,
      refreshAnalytics,
      knowledgeRules,
      toggleKnowledgeRule,
      addKnowledgeRule,
      promoCodes,
      togglePromoCode,
      addPromoCode,
      abandonedCarts,
      markAbandonedReminded,
      reviews,
      submitReview,
      updateReviewStatus,
      appointments,
      bookAppointment,
      updateAppointmentStatus,
      auditLogs,
      backendStatus,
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
      recentlyViewedIds,
      recordRecentlyViewed,
      customerProfile,
      updateCustomerProfile,
      savedAddresses,
      addSavedAddress,
      deleteSavedAddress,
      setDefaultAddress,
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
      appliedPromo,
      applyPromoCode,
      clearPromoCode,
      catalogProducts,
      customProducts,
      deletedProductIds,
      getEffectiveSlotById,
      getProductStock,
      createProduct,
      deleteProduct,
      orders,
      placeOrder,
      updateOrderStatus,
      productOverrides,
      updateProductOverride,
      aiConversations,
      aiChatLoading,
      sendCustomerAiMessage,
      sendAdminAgentReply,
      markConversationStatus,
      refreshConversations,
      analytics,
      refreshAnalytics,
      knowledgeRules,
      toggleKnowledgeRule,
      addKnowledgeRule,
      promoCodes,
      togglePromoCode,
      addPromoCode,
      abandonedCarts,
      markAbandonedReminded,
      reviews,
      submitReview,
      updateReviewStatus,
      appointments,
      bookAppointment,
      updateAppointmentStatus,
      auditLogs,
      backendStatus,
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
