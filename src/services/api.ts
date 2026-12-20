import type {
  AbandonedCart,
  AdminOrder,
  AdminProductOverride,
  AiConversation,
  AiKnowledgeRule,
  AiProductSuggestion,
  AuditLogEntry,
  BoutiqueAppointment,
  OrderStatus,
  PromoCodeItem,
  ReviewModerationItem,
} from '../data/adminData';
import type { Language } from '../i18n/translations';

export interface RagStatusDto {
  hybridMode: string;
  embeddingModel: string;
  dimensions: number;
  totalVectors: number;
  productVectors: number;
  knowledgeVectors: number;
  lastIndexedAt: string;
  reindexedCount?: number;
}

export interface RagSourceDto {
  docType: 'product' | 'knowledge';
  refId: string;
  title: string;
  score: number;
  model: string;
}

export interface BackendStatus {
  connected: boolean;
  dbEngine: string;
  aiEngine: string;
  geminiConfigured: boolean;
  productCount: number;
  ragStatus?: RagStatusDto;
}

export interface CustomProductDto {
  id: string;
  sku: string;
  slotNumber: number;
  title: string;
  collection: string;
  department: 'men' | 'women' | 'kids-baby' | 'home' | 'gifts' | 'sale';
  subcategory: string;
  price: number;
  originalPrice?: number;
  stock: number;
  active: boolean;
  colorKey: string;
  image: string;
  materialCert: string;
  styleTag: string;
  badge: string;
}

export interface BusinessAnalyticsDto {
  kpis: {
    totalRevenue: number;
    totalOrders: number;
    activeOrders: number;
    pendingOrders?: number;
    aov: number;
    mobilePct: number;
    conversionRate?: number;
    totalProducts: number;
    activeProducts: number;
    lowStockCount: number;
    aiResolvedPct: number;
    needsHumanCount: number;
    abandonedOpenCount: number;
    abandonedOpenValue: number;
    vipCustomerCount: number;
  };
  funnel: {
    views: number;
    addToBag: number;
    checkout: number;
    purchased: number;
  };
}

export interface BootstrapResponse {
  backendStatus: BackendStatus;
  orders: AdminOrder[];
  productOverrides: Record<string, AdminProductOverride>;
  customProducts?: CustomProductDto[];
  existingProductIds?: string[];
  aiConversations: AiConversation[];
  knowledgeRules: AiKnowledgeRule[];
  promoCodes: PromoCodeItem[];
  abandonedCarts: AbandonedCart[];
  reviews: ReviewModerationItem[];
  appointments: BoutiqueAppointment[];
  auditLogs: AuditLogEntry[];
  analytics?: BusinessAnalyticsDto;
}

export interface AiChatApiResponse {
  conversation: AiConversation;
  reply: string;
  intent: AiConversation['intent'];
  escalate: boolean;
  suggestions: AiProductSuggestion[];
  engine: string;
  ragSources?: RagSourceDto[];
}

export interface AiCopilotApiResponse {
  answer: string;
  engine: string;
  ragSources?: RagSourceDto[];
}

export interface AuthUser {
  id: number;
  email: string;
  fullName: string;
  role: 'admin' | 'staff' | 'customer';
  city?: string;
}

export interface AuthLoginResponse {
  token: string;
  user: AuthUser;
}

export const ADMIN_AUTH_STORAGE_KEY = 'ms_admin_auth_v1';

function readSavedToken(): string | null {
  try {
    const raw = window.localStorage?.getItem(ADMIN_AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { token?: string };
    return parsed?.token ?? null;
  } catch {
    return null;
  }
}

function canCallApi(): boolean {
  if (typeof window === 'undefined' || typeof fetch !== 'function') return false;
  const proto = window.location?.protocol ?? '';
  if (proto !== 'http:' && proto !== 'https:') return false;
  // Skip live network fetches in Vitest / jsdom environments
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  if (ua.includes('jsdom') || ua.includes('HappyDOM')) return false;
  return true;
}

function resolveApiBase(): string {
  const envBase = (import.meta as { env?: Record<string, string | undefined> }).env?.VITE_API_URL;
  if (envBase) return envBase.replace(/\/$/, '');
  if (typeof window !== 'undefined') {
    const { hostname, port } = window.location;
    if ((hostname === '127.0.0.1' || hostname === 'localhost') && port === '5173') {
      return `http://${hostname}:8000`;
    }
  }
  return '';
}

async function safeJsonFetch<T>(path: string, init?: RequestInit): Promise<T | null> {
  if (!canCallApi()) return null;
  try {
    const url = `${resolveApiBase()}${path}`;
    const token = readSavedToken();
    const res = await fetch(url, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(init?.headers ?? {}),
      },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function apiAuthLogin(
  email: string,
  password: string
): Promise<{ ok: true; data: AuthLoginResponse } | { ok: false; status: number; detail?: string }> {
  if (!canCallApi()) {
    return { ok: false, status: 0 };
  }
  try {
    const res = await fetch(`${resolveApiBase()}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const body = (await res.json().catch(() => null)) as AuthLoginResponse & { detail?: string } | null;
    if (!res.ok || !body?.token) {
      return { ok: false, status: res.status, detail: body?.detail };
    }
    return { ok: true, data: body };
  } catch {
    return { ok: false, status: 0 };
  }
}

export const apiAuthMe = (token: string) =>
  safeJsonFetch<{ user: AuthUser }>('/api/auth/me', {
    headers: { Authorization: `Bearer ${token}` },
  });

export const apiBootstrap = () => safeJsonFetch<BootstrapResponse>('/api/admin/bootstrap');

export const apiGetAnalytics = () => safeJsonFetch<BusinessAnalyticsDto>('/api/admin/analytics');

export const apiGetConversations = () =>
  safeJsonFetch<{ conversations: AiConversation[] }>('/api/ai/conversations');

export const apiReindexRag = () =>
  safeJsonFetch<RagStatusDto>('/api/rag/reindex', { method: 'POST' });

export const apiCreateOrder = (
  order: AdminOrder,
  promoCode?: string,
  discountAmount = 0
) =>
  safeJsonFetch<{ order: AdminOrder }>('/api/orders', {
    method: 'POST',
    body: JSON.stringify({
      id: order.id,
      customerName: order.customerName,
      customerEmail: order.customerEmail,
      city: order.city,
      paymentCategory: order.paymentCategory,
      paymentLabel: order.paymentLabel,
      deliveryMethod: order.deliveryMethod,
      deliveryCost: order.deliveryCost,
      promoCode: promoCode ?? null,
      discountAmount,
      device: order.device,
      items: order.items,
    }),
  });

export const apiCreateProduct = (payload: {
  title: string;
  department: string;
  subcategory: string;
  collection?: string;
  price: number;
  stock: number;
  image: string;
  badge?: string;
}) =>
  safeJsonFetch<{ product: CustomProductDto }>('/api/products', {
    method: 'POST',
    body: JSON.stringify(payload),
  });

export const apiUploadProductImage = (filename: string, dataUrl: string) =>
  safeJsonFetch<{ url: string; filename: string }>('/api/uploads/image', {
    method: 'POST',
    body: JSON.stringify({ filename, dataUrl }),
  });

export const apiDeleteProduct = (slotId: string) =>
  safeJsonFetch<{ deleted: boolean; id: string }>(
    `/api/products/${encodeURIComponent(slotId)}`,
    { method: 'DELETE' }
  );

export const apiCreateReview = (payload: {
  slotId: string;
  productTitle: string;
  author: string;
  rating: number;
  comment: string;
}) =>
  safeJsonFetch<{ review: ReviewModerationItem }>('/api/reviews', {
    method: 'POST',
    body: JSON.stringify(payload),
  });

export const apiCreateAppointment = (payload: {
  customerName: string;
  boutique: string;
  date: string;
  serviceEn: string;
  serviceVi: string;
}) =>
  safeJsonFetch<{ appointment: BoutiqueAppointment }>('/api/appointments', {
    method: 'POST',
    body: JSON.stringify(payload),
  });

export const apiUpdateOrderStatus = (orderId: string, status: OrderStatus) =>
  safeJsonFetch<{ orderId: string; status: OrderStatus; paid: boolean }>('/api/orders/status', {
    method: 'PATCH',
    body: JSON.stringify({ orderId, status }),
  });

export const apiPatchProduct = (slotId: string, patch: AdminProductOverride) =>
  safeJsonFetch<{ id: string; title?: string; image?: string; price: number; stock: number; active: boolean }>(
    `/api/products/${encodeURIComponent(slotId)}`,
    {
      method: 'PATCH',
      body: JSON.stringify(patch),
    }
  );

export const apiAiChat = (
  message: string,
  language: Language,
  conversationId = 'conv-live-guest',
  currentSlotId?: string
) =>
  safeJsonFetch<AiChatApiResponse>('/api/ai/chat', {
    method: 'POST',
    body: JSON.stringify({
      message,
      language,
      conversationId,
      ...(currentSlotId ? { currentSlotId } : {}),
    }),
  });

export const apiAiCopilot = (question: string, language: Language) =>
  safeJsonFetch<AiCopilotApiResponse>('/api/ai/copilot', {
    method: 'POST',
    body: JSON.stringify({ question, language }),
  });

export const apiAdminAgentReply = (convId: string, text: string) =>
  safeJsonFetch<{ conversation: AiConversation }>(
    `/api/ai/conversations/${encodeURIComponent(convId)}/reply`,
    {
      method: 'POST',
      body: JSON.stringify({ text }),
    }
  );

export const apiMarkConversationStatus = (convId: string, status: AiConversation['status']) =>
  safeJsonFetch<{ id: string; status: AiConversation['status'] }>(
    `/api/ai/conversations/${encodeURIComponent(convId)}/status`,
    {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }
  );

export const apiToggleKnowledgeRule = (ruleId: string) =>
  safeJsonFetch<{ id: string; enabled: boolean }>(
    `/api/knowledge/${encodeURIComponent(ruleId)}/toggle`,
    { method: 'PATCH' }
  );

export const apiCreateKnowledgeRule = (topicVi: string, contentVi: string) =>
  safeJsonFetch<{ rule: AiKnowledgeRule }>('/api/knowledge', {
    method: 'POST',
    body: JSON.stringify({ topicVi, contentVi }),
  });

export const apiTogglePromoCode = (code: string) =>
  safeJsonFetch<{ code: string; active: boolean }>(
    `/api/promos/${encodeURIComponent(code)}/toggle`,
    { method: 'PATCH' }
  );

export const apiCreatePromoCode = (code: string, discountPct: number, maxUses: number) =>
  safeJsonFetch<{ promo: PromoCodeItem }>('/api/promos', {
    method: 'POST',
    body: JSON.stringify({ code, discountPct, maxUses }),
  });

export const apiRemindAbandonedCart = (cartId: string) =>
  safeJsonFetch<{ id: string; reminded: boolean }>(
    `/api/abandoned-carts/${encodeURIComponent(cartId)}/remind`,
    { method: 'PATCH' }
  );

export const apiUpdateReviewStatus = (reviewId: string, status: ReviewModerationItem['status']) =>
  safeJsonFetch<{ id: string; status: ReviewModerationItem['status'] }>(
    `/api/reviews/${encodeURIComponent(reviewId)}`,
    {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }
  );

export const apiUpdateAppointmentStatus = (
  aptId: string,
  status: BoutiqueAppointment['status']
) =>
  safeJsonFetch<{ id: string; status: BoutiqueAppointment['status'] }>(
    `/api/appointments/${encodeURIComponent(aptId)}`,
    {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }
  );

export const apiTrackEvent = (
  eventType: string,
  slotId?: string,
  metadata?: Record<string, unknown>
) =>
  safeJsonFetch<{ recorded: boolean }>('/api/events', {
    method: 'POST',
    body: JSON.stringify({
      eventType,
      slotId: slotId ?? null,
      device:
        typeof window !== 'undefined' && window.innerWidth < 1024 ? 'Mobile' : 'Desktop',
      metadata: metadata ?? null,
    }),
  });
