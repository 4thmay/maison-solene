import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Check, ChevronLeft, ChevronRight, Gift, Pause, Play, RotateCcw, Send, ShoppingBag, Sparkles } from 'lucide-react';
import { ALL_EMPTY_SLOTS, formatPrice, type ProductSlot } from '../data/slots';
import { useStore } from '../context/StoreContext';
import { UI_TEXT, translateProductTitle, translateStyleTag } from '../i18n/translations';
import { SlideDrawer } from './SlideDrawer';
import { BrandLogo } from './BrandLogo';
import { RichAiText } from './RichAiText';

const LANGUAGES = [
  { code: 'vi' as const, label: 'Tiếng Việt (VI)' },
  { code: 'en' as const, label: 'English (EN)' },
];

const FILM_CHAPTERS = [
  {
    id: 'ch-1',
    chapter: 'CHAPTER I · 00:00',
    chapterVi: 'CHƯƠNG I · 00:00',
    title: 'The Parisian Atelier',
    titleVi: 'Xưởng May Paris',
    caption: 'Inside the tailoring workrooms where Italian herringbone wool meets custom champagne silk jacquard.',
    captionVi: 'Bên trong xưởng may nơi len xương cá Ý giao thoa cùng lụa jacquard màu champagne thêu tay.',
    image: '/images/brand/apparel-blazer-label.jpg',
    to: '/discover',
    cta: 'EXPLORE THE ATELIER',
    ctaVi: 'KHÁM PHÁ XƯỞNG MAY',
  },
  {
    id: 'ch-2',
    chapter: 'CHAPTER II · 00:42',
    chapterVi: 'CHƯƠNG II · 00:42',
    title: 'Antique Brushed Brass',
    titleVi: 'Đồng Cổ Chải Xước',
    caption: 'Every button, belt buckle, and turn-lock clasp is sand-cast and deeply engraved with the intertwined MS crest.',
    captionVi: 'Mỗi nút áo, khóa thắt lưng và khóa xoay đều được đúc cát thủ công và khắc sâu biểu tượng MS đan lồng.',
    image: '/images/brand/apparel-buttons-buckle.jpg',
    to: '/category/women/jackets',
    cta: 'SHOP OUTERWEAR',
    ctaVi: 'XEM ÁO KHOÁC',
  },
  {
    id: 'ch-3',
    chapter: 'CHAPTER III · 01:18',
    chapterVi: 'CHƯƠNG III · 01:18',
    title: 'Winter Chalet Cashmere',
    titleVi: 'Cashmere Mùa Đông',
    caption: 'Four-ply Scottish cashmere cables designed to transcend seasons and become heirloom wardrobe pillars.',
    captionVi: 'Len thừng cashmere Scotland 4 sợi được thiết kế bền bỉ qua nhiều mùa để trở thành biểu tượng tủ đồ.',
    image: '/images/catalog/women-knit-8856114.jpg',
    to: '/category/women/sweaters',
    cta: 'SHOP CABLE SHOP',
    ctaVi: 'XEM BỘ SƯU TẬP LEN THỪNG',
  },
  {
    id: 'ch-4',
    chapter: 'CHAPTER IV · 02:05',
    chapterVi: 'CHƯƠNG IV · 02:05',
    title: 'The Signature Navy Box',
    titleVi: 'Hộp Quà Xanh Navy Độc Quyền',
    caption: 'Each gift arrives hand-wrapped in champagne tissue and deep navy foil-stamped presentation packaging.',
    captionVi: 'Mỗi món quà được gói tay trong giấy lụa champagne và hộp quà xanh navy ép kim sang trọng.',
    image: '/images/products/hero-signature-gifting.jpg',
    to: '/category/gifts',
    cta: 'EXPLORE GIFTS',
    ctaVi: 'KHÁM PHÁ QUÀ TẶNG',
  },
];

type QuizRecipient = 'for-her' | 'for-him' | 'kids' | 'for-home';
type QuizStyle = 'Quiet Luxury' | 'Classic Tailoring' | 'Weekend Resort' | 'Evening';
type QuizBudget = 'under-250' | '250-600' | 'over-600';

export const UtilityModals: React.FC = () => {
  const {
    activeOverlay,
    closeOverlay,
    openQuickShop,
    language,
    setLanguage,
    aiConversations,
    aiChatLoading,
    sendCustomerAiMessage,
    getEffectiveSlotById,
    catalogProducts,
  } = useStore();
  const { pathname } = useLocation();
  const t = UI_TEXT[language];
  const [chatInput, setChatInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);
  const liveConversation = aiConversations.find((c) => c.id === 'conv-live-guest') ?? aiConversations[0];

  // Detect active product when customer opens AI chat on a Product Detail Page
  const viewingProduct = useMemo(() => {
    const m = pathname.match(/^\/product\/([^/]+)/);
    if (!m) return undefined;
    return getEffectiveSlotById(decodeURIComponent(m[1]));
  }, [pathname, getEffectiveSlotById]);

  const chatQuickPrompts = useMemo(() => {
    if (viewingProduct) {
      const displayName = translateProductTitle(viewingProduct.title, language);
      return language === 'vi'
        ? [
            `Phối đồ hoàn hảo với sản phẩm này (${displayName})`,
            `Tư vấn chọn size & chất liệu cho mẫu này`,
            'Tra cứu đơn #MS-2026-1042',
            'Gặp nhân viên tư vấn',
          ]
        : [
            `Complete the look for this piece (${displayName})`,
            `Size & fabric advice for this item`,
            'Track order #MS-2026-1042',
            'Talk to a human specialist',
          ];
    }
    return language === 'vi'
      ? [
          'Phối đồ với áo polo nam xanh navy',
          'Gợi ý set đồ công sở nữ thanh lịch',
          'Cao 1m72 nặng 68kg mặc size gì?',
          'Tra cứu đơn #MS-2026-1042',
          'Gặp nhân viên tư vấn',
        ]
      : [
          "Complete the look with a navy men's polo",
          '172cm 68kg — what size fits me?',
          'Find men polo shirts under $200',
          'Track order #MS-2026-1042',
          'Talk to a human specialist',
        ];
  }, [viewingProduct, language]);

  // Smooth auto-scroll to newest AI message
  useEffect(() => {
    if (activeOverlay !== 'live-chat') return;
    if (typeof chatEndRef.current?.scrollIntoView === 'function') {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [activeOverlay, liveConversation?.messages.length, aiChatLoading]);

  // Film Reel state
  const [chapterIdx, setChapterIdx] = useState(0);
  const [reelPlaying, setReelPlaying] = useState(true);

  useEffect(() => {
    if (activeOverlay !== 'film' || !reelPlaying) return;
    const timer = window.setInterval(() => {
      setChapterIdx((prev) => (prev + 1) % FILM_CHAPTERS.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [activeOverlay, reelPlaying]);

  // Gift Quiz state
  const [quizStep, setQuizStep] = useState<1 | 2 | 3 | 4>(1);
  const [quizRecipient, setQuizRecipient] = useState<QuizRecipient>('for-her');
  const [quizStyle, setQuizStyle] = useState<QuizStyle>('Quiet Luxury');
  const [quizBudget, setQuizBudget] = useState<QuizBudget>('250-600');

  const quizResults = useMemo<ProductSlot[]>(() => {
    const deptFilter = (p: ProductSlot) => {
      if (quizRecipient === 'for-her') return p.department === 'women' || (p.department === 'gifts' && p.subcategory === 'for-her');
      if (quizRecipient === 'for-him') return p.department === 'men' || (p.department === 'gifts' && p.subcategory === 'for-him');
      if (quizRecipient === 'kids') return p.department === 'kids-baby' || (p.department === 'gifts' && p.subcategory === 'kids-gifts');
      return p.department === 'home' || (p.department === 'gifts' && p.subcategory === 'for-home');
    };
    const budgetFilter = (p: ProductSlot) => {
      if (quizBudget === 'under-250') return p.price <= 250;
      if (quizBudget === '250-600') return p.price > 250 && p.price <= 600;
      return p.price > 600;
    };

    const pool = ALL_EMPTY_SLOTS.filter(deptFilter);
    const exact = pool.filter((p) => p.styleTag === quizStyle && budgetFilter(p));
    if (exact.length >= 4) return exact.slice(0, 4);
    const byBudget = pool.filter(budgetFilter);
    const combined = Array.from(new Map([...exact, ...byBudget, ...pool].map((item) => [item.id, item])).values());
    return combined.slice(0, 4);
  }, [quizRecipient, quizStyle, quizBudget]);

  const resetQuiz = () => {
    setQuizStep(1);
    setQuizRecipient('for-her');
    setQuizStyle('Quiet Luxury');
    setQuizBudget('250-600');
  };

  const sendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || aiChatLoading) return;
    sendCustomerAiMessage(chatInput.trim(), viewingProduct?.id);
    setChatInput('');
  };

  const activeChapter = FILM_CHAPTERS[chapterIdx];

  return (
    <>
      {/* Promo Details Drawer */}
      <SlideDrawer
        open={activeOverlay === 'promo-details'}
        onClose={closeOverlay}
        title={t.promoDrawerTitle}
        side="right"
        size="md"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <p style={{ fontSize: '14px', lineHeight: 1.7, color: 'var(--ms-ink-soft)' }}>
            {language === 'vi'
              ? 'Mọi đơn hàng Maison Solène đều được miễn phí giao hàng tiêu chuẩn cùng tùy chọn hộp quà xanh navy độc quyền ép kim biểu tượng MS màu vàng champagne và ruy băng grosgrain.'
              : 'All Maison Solène orders include complimentary standard delivery and optional signature navy gift-box presentation finished with our champagne-gold MS monogram and grosgrain ribbon.'}
          </p>
          <img
            src="/images/brand/accessory-scarf-giftbox.jpg"
            alt="Maison Solène signature gift box"
            style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }}
          />
          <Link to="/category/gifts" onClick={closeOverlay} className="ms-btn-primary ms-btn-full">
            {t.exploreGiftGuide}
          </Link>
        </div>
      </SlideDrawer>

      {/* Language Selector */}
      <SlideDrawer
        open={activeOverlay === 'region'}
        onClose={closeOverlay}
        title={t.regionLanguage}
        side="right"
        size="md"
      >
        <p style={{ fontSize: '13px', color: 'var(--ms-muted)', marginBottom: '16px' }}>
          {language === 'vi'
            ? 'Chọn ngôn ngữ hiển thị của bạn.'
            : 'Select your preferred display language.'}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {LANGUAGES.map((item) => {
            const active = language === item.code;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => {
                  setLanguage(item.code);
                  closeOverlay();
                }}
                style={{
                  minHeight: '52px',
                  paddingInline: '16px',
                  border: `1px solid ${active ? 'var(--ms-navy)' : 'var(--ms-border)'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontWeight: active ? 600 : 400,
                }}
              >
                <span>{item.label}</span>
                {active && <Check size={16} strokeWidth={1.8} />}
              </button>
            );
          })}
        </div>
      </SlideDrawer>

      {/* AI Customer Care & Styling Concierge Drawer */}
      <SlideDrawer
        open={activeOverlay === 'live-chat'}
        onClose={closeOverlay}
        title={language === 'vi' ? 'Trợ Lý AI Maison Solène' : 'Maison Solène AI Concierge'}
        side="right"
        size="md"
        footer={
          <form onSubmit={sendChat} style={{ display: 'flex', gap: '8px' }}>
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder={
                language === 'vi'
                  ? 'Hỏi chọn size, tìm sản phẩm, mã đơn #MS-2026-1042...'
                  : 'Ask sizing, product styling, or order #MS-2026-1042...'
              }
              className="ms-input"
            />
            <button type="submit" className="ms-btn-primary" aria-label="Send message" disabled={aiChatLoading}>
              <Send size={15} />
            </button>
          </form>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
              padding: '10px 14px',
              background: 'var(--ms-surface)',
              border: '1px solid var(--ms-border)',
              fontSize: '12px',
              color: 'var(--ms-navy)',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontWeight: 500 }}>
              <Sparkles size={15} style={{ color: 'var(--ms-gold-text)' }} />
              <span>
                {language === 'vi'
                  ? `AI Tư Vấn 24/7 · Kết Nối Kho ${catalogProducts.length} Sản Phẩm`
                  : `24/7 AI Stylist · Live ${catalogProducts.length}-Item Catalog`}
              </span>
            </span>
            {liveConversation?.status === 'needs-human' && (
              <span
                style={{
                  fontSize: '10px',
                  fontFamily: 'var(--font-mono)',
                  padding: '2px 8px',
                  background: '#FEF3C7',
                  color: '#92400E',
                }}
              >
                {language === 'vi' ? 'CHỜ CSKH' : 'AGENT QUEUED'}
              </span>
            )}
          </div>

          {/* Current Product Context Banner when opened on PDP */}
          {viewingProduct && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '8px 10px',
                background: '#FAF8F3',
                border: '1px solid rgba(197, 168, 105, 0.5)',
              }}
            >
              <img
                src={viewingProduct.image}
                alt={viewingProduct.title}
                style={{ width: '38px', height: '48px', objectFit: 'cover', flexShrink: 0, background: '#F0EFEA' }}
              />
              <div style={{ minWidth: 0, flex: 1 }}>
                <span
                  style={{
                    display: 'block',
                    fontSize: '10px',
                    fontWeight: 600,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--ms-gold-text)',
                  }}
                >
                  {language === 'vi' ? 'ĐANG XEM SẢN PHẨM' : 'CURRENTLY VIEWING'}
                </span>
                <p
                  style={{
                    fontSize: '13px',
                    fontWeight: 600,
                    color: 'var(--ms-navy)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {translateProductTitle(viewingProduct.title, language)}
                </p>
              </div>
              <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--ms-navy)', whiteSpace: 'nowrap' }}>
                {formatPrice(viewingProduct.price, language)}
              </span>
            </div>
          )}

          {/* 1-click quick prompt chips */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {chatQuickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={aiChatLoading}
                onClick={() => sendCustomerAiMessage(prompt, viewingProduct?.id)}
                style={{
                  fontSize: '11.5px',
                  padding: '6px 10px',
                  border: '1px solid var(--ms-border)',
                  borderRadius: '999px',
                  background: 'var(--ms-canvas)',
                  color: 'var(--ms-navy)',
                  cursor: aiChatLoading ? 'wait' : 'pointer',
                  textAlign: 'left',
                }}
              >
                {prompt}
              </button>
            ))}
          </div>

          {(liveConversation?.messages ?? []).map((entry) => {
            const isUser = entry.sender === 'customer';
            const isAgent = entry.sender === 'agent';
            return (
              <div
                key={entry.id}
                style={{
                  alignSelf: isUser ? 'flex-end' : 'flex-start',
                  maxWidth: '90%',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                <div
                  style={{
                    padding: '12px 14px',
                    background: isUser
                      ? 'var(--ms-navy)'
                      : isAgent
                        ? '#F5EFE2'
                        : 'var(--ms-surface)',
                    border: isAgent ? '1px solid var(--ms-gold-light)' : 'none',
                    color: isUser ? 'var(--ms-canvas)' : 'var(--ms-ink)',
                    fontSize: '13px',
                    lineHeight: 1.55,
                    whiteSpace: 'pre-line',
                  }}
                >
                  {!isUser && (
                    <div
                      style={{
                        fontSize: '10px',
                        fontFamily: 'var(--font-mono)',
                        letterSpacing: '0.1em',
                        color: isAgent ? 'var(--ms-gold-text)' : 'var(--ms-muted)',
                        marginBottom: '4px',
                        textTransform: 'uppercase',
                      }}
                    >
                      {isAgent
                        ? language === 'vi'
                          ? 'Chuyên Viên CSKH Maison Solène'
                          : 'Maison Solène Human Advisor'
                        : 'Maison Solène AI'}
                      {' · '}
                      {entry.timestamp}
                    </div>
                  )}
                  <RichAiText text={entry.text} />
                </div>

                {entry.suggestions && entry.suggestions.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {entry.suggestions.map((item) => (
                      <div
                        key={item.slotId}
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '52px 1fr auto',
                          gap: '10px',
                          alignItems: 'center',
                          padding: '8px',
                          border: '1px solid var(--ms-border)',
                          background: 'var(--ms-canvas)',
                        }}
                      >
                        <Link to={`/product/${item.slotId}`} onClick={closeOverlay}>
                          <img
                            src={item.image}
                            alt={item.title}
                            style={{ width: '52px', height: '64px', objectFit: 'cover', background: '#F0EFEA', display: 'block' }}
                          />
                        </Link>
                        <div style={{ minWidth: 0 }}>
                          {item.departmentLabel && (
                            <span
                              style={{
                                display: 'block',
                                fontSize: '9.5px',
                                fontWeight: 600,
                                letterSpacing: '0.1em',
                                textTransform: 'uppercase',
                                color: 'var(--ms-gold-text)',
                                marginBottom: '2px',
                              }}
                            >
                              {item.departmentLabel}
                            </span>
                          )}
                          <Link
                            to={`/product/${item.slotId}`}
                            onClick={closeOverlay}
                            className="ms-serif"
                            style={{
                              fontSize: '15px',
                              lineHeight: 1.2,
                              color: 'var(--ms-navy)',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                              display: 'block',
                            }}
                          >
                            {translateProductTitle(item.title, language)}
                          </Link>
                          <p style={{ fontSize: '12px', fontWeight: 600, color: 'var(--ms-navy)', marginTop: '3px' }}>
                            {item.priceDisplay}
                          </p>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', alignItems: 'flex-end' }}>
                          <button
                            type="button"
                            onClick={() => openQuickShop(item.slotId)}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              padding: '5px 9px',
                              fontSize: '10.5px',
                              fontWeight: 600,
                              letterSpacing: '0.06em',
                              textTransform: 'uppercase',
                              background: 'var(--ms-navy)',
                              color: '#FFFFFF',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            <ShoppingBag size={11} />
                            <span>{language === 'vi' ? 'Mua nhanh' : 'Quick Shop'}</span>
                          </button>
                          <Link
                            to={`/product/${item.slotId}`}
                            onClick={closeOverlay}
                            style={{ fontSize: '11px', textDecoration: 'underline', color: 'var(--ms-gold-text)' }}
                          >
                            {language === 'vi' ? 'Xem chi tiết' : 'View'}
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {aiChatLoading && (
            <div
              role="status"
              aria-live="polite"
              style={{
                alignSelf: 'flex-start',
                padding: '10px 14px',
                background: 'var(--ms-surface)',
                border: '1px solid var(--ms-border)',
                color: 'var(--ms-navy)',
                fontSize: '12.5px',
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
                {language === 'vi' ? 'Maison Solène AI đang suy nghĩ...' : 'Maison Solène AI is typing...'}
              </span>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>
      </SlideDrawer>

      {/* Interactive 3-Step Gift Quiz Drawer */}
      <SlideDrawer
        open={activeOverlay === 'gift-quiz'}
        onClose={closeOverlay}
        title={t.giftQuizTitle}
        side="right"
        size="half"
        footer={
          quizStep === 4 ? (
            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="button" className="ms-btn-outline" onClick={resetQuiz}>
                <RotateCcw size={14} />
                <span>{language === 'vi' ? 'LÀM LẠI' : 'START OVER'}</span>
              </button>
              <Link to="/category/gifts" onClick={closeOverlay} className="ms-btn-primary ms-btn-full">
                {language === 'vi' ? 'XEM TẤT CẢ QUÀ TẶNG' : 'SHOP ALL GIFTS'}
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="ms-eyebrow" style={{ color: 'var(--ms-muted)' }}>
                {language === 'vi' ? `BƯỚC ${quizStep} / 3` : `STEP ${quizStep} OF 3`}
              </span>
              {quizStep > 1 && (
                <button
                  type="button"
                  className="ms-link-underline"
                  onClick={() => setQuizStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3) : 1))}
                >
                  {language === 'vi' ? 'QUAY LẠI' : 'BACK'}
                </button>
              )}
            </div>
          )
        }
      >
        {quizStep === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--ms-gold-text)' }}>
              <Gift size={16} />
              <span className="ms-eyebrow">
                {language === 'vi' ? 'TÌM QUÀ TẶNG CÁ NHÂN HÓA' : 'PERSONALIZED GIFT FINDER'}
              </span>
            </div>
            <h3 className="ms-serif" style={{ fontSize: '28px', color: 'var(--ms-navy)' }}>
              {language === 'vi' ? 'Bạn đang chọn quà cho ai?' : 'Who are you shopping for?'}
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--ms-muted)', lineHeight: 1.6 }}>
              {language === 'vi'
                ? 'Trả lời 3 câu hỏi ngắn và xưởng Maison Solène sẽ gợi ý 4 món quà tinh tuyển trong hộp quà xanh navy độc quyền.'
                : 'Answer three brief questions and our atelier will curate four tailored gifts presented in our signature navy box.'}
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '8px' }}>
              {(
                [
                  {
                    id: 'for-her',
                    label: language === 'vi' ? 'Cho Nàng' : 'For Her',
                    desc: language === 'vi' ? 'Cashmere, lụa & đồ da' : 'Cashmere, silk & leather',
                  },
                  {
                    id: 'for-him',
                    label: language === 'vi' ? 'Cho Chàng' : 'For Him',
                    desc: language === 'vi' ? 'May đo, áo len & đồng hồ' : 'Tailoring, knits & watches',
                  },
                  {
                    id: 'kids',
                    label: language === 'vi' ? 'Trẻ Em & Bé' : 'Kids & Baby',
                    desc: language === 'vi' ? 'Đồ len di sản & quà lưu niệm' : 'Heirloom knits & keepsakes',
                  },
                  {
                    id: 'for-home',
                    label: language === 'vi' ? 'Cho Nội Thất' : 'For Home',
                    desc: language === 'vi' ? 'Chăn phủ, nến thơm & bàn ăn' : 'Throws, candles & table',
                  },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setQuizRecipient(opt.id);
                    setQuizStep(2);
                  }}
                  style={{
                    textAlign: 'left',
                    padding: '18px 16px',
                    border: `1px solid ${quizRecipient === opt.id ? 'var(--ms-navy)' : 'var(--ms-border)'}`,
                    background: 'var(--ms-canvas)',
                  }}
                >
                  <p className="ms-serif" style={{ fontSize: '20px', color: 'var(--ms-navy)' }}>
                    {opt.label}
                  </p>
                  <p style={{ fontSize: '12px', color: 'var(--ms-muted)', marginTop: '4px' }}>
                    {opt.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {quizStep === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <span className="ms-eyebrow" style={{ color: 'var(--ms-gold-text)' }}>
              {language === 'vi' ? 'PHONG CÁCH THẨM MỸ' : 'AESTHETIC DIRECTION'}
            </span>
            <h3 className="ms-serif" style={{ fontSize: '28px', color: 'var(--ms-navy)' }}>
              {language === 'vi' ? 'Phong cách nào phù hợp nhất?' : 'Which style best reflects them?'}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '6px' }}>
              {(
                [
                  {
                    id: 'Quiet Luxury',
                    desc:
                      language === 'vi'
                        ? 'Cashmere nguyên chất, gam màu trung tính & thêu MS tinh tế'
                        : 'Pure cashmere, neutral stone tones & subtle MS embroidery',
                  },
                  {
                    id: 'Classic Tailoring',
                    desc:
                      language === 'vi'
                        ? 'Vải gabardine chuẩn mực, áo blazer đứng phom & nút đồng cổ'
                        : 'Crisp gabardine, structured blazers & engraved brass',
                  },
                  {
                    id: 'Weekend Resort',
                    desc:
                      language === 'vi'
                        ? 'Áo polo phóng khoáng, áo khoác chần bông & giày lười da lộn'
                        : 'Effortless polos, quilted layers & supple suede loafers',
                  },
                  {
                    id: 'Evening',
                    desc:
                      language === 'vi'
                        ? 'Lụa crepe thượng hạng, đồng hồ tinh xảo & hộp nhung sang trọng'
                        : 'Silk crepe, fine timepieces & formal velvet presentation',
                  },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setQuizStyle(opt.id);
                    setQuizStep(3);
                  }}
                  style={{
                    textAlign: 'left',
                    padding: '16px 18px',
                    border: `1px solid ${quizStyle === opt.id ? 'var(--ms-navy)' : 'var(--ms-border)'}`,
                  }}
                >
                  <p className="ms-serif" style={{ fontSize: '20px', color: 'var(--ms-navy)' }}>
                    {translateStyleTag(opt.id, language)}
                  </p>
                  <p style={{ fontSize: '12px', color: 'var(--ms-muted)', marginTop: '4px' }}>
                    {opt.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {quizStep === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <span className="ms-eyebrow" style={{ color: 'var(--ms-gold-text)' }}>
              {language === 'vi' ? 'NGÂN SÁCH QUÀ TẶNG' : 'GIFT TIER'}
            </span>
            <h3 className="ms-serif" style={{ fontSize: '28px', color: 'var(--ms-navy)' }}>
              {language === 'vi' ? 'Chọn khoảng giá mong muốn' : 'Select your preferred price range'}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '6px' }}>
              {(
                [
                  {
                    id: 'under-250',
                    label:
                      language === 'vi'
                        ? 'Món Quà Tinh Tế · Dưới 6.500.000 VNĐ'
                        : 'Thoughtful Gestures · Under $250',
                  },
                  {
                    id: '250-600',
                    label:
                      language === 'vi'
                        ? 'Biểu Tượng Kinh Điển · 6.500.000 – 15.600.000 VNĐ'
                        : 'Signature Classics · $250 – $600',
                  },
                  {
                    id: 'over-600',
                    label:
                      language === 'vi'
                        ? 'Tặng Phẩm Thượng Hạng · Trên 15.600.000 VNĐ'
                        : 'Heirloom Statements · Over $600',
                  },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setQuizBudget(opt.id);
                    setQuizStep(4);
                  }}
                  style={{
                    textAlign: 'left',
                    padding: '18px',
                    border: `1px solid ${quizBudget === opt.id ? 'var(--ms-navy)' : 'var(--ms-border)'}`,
                    fontSize: '15px',
                    color: 'var(--ms-navy)',
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {quizStep === 4 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div>
              <span className="ms-eyebrow" style={{ color: 'var(--ms-gold-text)' }}>
                {language === 'vi' ? 'GỢI Ý TUYỂN CHỌN' : 'CURATED RECOMMENDATIONS'}
              </span>
              <h3 className="ms-serif" style={{ fontSize: '28px', color: 'var(--ms-navy)', marginTop: '4px' }}>
                {language === 'vi' ? 'Dành Riêng Cho Danh Sách Của Bạn' : 'Selected For Your List'}
              </h3>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {quizResults.map((item) => (
                <div
                  key={item.id}
                  style={{
                    border: '1px solid var(--ms-border)',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <Link to={`/product/${item.id}`} onClick={closeOverlay} style={{ aspectRatio: '4 / 5', overflow: 'hidden', display: 'block' }}>
                    <img
                      src={item.image}
                      alt={item.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: item.imagePosition ?? 'center top',
                      }}
                    />
                  </Link>
                  <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
                    <Link
                      to={`/product/${item.id}`}
                      onClick={closeOverlay}
                      className="ms-serif"
                      style={{ fontSize: '16px', color: 'var(--ms-navy)', lineHeight: 1.25 }}
                    >
                      {translateProductTitle(item.title, language)}
                    </Link>
                    <span style={{ fontSize: '12px', color: 'var(--ms-muted)' }}>{formatPrice(item.price, language)}</span>
                    <button
                      type="button"
                      className="ms-btn-outline ms-btn-full"
                      style={{ minHeight: '36px', marginTop: 'auto', fontSize: '10px' }}
                      onClick={() => openQuickShop(item.id)}
                    >
                      {t.quickShop}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </SlideDrawer>

      {/* Editorial Campaign Storyboard Film Reel Drawer */}
      <SlideDrawer
        open={activeOverlay === 'film'}
        onClose={closeOverlay}
        title={t.filmReelTitle}
        side="right"
        size="half"
      >
        <div
          style={{
            position: 'relative',
            aspectRatio: '16 / 10',
            background: '#0e141d',
            color: '#FFFFFF',
            overflow: 'hidden',
            marginBottom: '20px',
          }}
        >
          <img
            src={activeChapter.image}
            alt={activeChapter.title}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 25%',
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(10,16,25,0.22) 0%, rgba(10,16,25,0.78) 100%)',
            }}
          />

          <div
            style={{
              position: 'absolute',
              top: '16px',
              left: '16px',
              right: '16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <BrandLogo variant="monogram" tone="gold" size="sm" />
            <div style={{ display: 'inline-flex', gap: '8px' }}>
              <button
                type="button"
                aria-label="Previous chapter"
                onClick={() =>
                  setChapterIdx((prev) => (prev - 1 + FILM_CHAPTERS.length) % FILM_CHAPTERS.length)
                }
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '999px',
                  background: 'rgba(14,20,29,0.65)',
                  border: '1px solid rgba(255,255,255,0.35)',
                  color: '#FFFFFF',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                aria-label={reelPlaying ? 'Pause campaign reel' : 'Play campaign reel'}
                onClick={() => setReelPlaying((p) => !p)}
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '999px',
                  background: 'rgba(14,20,29,0.65)',
                  border: '1px solid rgba(255,255,255,0.35)',
                  color: '#FFFFFF',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {reelPlaying ? <Pause size={14} /> : <Play size={14} fill="#FFFFFF" />}
              </button>
              <button
                type="button"
                aria-label="Next chapter"
                onClick={() => setChapterIdx((prev) => (prev + 1) % FILM_CHAPTERS.length)}
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '999px',
                  background: 'rgba(14,20,29,0.65)',
                  border: '1px solid rgba(255,255,255,0.35)',
                  color: '#FFFFFF',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <div style={{ position: 'absolute', left: '20px', right: '20px', bottom: '18px' }}>
            <span className="ms-eyebrow" style={{ color: 'var(--ms-gold-light)' }}>
              {language === 'vi' ? activeChapter.chapterVi : activeChapter.chapter}
            </span>
            <h3 className="ms-serif" style={{ fontSize: '28px', marginTop: '4px' }}>
              {language === 'vi' ? activeChapter.titleVi : activeChapter.title}
            </h3>
          </div>
        </div>

        <p style={{ fontSize: '14px', lineHeight: 1.7, color: 'var(--ms-ink-soft)', marginBottom: '20px' }}>
          {language === 'vi' ? activeChapter.captionVi : activeChapter.caption}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', marginBottom: '24px' }}>
          {FILM_CHAPTERS.map((ch, idx) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => setChapterIdx(idx)}
              style={{
                padding: '10px 8px',
                border: `1px solid ${idx === chapterIdx ? 'var(--ms-navy)' : 'var(--ms-border)'}`,
                background: idx === chapterIdx ? 'var(--ms-surface)' : 'transparent',
                textAlign: 'left',
              }}
            >
              <span className="ms-eyebrow" style={{ display: 'block', color: 'var(--ms-muted)', fontSize: '9px' }}>
                0{idx + 1}
              </span>
              <span style={{ fontSize: '11px', fontWeight: idx === chapterIdx ? 600 : 400, color: 'var(--ms-navy)' }}>
                {language === 'vi' ? ch.titleVi : ch.title}
              </span>
            </button>
          ))}
        </div>

        <Link to={activeChapter.to} onClick={closeOverlay} className="ms-btn-primary ms-btn-full">
          {language === 'vi' ? activeChapter.ctaVi : activeChapter.cta}
        </Link>
      </SlideDrawer>
    </>
  );
};
