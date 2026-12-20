import { ALL_EMPTY_SLOTS, formatPrice, type DepartmentSlug, type ProductSlot } from './slots';
import { getCompleteTheLook } from './outfitStylist';
import type { Language } from '../i18n/translations';

export type OrderStatus = 'pending' | 'packing' | 'shipping' | 'completed' | 'cancelled' | 'returned';

export type PaymentCategory = 'card' | 'cod' | 'vietqr' | 'ewallet' | 'express';

export interface AdminOrderItem {
  slotId: string;
  sku: string;
  title: string;
  department: DepartmentSlug;
  price: number;
  size: string;
  colorLabel: string;
  quantity: number;
  image: string;
}

export interface AdminOrder {
  id: string;
  customerName: string;
  customerEmail: string;
  city: string;
  createdAt: string;
  status: OrderStatus;
  paymentCategory: PaymentCategory;
  paymentLabel: string;
  paid: boolean;
  deliveryMethod: string;
  deliveryCost: number;
  subtotal: number;
  total: number;
  device: 'Mobile' | 'Desktop';
  items: AdminOrderItem[];
}

export interface AdminProductOverride {
  price?: number;
  stock?: number;
  active?: boolean;
  title?: string;
  image?: string;
}

export interface AiProductSuggestion {
  slotId: string;
  title: string;
  priceDisplay: string;
  image: string;
  departmentLabel: string;
}

export interface AiChatMessage {
  id: string;
  sender: 'customer' | 'ai' | 'agent';
  text: string;
  timestamp: string;
  suggestions?: AiProductSuggestion[];
}

export interface AiConversation {
  id: string;
  customerName: string;
  customerEmail: string;
  intent: 'size-advice' | 'product-styling' | 'order-tracking' | 'policy-payment' | 'complaint';
  status: 'ai-resolved' | 'needs-human' | 'human-replied';
  updatedAt: string;
  messages: AiChatMessage[];
}

export interface AiKnowledgeRule {
  id: string;
  topicEn: string;
  topicVi: string;
  contentEn: string;
  contentVi: string;
  enabled: boolean;
}

export interface PromoCodeItem {
  code: string;
  discountPct: number;
  usageCount: number;
  maxUses: number;
  expiresAt: string;
  active: boolean;
}

export interface AbandonedCart {
  id: string;
  customerName: string;
  email: string;
  device: 'Mobile' | 'Desktop';
  itemsSummary: string;
  cartValue: number;
  abandonedAt: string;
  likelyReasonEn: string;
  likelyReasonVi: string;
  reminded: boolean;
}

export interface SizeReturnInsight {
  slotId: string;
  title: string;
  department: DepartmentSlug;
  returnRatePct: number;
  topIssueEn: string;
  topIssueVi: string;
  aiActionEn: string;
  aiActionVi: string;
}

export interface BoutiqueAppointment {
  id: string;
  customerName: string;
  boutique: string;
  date: string;
  serviceEn: string;
  serviceVi: string;
  status: 'confirmed' | 'pending' | 'completed';
}

export interface ReviewModerationItem {
  id: string;
  slotId: string;
  productTitle: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  status: 'approved' | 'pending' | 'hidden';
}

export interface AuditLogEntry {
  id: string;
  actor: string;
  action: string;
  target: string;
  timestamp: string;
}

export const INITIAL_ORDERS: AdminOrder[] = [
  {
    id: '#MS-2026-1042',
    customerName: 'Nguyễn Minh Anh',
    customerEmail: 'minhanh.nguyen@gmail.com',
    city: 'TP. Hồ Chí Minh',
    createdAt: '2026-12-19 20:15',
    status: 'shipping',
    paymentCategory: 'vietqr',
    paymentLabel: 'Chuyển Khoản Ngân Hàng / VietQR',
    paid: true,
    deliveryMethod: 'Chuyển Phát Nhanh 2 Ngày',
    deliveryCost: 20,
    subtotal: 1378,
    total: 1398,
    device: 'Mobile',
    items: [
      {
        slotId: 'women-slot-01',
        sku: 'MS-WOM-1001',
        title: 'Cable-Knit Wool-Cashmere V-Neck Sweater',
        department: 'women',
        price: 228,
        size: 'S',
        colorLabel: 'Cream Ivory',
        quantity: 1,
        image: '/images/studio/01_women_sweater.jpg',
      },
      {
        slotId: 'women-slot-06',
        sku: 'MS-WOM-1006',
        title: 'Solène Turn-Lock Grained Calfskin Handbag',
        department: 'women',
        price: 1150,
        size: 'One Size',
        colorLabel: 'Saddle Cognac',
        quantity: 1,
        image: '/images/brand/accessory-handbag-clasp.jpg',
      },
    ],
  },
  {
    id: '#MS-2026-1041',
    customerName: 'Trần Hoàng Nam',
    customerEmail: 'hoangnam.tran@outlook.com',
    city: 'Hà Nội',
    createdAt: '2026-12-19 18:40',
    status: 'packing',
    paymentCategory: 'ewallet',
    paymentLabel: 'Ví điện tử (VNPay)',
    paid: true,
    deliveryMethod: 'Giao Hàng Tiêu Chuẩn',
    deliveryCost: 0,
    subtotal: 1957,
    total: 1957,
    device: 'Mobile',
    items: [
      {
        slotId: 'men-slot-03',
        sku: 'MS-MEN-1054',
        title: 'Custom Slim Fit Stretch Mesh Polo Shirt',
        department: 'men',
        price: 162,
        size: 'M',
        colorLabel: 'Midnight Navy',
        quantity: 1,
        image: '/images/studio/03_men_polo.jpg',
      },
      {
        slotId: 'men-slot-26',
        sku: 'MS-MEN-1077',
        title: 'Obsidian Satin-Lapel Black-Tie Tuxedo Jacket',
        department: 'men',
        price: 1795,
        size: 'L',
        colorLabel: 'Obsidian',
        quantity: 1,
        image: '/images/studio/23_men_suit__obsidian.jpg',
      },
    ],
  },
  {
    id: '#MS-2026-1040',
    customerName: 'Lê Thảo Vy',
    customerEmail: 'thaovy.le@gmail.com',
    city: 'Đà Nẵng',
    createdAt: '2026-12-19 14:22',
    status: 'completed',
    paymentCategory: 'cod',
    paymentLabel: 'Thanh Toán Khi Nhận Hàng (COD)',
    paid: true,
    deliveryMethod: 'Giao Hàng Tiêu Chuẩn',
    deliveryCost: 0,
    subtotal: 695,
    total: 695,
    device: 'Desktop',
    items: [
      {
        slotId: 'women-slot-24',
        sku: 'MS-WOM-1024',
        title: 'Midnight Navy Double-Breasted Herringbone Wool Blazer',
        department: 'women',
        price: 695,
        size: 'M',
        colorLabel: 'Midnight Navy',
        quantity: 1,
        image: '/images/studio/13_women_blazer__navy.jpg',
      },
    ],
  },
  {
    id: '#MS-2026-1039',
    customerName: 'Claire Dubois',
    customerEmail: 'claire.dubois@paris.fr',
    city: 'Paris',
    createdAt: '2026-12-18 22:10',
    status: 'completed',
    paymentCategory: 'express',
    paymentLabel: 'Apple Pay',
    paid: true,
    deliveryMethod: 'Next-Day Air Delivery',
    deliveryCost: 35,
    subtotal: 1495,
    total: 1530,
    device: 'Mobile',
    items: [
      {
        slotId: 'men-slot-14',
        sku: 'MS-MEN-1065',
        title: 'Midnight Navy Double-Breasted Wool-Cashmere Overcoat',
        department: 'men',
        price: 1495,
        size: 'L',
        colorLabel: 'Midnight Navy',
        quantity: 1,
        image: '/images/studio/20_men_overcoat__navy.jpg',
      },
    ],
  },
  {
    id: '#MS-2026-1038',
    customerName: 'Phạm Quốc Bảo',
    customerEmail: 'quocbao.pham@gmail.com',
    city: 'TP. Hồ Chí Minh',
    createdAt: '2026-12-18 16:05',
    status: 'pending',
    paymentCategory: 'card',
    paymentLabel: 'Thẻ Tín Dụng / Ghi Nợ',
    paid: true,
    deliveryMethod: 'Giao Hàng Tiêu Chuẩn',
    deliveryCost: 0,
    subtotal: 820,
    total: 820,
    device: 'Desktop',
    items: [
      {
        slotId: 'home-slot-01',
        sku: 'MS-HOM-1112',
        title: 'Herringbone Cashmere Monogram Throw Blanket',
        department: 'home',
        price: 495,
        size: 'Queen',
        colorLabel: 'Cream Ivory',
        quantity: 1,
        image: '/images/catalog/home-throws-3965534.jpg',
      },
      {
        slotId: 'gifts-slot-01',
        sku: 'MS-GIF-1126',
        title: 'Silk Twill Scarf & Signature Navy Gift Box Suite',
        department: 'gifts',
        price: 325,
        size: 'One Size',
        colorLabel: 'Cream Ivory',
        quantity: 1,
        image: '/images/studio/41_gift_scarf_box.jpg',
      },
    ],
  },
  {
    id: '#MS-2026-1037',
    customerName: 'Vũ Khánh Linh',
    customerEmail: 'khanhlinh.vu@gmail.com',
    city: 'Hải Phòng',
    createdAt: '2026-12-17 11:30',
    status: 'completed',
    paymentCategory: 'ewallet',
    paymentLabel: 'Ví điện tử (MoMo)',
    paid: true,
    deliveryMethod: 'Giao Hàng Tiêu Chuẩn',
    deliveryCost: 0,
    subtotal: 340,
    total: 340,
    device: 'Mobile',
    items: [
      {
        slotId: 'kids-baby-slot-14',
        sku: 'MS-KID-1106',
        title: 'Kids Midnight Navy Corduroy-Collar Barn Jacket',
        department: 'kids-baby',
        price: 195,
        size: '6',
        colorLabel: 'Midnight Navy',
        quantity: 1,
        image: '/images/studio/30_kids_outerwear__navy.jpg',
      },
      {
        slotId: 'kids-baby-slot-08',
        sku: 'MS-KID-1100',
        title: 'Girls Midnight Navy Cable-Knit Peplum Sweater Dress',
        department: 'kids-baby',
        price: 145,
        size: '6',
        colorLabel: 'Midnight Navy',
        quantity: 1,
        image: '/images/studio/29_kids_girls_dress__navy.jpg',
      },
    ],
  },
  {
    id: '#MS-2026-1036',
    customerName: 'Marcus Holloway',
    customerEmail: 'm.holloway@london.co.uk',
    city: 'London',
    createdAt: '2026-12-16 19:12',
    status: 'returned',
    paymentCategory: 'express',
    paymentLabel: 'PayPal',
    paid: true,
    deliveryMethod: 'Standard Shipping',
    deliveryCost: 0,
    subtotal: 595,
    total: 595,
    device: 'Desktop',
    items: [
      {
        slotId: 'women-slot-46',
        sku: 'MS-WOM-1046',
        title: 'Obsidian Burnished Calfskin Chelsea Ankle Boot',
        department: 'women',
        price: 595,
        size: 'US 7',
        colorLabel: 'Obsidian',
        quantity: 1,
        image: '/images/studio/18_women_boot.jpg',
      },
    ],
  },
];

export const INITIAL_AI_CONVERSATIONS: AiConversation[] = [
  {
    id: 'conv-live-guest',
    customerName: 'Khách Truy Cập Hiện Tại',
    customerEmail: 'guest@maisonsolene.com',
    intent: 'product-styling',
    status: 'ai-resolved',
    updatedAt: 'Vừa xong',
    messages: [
      {
        id: 'm-welcome',
        sender: 'ai',
        timestamp: '22:00',
        text: 'Chào mừng đến với Maison Solène AI Concierge. Bạn có thể hỏi tôi chọn size theo chiều cao/cân nặng (VD: "1m72 68kg"), tìm sản phẩm theo ngân sách, tra cứu mã đơn (#MS-2026-1042) hoặc hỏi chính sách giao hàng & thanh toán.',
      },
    ],
  },
  {
    id: 'conv-102',
    customerName: 'Nguyễn Minh Anh',
    customerEmail: 'minhanh.nguyen@gmail.com',
    intent: 'complaint',
    status: 'needs-human',
    updatedAt: '12 phút trước',
    messages: [
      {
        id: 'm-102-1',
        sender: 'customer',
        timestamp: '22:15',
        text: 'Đơn #MS-2026-1042 của mình muốn nhờ thêu thêm chữ viết tắt M.A lên hộp quà trước khi giao có kịp không?',
      },
      {
        id: 'm-102-2',
        sender: 'ai',
        timestamp: '22:15',
        text: 'Đơn #MS-2026-1042 đang ở trạng thái Đang giao hàng. Vì yêu cầu thêu cá nhân hóa đặc biệt cần xác nhận trực tiếp từ bộ phận Atelier, tôi đã chuyển hội thoại sang nhân viên CSKH hỗ trợ ngay cho bạn.',
      },
    ],
  },
  {
    id: 'conv-103',
    customerName: 'Đỗ Gia Huy',
    customerEmail: 'giahuy.do@gmail.com',
    intent: 'size-advice',
    status: 'ai-resolved',
    updatedAt: '38 phút trước',
    messages: [
      {
        id: 'm-103-1',
        sender: 'customer',
        timestamp: '21:48',
        text: 'Mình cao 1m75 nặng 71kg mặc áo sơ mi Oxford nam size nào đẹp?',
      },
      {
        id: 'm-103-2',
        sender: 'ai',
        timestamp: '21:48',
        text: 'Với chiều cao 1m75 và cân nặng 71kg, cỡ L (ngực 102 cm, vừa vặn vai chuẩn Classic Fit) là lựa chọn lý tưởng nhất. Nếu thích ôm gọn kiểu Tailored, bạn có thể chọn cỡ M.',
      },
    ],
  },
  {
    id: 'conv-104',
    customerName: 'Trần Ngọc Diệp',
    customerEmail: 'ngocdiep.tran@gmail.com',
    intent: 'policy-payment',
    status: 'needs-human',
    updatedAt: '1 giờ trước',
    messages: [
      {
        id: 'm-104-1',
        sender: 'customer',
        timestamp: '21:20',
        text: 'Mình cần đặt 8 hộp quà khăn lụa cho đối tác doanh nghiệp xuất hóa đơn VAT, shop hỗ trợ không?',
      },
      {
        id: 'm-104-2',
        sender: 'ai',
        timestamp: '21:20',
        text: 'Maison Solène có chính sách ưu đãi quà tặng doanh nghiệp kèm hộp xanh Navy ép kim MS và xuất hóa đơn VAT. Tôi đã gắn cờ chuyển chuyên viên tư vấn khách hàng doanh nghiệp liên hệ bạn ngay.',
      },
    ],
  },
];

export const INITIAL_KNOWLEDGE_RULES: AiKnowledgeRule[] = [
  {
    id: 'kb-1',
    topicEn: 'Complimentary Shipping & Signature Navy Gift Box',
    topicVi: 'Miễn Phí Giao Hàng & Hộp Quà Xanh Navy',
    contentEn: 'Standard shipping (3-5 business days) is complimentary on all orders. Express 2-day is $20, Next-Day Air is $35. Every order includes our signature foil-stamped navy gift box.',
    contentVi: 'Miễn phí giao hàng tiêu chuẩn (3–5 ngày) cho mọi đơn hàng. Chuyển phát nhanh 2 ngày $20, Hỏa tốc $35. Mọi đơn đều kèm hộp quà xanh Navy ép kim logo MS.',
    enabled: true,
  },
  {
    id: 'kb-2',
    topicEn: '30-Day Complimentary Returns & Exchanges',
    topicVi: 'Đổi Trả Miễn Phí Trong 30 Ngày',
    contentEn: 'Unworn items with original woven tags may be exchanged or returned free within 30 days. Size exchanges are prioritized within 24 hours.',
    contentVi: 'Sản phẩm còn nguyên mác được đổi trả miễn phí trong 30 ngày. Hỗ trợ đổi size ưu tiên trong vòng 24 giờ.',
    enabled: true,
  },
  {
    id: 'kb-3',
    topicEn: 'Supported Payment Methods & Member Promo',
    topicVi: 'Phương Thức Thanh Toán & Mã Ưu Đãi Thành Viên',
    contentEn: 'We accept Credit/Debit Card, COD (no extra fee), Bank Transfer / VietQR (Vietcombank), MoMo/VNPay/ZaloPay, and Apple Pay/PayPal. Use code SOLENE10 for 10% off.',
    contentVi: 'Hỗ trợ 5 phương thức: Thẻ tín dụng/ghi nợ, COD miễn phí, Chuyển khoản/VietQR (Vietcombank), Ví điện tử (MoMo/VNPay/ZaloPay) và Apple Pay/PayPal. Nhập mã SOLENE10 giảm 10%.',
    enabled: true,
  },
  {
    id: 'kb-4',
    topicEn: 'Height & Weight Smart Sizing Calibration',
    topicVi: 'Quy Tắc Tư Vấn Size Theo Chiều Cao & Cân Nặng',
    contentEn: 'XS (<55kg), S (55-62kg), M (63-70kg), L (71-79kg), XL (80-88kg), XXL (>88kg). Structured blazers & Chelsea boots run slightly snug—suggest sizing up for relaxed fit.',
    contentVi: 'XS (<55kg), S (55–62kg), M (63–70kg), L (71–79kg), XL (80–88kg), XXL (>88kg). Riêng áo Blazer và bốt Chelsea phom ôm nhẹ, nên gợi ý tăng 0.5–1 cỡ nếu thích thoải mái.',
    enabled: true,
  },
];

export const INITIAL_PROMO_CODES: PromoCodeItem[] = [
  { code: 'SOLENE10', discountPct: 10, usageCount: 48, maxUses: 500, expiresAt: '2027-03-31', active: true },
  { code: 'VIPATELIER15', discountPct: 15, usageCount: 19, maxUses: 100, expiresAt: '2027-01-31', active: true },
  { code: 'WELCOME5', discountPct: 5, usageCount: 84, maxUses: 1000, expiresAt: '2027-06-30', active: false },
];

export const INITIAL_ABANDONED_CARTS: AbandonedCart[] = [
  {
    id: 'ab-01',
    customerName: 'Hoàng Gia Khánh',
    email: 'giakhanh.h@gmail.com',
    device: 'Mobile',
    itemsSummary: 'Midnight Navy Brushed Cotton Oxford Shirt (M) + Cognac Belt Set',
    cartValue: 457,
    abandonedAt: '35 phút trước',
    likelyReasonEn: 'Paused at payment step — may prefer VietQR/COD',
    likelyReasonVi: 'Dừng ở bước thanh toán — có thể cần nhắc hỗ trợ VietQR/COD',
    reminded: false,
  },
  {
    id: 'ab-02',
    customerName: 'Ngô Phương Thảo',
    email: 'phuongthao.ngo@icloud.com',
    device: 'Mobile',
    itemsSummary: 'Heritage Double-Breasted Gabardine Trench Coat (S)',
    cartValue: 895,
    abandonedAt: '2 giờ trước',
    likelyReasonEn: 'Checked Size Chart 3 times — uncertain between XS and S',
    likelyReasonVi: 'Mở Bảng Kích Cỡ 3 lần — phân vân giữa cỡ XS và S',
    reminded: false,
  },
  {
    id: 'ab-03',
    customerName: 'Bùi Thanh Tùng',
    email: 'thanhtung.bui@gmail.com',
    device: 'Desktop',
    itemsSummary: 'Burnished Chestnut Calfskin MS Penny Loafer (US 9)',
    cartValue: 465,
    abandonedAt: '5 giờ trước',
    likelyReasonEn: 'Price sensitivity — high conversion chance with SOLENE10',
    likelyReasonVi: 'Cân nhắc mức giá — tỷ lệ chốt cao nếu gửi mã SOLENE10',
    reminded: true,
  },
];

export const SIZE_RETURN_INSIGHTS: SizeReturnInsight[] = [
  {
    slotId: 'women-slot-46',
    title: 'Obsidian Burnished Calfskin Chelsea Ankle Boot',
    department: 'women',
    returnRatePct: 8.4,
    topIssueEn: 'Narrow toe box — 68% of returns exchanged half-size up',
    topIssueVi: 'Mũi giày hơi ôm — 68% đơn đổi lên tăng 0.5–1 cỡ',
    aiActionEn: 'Add "Runs slightly narrow — size up if between sizes" note on PDP',
    aiActionVi: 'Thêm lưu ý "Phom mũi ôm, nên tăng 1 cỡ nếu chân bè" trên trang SP',
  },
  {
    slotId: 'women-slot-24',
    title: 'Midnight Navy Double-Breasted Herringbone Wool Blazer',
    department: 'women',
    returnRatePct: 5.2,
    topIssueEn: 'Structured shoulder fits snug over thick knitwear',
    topIssueVi: 'Vai áo may đo đứng phom, hơi kích khi mặc lớp áo len dày bên trong',
    aiActionEn: 'Update AI Stylist prompt to suggest size up for winter layering',
    aiActionVi: 'Cập nhật AI Tư vấn gợi ý tăng 1 cỡ khi khách mặc phối áo len mùa đông',
  },
  {
    slotId: 'men-slot-03',
    title: 'Custom Slim Fit Stretch Mesh Polo Shirt',
    department: 'men',
    returnRatePct: 2.1,
    topIssueEn: 'True to size — highest fit satisfaction (97.9%)',
    topIssueVi: 'Chuẩn phom — tỷ lệ hài lòng kích cỡ cao nhất (97.9%)',
    aiActionEn: 'Use as reference benchmark for Men’s top sizing recommendations',
    aiActionVi: 'Giữ làm chuẩn tham chiếu cho thuật toán gợi ý size áo Nam',
  },
];

export const INITIAL_APPOINTMENTS: BoutiqueAppointment[] = [
  {
    id: 'apt-01',
    customerName: 'Nguyễn Minh Anh',
    boutique: 'Paris — Rue Saint-Honoré',
    date: '2026-12-22 · 14:30',
    serviceEn: 'Private Winter Tailoring Fitting',
    serviceVi: 'Thử đồ May Đo Mùa Đông riêng tư',
    status: 'confirmed',
  },
  {
    id: 'apt-02',
    customerName: 'Trần Hoàng Nam',
    boutique: 'New York — Madison Avenue',
    date: '2026-12-23 · 10:00',
    serviceEn: 'Black-Tie Tuxedo Consultation',
    serviceVi: 'Tư vấn đo vest Tuxedo dạ tiệc',
    status: 'pending',
  },
  {
    id: 'apt-03',
    customerName: 'Lê Thảo Vy',
    boutique: 'Tokyo — Ginza Flagship',
    date: '2026-12-24 · 16:00',
    serviceEn: 'Corporate Gift Box Curation',
    serviceVi: 'Chọn bộ hộp quà doanh nghiệp',
    status: 'confirmed',
  },
];

export const INITIAL_REVIEWS: ReviewModerationItem[] = [
  {
    id: 'rev-1',
    slotId: 'women-slot-01',
    productTitle: 'Cable-Knit Wool-Cashmere V-Neck Sweater',
    author: 'Claire D.',
    rating: 5,
    comment: 'Chất len cashmere mềm mượt, logo MS thêu chỉ vàng champagne cực kỳ tinh tế.',
    date: '2026-12-18',
    status: 'approved',
  },
  {
    id: 'rev-2',
    slotId: 'men-slot-18',
    productTitle: 'Midnight Navy Brushed Cotton Oxford Shirt',
    author: 'Hoàng Nam',
    rating: 5,
    comment: 'Áo đứng phom, vải dày dặn, đóng hộp xanh navy giao rất chỉn chu.',
    date: '2026-12-19',
    status: 'pending',
  },
  {
    id: 'rev-3',
    slotId: 'women-slot-46',
    productTitle: 'Obsidian Burnished Calfskin Chelsea Ankle Boot',
    author: 'Thảo Vy',
    rating: 4,
    comment: 'Da đẹp sang nhưng mũi hơi ôm, mọi người nên tăng 1 size đi sẽ êm hơn.',
    date: '2026-12-17',
    status: 'approved',
  },
];

export const INITIAL_AUDIT_LOGS: AuditLogEntry[] = [
  { id: 'log-1', actor: 'Admin (Super Admin)', action: 'Kích hoạt 5 phương thức thanh toán (COD, VietQR, MoMo/VNPay, Apple Pay)', target: 'Cấu hình Thanh Toán', timestamp: '2026-12-19 22:07' },
  { id: 'log-2', actor: 'AI Analytics Engine', action: 'Cập nhật cảnh báo phom mũi ôm cho Chelsea Ankle Boot', target: 'women-slot-46', timestamp: '2026-12-19 20:45' },
  { id: 'log-3', actor: 'CSKH (Lan Anh)', action: 'Xác nhận lịch hẹn thử đồ riêng cho Nguyễn Minh Anh', target: 'apt-01', timestamp: '2026-12-19 19:12' },
];

/** Deterministic baseline stock per product index so 156 products have realistic inventory */
export function getDefaultStockForSlot(slot: ProductSlot, index: number): number {
  const hash = (slot.slotNumber * 17 + index * 13 + slot.price) % 42;
  return 4 + hash;
}

/** Smart AI Customer Care Engine (runs locally on 156 real products & live orders; ready for Gemini backend swap) */
export function generateAiCustomerReply(
  query: string,
  lang: Language,
  orders: AdminOrder[],
  knowledgeRules: AiKnowledgeRule[]
): { text: string; suggestions?: AiProductSuggestion[]; intent: AiConversation['intent']; escalate?: boolean } {
  const q = query.trim();
  const ql = q.toLowerCase();

  // 1. Order tracking lookup (#MS-2026-xxxx)
  const orderMatch = q.match(/#?MS-\d{4}-\d{4}/i);
  if (orderMatch) {
    const cleanId = orderMatch[0].startsWith('#') ? orderMatch[0].toUpperCase() : `#${orderMatch[0].toUpperCase()}`;
    const found = orders.find((o) => o.id.toUpperCase() === cleanId);
    if (found) {
      const statusVi: Record<OrderStatus, string> = {
        pending: 'Chờ xác nhận',
        packing: 'Đang đóng gói trong hộp quà xanh Navy',
        shipping: 'Đang giao hàng',
        completed: 'Đã giao thành công',
        cancelled: 'Đã hủy',
        returned: 'Đã hoàn trả',
      };
      return {
        intent: 'order-tracking',
        text:
          lang === 'vi'
            ? `Đơn hàng ${found.id} (${found.customerName}) hiện đang ở trạng thái: ${statusVi[found.status]}. Thanh toán: ${found.paymentLabel} · Tổng tiền: ${formatPrice(found.total, 'vi')} · Vận chuyển: ${found.deliveryMethod}.`
            : `Order ${found.id} (${found.customerName}) is currently "${found.status}". Payment: ${found.paymentLabel} · Total: ${formatPrice(found.total, 'en')} · Delivery: ${found.deliveryMethod}.`,
      };
    }
    return {
      intent: 'order-tracking',
      text:
        lang === 'vi'
          ? `Tôi chưa tìm thấy mã đơn ${cleanId} trong hệ thống. Bạn vui lòng kiểm tra lại mã (VD: #MS-2026-1042) hoặc bấm "Gặp nhân viên" để CSKH hỗ trợ ngay nhé.`
          : `I could not locate order ${cleanId}. Please double-check the reference (e.g., #MS-2026-1042) or request a human specialist.`,
    };
  }

  // 2. Human handoff / complaint escalation
  if (/(nhân viên|người thật|khiếu nại|hoàn tiền|vat|doanh nghiệp|human|agent|specialist|complaint)/i.test(ql)) {
    return {
      intent: 'complaint',
      escalate: true,
      text:
        lang === 'vi'
          ? 'Tôi đã gắn cờ chuyển đoạn chat này tới nhân viên CSKH Maison Solène trong hộp thư Quản trị. Chuyên viên của chúng tôi sẽ phản hồi trực tiếp cho bạn ngay!'
          : 'I have flagged this conversation for a Maison Solène Client Advisor in our Admin Inbox. A human specialist will join shortly.',
    };
  }

  // 3. Smart Height / Weight Size Recommendation (e.g., "1m72 68kg", "170cm 62kg", "size")
  const kgMatch = ql.match(/(\d{2,3})\s*(?:kg|ký|cân)/);
  const cmMatch = ql.match(/1\s*m\s*(\d{2})|(\d{3})\s*cm/);
  if (kgMatch || cmMatch || /(chọn size|kích cỡ|mặc size|what size|size guide|fit)/i.test(ql)) {
    const kg = kgMatch ? parseInt(kgMatch[1], 10) : null;
    const cm = cmMatch ? (cmMatch[1] ? 100 + parseInt(cmMatch[1], 10) : parseInt(cmMatch[2], 10)) : null;
    if (kg) {
      let recSize = 'M';
      if (kg < 54) recSize = 'XS';
      else if (kg <= 61) recSize = 'S';
      else if (kg <= 69) recSize = 'M';
      else if (kg <= 78) recSize = 'L';
      else if (kg <= 87) recSize = 'XL';
      else recSize = 'XXL';
      if (cm && cm >= 178 && recSize === 'M') recSize = 'L';
      return {
        intent: 'size-advice',
        text:
          lang === 'vi'
            ? `Với thông số${cm ? ` cao ${cm}cm,` : ''} nặng ${kg}kg, Maison Solène AI đề xuất cỡ **${recSize}** để lên phom chuẩn Classic Fit nhất. Nếu bạn chọn áo Blazer có độn vai hoặc muốn mặc rộng thoải mái, có thể cân nhắc tăng thêm 1 cỡ.`
            : `Based on${cm ? ` ${cm}cm height and` : ''} ${kg}kg weight, Maison Solène AI recommends size **${recSize}** for our signature Classic Fit. For structured blazers over winter knits, consider sizing up one size.`,
      };
    }
    return {
      intent: 'size-advice',
      text:
        lang === 'vi'
          ? 'Bạn hãy nhắn chiều cao và cân nặng (ví dụ: "cao 1m70 nặng 64kg") để tôi tính chính xác cỡ áo/quần phù hợp nhất cho bạn nhé!'
          : 'Share your height and weight (for example, "172cm 68kg") and I will recommend your exact Maison Solène size.',
    };
  }

  // 4. Policy / Shipping / Payment / Promo RAG check
  if (/(giao hàng|ship|đổi trả|return|thanh toán|vietqr|cod|momo|vnpay|mã giảm|promo|khuyến mãi|hộp quà|gift box)/i.test(ql)) {
    const enabledKb = knowledgeRules.filter((r) => r.enabled);
    const summary = enabledKb
      .slice(0, 3)
      .map((r) => `• ${lang === 'vi' ? r.contentVi : r.contentEn}`)
      .join('\n');
    return {
      intent: 'policy-payment',
      text:
        lang === 'vi'
          ? `Thông tin chính sách mới nhất của Maison Solène:\n${summary}`
          : `Here are Maison Solène's current store policies:\n${summary}`,
    };
  }

  // 5. Smart Product Discovery & Styling over ALL 156 real Studio products!
  const priceMatch = ql.match(/(?:dưới|under|below|<|<=|tối đa|max)\s*\$?\s*(\d{2,4})/);
  const maxPrice = priceMatch ? parseInt(priceMatch[1], 10) : null;

  let deptFilter: DepartmentSlug | null = null;
  if (/(nam|men|chàng|anh|him)/i.test(ql)) deptFilter = 'men';
  else if (/(nữ|women|nàng|chị|her|váy|đầm|túi)/i.test(ql)) deptFilter = 'women';
  else if (/(trẻ em|bé|kids|baby)/i.test(ql)) deptFilter = 'kids-baby';
  else if (/(nội thất|nhà|home|chăn|gối|nến|thảm)/i.test(ql)) deptFilter = 'home';
  else if (/(quà|gift)/i.test(ql)) deptFilter = 'gifts';

  const kwMap: [RegExp, string[]][] = [
    [/(polo)/i, ['polo-shirts', 'polo']],
    [/(sơ mi|shirt|oxford|blouse)/i, ['shirts', 'shirts-blouses', 'shirt', 'oxford']],
    [/(áo len|sweater|cashmere|knit|cardigan)/i, ['sweaters', 'knitwear', 'sweater']],
    [/(áo khoác|măng tô|trench|overcoat|jacket|coat)/i, ['jackets', 'coats-jackets', 'outerwear', 'trench', 'overcoat']],
    [/(blazer|vest|suit|tuxedo)/i, ['blazers', 'tailoring', 'blazer', 'suit', 'tuxedo']],
    [/(đầm|váy|dress|skirt)/i, ['dresses', 'skirts', 'dress', 'skirt']],
    [/(túi|bag|handbag)/i, ['bags', 'handbag']],
    [/(giày|bốt|loafer|boot|shoe)/i, ['shoes', 'loafer', 'boot']],
    [/(đồng hồ|watch)/i, ['watches', 'watch']],
    [/(nước hoa|perfume|fragrance)/i, ['fragrance', 'parfum']],
    [/(thắt lưng|ví|belt|wallet|khăn|scarf)/i, ['accessories', 'leather-goods', 'belt', 'scarf']],
  ];

  const matchedTokens: string[] = [];
  for (const [rx, tokens] of kwMap) {
    if (rx.test(ql)) matchedTokens.push(...tokens);
  }

  let pool = ALL_EMPTY_SLOTS.filter((p) => p.image.startsWith('/images/studio/'));
  if (deptFilter) {
    const byDept = pool.filter((p) => p.department === deptFilter);
    if (byDept.length > 0) pool = byDept;
  }
  if (matchedTokens.length > 0) {
    const byKw = pool.filter(
      (p) =>
        matchedTokens.includes(p.subcategory) ||
        matchedTokens.some((tok) => p.title.toLowerCase().includes(tok))
    );
    if (byKw.length > 0) pool = byKw;
  }
  if (maxPrice !== null) {
    const byPrice = pool.filter((p) => p.price <= maxPrice);
    if (byPrice.length > 0) pool = byPrice;
  }

  // Dedicated Outfit Styling ("phối đồ" / "mặc với gì" / "complete the look") -> 3 distinct complementary roles!
  const isOutfitQuery = /(phối đồ|phối với|mặc với gì|set đồ|outfit|complete the look|style with|công sở|đi tiệc|dạo phố)/i.test(ql);
  if (isOutfitQuery && pool.length > 0) {
    const anchor = pool[0];
    const pairings = getCompleteTheLook(anchor, ALL_EMPTY_SLOTS).slice(0, 3);
    const outfitSuggestions: AiProductSuggestion[] = pairings.map((pair) => ({
      slotId: pair.slot.id,
      title: pair.slot.title,
      priceDisplay: formatPrice(pair.slot.price, lang),
      image: pair.slot.image,
      departmentLabel: lang === 'vi' ? pair.roleLabelVi : pair.roleLabelEn,
    }));
    const roleSummary = pairings
      .map((pair, i) => `${i + 1}. **${lang === 'vi' ? pair.roleLabelVi : pair.roleLabelEn}:** ${pair.slot.title} (${formatPrice(pair.slot.price, lang)})`)
      .join('\n');
    return {
      intent: 'product-styling',
      suggestions: outfitSuggestions,
      text:
        lang === 'vi'
          ? `Để phối trọn bộ chuẩn Quiet Luxury cùng **${anchor.title}**, Maison Solène AI gợi ý 3 món bổ trợ khác nhóm (không trùng loại trang phục) hài hòa màu sắc:\n${roleSummary}\n\nBạn bấm vào từng thẻ bên dưới để xem chi tiết hoặc chọn size nhanh nhé:`
          : `To build a cohesive Quiet Luxury ensemble around **${anchor.title}**, Maison Solène AI pairs 3 complementary wardrobe roles (zero duplicate categories):\n${roleSummary}\n\nTap any piece below to explore or quick-shop:`,
    };
  }

  // Deduplicate by primary silhouette family so recommendations show variety
  const picks: ProductSlot[] = [];
  const seenMasters = new Set<string>();
  for (const item of pool) {
    const master = item.image.split('/').pop()?.split('__')[0] ?? item.id;
    if (!seenMasters.has(master) || picks.length < 3) {
      picks.push(item);
      seenMasters.add(master);
    }
    if (picks.length === 3) break;
  }

  const suggestions: AiProductSuggestion[] = picks.map((p) => ({
    slotId: p.id,
    title: p.title,
    priceDisplay: formatPrice(p.price, lang),
    image: p.image,
    departmentLabel: p.departmentLabel,
  }));

  return {
    intent: 'product-styling',
    suggestions,
    text:
      lang === 'vi'
        ? `Dựa trên yêu cầu của bạn${maxPrice ? ` (ngân sách ≤ $${maxPrice})` : ''}, Maison Solène AI đề xuất 3 thiết kế Studio nổi bật dưới đây — bạn có thể bấm trực tiếp để xem chi tiết hoặc nhắn thêm chiều cao/cân nặng để tôi chọn size chuẩn:`
        : `Based on your request${maxPrice ? ` (under $${maxPrice})` : ''}, Maison Solène AI recommends these 3 curated Studio pieces—tap any piece to view details or share your height/weight for a personalized size recommendation:`,
  };
}

/** Smart AI Business Copilot Engine for Admin Analytics Dashboard */
export function generateAiCopilotReply(
  question: string,
  lang: Language,
  orders: AdminOrder[],
  productOverrides: Record<string, AdminProductOverride>,
  abandonedCarts: AbandonedCart[]
): string {
  const ql = question.toLowerCase();
  const validOrders = orders.filter((o) => o.status !== 'cancelled' && o.status !== 'returned');
  const totalRevenue = validOrders.reduce((s, o) => s + o.total, 0);

  // Revenue by department
  const deptRev: Record<string, number> = {};
  for (const o of validOrders) {
    for (const it of o.items) {
      deptRev[it.department] = (deptRev[it.department] ?? 0) + it.price * it.quantity;
    }
  }
  const topDepts = Object.entries(deptRev).sort((a, b) => b[1] - a[1]);

  // Payment breakdown
  const payCounts: Record<string, { count: number; total: number }> = {};
  for (const o of orders) {
    const cur = payCounts[o.paymentCategory] ?? { count: 0, total: 0 };
    cur.count += 1;
    cur.total += o.total;
    payCounts[o.paymentCategory] = cur;
  }

  // Low stock products
  const lowStock = ALL_EMPTY_SLOTS.map((s, idx) => ({
    slot: s,
    stock: productOverrides[s.id]?.stock ?? getDefaultStockForSlot(s, idx),
  }))
    .filter((x) => x.stock <= 8)
    .sort((a, b) => a.stock - b.stock);

  if (/(thanh toán|vietqr|momo|vnpay|cod|payment|apple pay|paypal)/i.test(ql)) {
    const lines = Object.entries(payCounts)
      .sort((a, b) => b[1].total - a[1].total)
      .map(([k, v]) => `• ${k.toUpperCase()}: ${v.count} ${lang === 'vi' ? 'đơn' : 'orders'} (${formatPrice(v.total, lang)})`)
      .join('\n');
    return lang === 'vi'
      ? `Phân tích cơ cấu 5 phương thức thanh toán trên ${orders.length} đơn gần nhất:\n${lines}\n\nĐề xuất AI: Nhóm thanh toán không tiền mặt (VietQR + Ví điện tử + Apple Pay/PayPal) chiếm tỷ trọng giá trị cao nhất; nên ưu tiên hiển thị VietQR/MoMo ở vị trí đầu cho khách dùng điện thoại để tăng thêm 6–8% tỷ lệ chốt đơn.`
      : `Payment mix across ${orders.length} orders:\n${lines}\n\nAI Insight: Digital/QR methods drive the highest average order value. Highlighting VietQR & E-Wallets on mobile checkout can lift conversion by an estimated 6–8%.`;
  }

  if (/(tồn kho|hết hàng|nhập hàng|stock|inventory|size)/i.test(ql)) {
    const topLow = lowStock
      .slice(0, 4)
      .map((x) => `• ${x.slot.title} (${x.slot.sku}): còn ${x.stock} sp`)
      .join('\n');
    return lang === 'vi'
      ? `Hiện có **${lowStock.length} sản phẩm** dưới ngưỡng tồn kho an toàn (≤ 8 sp). Ưu tiên nhập bổ sung:\n${topLow}\n\nNgoài ra, phân tích đổi trả cho thấy mẫu Chelsea Ankle Boot có tỷ lệ đổi lên +1 cỡ là 8.4% — nên tăng tỷ trọng nhập cỡ US 8–9 thêm 20%.`
      : `There are **${lowStock.length} products** at low stock (≤ 8 units). Priority restock list:\n${topLow}\n\nReturn intelligence also flags Chelsea Ankle Boot (8.4% size-up exchange rate)—allocate +20% stock to sizes US 8–9.`;
  }

  if (/(bỏ quên|abandoned|giỏ hàng|chuyển đổi|funnel)/i.test(ql)) {
    const abVal = abandonedCarts.reduce((s, c) => s + c.cartValue, 0);
    const pendingRem = abandonedCarts.filter((c) => !c.reminded).length;
    return lang === 'vi'
      ? `Hiện ghi nhận **${abandonedCarts.length} giỏ hàng bỏ quên** với tổng giá trị tiềm năng **${formatPrice(abVal, 'vi')}** (${pendingRem} khách chưa gửi nhắc).\n• Nguyên nhân chính: phân vân chọn size và dừng ở bước chọn phương thức thanh toán trên di động.\n• Đề xuất AI: Gửi tự động email kèm tư vấn size + mã ưu đãi **SOLENE10** ngay trong tab Giỏ Hàng Bỏ Quên để thu hồi ước tính 25–35% giá trị.`
      : `Detected **${abandonedCarts.length} abandoned carts** totaling **${formatPrice(abVal, 'en')}** (${pendingRem} not yet reminded).\n• Main drivers: sizing uncertainty & mobile checkout friction.\n• AI Action: Trigger automated **SOLENE10** reminder emails to recover an estimated 25–35% of lost revenue.`;
  }

  const topDeptStr = topDepts
    .slice(0, 3)
    .map(([d, rev]) => `• ${d.toUpperCase()}: ${formatPrice(rev, lang)} (${Math.round((rev / Math.max(totalRevenue, 1)) * 100)}%)`)
    .join('\n');

  return lang === 'vi'
    ? `Tổng hợp phân tích kinh doanh Maison Solène (trên ${orders.length} đơn & 156 sản phẩm):\n• Doanh thu thực ghi nhận: **${formatPrice(totalRevenue, 'vi')}** · Giá trị đơn TB (AOV): **${formatPrice(totalRevenue / Math.max(validOrders.length, 1), 'vi')}**\n• Top nhóm hàng dẫn đầu:\n${topDeptStr}\n• Tỷ lệ thiết bị di động: **${Math.round((orders.filter((o) => o.device === 'Mobile').length / Math.max(orders.length, 1)) * 100)}%** đơn đến từ Mobile.\n• Đề xuất AI: Đẩy mạnh gợi ý phối đồ nhóm Nữ & Nam trên khung AI Chat và xử lý ${lowStock.length} mã tồn kho thấp trước cao điểm mùa lễ.`
    : `Maison Solène Business Snapshot (${orders.length} orders · 156 SKUs):\n• Net Revenue: **${formatPrice(totalRevenue, 'en')}** · AOV: **${formatPrice(totalRevenue / Math.max(validOrders.length, 1), 'en')}**\n• Leading Departments:\n${topDeptStr}\n• Mobile Share: **${Math.round((orders.filter((o) => o.device === 'Mobile').length / Math.max(orders.length, 1)) * 100)}%** of orders placed on Mobile.\n• AI Recommendation: Pair top Men/Women tailoring SKUs in AI Chat and replenish ${lowStock.length} low-stock SKUs ahead of peak demand.`;
}

/** Browser-safe CSV download helper for Admin Reports */
export function exportRowsToCsv(filename: string, headers: string[], rows: (string | number)[][]): void {
  const esc = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
  const csv = [headers.map(esc).join(','), ...rows.map((r) => r.map(esc).join(','))].join('\n');
  try {
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  } catch {
    // Ignore in jsdom test environments without full Blob URL support
  }
}
