import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  Bot,
  Check,
  Download,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Package,
  Plus,
  Printer,
  RefreshCw,
  Send,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { DEPARTMENT_META, formatCompactCurrency, formatPrice, type DepartmentSlug } from '../data/slots';
import {
  SIZE_RETURN_INSIGHTS,
  exportRowsToCsv,
  generateAiCopilotReply,
  getDefaultStockForSlot,
  type AdminOrder,
  type OrderStatus,
} from '../data/adminData';
import { useStore } from '../context/StoreContext';
import {
  ADMIN_AUTH_STORAGE_KEY,
  apiAiCopilot,
  apiAuthMe,
  apiReindexRag,
  apiUploadProductImage,
  type AuthLoginResponse,
  type RagSourceDto,
  type RagStatusDto,
} from '../services/api';
import { DEPT_META_VI, translateProductTitle } from '../i18n/translations';
import { BrandLogo } from '../components/BrandLogo';
import { AdminLoginGate } from '../components/AdminLoginGate';
import { RichAiText } from '../components/RichAiText';
import '../styles/admin.css';

type AdminTab =
  | 'overview'
  | 'analytics'
  | 'ai-care'
  | 'products'
  | 'orders'
  | 'customers'
  | 'settings';

const REVENUE_SERIES: Record<'7d' | '30d' | 'q4', { label: string; value: number }[]> = {
  '7d': [
    { label: 'T2', value: 1840 },
    { label: 'T3', value: 2490 },
    { label: 'T4', value: 2120 },
    { label: 'T5', value: 3280 },
    { label: 'T6', value: 4150 },
    { label: 'T7', value: 5390 },
    { label: 'CN', value: 4820 },
  ],
  '30d': [
    { label: 'Tuần 1', value: 14200 },
    { label: 'Tuần 2', value: 18600 },
    { label: 'Tuần 3', value: 21900 },
    { label: 'Tuần 4', value: 26450 },
  ],
  q4: [
    { label: 'Tháng 10', value: 58400 },
    { label: 'Tháng 11', value: 74200 },
    { label: 'Tháng 12', value: 92800 },
  ],
};

const ORDER_STATUS_META: Record<
  OrderStatus,
  { en: string; vi: string; tone: 'amber' | 'navy' | 'gold' | 'green' | 'red' }
> = {
  pending: { en: 'Pending', vi: 'Chờ xác nhận', tone: 'amber' },
  packing: { en: 'Packing (Navy Box)', vi: 'Đang đóng gói', tone: 'gold' },
  shipping: { en: 'In Transit', vi: 'Đang giao hàng', tone: 'navy' },
  completed: { en: 'Completed', vi: 'Hoàn tất', tone: 'green' },
  cancelled: { en: 'Cancelled', vi: 'Đã hủy', tone: 'red' },
  returned: { en: 'Returned', vi: 'Đổi / Trả', tone: 'red' },
};

const REVIEW_STATUS_LABEL: Record<'approved' | 'pending' | 'hidden', { vi: string; en: string }> = {
  approved: { vi: 'Đã duyệt', en: 'Approved' },
  pending: { vi: 'Chờ duyệt', en: 'Pending' },
  hidden: { vi: 'Đã ẩn', en: 'Hidden' },
};

const APPOINTMENT_STATUS_LABEL: Record<'confirmed' | 'pending' | 'completed', { vi: string; en: string }> = {
  confirmed: { vi: 'Đã xác nhận', en: 'Confirmed' },
  pending: { vi: 'Chờ xác nhận', en: 'Pending' },
  completed: { vi: 'Hoàn thành', en: 'Completed' },
};

export const AdminPage: React.FC = () => {
  const {
    language,
    setLanguage,
    orders,
    updateOrderStatus,
    productOverrides,
    updateProductOverride,
    aiConversations,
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
    updateReviewStatus,
    appointments,
    updateAppointmentStatus,
    auditLogs,
    wishlistIds,
    backendStatus,
    catalogProducts,
    createProduct,
    deleteProduct,
  } = useStore();

  const isVi = language === 'vi';

  // JWT Admin session state (persisted in localStorage & verified against /api/auth/me)
  const [adminSession, setAdminSession] = useState<AuthLoginResponse | null>(() => {
    try {
      const raw = window.localStorage?.getItem(ADMIN_AUTH_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as AuthLoginResponse;
      if (parsed?.token && parsed?.user && (parsed.user.role === 'admin' || parsed.user.role === 'staff')) {
        return parsed;
      }
      return null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (!adminSession?.token || !backendStatus.connected) return;
    if (adminSession.token.startsWith('local-jwt-')) return;
    let cancelled = false;
    void apiAuthMe(adminSession.token).then((res) => {
      if (cancelled) return;
      if (!res?.user || (res.user.role !== 'admin' && res.user.role !== 'staff')) {
        setAdminSession(null);
        try {
          window.localStorage?.removeItem(ADMIN_AUTH_STORAGE_KEY);
        } catch {
          // ignore
        }
      }
    });
    return () => {
      cancelled = true;
    };
  }, [adminSession?.token, backendStatus.connected]);

  const handleAdminAuthenticated = (session: AuthLoginResponse) => {
    setAdminSession(session);
    try {
      window.localStorage?.setItem(ADMIN_AUTH_STORAGE_KEY, JSON.stringify(session));
    } catch {
      // ignore
    }
  };

  const handleAdminLogout = () => {
    setAdminSession(null);
    setActiveTab('overview');
    try {
      window.localStorage?.removeItem(ADMIN_AUTH_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [chartRange, setChartRange] = useState<'7d' | '30d' | 'q4'>('7d');

  // AI Business Copilot state
  const [copilotInput, setCopilotInput] = useState('');
  const [copilotLoading, setCopilotLoading] = useState(false);
  const copilotEndRef = useRef<HTMLDivElement>(null);
  const [copilotHistory, setCopilotHistory] = useState<
    { role: 'admin' | 'ai'; text: string; ragSources?: RagSourceDto[] }[]
  >([
    {
      role: 'ai',
      text: isVi
        ? 'Xin chào Quản trị viên. Tôi là Maison Solène AI Business Copilot — hãy hỏi về doanh thu theo nhóm hàng, cơ cấu 5 phương thức thanh toán, sản phẩm sắp hết kho hoặc giỏ hàng bỏ quên.'
        : 'Welcome, Admin. I am Maison Solène AI Business Copilot—ask about department revenue, payment mix, low-stock alerts, or abandoned cart recovery.',
    },
  ]);

  // Hybrid RAG Vector Index state
  const [ragStatusOverride, setRagStatusOverride] = useState<RagStatusDto | null>(null);
  const [reindexingRag, setReindexingRag] = useState(false);
  const [ragFeedback, setRagFeedback] = useState('');
  const activeRagStatus = ragStatusOverride ?? backendStatus.ragStatus ?? null;

  // AI Inbox state
  const [inboxFilter, setInboxFilter] = useState<'all' | 'needs-human' | 'human-replied' | 'ai-resolved'>('all');
  const [selectedConvId, setSelectedConvId] = useState<string>(aiConversations[1]?.id ?? aiConversations[0]?.id ?? '');
  const [agentReply, setAgentReply] = useState('');
  const [syncingInbox, setSyncingInbox] = useState(false);
  const inboxEndRef = useRef<HTMLDivElement>(null);
  const [newKbTopic, setNewKbTopic] = useState('');
  const [newKbContent, setNewKbContent] = useState('');

  // Products state
  const [prodSearch, setProdSearch] = useState('');
  const [prodDept, setProdDept] = useState<'all' | DepartmentSlug>('all');
  const [lowStockOnly, setLowStockOnly] = useState(false);
  const [editingProdId, setEditingProdId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editImage, setEditImage] = useState('');
  const [editPrice, setEditPrice] = useState('');
  const [editStock, setEditStock] = useState('');
  const [confirmDeleteProdId, setConfirmDeleteProdId] = useState<string | null>(null);
  const [showAddProdForm, setShowAddProdForm] = useState(false);
  const [newProdTitle, setNewProdTitle] = useState('');
  const [newProdDept, setNewProdDept] = useState<DepartmentSlug>('women');
  const [newProdSub, setNewProdSub] = useState('New Arrivals');
  const [newProdPrice, setNewProdPrice] = useState('395');
  const [newProdStock, setNewProdStock] = useState('15');
  const [newProdImage, setNewProdImage] = useState('/images/studio/01_women_sweater.jpg');
  const [newProdImageStatus, setNewProdImageStatus] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);

  const handleProductImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setNewProdImageStatus(isVi ? 'Vui lòng chọn tệp hình ảnh (JPG, PNG, WEBP).' : 'Please select an image file (JPG, PNG, WEBP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!dataUrl) return;
      setNewProdImage(dataUrl);
      setUploadingImage(true);
      setNewProdImageStatus(isVi ? `Đang tải ảnh "${file.name}"...` : `Uploading "${file.name}"...`);
      void apiUploadProductImage(file.name, dataUrl).then((res) => {
        setUploadingImage(false);
        if (res?.url) {
          setNewProdImage(res.url);
          setNewProdImageStatus(isVi ? `Đã tải ảnh: ${file.name}` : `Uploaded: ${file.name}`);
        } else {
          setNewProdImageStatus(isVi ? `Đã chọn ảnh cục bộ: ${file.name}` : `Loaded local image: ${file.name}`);
        }
      });
    };
    reader.readAsDataURL(file);
  };

  // Orders state
  const [orderStatusFilter, setOrderStatusFilter] = useState<'all' | OrderStatus>('all');
  const [orderSearch, setOrderSearch] = useState('');
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  // Promo form state
  const [newPromoCode, setNewPromoCode] = useState('');
  const [newPromoPct, setNewPromoPct] = useState('15');
  const [newPromoMax, setNewPromoMax] = useState('200');
  const [exportFeedback, setExportFeedback] = useState('');

  // Derived real-time metrics
  const validOrders = useMemo(
    () => orders.filter((o) => o.status !== 'cancelled' && o.status !== 'returned'),
    [orders]
  );
  const totalRevenue = useMemo(
    () => validOrders.reduce((sum, o) => sum + o.total, 0),
    [validOrders]
  );
  const averageOrderValue = useMemo(
    () => (validOrders.length > 0 ? totalRevenue / validOrders.length : 0),
    [totalRevenue, validOrders.length]
  );
  const mobileOrderPct = useMemo(() => {
    if (analytics?.kpis?.mobilePct !== undefined && orders.length === analytics.kpis.totalOrders) {
      return analytics.kpis.mobilePct;
    }
    if (orders.length === 0) return 0;
    const mobileCnt = orders.filter((o) => o.device === 'Mobile').length;
    return Math.round((mobileCnt / orders.length) * 100);
  }, [analytics, orders]);

  const liveFunnel = useMemo(() => {
    const views = analytics?.funnel?.views ?? 1240;
    const addToBag = analytics?.funnel?.addToBag ?? 284;
    const checkout = analytics?.funnel?.checkout ?? 86;
    const purchased = Math.max(analytics?.funnel?.purchased ?? 0, validOrders.length);
    const safeViews = Math.max(1, views);
    return {
      views,
      addToBag,
      checkout,
      purchased,
      conversionRate: Number(((purchased / safeViews) * 100).toFixed(2)),
      rows: [
        { step: isVi ? '1. Lượt Xem Sản Phẩm' : '1. Product Views', count: views, pct: 100 },
        {
          step: isVi ? '2. Thêm Vào Giỏ Hàng' : '2. Added to Bag',
          count: addToBag,
          pct: Number(((addToBag / safeViews) * 100).toFixed(1)),
        },
        {
          step: isVi ? '3. Vào Trang Thanh Toán' : '3. Reached Checkout',
          count: checkout,
          pct: Number(((checkout / safeViews) * 100).toFixed(1)),
        },
        {
          step: isVi ? '4. Hoàn Tất Đơn Hàng' : '4. Completed Orders',
          count: purchased,
          pct: Number(((purchased / safeViews) * 100).toFixed(2)),
        },
      ],
    };
  }, [analytics, validOrders.length, isVi]);

  // Live 2-way sync: refresh SQLite BI analytics on tab view & poll AI CSKH conversations every 4s
  useEffect(() => {
    if (!adminSession || !backendStatus.connected) return;
    if (activeTab === 'overview' || activeTab === 'analytics') {
      void refreshAnalytics();
    }
    if (activeTab === 'ai-care' || activeTab === 'overview') {
      void refreshConversations();
      const timer = window.setInterval(() => {
        void refreshConversations();
      }, 4000);
      return () => window.clearInterval(timer);
    }
    return undefined;
  }, [adminSession, backendStatus.connected, activeTab, refreshAnalytics, refreshConversations]);

  // Smooth auto-scroll Copilot thread when new insight arrives
  useEffect(() => {
    if (activeTab !== 'analytics') return;
    if (typeof copilotEndRef.current?.scrollIntoView === 'function') {
      copilotEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [activeTab, copilotHistory.length, copilotLoading]);

  const needsHumanCount = useMemo(
    () => aiConversations.filter((c) => c.status === 'needs-human').length,
    [aiConversations]
  );
  const aiResolvedPct = useMemo(() => {
    if (aiConversations.length === 0) return 100;
    const auto = aiConversations.filter((c) => c.status === 'ai-resolved').length;
    return Math.round((auto / aiConversations.length) * 100);
  }, [aiConversations]);

  const enrichedProducts = useMemo(
    () =>
      catalogProducts.map((slot, index) => {
        const ov = productOverrides[slot.id];
        return {
          slot,
          price: ov?.price ?? slot.price,
          stock: ov?.stock ?? getDefaultStockForSlot(slot, index),
          active: ov?.active ?? true,
        };
      }),
    [catalogProducts, productOverrides]
  );

  const lowStockProducts = useMemo(
    () => enrichedProducts.filter((p) => p.stock <= 8),
    [enrichedProducts]
  );

  const filteredProducts = useMemo(() => {
    const q = prodSearch.trim().toLowerCase();
    return enrichedProducts.filter((p) => {
      if (prodDept !== 'all' && p.slot.department !== prodDept) return false;
      if (lowStockOnly && p.stock > 8) return false;
      if (
        q &&
        !p.slot.title.toLowerCase().includes(q) &&
        !p.slot.sku.toLowerCase().includes(q) &&
        !p.slot.subcategory.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [enrichedProducts, prodDept, lowStockOnly, prodSearch]);

  const deptRevenueList = useMemo(() => {
    const sums: Record<DepartmentSlug, number> = {
      women: 0,
      men: 0,
      'kids-baby': 0,
      home: 0,
      gifts: 0,
      sale: 0,
    };
    for (const o of validOrders) {
      for (const it of o.items) {
        sums[it.department] = (sums[it.department] ?? 0) + it.price * it.quantity;
      }
    }
    const maxVal = Math.max(1, ...Object.values(sums));
    return (Object.keys(DEPARTMENT_META) as DepartmentSlug[]).map((slug) => ({
      slug,
      label: isVi ? DEPT_META_VI[slug].label : DEPARTMENT_META[slug].label,
      revenue: sums[slug],
      pct: Math.round((sums[slug] / maxVal) * 100),
    }));
  }, [validOrders, isVi]);

  const paymentBreakdown = useMemo(() => {
    const map: Record<string, { label: string; count: number; total: number }> = {
      vietqr: { label: 'VietQR / Bank Transfer', count: 0, total: 0 },
      ewallet: { label: 'MoMo / VNPay / ZaloPay', count: 0, total: 0 },
      card: { label: 'Credit / Debit Card', count: 0, total: 0 },
      cod: { label: 'Cash on Delivery (COD)', count: 0, total: 0 },
      express: { label: 'Apple Pay / PayPal', count: 0, total: 0 },
    };
    for (const o of orders) {
      const bucket = map[o.paymentCategory];
      if (bucket) {
        bucket.count += 1;
        bucket.total += o.total;
      }
    }
    return Object.entries(map).map(([id, data]) => ({ id, ...data }));
  }, [orders]);

  const filteredOrders = useMemo(() => {
    const q = orderSearch.trim().toLowerCase();
    return orders.filter((o) => {
      if (orderStatusFilter !== 'all' && o.status !== orderStatusFilter) return false;
      if (!q) return true;
      return (
        o.id.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.customerEmail.toLowerCase().includes(q) ||
        o.city.toLowerCase().includes(q)
      );
    });
  }, [orders, orderStatusFilter, orderSearch]);

  const handlePrintInvoice = (order: AdminOrder) => {
    const esc = (s: string) =>
      s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const itemsHtml = order.items
      .map(
        (it) =>
          `<tr>
            <td style="padding:8px;border-bottom:1px solid #e5e2db">${esc(it.title)} (${esc(it.colorLabel)} · ${esc(it.size)})</td>
            <td style="padding:8px;border-bottom:1px solid #e5e2db;text-align:center">${it.quantity}</td>
            <td style="padding:8px;border-bottom:1px solid #e5e2db;text-align:right">${esc(formatPrice(it.price * it.quantity, language))}</td>
          </tr>`
      )
      .join('');
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>${esc(order.id)} — Maison Solène</title>
      <style>body{font-family:Georgia,serif;color:#041e3a;padding:32px;max-width:720px;margin:auto}h1{letter-spacing:.18em;font-size:22px;margin:0}table{width:100%;border-collapse:collapse;margin-top:20px;font-family:system-ui,sans-serif;font-size:13px}th{text-align:left;padding:8px;border-bottom:2px solid #041e3a}</style>
      </head><body>
      <h1>MAISON SOLÈNE</h1>
      <p style="font-family:system-ui,sans-serif;font-size:13px;color:#555">${isVi ? 'Hóa đơn bán hàng' : 'Official Atelier Invoice'} · <strong>${esc(order.id)}</strong> · ${esc(order.createdAt)}</p>
      <hr style="border:none;border-top:1px solid #c5a869;margin:16px 0" />
      <p style="font-family:system-ui,sans-serif;font-size:13px"><strong>${isVi ? 'Khách hàng:' : 'Client:'}</strong> ${esc(order.customerName)} (${esc(order.customerEmail)})<br/>
      <strong>${isVi ? 'Khu vực:' : 'City:'}</strong> ${esc(order.city)} · <strong>${isVi ? 'Giao hàng:' : 'Delivery:'}</strong> ${esc(order.deliveryMethod)}<br/>
      <strong>${isVi ? 'Thanh toán:' : 'Payment:'}</strong> ${esc(order.paymentLabel)} (${order.paid ? (isVi ? 'Đã thanh toán' : 'Paid') : 'COD'})</p>
      <table><thead><tr><th>${isVi ? 'Sản phẩm' : 'Item'}</th><th style="text-align:center">${isVi ? 'SL' : 'Qty'}</th><th style="text-align:right">${isVi ? 'Thành tiền' : 'Amount'}</th></tr></thead><tbody>${itemsHtml}</tbody></table>
      <p style="text-align:right;font-family:system-ui,sans-serif;font-size:16px;margin-top:18px"><strong>${isVi ? 'Tổng thanh toán:' : 'Total:'} ${esc(formatPrice(order.total, language))}</strong></p>
      </body></html>`;
    const win = window.open('', '_blank', 'width=800,height=720');
    if (!win) return;
    win.document.open();
    win.document.write(html);
    win.document.close();
    win.focus();
    win.print();
  };

  const filteredConversations = useMemo(
    () =>
      inboxFilter === 'all'
        ? aiConversations
        : aiConversations.filter((c) => c.status === inboxFilter),
    [aiConversations, inboxFilter]
  );
  const activeConversation =
    aiConversations.find((c) => c.id === selectedConvId) ?? filteredConversations[0] ?? aiConversations[0];

  useEffect(() => {
    if (activeTab !== 'ai-care') return;
    if (typeof inboxEndRef.current?.scrollIntoView === 'function') {
      inboxEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [activeTab, activeConversation?.id, activeConversation?.messages.length]);

  const customersList = useMemo(() => {
    const byEmail = new Map<
      string,
      { name: string; email: string; city: string; ordersCount: number; spend: number; lastDate: string }
    >();
    for (const o of orders) {
      const cur = byEmail.get(o.customerEmail);
      if (cur) {
        cur.ordersCount += 1;
        cur.spend += o.total;
      } else {
        byEmail.set(o.customerEmail, {
          name: o.customerName,
          email: o.customerEmail,
          city: o.city,
          ordersCount: 1,
          spend: o.total,
          lastDate: o.createdAt,
        });
      }
    }
    return Array.from(byEmail.values()).sort((a, b) => b.spend - a.spend);
  }, [orders]);

  const askCopilot = (question: string) => {
    const clean = question.trim();
    if (!clean || copilotLoading) return;
    setCopilotInput('');
    if (backendStatus.connected) {
      setCopilotLoading(true);
      setCopilotHistory((prev) => [...prev, { role: 'admin', text: clean }]);
      void apiAiCopilot(clean, language)
        .then((res) => {
          const reply =
            res?.answer ??
            generateAiCopilotReply(clean, language, orders, productOverrides, abandonedCarts);
          setCopilotHistory((prev) => [
            ...prev,
            { role: 'ai', text: reply, ragSources: res?.ragSources },
          ]);
        })
        .finally(() => {
          setCopilotLoading(false);
        });
      return;
    }
    const reply = generateAiCopilotReply(clean, language, orders, productOverrides, abandonedCarts);
    setCopilotHistory((prev) => [...prev, { role: 'admin', text: clean }, { role: 'ai', text: reply }]);
  };

  const handleExportReport = () => {
    exportRowsToCsv(
      'maison-solene-business-report.csv',
      ['Order ID', 'Customer', 'City', 'Device', 'Payment Method', 'Status', 'Total (USD)', 'Created At'],
      orders.map((o) => [o.id, o.customerName, o.city, o.device, o.paymentLabel, o.status, o.total, o.createdAt])
    );
    setExportFeedback(
      isVi ? 'Đã xuất báo cáo maison-solene-business-report.csv' : 'Exported maison-solene-business-report.csv'
    );
    window.setTimeout(() => setExportFeedback(''), 3500);
  };

  const handleExportInventory = () => {
    exportRowsToCsv(
      'maison-solene-inventory-156.csv',
      ['SKU', 'Title', 'Department', 'Subcategory', 'Price (USD)', 'Stock', 'Status'],
      enrichedProducts.map((p) => [
        p.slot.sku,
        p.slot.title,
        p.slot.department,
        p.slot.subcategory,
        p.price,
        p.stock,
        p.active ? 'Active' : 'Hidden',
      ])
    );
    setExportFeedback(
      isVi ? 'Đã xuất tồn kho 156 sản phẩm (.csv)' : 'Exported 156-SKU inventory (.csv)'
    );
    window.setTimeout(() => setExportFeedback(''), 3500);
  };

  const allNavItems: {
    id: AdminTab;
    labelVi: string;
    labelEn: string;
    icon: React.FC<{ size?: number }>;
    badge?: number;
    roles: ('admin' | 'staff')[];
  }[] = [
    { id: 'overview', labelVi: 'Tổng Quan', labelEn: 'Overview', icon: LayoutDashboard, roles: ['admin', 'staff'] },
    { id: 'analytics', labelVi: 'Phân Tích AI & BI', labelEn: 'AI Analytics & BI', icon: BarChart3, roles: ['admin'] },
    { id: 'ai-care', labelVi: 'Trợ Lý AI & CSKH', labelEn: 'AI Care & Inbox', icon: Bot, badge: needsHumanCount, roles: ['admin', 'staff'] },
    { id: 'products', labelVi: 'Sản Phẩm', labelEn: 'Products', icon: Package, roles: ['admin'] },
    { id: 'orders', labelVi: 'Đơn Hàng & Thanh Toán', labelEn: 'Orders & Payments', icon: ShoppingBag, badge: orders.filter((o) => o.status === 'pending').length, roles: ['admin', 'staff'] },
    { id: 'customers', labelVi: 'Khách Hàng & Lịch Hẹn', labelEn: 'CRM & Reviews', icon: Users, roles: ['admin', 'staff'] },
    { id: 'settings', labelVi: 'Khuyến Mãi & Hệ Thống', labelEn: 'Promos & Audit', icon: Settings, roles: ['admin'] },
  ];

  const currentRole: 'admin' | 'staff' = adminSession?.user.role === 'staff' ? 'staff' : 'admin';
  const navItems = allNavItems.filter((item) => item.roles.includes(currentRole));

  const liveRevenueSeries = useMemo(() => {
    // Aggregate real valid orders from SQLite onto the 7d / 30d / Q4 time-series dynamically
    const recentOrderSumByDay: Record<string, number> = {};
    let totalLiveOrdersRev = 0;
    for (const o of validOrders) {
      totalLiveOrdersRev += o.total;
      const day = o.createdAt.slice(0, 10);
      recentOrderSumByDay[day] = (recentOrderSumByDay[day] ?? 0) + o.total;
    }
    const base7 = REVENUE_SERIES['7d'];
    const dynamic7 = base7.map((pt, idx) => {
      if (idx === base7.length - 1) {
        const todayStr = new Date().toISOString().slice(0, 10);
        const todayRev = recentOrderSumByDay[todayStr] ?? 0;
        const dec19Rev = recentOrderSumByDay['2026-12-19'] ?? 0;
        return { label: isVi ? 'Hôm nay' : 'Today', value: Math.round(dec19Rev + todayRev) || Math.round(totalLiveOrdersRev) };
      }
      if (idx === base7.length - 2) {
        const dec18Rev = recentOrderSumByDay['2026-12-18'] ?? 0;
        return { ...pt, value: Math.round(pt.value + dec18Rev) };
      }
      return pt;
    });
    const base30 = REVENUE_SERIES['30d'];
    const dynamic30 = base30.map((pt, idx) =>
      idx === base30.length - 1 ? { ...pt, value: Math.round(pt.value + totalLiveOrdersRev) } : pt
    );
    const baseQ4 = REVENUE_SERIES.q4;
    const dynamicQ4 = baseQ4.map((pt, idx) =>
      idx === baseQ4.length - 1 ? { ...pt, value: Math.round(pt.value + totalLiveOrdersRev) } : pt
    );
    return { '7d': dynamic7, '30d': dynamic30, q4: dynamicQ4 };
  }, [validOrders, isVi]);

  const activeSeries = liveRevenueSeries[chartRange];
  const maxSeriesVal = Math.max(...activeSeries.map((d) => d.value), 1);

  if (!adminSession) {
    return <AdminLoginGate onAuthenticated={handleAdminAuthenticated} />;
  }

  return (
    <div className="ms-admin-shell">
      {mobileNavOpen && (
        <div
          className="ms-admin-backdrop"
          onClick={() => setMobileNavOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`ms-admin-sidebar ${mobileNavOpen ? 'is-mobile-open' : ''}`}
        aria-label="Admin navigation"
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '26px', paddingInline: '6px' }}>
          <div>
            <BrandLogo variant="lockup" tone="white" size="sm" />
          </div>
          {mobileNavOpen && (
            <button
              type="button"
              onClick={() => setMobileNavOpen(false)}
              aria-label="Close admin menu"
              style={{ color: '#FFFFFF', padding: '6px' }}
            >
              <X size={18} />
            </button>
          )}
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`ms-admin-nav-btn ${active ? 'is-active' : ''}`}
                aria-current={active ? 'page' : undefined}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileNavOpen(false);
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
                  <Icon size={16} />
                  <span>{isVi ? item.labelVi : item.labelEn}</span>
                </span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    style={{
                      fontSize: '12px',
                      fontFamily: 'var(--font-mono)',
                      padding: '2px 7px',
                      borderRadius: '999px',
                      background: '#C5A869',
                      color: '#041E3A',
                      fontWeight: 700,
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div
          style={{
            marginTop: '20px',
            paddingTop: '16px',
            borderTop: '1px solid rgba(255,255,255,0.12)',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          <button
            type="button"
            onClick={handleAdminLogout}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '9px 12px',
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#FFFFFF',
              fontSize: '13px',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              background: 'rgba(255,255,255,0.06)',
            }}
          >
            <LogOut size={13} />
            <span>{isVi ? 'Đăng Xuất' : 'Sign Out'}</span>
          </button>
        </div>
      </aside>

      {/* MAIN WORKSPACE */}
      <div className="ms-admin-main">
        <header className="ms-admin-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              type="button"
              className="ms-admin-mobile-menu-btn"
              aria-label="Open admin navigation"
              onClick={() => setMobileNavOpen(true)}
            >
              <Menu size={18} />
            </button>
            <div>
              <h1 className="ms-serif" style={{ fontSize: 'clamp(24px, 3vw, 32px)', lineHeight: 1.1 }}>
                {isVi
                  ? navItems.find((n) => n.id === activeTab)?.labelVi
                  : navItems.find((n) => n.id === activeTab)?.labelEn}
              </h1>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            {exportFeedback && (
              <span className="ms-admin-badge is-green">
                <Check size={12} /> {exportFeedback}
              </span>
            )}
            <div style={{ display: 'inline-flex', border: '1px solid var(--ms-border)', borderRadius: '4px', overflow: 'hidden' }}>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                style={{
                  padding: '6px 10px',
                  fontSize: '13px',
                  fontWeight: 600,
                  background: language === 'en' ? 'var(--ms-navy)' : '#FFFFFF',
                  color: language === 'en' ? '#FFFFFF' : 'var(--ms-navy)',
                }}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('vi')}
                style={{
                  padding: '6px 10px',
                  fontSize: '13px',
                  fontWeight: 600,
                  background: language === 'vi' ? 'var(--ms-navy)' : '#FFFFFF',
                  color: language === 'vi' ? '#FFFFFF' : 'var(--ms-navy)',
                }}
              >
                VI
              </button>
            </div>
            <button type="button" className="ms-btn-outline" style={{ minHeight: '36px', paddingInline: '14px', fontSize: '13px' }} onClick={handleExportReport}>
              <Download size={14} />
              <span>{isVi ? 'XUẤT CSV' : 'EXPORT CSV'}</span>
            </button>
          </div>
        </header>

        <main className="ms-admin-content">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <>
              <section className="ms-admin-kpi-grid" aria-label="Key performance indicators">
                {[
                  {
                    label: isVi ? 'DOANH THU GHI NHẬN' : 'NET REVENUE',
                    value: formatPrice(totalRevenue, language),
                    sub: isVi
                      ? `TB đơn (AOV): ${formatPrice(averageOrderValue, language)}`
                      : `Avg Order (AOV): ${formatPrice(averageOrderValue, language)}`,
                    tone: 'is-green',
                  },
                  {
                    label: isVi ? 'TỔNG ĐƠN HÀNG' : 'TOTAL ORDERS',
                    value: String(orders.length),
                    sub: isVi
                      ? `${orders.filter((o) => o.status === 'pending').length} chờ xác nhận`
                      : `${orders.filter((o) => o.status === 'pending').length} pending review`,
                    tone: 'is-navy',
                  },
                  {
                    label: isVi ? 'TỶ LỆ CHUYỂN ĐỔI' : 'CONVERSION RATE',
                    value: `${liveFunnel.conversionRate}%`,
                    sub: isVi
                      ? `Di động chiếm ${mobileOrderPct}% đơn`
                      : `${mobileOrderPct}% Mobile checkout share`,
                    tone: 'is-gold',
                  },
                  {
                    label: isVi ? 'AI TỰ XỬ LÝ CSKH' : 'AI AUTO-RESOLUTION',
                    value: `${aiResolvedPct}%`,
                    sub: isVi ? `${needsHumanCount} phiên cần CSKH` : `${needsHumanCount} awaiting human agent`,
                    tone: needsHumanCount > 0 ? 'is-amber' : 'is-green',
                  },
                  {
                    label: isVi ? 'SẢN PHẨM SẮP HẾT KHO' : 'LOW STOCK ALERTS',
                    value: `${lowStockProducts.length} / ${enrichedProducts.length}`,
                    sub: isVi ? `Wishlist hiện tại: ${wishlistIds.length} lượt` : `Active wishlists: ${wishlistIds.length}`,
                    tone: lowStockProducts.length > 0 ? 'is-amber' : 'is-green',
                  },
                ].map((kpi) => (
                  <div key={kpi.label} className="ms-admin-card">
                    <p className="ms-eyebrow" style={{ color: 'var(--ms-muted)', fontSize: '12px' }}>
                      {kpi.label}
                    </p>
                    <p className="ms-serif" style={{ fontSize: '30px', marginBlock: '6px 8px', color: 'var(--ms-navy)' }}>
                      {kpi.value}
                    </p>
                    <span className={`ms-admin-badge ${kpi.tone}`}>{kpi.sub}</span>
                  </div>
                ))}
              </section>

              <div className="ms-admin-grid-2">
                {/* Revenue Trend Bar Chart */}
                <section className="ms-admin-card">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginBottom: '18px' }}>
                    <div>
                      <h2 className="ms-serif" style={{ fontSize: '24px' }}>
                        {isVi ? 'Biểu Đồ Tăng Trưởng Doanh Thu' : 'Revenue Trend'}
                      </h2>
                    </div>
                    <div style={{ display: 'inline-flex', gap: '6px' }}>
                      {(['7d', '30d', 'q4'] as const).map((r) => (
                        <button
                          key={r}
                          type="button"
                          className={`ms-pill ms-pill-outline ${chartRange === r ? 'is-active' : ''}`}
                          style={{ minHeight: '30px', paddingInline: '12px', fontSize: '13px' }}
                          onClick={() => setChartRange(r)}
                        >
                          {r === '7d' ? (isVi ? '7 Ngày' : '7 Days') : r === '30d' ? (isVi ? '30 Ngày' : '30 Days') : 'Q4'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'flex-end', gap: '14px', height: '210px', paddingTop: '20px' }}>
                    {activeSeries.map((pt) => {
                      const pct = Math.max(12, Math.round((pt.value / maxSeriesVal) * 100));
                      return (
                        <div
                          key={pt.label}
                          style={{
                            flex: 1,
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'flex-end',
                            alignItems: 'center',
                            gap: '8px',
                          }}
                        >
                          <span style={{ fontSize: '12.5px', fontFamily: 'var(--font-mono)', color: 'var(--ms-muted)' }}>
                            {formatCompactCurrency(pt.value, language)}
                          </span>
                          <div
                            style={{
                              width: '100%',
                              maxWidth: '48px',
                              height: `${pct}%`,
                              background: 'linear-gradient(180deg, #041E3A 0%, #1F3C5E 100%)',
                              borderTop: '3px solid #C5A869',
                              transition: 'height 260ms ease',
                            }}
                          />
                          <span style={{ fontSize: '13px', fontWeight: 500 }}>{pt.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* Revenue by 6 Departments */}
                <section className="ms-admin-card">
                  <h2 className="ms-serif" style={{ fontSize: '24px', marginBottom: '4px' }}>
                    {isVi ? 'Doanh Thu Theo 6 Nhóm Hàng' : 'Revenue by Department'}
                  </h2>
                  <p style={{ fontSize: '14px', color: 'var(--ms-muted)', marginBottom: '18px' }}>
                    {isVi ? 'Tổng hợp tự động từ đơn hàng thực tế' : 'Calculated live from active orders'}
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {deptRevenueList.map((d) => (
                      <div key={d.slug}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14.5px', marginBottom: '5px' }}>
                          <span style={{ fontWeight: 500 }}>{d.label}</span>
                          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{formatPrice(d.revenue, language)}</span>
                        </div>
                        <div style={{ height: '7px', background: '#ECE9E2', borderRadius: '999px', overflow: 'hidden' }}>
                          <div
                            style={{
                              width: `${Math.max(4, d.pct)}%`,
                              height: '100%',
                              background: d.revenue > 0 ? '#041E3A' : '#D4D0C8',
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              {/* Recent Orders + Operational Alerts */}
              <div className="ms-admin-grid-2">
                <section className="ms-admin-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <h2 className="ms-serif" style={{ fontSize: '23px' }}>
                      {isVi ? 'Đơn Hàng Mới Nhất' : 'Recent Orders'}
                    </h2>
                    <button type="button" className="ms-link-underline" style={{ fontSize: '14px' }} onClick={() => setActiveTab('orders')}>
                      {isVi ? 'Xem tất cả' : 'View all'}
                    </button>
                  </div>
                  <div className="ms-admin-table-wrap">
                    <table className="ms-admin-table">
                      <thead>
                        <tr>
                          <th>{isVi ? 'Mã Đơn' : 'Order'}</th>
                          <th>{isVi ? 'Khách Hàng' : 'Customer'}</th>
                          <th>{isVi ? 'Thanh Toán' : 'Payment'}</th>
                          <th>{isVi ? 'Tổng' : 'Total'}</th>
                          <th>{isVi ? 'Trạng Thái' : 'Status'}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.slice(0, 5).map((o) => {
                          const st = ORDER_STATUS_META[o.status];
                          return (
                            <tr key={o.id}>
                              <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{o.id}</td>
                              <td>{o.customerName}</td>
                              <td style={{ fontSize: '14px', color: 'var(--ms-muted)' }}>{o.paymentLabel}</td>
                              <td style={{ fontWeight: 600 }}>{formatPrice(o.total, language)}</td>
                              <td>
                                <span className={`ms-admin-badge is-${st.tone}`}>
                                  {isVi ? st.vi : st.en}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </section>

                <section className="ms-admin-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <h2 className="ms-serif" style={{ fontSize: '23px' }}>
                    {isVi ? 'Cảnh Báo Cần Xử Lý' : 'Actionable Alerts'}
                  </h2>
                  {(() => {
                    const unremindedCount = abandonedCarts.filter((c) => !c.reminded).length;
                    const hasAnyAlert =
                      needsHumanCount > 0 || lowStockProducts.length > 0 || unremindedCount > 0;
                    if (!hasAnyAlert) {
                      return (
                        <div style={{ padding: '14px 16px', background: '#DCFCE7', borderLeft: '3px solid #15803D', color: '#14532D', fontSize: '14.5px', fontWeight: 500 }}>
                          {isVi ? 'Hiện không có cảnh báo nào cần xử lý.' : 'All clear — no pending alerts.'}
                        </div>
                      );
                    }
                    return (
                      <>
                        {needsHumanCount > 0 && (
                          <div style={{ padding: '12px 14px', background: '#FEF2F2', borderLeft: '3px solid #DC2626', fontSize: '14.5px' }}>
                            <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#991B1B' }}>
                              <AlertTriangle size={15} />
                              {isVi ? `${needsHumanCount} hội thoại AI đang chờ nhân viên tiếp quản` : `${needsHumanCount} AI conversations need human agent`}
                            </strong>
                            <p style={{ marginTop: '4px', color: '#7F1D1D' }}>
                              {isVi ? 'Yêu cầu thêu cá nhân hóa & báo giá hộp quà doanh nghiệp.' : 'Custom monogramming & corporate VAT gifting inquiries.'}
                            </p>
                            <button
                              type="button"
                              className="ms-link-underline"
                              style={{ marginTop: '6px', fontSize: '13.5px', color: '#991B1B' }}
                              onClick={() => setActiveTab('ai-care')}
                            >
                              {isVi ? 'Mở Hộp Thư CSKH →' : 'Open AI Inbox →'}
                            </button>
                          </div>
                        )}

                        {lowStockProducts.length > 0 && (
                          <div style={{ padding: '12px 14px', background: '#FEF2F2', borderLeft: '3px solid #DC2626', fontSize: '14.5px' }}>
                            <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#991B1B' }}>
                              <AlertTriangle size={15} />
                              {isVi ? `${lowStockProducts.length} mẫu tồn kho thấp (≤ 8 sản phẩm)` : `${lowStockProducts.length} SKUs below safety stock (≤ 8)`}
                            </strong>
                            <p style={{ marginTop: '4px', color: '#7F1D1D' }}>
                              {lowStockProducts.slice(0, 2).map((x) => x.slot.title).join(' · ')}
                            </p>
                            <button
                              type="button"
                              className="ms-link-underline"
                              style={{ marginTop: '6px', fontSize: '13.5px', color: '#991B1B' }}
                              onClick={() => {
                                setLowStockOnly(true);
                                setActiveTab('products');
                              }}
                            >
                              {isVi ? 'Xem danh sách cần nhập kho →' : 'Review low-stock SKUs →'}
                            </button>
                          </div>
                        )}

                        {unremindedCount > 0 && (
                          <div style={{ padding: '12px 14px', background: '#FEF2F2', borderLeft: '3px solid #DC2626', fontSize: '14.5px' }}>
                            <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#991B1B' }}>
                              <AlertTriangle size={15} />
                              {isVi
                                ? `${unremindedCount} giỏ hàng bỏ quên chưa gửi mã nhắc`
                                : `${unremindedCount} abandoned carts awaiting recovery`}
                            </strong>
                            <button
                              type="button"
                              className="ms-link-underline"
                              style={{ marginTop: '6px', fontSize: '13.5px', color: '#991B1B', display: 'block' }}
                              onClick={() => setActiveTab('analytics')}
                            >
                              {isVi ? 'Mở Phân Tích AI & Thu Hồi Đơn →' : 'Open AI Analytics →'}
                            </button>
                          </div>
                        )}
                      </>
                    );
                  })()}
                </section>
              </div>
            </>
          )}

          {/* TAB 2: AI BUSINESS ANALYTICS & COPILOT */}
          {activeTab === 'analytics' && (
            <>
              {/* AI Business Copilot Box */}
              <section className="ms-admin-card" style={{ borderTop: '3px solid #C5A869' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Sparkles size={20} style={{ color: 'var(--ms-gold-text)' }} />
                    <div>
                      <h2 className="ms-serif" style={{ fontSize: '23px' }}>
                        {isVi ? 'AI Business Copilot — Hỏi Đáp Dữ Liệu Kinh Doanh' : 'AI Business Copilot — Executive Analytics Q&A'}
                      </h2>
                    </div>
                  </div>
                  <span className="ms-admin-badge is-gold">RAG + Analytics Engine</span>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
                  {(isVi
                    ? [
                        'Tổng quan doanh thu & nhóm hàng dẫn đầu?',
                        'So sánh tỷ lệ thanh toán VietQR, MoMo và COD',
                        'Sản phẩm nào sắp hết tồn kho cần nhập thêm?',
                        'Phân tích giỏ hàng bỏ quên & cách tăng chốt đơn',
                      ]
                    : [
                        'Summarize revenue & top departments',
                        'Compare VietQR, E-Wallets, and COD payments',
                        'Which products have low stock to restock?',
                        'Analyze abandoned carts & recovery opportunities',
                      ]
                  ).map((q) => (
                    <button
                      key={q}
                      type="button"
                      className="ms-pill ms-pill-outline"
                      style={{ fontSize: '13.5px', minHeight: '32px' }}
                      onClick={() => askCopilot(q)}
                    >
                      {q}
                    </button>
                  ))}
                </div>

                <div
                  style={{
                    maxHeight: '240px',
                    overflowY: 'auto',
                    background: '#F8F7F4',
                    border: '1px solid var(--ms-border)',
                    padding: '14px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    marginBottom: '12px',
                  }}
                >
                  {copilotHistory.map((m, idx) => (
                    <div
                      key={idx}
                      style={{
                        alignSelf: m.role === 'admin' ? 'flex-end' : 'flex-start',
                        maxWidth: '90%',
                        padding: '10px 14px',
                        background: m.role === 'admin' ? 'var(--ms-navy)' : '#FFFFFF',
                        color: m.role === 'admin' ? '#FFFFFF' : 'var(--ms-navy)',
                        border: m.role === 'ai' ? '1px solid var(--ms-border)' : 'none',
                        fontSize: '14.5px',
                        lineHeight: 1.6,
                      }}
                    >
                      <RichAiText text={m.text} />
                      {m.role === 'ai' && m.ragSources && m.ragSources.length > 0 && (
                        <div
                          style={{
                            marginTop: '8px',
                            paddingTop: '8px',
                            borderTop: '1px dashed var(--ms-border)',
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '6px',
                            alignItems: 'center',
                          }}
                        >
                          <span style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--ms-gold-text)' }}>
                            {isVi ? 'Nguồn Hybrid RAG:' : 'Hybrid RAG Sources:'}
                          </span>
                          {m.ragSources.map((src) => (
                            <span
                              key={`${src.docType}-${src.refId}`}
                              style={{
                                fontSize: '11.5px',
                                fontFamily: 'var(--font-mono)',
                                padding: '2px 7px',
                                background: '#F5F3EE',
                                color: 'var(--ms-navy)',
                                border: '1px solid var(--ms-border)',
                              }}
                            >
                              {src.docType === 'knowledge' ? (isVi ? 'Chính sách' : 'Policy') : 'SKU'}:{' '}
                              {src.title.length > 26 ? `${src.title.slice(0, 26)}…` : src.title} ({Math.round(src.score * 100)}%)
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                  {copilotLoading && (
                    <div
                      role="status"
                      aria-live="polite"
                      style={{
                        alignSelf: 'flex-start',
                        padding: '10px 14px',
                        background: '#FFFFFF',
                        border: '1px solid var(--ms-border)',
                        color: 'var(--ms-navy)',
                        fontSize: '14px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '10px',
                      }}
                    >
                      <span className="ms-typing-dots" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                      </span>
                      <span>
                        {isVi ? 'AI Business Copilot đang phân tích dữ liệu SQLite...' : 'AI Business Copilot is analyzing live SQLite metrics...'}
                      </span>
                    </div>
                  )}
                  <div ref={copilotEndRef} />
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    askCopilot(copilotInput);
                  }}
                  style={{ display: 'flex', gap: '8px' }}
                >
                  <input
                    type="text"
                    value={copilotInput}
                    onChange={(e) => setCopilotInput(e.target.value)}
                    placeholder={
                      isVi
                        ? 'Nhập câu hỏi phân tích kinh doanh cho AI Copilot...'
                        : 'Ask AI Copilot any business question...'
                    }
                    className="ms-input"
                  />
                  <button type="submit" disabled={copilotLoading} className="ms-btn-primary" style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>
                    <Send size={14} />
                    <span>{copilotLoading ? (isVi ? 'ĐANG PHÂN TÍCH...' : 'ANALYZING...') : isVi ? 'PHÂN TÍCH' : 'ANALYZE'}</span>
                  </button>
                </form>
              </section>

              {/* Conversion Funnel + 5 Payment Methods Mix */}
              <div className="ms-admin-grid-even">
                <section className="ms-admin-card">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '14px' }}>
                    <h2 className="ms-serif" style={{ fontSize: '23px' }}>
                      {isVi ? 'Phễu Chuyển Đổi Mua Hàng (Funnel)' : 'Shopping Conversion Funnel'}
                    </h2>
                    <button
                      type="button"
                      className="ms-btn-outline"
                      style={{ minHeight: '30px', paddingInline: '10px', fontSize: '12.5px', gap: '5px' }}
                      onClick={() => void refreshAnalytics()}
                    >
                      <RefreshCw size={12} />
                      <span>{isVi ? 'Đồng bộ' : 'Sync'}</span>
                    </button>
                  </div>
                  {liveFunnel.rows.map((row) => (
                    <div key={row.step} style={{ marginBottom: '12px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14.5px', marginBottom: '5px' }}>
                        <span>{row.step}</span>
                        <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                          {row.count.toLocaleString()} ({row.pct}%)
                        </span>
                      </div>
                      <div style={{ height: '9px', background: '#ECE9E2', borderRadius: '999px', overflow: 'hidden' }}>
                        <div style={{ width: `${Math.min(100, Math.max(5, row.pct))}%`, height: '100%', background: 'var(--ms-navy)' }} />
                      </div>
                    </div>
                  ))}
                </section>

                <section className="ms-admin-card">
                  <h2 className="ms-serif" style={{ fontSize: '23px', marginBottom: '14px' }}>
                    {isVi ? 'Tỷ Trọng 5 Phương Thức Thanh Toán' : '5 Payment Methods Performance'}
                  </h2>
                  <div className="ms-admin-table-wrap">
                    <table className="ms-admin-table">
                      <thead>
                        <tr>
                          <th>{isVi ? 'Phương Thức' : 'Method'}</th>
                          <th>{isVi ? 'Số Đơn' : 'Orders'}</th>
                          <th>{isVi ? 'Giá Trị' : 'Volume'}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {paymentBreakdown.map((pm) => (
                          <tr key={pm.id}>
                            <td style={{ fontWeight: 500 }}>{pm.label}</td>
                            <td style={{ fontFamily: 'var(--font-mono)' }}>{pm.count}</td>
                            <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{formatPrice(pm.total, language)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              </div>

              {/* Abandoned Cart Recovery + AI Size & Return Intelligence */}
              <div className="ms-admin-grid-even">
                <section className="ms-admin-card">
                  <h2 className="ms-serif" style={{ fontSize: '23px', marginBottom: '12px' }}>
                    {isVi ? 'Thu Hồi Giỏ Hàng Bỏ Quên (AI Recovery)' : 'Abandoned Cart Recovery'}
                  </h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {abandonedCarts.map((cart) => (
                      <div key={cart.id} style={{ padding: '12px 14px', border: '1px solid var(--ms-border)', background: '#FAF9F6' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                          <strong>{cart.customerName}</strong>
                          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{formatPrice(cart.cartValue, language)}</span>
                        </div>
                        <p style={{ fontSize: '14px', color: 'var(--ms-navy)', marginTop: '4px' }}>{cart.itemsSummary}</p>
                        <p style={{ fontSize: '13.5px', color: 'var(--ms-muted)', marginTop: '4px' }}>
                          AI: {isVi ? cart.likelyReasonVi : cart.likelyReasonEn} · {cart.device} · {cart.abandonedAt}
                        </p>
                        <div style={{ marginTop: '8px' }}>
                          {cart.reminded ? (
                            <span className="ms-admin-badge is-green">
                              <Check size={12} /> {isVi ? 'Đã gửi mã SOLENE10 nhắc khách' : 'SOLENE10 reminder sent'}
                            </span>
                          ) : (
                            <button
                              type="button"
                              className="ms-btn-outline"
                              style={{ minHeight: '32px', paddingInline: '12px', fontSize: '13px' }}
                              onClick={() => markAbandonedReminded(cart.id)}
                            >
                              {isVi ? 'GỬI EMAIL NHẮC KÈM MÃ SOLENE10' : 'SEND SOLENE10 RECOVERY EMAIL'}
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="ms-admin-card">
                  <h2 className="ms-serif" style={{ fontSize: '23px', marginBottom: '12px' }}>
                    {isVi ? 'Phân Tích Đổi Trả & Tối Ưu Size (AI Size Intelligence)' : 'AI Size & Return Intelligence'}
                  </h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {SIZE_RETURN_INSIGHTS.map((ins) => (
                      <div key={ins.slotId} style={{ padding: '12px 14px', border: '1px solid var(--ms-border)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                          <strong style={{ fontSize: '14.5px' }}>{ins.title}</strong>
                          <span className={`ms-admin-badge ${ins.returnRatePct > 6 ? 'is-red' : ins.returnRatePct > 4 ? 'is-amber' : 'is-green'}`}>
                            {ins.returnRatePct}% {isVi ? 'đổi/trả' : 'return'}
                          </span>
                        </div>
                        <p style={{ fontSize: '14px', color: 'var(--ms-muted)', marginTop: '5px' }}>
                          {isVi ? ins.topIssueVi : ins.topIssueEn}
                        </p>
                        <p style={{ fontSize: '14px', color: 'var(--ms-gold-text)', marginTop: '5px', fontWeight: 500 }}>
                          AI: {isVi ? ins.aiActionVi : ins.aiActionEn}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </>
          )}

          {/* TAB 3: AI CUSTOMER CARE & HUMAN HANDOFF INBOX */}
          {activeTab === 'ai-care' && (
            <>
              <section className="ms-admin-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '16px' }}>
                  <div>
                    <h2 className="ms-serif" style={{ fontSize: '24px' }}>
                      {isVi ? 'Hộp Thư Giám Sát Trợ Lý AI & Tiếp Quản CSKH' : 'AI Concierge & Human Handoff Inbox'}
                    </h2>
                  </div>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
                    <button
                      type="button"
                      className="ms-btn-outline"
                      style={{ minHeight: '32px', paddingInline: '12px', fontSize: '13px', gap: '6px' }}
                      onClick={() => {
                        setSyncingInbox(true);
                        void refreshConversations().finally(() => setSyncingInbox(false));
                      }}
                    >
                      <RefreshCw size={13} />
                      <span>{syncingInbox ? (isVi ? 'Đang đồng bộ...' : 'Syncing...') : isVi ? 'Làm mới' : 'Refresh'}</span>
                    </button>
                    {([
                      ['all', isVi ? 'Tất cả' : 'All'],
                      ['needs-human', isVi ? `Cần CSKH (${needsHumanCount})` : `Needs Agent (${needsHumanCount})`],
                      ['human-replied', isVi ? 'CSKH đã xử lý' : 'Agent Resolved'],
                      ['ai-resolved', isVi ? 'AI đã xử lý' : 'AI Resolved'],
                    ] as const).map(([val, lbl]) => (
                      <button
                        key={val}
                        type="button"
                        className={`ms-pill ms-pill-outline ${inboxFilter === val ? 'is-active' : ''}`}
                        style={{ minHeight: '32px', fontSize: '13.5px' }}
                        onClick={() => setInboxFilter(val)}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="ms-admin-inbox-grid">
                  {/* Conversation list */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {filteredConversations.map((c) => {
                      const active = activeConversation?.id === c.id;
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setSelectedConvId(c.id)}
                          style={{
                            textAlign: 'left',
                            padding: '12px 14px',
                            border: `1px solid ${active ? 'var(--ms-navy)' : 'var(--ms-border)'}`,
                            background: active ? '#F5F3EE' : '#FFFFFF',
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', alignItems: 'center' }}>
                            <strong style={{ fontSize: '14.5px' }}>{c.customerName}</strong>
                            <span
                              className={`ms-admin-badge ${
                                c.status === 'needs-human'
                                  ? 'is-amber'
                                  : c.status === 'human-replied'
                                    ? 'is-navy'
                                    : 'is-green'
                              }`}
                            >
                              {c.status === 'needs-human'
                                ? isVi
                                  ? 'Cần CSKH'
                                  : 'Needs Agent'
                                : c.status === 'human-replied'
                                  ? isVi
                                    ? 'CSKH đã xử lý'
                                    : 'Agent Resolved'
                                  : isVi
                                    ? 'AI xử lý'
                                    : 'AI Handled'}
                            </span>
                          </div>
                          <p
                            style={{
                              fontSize: '14px',
                              color: 'var(--ms-muted)',
                              marginTop: '6px',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {c.messages[c.messages.length - 1]?.text}
                          </p>
                          <p style={{ fontSize: '12.5px', color: 'var(--ms-muted)', marginTop: '4px' }}>{c.updatedAt}</p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Active conversation thread */}
                  {activeConversation && (
                    <div style={{ border: '1px solid var(--ms-border)', display: 'flex', flexDirection: 'column', minHeight: '360px' }}>
                      <div
                        style={{
                          padding: '12px 16px',
                          borderBottom: '1px solid var(--ms-border)',
                          background: '#FAF9F6',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          gap: '8px',
                        }}
                      >
                        <div>
                          <strong style={{ fontSize: '15px' }}>{activeConversation.customerName}</strong>
                          <span style={{ fontSize: '14px', color: 'var(--ms-muted)', marginLeft: '8px' }}>
                            {activeConversation.customerEmail}
                          </span>
                        </div>
                        {activeConversation.status === 'needs-human' ? (
                          <button
                            type="button"
                            className="ms-btn-outline"
                            style={{ minHeight: '34px', paddingInline: '12px', fontSize: '13px', whiteSpace: 'nowrap' }}
                            onClick={() => markConversationStatus(activeConversation.id, 'human-replied')}
                          >
                            <Check size={14} /> {isVi ? 'Đánh dấu hoàn tất' : 'Mark Resolved'}
                          </button>
                        ) : (
                          <span className={`ms-admin-badge ${activeConversation.status === 'human-replied' ? 'is-navy' : 'is-green'}`}>
                            <Check size={13} />{' '}
                            {activeConversation.status === 'human-replied'
                              ? isVi
                                ? 'CSKH đã hoàn tất'
                                : 'Resolved by Agent'
                              : isVi
                                ? 'AI đã hoàn tất'
                                : 'Resolved by AI'}
                          </span>
                        )}
                      </div>

                      <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '320px', overflowY: 'auto' }}>
                        {activeConversation.messages.map((m) => (
                          <div
                            key={m.id}
                            style={{
                              alignSelf: m.sender === 'customer' ? 'flex-start' : 'flex-end',
                              maxWidth: '85%',
                              padding: '10px 14px',
                              background:
                                m.sender === 'customer'
                                  ? '#F2F1ED'
                                  : m.sender === 'agent'
                                    ? '#041E3A'
                                    : '#F5EFE2',
                              color: m.sender === 'agent' ? '#FFFFFF' : 'var(--ms-navy)',
                              fontSize: '14.5px',
                              lineHeight: 1.5,
                              whiteSpace: 'pre-line',
                            }}
                          >
                            <div style={{ fontSize: '12px', fontFamily: 'var(--font-mono)', opacity: 0.72, marginBottom: '3px' }}>
                              {m.sender === 'customer'
                                ? isVi
                                  ? 'KHÁCH HÀNG'
                                  : 'CUSTOMER'
                                : m.sender === 'agent'
                                  ? isVi
                                    ? 'NHÂN VIÊN CSKH (TIẾP QUẢN)'
                                    : 'HUMAN AGENT'
                                  : 'MAISON SOLÈNE AI'}{' '}
                              · {m.timestamp}
                            </div>
                            <RichAiText text={m.text} />
                          </div>
                        ))}
                        <div ref={inboxEndRef} />
                      </div>

                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (!agentReply.trim()) return;
                          sendAdminAgentReply(activeConversation.id, agentReply);
                          setAgentReply('');
                        }}
                        style={{ padding: '12px', borderTop: '1px solid var(--ms-border)', display: 'flex', gap: '8px' }}
                      >
                        <input
                          type="text"
                          value={agentReply}
                          onChange={(e) => setAgentReply(e.target.value)}
                          placeholder={
                            isVi
                              ? 'Nhập phản hồi nhân viên CSKH để tiếp quản đoạn chat...'
                              : 'Type a human advisor reply to take over...'
                          }
                          className="ms-input"
                        />
                        <button type="submit" className="ms-btn-primary" style={{ whiteSpace: 'nowrap', flexShrink: 0, gap: '6px' }}>
                          <MessageSquare size={14} />
                          <span>{isVi ? 'GỬI PHẢN HỒI' : 'REPLY'}</span>
                        </button>
                      </form>
                    </div>
                  )}
                </div>
              </section>

              {/* AI Knowledge Base (Hybrid Vector + SQL RAG) */}
              <section className="ms-admin-card">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '10px',
                    marginBottom: '14px',
                  }}
                >
                  <div>
                    <h2 className="ms-serif" style={{ fontSize: '23px' }}>
                      {isVi ? 'Kho Tri Thức AI (Hybrid Vector + SQL RAG)' : 'AI Knowledge Base (Hybrid Vector + SQL RAG)'}
                    </h2>
                    {activeRagStatus && (
                      <p style={{ fontSize: '13.5px', color: 'var(--ms-muted)', marginTop: '4px' }}>
                        {isVi
                          ? `Chỉ mục Vector: ${activeRagStatus.totalVectors} tài liệu (${activeRagStatus.productVectors} SP + ${activeRagStatus.knowledgeVectors} tri thức) · Mô hình: ${activeRagStatus.embeddingModel} (${activeRagStatus.dimensions}d Cosine)`
                          : `Vector Index: ${activeRagStatus.totalVectors} docs (${activeRagStatus.productVectors} SKUs + ${activeRagStatus.knowledgeVectors} policies) · Model: ${activeRagStatus.embeddingModel} (${activeRagStatus.dimensions}d Cosine)`}
                      </p>
                    )}
                  </div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    {ragFeedback && (
                      <span className="ms-admin-badge is-green" style={{ fontSize: '12.5px' }}>
                        {ragFeedback}
                      </span>
                    )}
                    <button
                      type="button"
                      disabled={reindexingRag || !backendStatus.connected}
                      className="ms-btn-outline"
                      style={{ minHeight: '34px', paddingInline: '12px', fontSize: '13px', gap: '6px' }}
                      onClick={() => {
                        setReindexingRag(true);
                        setRagFeedback('');
                        void apiReindexRag()
                          .then((res) => {
                            if (res) {
                              setRagStatusOverride(res);
                              setRagFeedback(
                                isVi
                                  ? `Đã đồng bộ ${res.totalVectors} vector (${res.embeddingModel})`
                                  : `Indexed ${res.totalVectors} vectors (${res.embeddingModel})`
                              );
                            }
                          })
                          .finally(() => setReindexingRag(false));
                      }}
                    >
                      <RefreshCw size={13} />
                      <span>
                        {reindexingRag
                          ? isVi
                            ? 'Đang tạo Vector...'
                            : 'Indexing...'
                          : isVi
                            ? 'Đồng Bộ Vector RAG'
                            : 'Re-index Vectors'}
                      </span>
                    </button>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
                  {knowledgeRules.map((rule) => (
                    <div
                      key={rule.id}
                      style={{
                        padding: '12px 14px',
                        border: '1px solid var(--ms-border)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        gap: '12px',
                      }}
                    >
                      <div>
                        <strong style={{ fontSize: '13.5px' }}>{isVi ? rule.topicVi : rule.topicEn}</strong>
                        <p style={{ fontSize: '14.5px', color: 'var(--ms-muted)', marginTop: '4px' }}>
                          {isVi ? rule.contentVi : rule.contentEn}
                        </p>
                      </div>
                      <button
                        type="button"
                        className={`ms-admin-badge ${rule.enabled ? 'is-green' : 'is-red'}`}
                        onClick={() => toggleKnowledgeRule(rule.id)}
                      >
                        {rule.enabled ? (isVi ? 'Đang bật' : 'Active') : isVi ? 'Tạm tắt' : 'Paused'}
                      </button>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    addKnowledgeRule(newKbTopic, newKbContent);
                    setNewKbTopic('');
                    setNewKbContent('');
                  }}
                  style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px' }}
                >
                  <input
                    type="text"
                    value={newKbTopic}
                    onChange={(e) => setNewKbTopic(e.target.value)}
                    placeholder={isVi ? 'Tiêu đề tri thức mới (VD: Thêu Monogram)...' : 'New knowledge topic...'}
                    className="ms-input"
                  />
                  <input
                    type="text"
                    value={newKbContent}
                    onChange={(e) => setNewKbContent(e.target.value)}
                    placeholder={isVi ? 'Nội dung AI sẽ trả lời khách...' : 'Policy content for AI replies...'}
                    className="ms-input"
                  />
                  <button type="submit" className="ms-btn-primary">
                    {isVi ? '+ THÊM TRI THỨC AI' : '+ ADD AI RULE'}
                  </button>
                </form>
              </section>
            </>
          )}

          {/* TAB 4: PRODUCTS & INVENTORY (ALL 156 REAL SKUs) */}
          {activeTab === 'products' && (
            <section className="ms-admin-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '16px' }}>
                <div>
                  <h2 className="ms-serif" style={{ fontSize: '24px' }}>
                    {isVi
                      ? `Danh Mục Sản Phẩm & Tồn Kho (${filteredProducts.length} / ${enrichedProducts.length} SP)`
                      : `Product Catalog & Inventory (${filteredProducts.length} / ${enrichedProducts.length} SKUs)`}
                  </h2>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="ms-btn-primary"
                    style={{ minHeight: '34px', paddingInline: '14px', fontSize: '13px', gap: '6px' }}
                    onClick={() => setShowAddProdForm((v) => !v)}
                  >
                    <Plus size={14} /> {isVi ? 'THÊM SẢN PHẨM MỚI' : 'ADD NEW PRODUCT'}
                  </button>
                  <button type="button" className="ms-btn-outline" style={{ minHeight: '34px', fontSize: '13px' }} onClick={handleExportInventory}>
                    <Download size={14} /> {isVi ? 'XUẤT KHO CSV' : 'EXPORT INVENTORY'}
                  </button>
                </div>
              </div>

              {showAddProdForm && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newProdTitle.trim()) return;
                    createProduct({
                      title: newProdTitle.trim(),
                      department: newProdDept,
                      subcategory: newProdSub.trim() || 'New Arrivals',
                      price: Math.max(10, Number(newProdPrice) || 295),
                      stock: Math.max(0, Number(newProdStock) || 15),
                      image: newProdImage.trim() || '/images/studio/01_women_sweater.jpg',
                      badge: 'NEW ARRIVAL',
                    });
                    setNewProdTitle('');
                    setNewProdImageStatus('');
                    setShowAddProdForm(false);
                  }}
                  style={{
                    background: '#FAF9F6',
                    border: '1px solid var(--ms-border)',
                    padding: '20px',
                    marginBottom: '18px',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                    gap: '20px',
                    alignItems: 'start',
                  }}
                >
                  {/* Left: Product Image Upload + Live Preview */}
                  <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                    <div
                      style={{
                        width: '104px',
                        height: '130px',
                        border: '1px solid var(--ms-border)',
                        background: '#FFFFFF',
                        overflow: 'hidden',
                        flexShrink: 0,
                        borderRadius: '4px',
                      }}
                    >
                      <img
                        src={newProdImage || '/images/studio/01_women_sweater.jpg'}
                        alt={isVi ? 'Xem trước ảnh sản phẩm' : 'Product image preview'}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px', minWidth: 0 }}>
                      <label style={{ fontSize: '13px', fontWeight: 700, color: '#041E3A' }}>
                        {isVi ? 'Hình Ảnh Sản Phẩm' : 'Product Image'}
                      </label>
                      <label
                        className="ms-btn-outline"
                        style={{
                          minHeight: '38px',
                          paddingInline: '12px',
                          fontSize: '12.5px',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '6px',
                          width: 'fit-content',
                        }}
                      >
                        <Upload size={14} />
                        <span>{uploadingImage ? (isVi ? 'Đang tải...' : 'Uploading...') : isVi ? 'Tải Ảnh Từ Máy' : 'Upload Image'}</span>
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp,image/gif"
                          aria-label="Upload product image"
                          onChange={handleProductImageFileChange}
                          style={{ display: 'none' }}
                        />
                      </label>
                      <input
                        type="text"
                        value={newProdImage}
                        onChange={(e) => {
                          setNewProdImage(e.target.value);
                          setNewProdImageStatus('');
                        }}
                        placeholder={isVi ? 'Hoặc dán đường dẫn ảnh (URL / /images/...)' : 'Or paste image URL (/images/...)'}
                        aria-label="New product image URL"
                        className="ms-input"
                        style={{ background: '#FFFFFF', minHeight: '36px', fontSize: '13px' }}
                      />
                      <select
                        value={
                          [
                            '/images/studio/01_women_sweater.jpg',
                            '/images/studio/13_women_blazer__navy.jpg',
                            '/images/studio/03_men_polo.jpg',
                            '/images/studio/20_men_overcoat__navy.jpg',
                            '/images/studio/41_gift_scarf_box.jpg',
                            '/images/brand/accessory-handbag-clasp.jpg',
                          ].includes(newProdImage)
                            ? newProdImage
                            : ''
                        }
                        onChange={(e) => {
                          if (e.target.value) {
                            setNewProdImage(e.target.value);
                            setNewProdImageStatus('');
                          }
                        }}
                        aria-label="New product studio image"
                        className="ms-input"
                        style={{ background: '#FFFFFF', minHeight: '36px', fontSize: '13px' }}
                      >
                        <option value="">{isVi ? '— Hoặc chọn ảnh mẫu Studio —' : '— Or choose Studio preset —'}</option>
                        <option value="/images/studio/01_women_sweater.jpg">Studio: Women Cashmere Sweater</option>
                        <option value="/images/studio/13_women_blazer__navy.jpg">Studio: Women Navy Blazer</option>
                        <option value="/images/studio/03_men_polo.jpg">Studio: Men Navy Polo</option>
                        <option value="/images/studio/20_men_overcoat__navy.jpg">Studio: Men Wool Overcoat</option>
                        <option value="/images/studio/41_gift_scarf_box.jpg">Studio: Signature Gift Box</option>
                        <option value="/images/brand/accessory-handbag-clasp.jpg">Studio: Calfskin Handbag</option>
                      </select>
                      {newProdImageStatus && (
                        <span style={{ fontSize: '12.5px', color: '#14532D', fontWeight: 500 }}>{newProdImageStatus}</span>
                      )}
                    </div>
                  </div>

                  {/* Right: Product Metadata & Actions */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px' }}>
                    <div style={{ gridColumn: '1 / -1' }}>
                      <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#041E3A', marginBottom: '5px' }}>
                        {isVi ? 'Tên Sản Phẩm' : 'Product Title'}
                      </label>
                      <input
                        type="text"
                        value={newProdTitle}
                        onChange={(e) => setNewProdTitle(e.target.value)}
                        placeholder={isVi ? 'Nhập tên sản phẩm mới...' : 'Enter new product title...'}
                        aria-label="New product title"
                        className="ms-input"
                        style={{ background: '#FFFFFF' }}
                        required
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#041E3A', marginBottom: '5px' }}>
                        {isVi ? 'Nhóm Hàng' : 'Department'}
                      </label>
                      <select
                        value={newProdDept}
                        onChange={(e) => setNewProdDept(e.target.value as DepartmentSlug)}
                        aria-label="New product department"
                        className="ms-input"
                        style={{ background: '#FFFFFF' }}
                      >
                        {(Object.keys(DEPARTMENT_META) as DepartmentSlug[]).map((slug) => (
                          <option key={slug} value={slug}>
                            {isVi ? DEPT_META_VI[slug].label : DEPARTMENT_META[slug].label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#041E3A', marginBottom: '5px' }}>
                        {isVi ? 'Danh Mục Con' : 'Subcategory'}
                      </label>
                      <input
                        type="text"
                        value={newProdSub}
                        onChange={(e) => setNewProdSub(e.target.value)}
                        placeholder={isVi ? 'VD: Áo Len, Váy Đầm...' : 'Subcategory'}
                        aria-label="New product subcategory"
                        className="ms-input"
                        style={{ background: '#FFFFFF' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#041E3A', marginBottom: '5px' }}>
                        {isVi ? 'Giá Bán Gốc (USD)' : 'Price (USD)'}
                      </label>
                      <input
                        type="number"
                        value={newProdPrice}
                        onChange={(e) => setNewProdPrice(e.target.value)}
                        placeholder="395"
                        aria-label="New product price"
                        className="ms-input"
                        style={{ background: '#FFFFFF' }}
                        min={10}
                        required
                      />
                      {isVi && Number(newProdPrice) > 0 && (
                        <span style={{ display: 'block', fontSize: '12px', color: 'var(--ms-gold-text)', marginTop: '4px', fontWeight: 500 }}>
                          ≈ {formatPrice(Number(newProdPrice), 'vi')} (1$ = 26.000 VNĐ)
                        </span>
                      )}
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#041E3A', marginBottom: '5px' }}>
                        {isVi ? 'Tồn Kho' : 'Stock'}
                      </label>
                      <input
                        type="number"
                        value={newProdStock}
                        onChange={(e) => setNewProdStock(e.target.value)}
                        placeholder="15"
                        aria-label="New product stock"
                        className="ms-input"
                        style={{ background: '#FFFFFF' }}
                        min={0}
                        required
                      />
                    </div>
                    <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '10px', alignItems: 'center', marginTop: '4px' }}>
                      <button
                        type="submit"
                        disabled={uploadingImage}
                        className="ms-btn-primary"
                        style={{ minHeight: '40px', paddingInline: '20px', whiteSpace: 'nowrap' }}
                      >
                        {isVi ? 'LƯU SẢN PHẨM' : 'SAVE PRODUCT'}
                      </button>
                      <button
                        type="button"
                        className="ms-btn-outline"
                        style={{ minHeight: '40px', paddingInline: '16px', whiteSpace: 'nowrap' }}
                        onClick={() => {
                          setShowAddProdForm(false);
                          setNewProdImageStatus('');
                        }}
                      >
                        {isVi ? 'Hủy' : 'Cancel'}
                      </button>
                    </div>
                  </div>
                </form>
              )}

              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '16px', alignItems: 'center' }}>
                <input
                  type="text"
                  value={prodSearch}
                  onChange={(e) => setProdSearch(e.target.value)}
                  placeholder={isVi ? 'Tìm theo tên sản phẩm, mã SKU...' : 'Search by product title or SKU...'}
                  className="ms-input"
                  style={{ maxWidth: '280px' }}
                />
                <select
                  aria-label="Filter by department"
                  value={prodDept}
                  onChange={(e) => setProdDept(e.target.value as 'all' | DepartmentSlug)}
                  className="ms-input"
                  style={{ maxWidth: '200px' }}
                >
                  <option value="all">{isVi ? 'Tất cả 6 nhóm hàng' : 'All 6 Departments'}</option>
                  {(Object.keys(DEPARTMENT_META) as DepartmentSlug[]).map((slug) => (
                    <option key={slug} value={slug}>
                      {isVi ? DEPT_META_VI[slug].label : DEPARTMENT_META[slug].label}
                    </option>
                  ))}
                </select>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '14.5px', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={lowStockOnly}
                    onChange={(e) => setLowStockOnly(e.target.checked)}
                  />
                  <span>{isVi ? `Chỉ hiện sắp hết kho (${lowStockProducts.length})` : `Low stock only (${lowStockProducts.length})`}</span>
                </label>
              </div>

              <div className="ms-admin-table-wrap">
                <table className="ms-admin-table">
                  <thead>
                    <tr>
                      <th>{isVi ? 'Sản Phẩm' : 'Product'}</th>
                      <th>SKU</th>
                      <th>{isVi ? 'Nhóm Hàng' : 'Dept'}</th>
                      <th>{isVi ? 'Giá Bán' : 'Price'}</th>
                      <th>{isVi ? 'Tồn Kho' : 'Stock'}</th>
                      <th>{isVi ? 'Thao Tác' : 'Action'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map((item) => {
                      const isEditing = editingProdId === item.slot.id;
                      return (
                        <tr key={item.slot.id}>
                          <td>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: '220px' }}>
                              <img
                                src={isEditing ? editImage || item.slot.image : item.slot.image}
                                alt={item.slot.title}
                                loading="lazy"
                                style={{ width: '40px', height: '50px', objectFit: 'cover', background: '#F0EFEA', flexShrink: 0 }}
                              />
                              {isEditing ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1, minWidth: '180px' }}>
                                  <input
                                    type="text"
                                    value={editTitle}
                                    onChange={(e) => setEditTitle(e.target.value)}
                                    className="ms-input"
                                    style={{ padding: '5px 8px', fontSize: '13px' }}
                                    aria-label="Edit product title"
                                    placeholder={isVi ? 'Tên sản phẩm' : 'Product title'}
                                  />
                                  <input
                                    type="text"
                                    value={editImage}
                                    onChange={(e) => setEditImage(e.target.value)}
                                    className="ms-input"
                                    style={{ padding: '5px 8px', fontSize: '12px' }}
                                    aria-label="Edit product image URL"
                                    placeholder={isVi ? 'Đường dẫn ảnh (/images/...)' : 'Image URL (/images/...)'}
                                  />
                                </div>
                              ) : (
                                <div>
                                  <p style={{ fontWeight: 500, lineHeight: 1.3 }}>
                                    {translateProductTitle(item.slot.title, language)}
                                  </p>
                                  <span style={{ fontSize: '13px', color: 'var(--ms-muted)' }}>{item.slot.collection}</span>
                                </div>
                              )}
                            </div>
                          </td>
                          <td style={{ fontFamily: 'var(--font-mono)', fontSize: '13.5px' }}>{item.slot.sku}</td>
                          <td>{isVi ? DEPT_META_VI[item.slot.department].label : item.slot.departmentLabel}</td>
                          <td style={{ fontWeight: 600 }}>
                            {isEditing ? (
                              <input
                                type="number"
                                value={editPrice}
                                onChange={(e) => setEditPrice(e.target.value)}
                                className="ms-input"
                                style={{ width: '88px', padding: '6px 8px' }}
                                aria-label="Edit price"
                              />
                            ) : (
                              formatPrice(item.price, language)
                            )}
                          </td>
                          <td>
                            {isEditing ? (
                              <input
                                type="number"
                                value={editStock}
                                onChange={(e) => setEditStock(e.target.value)}
                                className="ms-input"
                                style={{ width: '74px', padding: '6px 8px' }}
                                aria-label="Edit stock"
                              />
                            ) : (
                              <span className={`ms-admin-badge ${item.stock <= 8 ? 'is-amber' : 'is-green'}`}>
                                {item.stock} {isVi ? 'sp' : 'pcs'}
                              </span>
                            )}
                          </td>
                          <td>
                            {isEditing ? (
                              <div style={{ display: 'inline-flex', gap: '6px' }}>
                                <button
                                  type="button"
                                  className="ms-btn-primary"
                                  style={{ minHeight: '30px', paddingInline: '10px', fontSize: '13px' }}
                                  onClick={() => {
                                    updateProductOverride(item.slot.id, {
                                      title: editTitle.trim() || item.slot.title,
                                      image: editImage.trim() || item.slot.image,
                                      price: Math.max(10, Number(editPrice) || item.price),
                                      stock: Math.max(0, Number(editStock) || 0),
                                    });
                                    setEditingProdId(null);
                                  }}
                                >
                                  {isVi ? 'Lưu' : 'Save'}
                                </button>
                                <button
                                  type="button"
                                  className="ms-btn-outline"
                                  style={{ minHeight: '30px', paddingInline: '8px', fontSize: '13px' }}
                                  onClick={() => setEditingProdId(null)}
                                >
                                  {isVi ? 'Hủy' : 'Cancel'}
                                </button>
                              </div>
                            ) : confirmDeleteProdId === item.slot.id ? (
                              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                                <span style={{ fontSize: '12.5px', color: '#991B1B', fontWeight: 600 }}>
                                  {isVi ? 'Xóa SP này?' : 'Delete SKU?'}
                                </span>
                                <button
                                  type="button"
                                  aria-label={`Confirm delete ${item.slot.title}`}
                                  style={{
                                    padding: '4px 10px',
                                    fontSize: '12px',
                                    fontWeight: 600,
                                    background: '#DC2626',
                                    color: '#FFFFFF',
                                  }}
                                  onClick={() => {
                                    deleteProduct(item.slot.id);
                                    setConfirmDeleteProdId(null);
                                  }}
                                >
                                  {isVi ? 'Xác nhận' : 'Confirm'}
                                </button>
                                <button
                                  type="button"
                                  style={{
                                    padding: '4px 8px',
                                    fontSize: '12px',
                                    border: '1px solid var(--ms-border)',
                                    background: '#FFFFFF',
                                  }}
                                  onClick={() => setConfirmDeleteProdId(null)}
                                >
                                  {isVi ? 'Hủy' : 'Cancel'}
                                </button>
                              </div>
                            ) : (
                              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                                <button
                                  type="button"
                                  className="ms-link-underline"
                                  style={{ fontSize: '14px' }}
                                  onClick={() => {
                                    setConfirmDeleteProdId(null);
                                    setEditingProdId(item.slot.id);
                                    setEditTitle(item.slot.title);
                                    setEditImage(item.slot.image);
                                    setEditPrice(String(item.price));
                                    setEditStock(String(item.stock));
                                  }}
                                >
                                  {isVi ? 'Sửa SP' : 'Edit'}
                                </button>
                                <button
                                  type="button"
                                  style={{
                                    fontSize: '13px',
                                    color: item.active ? 'var(--ms-muted)' : '#137333',
                                    textDecoration: 'underline',
                                  }}
                                  onClick={() => updateProductOverride(item.slot.id, { active: !item.active })}
                                >
                                  {item.active ? (isVi ? 'Ẩn' : 'Hide') : isVi ? 'Hiện lại' : 'Show'}
                                </button>
                                <button
                                  type="button"
                                  aria-label={`Delete ${item.slot.title}`}
                                  style={{ color: '#A50E0E', display: 'inline-flex', alignItems: 'center' }}
                                  onClick={() => setConfirmDeleteProdId(item.slot.id)}
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* TAB 5: ORDERS & PAYMENTS */}
          {activeTab === 'orders' && (
            <section className="ms-admin-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '12px' }}>
                <h2 className="ms-serif" style={{ fontSize: '24px' }}>
                  {isVi ? `Quản Lý Đơn Hàng & Thanh Toán (${filteredOrders.length})` : `Orders & Payment Processing (${filteredOrders.length})`}
                </h2>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {(['all', 'pending', 'packing', 'shipping', 'completed', 'returned'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      className={`ms-pill ms-pill-outline ${orderStatusFilter === st ? 'is-active' : ''}`}
                      style={{ minHeight: '30px', fontSize: '13px' }}
                      onClick={() => setOrderStatusFilter(st)}
                    >
                      {st === 'all' ? (isVi ? 'Tất cả' : 'All') : isVi ? ORDER_STATUS_META[st].vi : ORDER_STATUS_META[st].en}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: '14px' }}>
                <input
                  type="text"
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  aria-label={isVi ? 'Tìm kiếm đơn hàng' : 'Search orders'}
                  placeholder={
                    isVi
                      ? 'Tìm theo mã đơn (#MS-...), tên khách hàng, email hoặc thành phố...'
                      : 'Search by Order ID (#MS-...), client name, email, or city...'
                  }
                  className="ms-input"
                  style={{ maxWidth: '420px' }}
                />
              </div>

              <div className="ms-admin-table-wrap">
                <table className="ms-admin-table">
                  <thead>
                    <tr>
                      <th>{isVi ? 'Mã Đơn' : 'Order ID'}</th>
                      <th>{isVi ? 'Khách Hàng' : 'Client'}</th>
                      <th>{isVi ? 'Thanh Toán' : 'Payment'}</th>
                      <th>{isVi ? 'Thiết Bị' : 'Device'}</th>
                      <th>{isVi ? 'Tổng Tiền' : 'Total'}</th>
                      <th>{isVi ? 'Cập Nhật Trạng Thái' : 'Status'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.map((o) => (
                      <React.Fragment key={o.id}>
                        <tr>
                          <td>
                            <button
                              type="button"
                              onClick={() => setExpandedOrderId(expandedOrderId === o.id ? null : o.id)}
                              style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, textDecoration: 'underline' }}
                            >
                              {o.id}
                            </button>
                            <div style={{ fontSize: '13px', color: 'var(--ms-muted)' }}>{o.createdAt}</div>
                          </td>
                          <td>
                            <div style={{ fontWeight: 500 }}>{o.customerName}</div>
                            <div style={{ fontSize: '13px', color: 'var(--ms-muted)' }}>{o.city}</div>
                          </td>
                          <td>
                            <div style={{ fontSize: '14.5px' }}>{o.paymentLabel}</div>
                            <span className={`ms-admin-badge ${o.paid ? 'is-green' : 'is-amber'}`}>
                              {o.paid ? (isVi ? 'Đã thanh toán' : 'Paid') : isVi ? 'Thu hộ COD' : 'Unpaid COD'}
                            </span>
                          </td>
                          <td>
                            <span className="ms-admin-badge is-navy">{o.device}</span>
                          </td>
                          <td style={{ fontWeight: 600 }}>{formatPrice(o.total, language)}</td>
                          <td>
                            <select
                              aria-label={`Order status ${o.id}`}
                              value={o.status}
                              onChange={(e) => updateOrderStatus(o.id, e.target.value as OrderStatus)}
                              className="ms-input"
                              style={{ padding: '6px 10px', minWidth: '150px', fontSize: '14px' }}
                            >
                              {(Object.keys(ORDER_STATUS_META) as OrderStatus[]).map((st) => (
                                <option key={st} value={st}>
                                  {isVi ? ORDER_STATUS_META[st].vi : ORDER_STATUS_META[st].en}
                                </option>
                              ))}
                            </select>
                          </td>
                        </tr>
                        {expandedOrderId === o.id && (
                          <tr>
                            <td colSpan={6} style={{ background: '#FAF9F6' }}>
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '6px 4px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                                  <p style={{ fontSize: '14px', color: 'var(--ms-muted)' }}>
                                    Email: <strong>{o.customerEmail}</strong> · {isVi ? 'Giao hàng:' : 'Delivery:'}{' '}
                                    <strong>{o.deliveryMethod}</strong>
                                  </p>
                                  <button
                                    type="button"
                                    className="ms-btn-outline"
                                    style={{ minHeight: '32px', paddingInline: '12px', fontSize: '12.5px', gap: '6px' }}
                                    onClick={() => handlePrintInvoice(o)}
                                  >
                                    <Printer size={13} />
                                    <span>{isVi ? 'In hóa đơn' : 'Print Invoice'}</span>
                                  </button>
                                </div>
                                {o.items.length === 0 ? (
                                  <p style={{ fontSize: '14px', color: 'var(--ms-muted)' }}>
                                    {isVi ? 'Đơn đặt nhanh thử nghiệm (giỏ trống).' : 'Quick demo checkout order.'}
                                  </p>
                                ) : (
                                  o.items.map((it, idx) => (
                                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14.5px' }}>
                                      <img src={it.image} alt={it.title} style={{ width: '34px', height: '42px', objectFit: 'cover' }} />
                                      <span>
                                        <strong>{it.title}</strong> ({it.colorLabel} · {it.size}) × {it.quantity} — {formatPrice(it.price * it.quantity, language)}
                                      </span>
                                    </div>
                                  ))
                                )}
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* TAB 6: CUSTOMERS, REVIEWS & APPOINTMENTS */}
          {activeTab === 'customers' && (
            <>
              <section className="ms-admin-card">
                <h2 className="ms-serif" style={{ fontSize: '24px', marginBottom: '12px' }}>
                  {isVi ? 'Khách Hàng & Phân Khúc RFM' : 'Customers & RFM Segmentation'}
                </h2>
                <div className="ms-admin-table-wrap">
                  <table className="ms-admin-table">
                    <thead>
                      <tr>
                        <th>{isVi ? 'Khách Hàng' : 'Client'}</th>
                        <th>Email</th>
                        <th>{isVi ? 'Khu Vực' : 'City'}</th>
                        <th>{isVi ? 'Số Đơn' : 'Orders'}</th>
                        <th>{isVi ? 'Tổng Chi Tiêu' : 'Lifetime Spend'}</th>
                        <th>{isVi ? 'Phân Khúc' : 'RFM Segment'}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {customersList.map((c) => (
                        <tr key={c.email}>
                          <td style={{ fontWeight: 500 }}>{c.name}</td>
                          <td style={{ fontSize: '14px', color: 'var(--ms-muted)' }}>{c.email}</td>
                          <td>{c.city}</td>
                          <td style={{ fontFamily: 'var(--font-mono)' }}>{c.ordersCount}</td>
                          <td style={{ fontWeight: 600 }}>{formatPrice(c.spend, language)}</td>
                          <td>
                            <span className={`ms-admin-badge ${c.spend >= 1200 ? 'is-gold' : c.spend >= 500 ? 'is-navy' : 'is-green'}`}>
                              {c.spend >= 1200 ? 'VIP Atelier' : c.spend >= 500 ? (isVi ? 'Thân Thiết' : 'Loyal') : isVi ? 'Khách Mới' : 'New Client'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <div className="ms-admin-grid-even">
                <section className="ms-admin-card">
                  <h2 className="ms-serif" style={{ fontSize: '22px', marginBottom: '12px' }}>
                    {isVi ? 'Duyệt Đánh Giá Sản Phẩm' : 'Product Reviews Moderation'}
                  </h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {reviews.map((rev) => (
                      <div key={rev.id} style={{ padding: '12px', border: '1px solid var(--ms-border)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                          <strong style={{ fontSize: '14.5px' }}>{rev.author} · {'★'.repeat(rev.rating)}</strong>
                          <span className={`ms-admin-badge ${rev.status === 'approved' ? 'is-green' : rev.status === 'pending' ? 'is-amber' : 'is-red'}`}>
                            {isVi ? REVIEW_STATUS_LABEL[rev.status].vi : REVIEW_STATUS_LABEL[rev.status].en}
                          </span>
                        </div>
                        <p style={{ fontSize: '13.5px', color: 'var(--ms-gold-text)', marginTop: '2px' }}>{rev.productTitle}</p>
                        <p style={{ fontSize: '14.5px', color: 'var(--ms-muted)', marginTop: '4px' }}>{rev.comment}</p>
                        <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                          <button type="button" className="ms-link-underline" style={{ fontSize: '13.5px' }} onClick={() => updateReviewStatus(rev.id, 'approved')}>
                            {isVi ? 'Duyệt hiển thị' : 'Approve'}
                          </button>
                          <button type="button" className="ms-link-underline" style={{ fontSize: '13.5px', color: '#A50E0E' }} onClick={() => updateReviewStatus(rev.id, 'hidden')}>
                            {isVi ? 'Ẩn đánh giá' : 'Hide'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="ms-admin-card">
                  <h2 className="ms-serif" style={{ fontSize: '22px', marginBottom: '12px' }}>
                    {isVi ? 'Lịch Hẹn Thử Đồ Flagship' : 'Flagship Styling Appointments'}
                  </h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {appointments.map((apt) => (
                      <div key={apt.id} style={{ padding: '12px', border: '1px solid var(--ms-border)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <strong style={{ fontSize: '14.5px' }}>{apt.customerName}</strong>
                          <span className={`ms-admin-badge ${apt.status === 'confirmed' ? 'is-green' : apt.status === 'pending' ? 'is-amber' : 'is-navy'}`}>
                            {isVi ? APPOINTMENT_STATUS_LABEL[apt.status].vi : APPOINTMENT_STATUS_LABEL[apt.status].en}
                          </span>
                        </div>
                        <p style={{ fontSize: '14px', color: 'var(--ms-navy)', marginTop: '4px' }}>{apt.boutique} · {apt.date}</p>
                        <p style={{ fontSize: '14px', color: 'var(--ms-muted)' }}>{isVi ? apt.serviceVi : apt.serviceEn}</p>
                        <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                          <button type="button" className="ms-link-underline" style={{ fontSize: '13.5px' }} onClick={() => updateAppointmentStatus(apt.id, 'confirmed')}>
                            {isVi ? 'Xác nhận' : 'Confirm'}
                          </button>
                          <button type="button" className="ms-link-underline" style={{ fontSize: '13.5px' }} onClick={() => updateAppointmentStatus(apt.id, 'completed')}>
                            {isVi ? 'Hoàn thành' : 'Complete'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </>
          )}

          {/* TAB 7: PROMOTIONS, ROLES & AUDIT LOG */}
          {activeTab === 'settings' && (
            <>
              <div className="ms-admin-grid-even">
                <section className="ms-admin-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                    <Tag size={18} />
                    <h2 className="ms-serif" style={{ fontSize: '23px' }}>
                      {isVi ? 'Quản Lý Mã Giảm Giá' : 'Promo Codes'}
                    </h2>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '14px' }}>
                    {promoCodes.map((p) => (
                      <div key={p.code} style={{ padding: '10px 12px', border: '1px solid var(--ms-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                        <div>
                          <strong style={{ fontFamily: 'var(--font-mono)' }}>{p.code}</strong>
                          <span style={{ fontSize: '14px', color: 'var(--ms-gold-text)', marginLeft: '8px' }}>-{p.discountPct}%</span>
                          <p style={{ fontSize: '13px', color: 'var(--ms-muted)' }}>
                            {isVi ? `Đã dùng ${p.usageCount}/${p.maxUses} · HSD ${p.expiresAt}` : `Used ${p.usageCount}/${p.maxUses} · Exp ${p.expiresAt}`}
                          </p>
                        </div>
                        <button
                          type="button"
                          className={`ms-admin-badge ${p.active ? 'is-green' : 'is-red'}`}
                          onClick={() => togglePromoCode(p.code)}
                        >
                          {p.active ? (isVi ? 'Đang chạy' : 'Active') : isVi ? 'Tạm dừng' : 'Paused'}
                        </button>
                      </div>
                    ))}
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      addPromoCode(newPromoCode, Number(newPromoPct), Number(newPromoMax));
                      setNewPromoCode('');
                    }}
                    style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.7fr 0.8fr auto', gap: '8px' }}
                  >
                    <input
                      type="text"
                      value={newPromoCode}
                      onChange={(e) => setNewPromoCode(e.target.value)}
                      placeholder={isVi ? 'Mã mới (VD: TET20)' : 'New code'}
                      className="ms-input"
                    />
                    <input
                      type="number"
                      value={newPromoPct}
                      onChange={(e) => setNewPromoPct(e.target.value)}
                      placeholder="%"
                      className="ms-input"
                      aria-label="Discount percent"
                    />
                    <input
                      type="number"
                      value={newPromoMax}
                      onChange={(e) => setNewPromoMax(e.target.value)}
                      placeholder="Max"
                      className="ms-input"
                      aria-label="Max uses"
                    />
                    <button type="submit" className="ms-btn-primary" style={{ paddingInline: '14px' }}>
                      {isVi ? 'TẠO' : 'ADD'}
                    </button>
                  </form>
                </section>

                <section className="ms-admin-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                    <ShieldCheck size={18} />
                    <h2 className="ms-serif" style={{ fontSize: '23px' }}>
                      {isVi ? 'Phân Quyền Quản Trị (RBAC)' : 'Admin Roles & Permissions'}
                    </h2>
                  </div>
                  <div className="ms-admin-table-wrap">
                    <table className="ms-admin-table">
                      <thead>
                        <tr>
                          <th>{isVi ? 'Vai Trò' : 'Role'}</th>
                          <th>{isVi ? 'Phạm Vi Quyền' : 'Permissions'}</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td><strong>Super Admin</strong></td>
                          <td>{isVi ? 'Toàn quyền hệ thống, AI Copilot, doanh thu, phân quyền' : 'Full access, AI Copilot, analytics & roles'}</td>
                        </tr>
                        <tr>
                          <td><strong>{isVi ? 'Quản Lý Kho & SP' : 'Catalog Manager'}</strong></td>
                          <td>{isVi ? 'Thêm/sửa 156 sản phẩm, tồn kho, giá & mã ưu đãi' : 'Manage 156 SKUs, inventory, pricing & promos'}</td>
                        </tr>
                        <tr>
                          <td><strong>{isVi ? 'Chuyên Viên CSKH' : 'Client Advisor'}</strong></td>
                          <td>{isVi ? 'Xử lý đơn hàng, tiếp quản hội thoại AI, duyệt đánh giá' : 'Orders, AI handoff inbox & review moderation'}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </section>
              </div>

              {/* Live Audit Log */}
              <section className="ms-admin-card">
                <h2 className="ms-serif" style={{ fontSize: '23px', marginBottom: '12px' }}>
                  {isVi ? 'Nhật Ký Hoạt Động Hệ Thống (Audit Log)' : 'System Activity Audit Log'}
                </h2>
                <div className="ms-admin-table-wrap">
                  <table className="ms-admin-table">
                    <thead>
                      <tr>
                        <th>{isVi ? 'Thời Gian' : 'Timestamp'}</th>
                        <th>{isVi ? 'Người Thực Hiện' : 'Actor'}</th>
                        <th>{isVi ? 'Hành Động' : 'Action'}</th>
                        <th>{isVi ? 'Đối Tượng' : 'Target'}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {auditLogs.slice(0, 12).map((log) => (
                        <tr key={log.id}>
                          <td style={{ fontFamily: 'var(--font-mono)', fontSize: '13.5px', whiteSpace: 'nowrap' }}>{log.timestamp}</td>
                          <td style={{ fontWeight: 500 }}>{log.actor}</td>
                          <td>{log.action}</td>
                          <td style={{ fontFamily: 'var(--font-mono)', fontSize: '14px' }}>{log.target}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </>
          )}
        </main>
      </div>
    </div>
  );
};
