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

export interface BackendStatus {
  connected: boolean;
  dbEngine: string;
  aiEngine: string;
  geminiConfigured: boolean;
  productCount: number;
}

export interface BootstrapResponse {
  backendStatus: BackendStatus;
  orders: AdminOrder[];
  productOverrides: Record<string, AdminProductOverride>;
  aiConversations: AiConversation[];
  knowledgeRules: AiKnowledgeRule[];
  promoCodes: PromoCodeItem[];
  abandonedCarts: AbandonedCart[];
  reviews: ReviewModerationItem[];
  appointments: BoutiqueAppointment[];
  auditLogs: AuditLogEntry[];
}

export interface AiChatApiResponse {
  conversation: AiConversation;
  reply: string;
  intent: AiConversation['intent'];
  escalate: boolean;
  suggestions: AiProductSuggestion[];
  engine: string;
}

export interface AiCopilotApiResponse {
  answer: string;
  engine: string;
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
    const res = await fetch(url, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        ...(init?.headers ?? {}),
      },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export const apiBootstrap = () => safeJsonFetch<BootstrapResponse>('/api/admin/bootstrap');

export const apiCreateOrder = (order: AdminOrder) =>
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
      device: order.device,
      items: order.items,
    }),
  });

export const apiUpdateOrderStatus = (orderId: string, status: OrderStatus) =>
  safeJsonFetch<{ orderId: string; status: OrderStatus; paid: boolean }>('/api/orders/status', {
    method: 'PATCH',
    body: JSON.stringify({ orderId, status }),
  });

export const apiPatchProduct = (slotId: string, patch: AdminProductOverride) =>
  safeJsonFetch<{ id: string; price: number; stock: number; active: boolean }>(
    `/api/products/${encodeURIComponent(slotId)}`,
    {
      method: 'PATCH',
      body: JSON.stringify(patch),
    }
  );

export const apiAiChat = (message: string, language: Language, conversationId = 'conv-live-guest') =>
  safeJsonFetch<AiChatApiResponse>('/api/ai/chat', {
    method: 'POST',
    body: JSON.stringify({ message, language, conversationId }),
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
