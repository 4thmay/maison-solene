import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ChevronDown, ChevronUp, SlidersHorizontal } from 'lucide-react';
import {
  DEPARTMENT_META,
  EMPTY_FILTERS,
  PRICE_RANGES,
  SORT_OPTIONS,
  filterAndSortSlots,
  getSlotsByDepartment,
  isDepartmentSlug,
  searchSlots,
  type DepartmentSlug,
  type FilterState,
  type PriceRangeId,
  type SortOption,
} from '../data/slots';
import { ProductSlotCard } from '../components/EmptySlots';
import { SlideDrawer } from '../components/SlideDrawer';
import { useStore } from '../context/StoreContext';
import {
  DEPT_META_VI,
  FILTER_ACCORDION_VI,
  PRICE_RANGE_VI,
  SORT_LABELS_VI,
  UI_TEXT,
  translateCert,
  translateColor,
  translateStyleTag,
  translateSubcategory,
} from '../i18n/translations';

export interface CategoryPageProps {
  mode?: 'category' | 'search';
}

const FILTER_ACCORDIONS = [
  { id: 'styles', label: 'SHOP MY STYLE' },
  { id: 'certifications', label: 'MATERIAL CERTIFICATIONS' },
  { id: 'categories', label: 'CATEGORY' },
  { id: 'sizes', label: 'SIZE' },
  { id: 'collections', label: 'COLLECTION' },
  { id: 'colors', label: 'COLOR' },
  { id: 'price', label: 'PRICE' },
] as const;

export const CategoryPage: React.FC<CategoryPageProps> = ({ mode = 'category' }) => {
  const { slug, sub } = useParams<{ slug?: string; sub?: string }>();
  const [searchParams] = useSearchParams();
  const { language, catalogProducts, productOverrides } = useStore();
  const t = UI_TEXT[language];
  const searchQuery = searchParams.get('q') ?? '';

  const isKnownDept = mode === 'search' || isDepartmentSlug(slug);
  const dept: DepartmentSlug = isDepartmentSlug(slug) ? slug : 'women';
  const meta = DEPARTMENT_META[dept];

  const [expandedDesc, setExpandedDesc] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const [filters, setFilters] = useState<FilterState>(EMPTY_FILTERS);
  const [sort, setSort] = useState<SortOption>('recommended');
  const [visibleCount, setVisibleCount] = useState(24);
  const [pillScrollPct, setPillScrollPct] = useState(38);
  const pillsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setFilters(EMPTY_FILTERS);
    setSort('recommended');
    setVisibleCount(24);
    setFilterOpen(false);
  }, [slug, sub, searchQuery, mode]);

  const baseSlots = useMemo(() => {
    const visibleCatalog = catalogProducts.filter((s) => productOverrides[s.id]?.active !== false);
    if (mode === 'search') {
      const staticHits = new Set(searchSlots(searchQuery).slots.map((s) => s.id));
      const q = searchQuery.trim().toLowerCase();
      return visibleCatalog.filter(
        (s) =>
          staticHits.has(s.id) ||
          (q.length > 0 &&
            (s.title.toLowerCase().includes(q) ||
              s.sku.toLowerCase().includes(q) ||
              s.subcategoryLabel.toLowerCase().includes(q)))
      );
    }
    const baseDeptIds = new Set(getSlotsByDepartment(dept, sub).map((s) => s.id));
    return visibleCatalog.filter((s) => {
      if (baseDeptIds.has(s.id)) return true;
      // Include newly created custom products belonging to this department
      if (s.id.startsWith('custom-') && s.department === dept) {
        return !sub || sub === 'all' || s.subcategory === sub;
      }
      return false;
    });
  }, [mode, searchQuery, dept, sub, catalogProducts, productOverrides]);

  const filteredSlots = useMemo(
    () => filterAndSortSlots(baseSlots, filters, sort),
    [baseSlots, filters, sort]
  );

  const visibleSlots = filteredSlots.slice(0, visibleCount);

  const facetOptions = useMemo(() => {
    const categories = Array.from(
      new Map(baseSlots.map((s) => [s.subcategory, s.subcategoryLabel])).entries()
    );
    const sizes = Array.from(new Set(baseSlots.flatMap((s) => s.sizes)));
    const colors = Array.from(
      new Map(baseSlots.flatMap((s) => s.swatches).map((sw) => [sw.id, sw])).values()
    );
    const collections = Array.from(new Set(baseSlots.map((s) => s.collection)));
    const styles = Array.from(new Set(baseSlots.map((s) => s.styleTag)));
    const certifications = Array.from(
      new Set(baseSlots.map((s) => s.materialCert).filter(Boolean) as string[])
    );
    return { categories, sizes, colors, collections, styles, certifications };
  }, [baseSlots]);

  const activeFilterCount =
    filters.categories.length +
    filters.sizes.length +
    filters.colors.length +
    filters.collections.length +
    filters.styles.length +
    filters.certifications.length +
    filters.priceRanges.length;

  const showBrandSections =
    mode === 'category' && !sub && activeFilterCount === 0 && sort === 'recommended';

  const brandSections = useMemo(() => {
    if (!showBrandSections) return [];
    const order = [
      'Maison Solène Polo',
      'Solène Atelier',
      'Solène Collection',
      'Maison Solène',
      'Maison Solène Home',
    ];
    const groups = new Map<string, typeof visibleSlots>();
    for (const slot of visibleSlots) {
      const list = groups.get(slot.collection) ?? [];
      list.push(slot);
      groups.set(slot.collection, list);
    }
    return Array.from(groups.entries()).sort((a, b) => {
      const idxA = order.indexOf(a[0]);
      const idxB = order.indexOf(b[0]);
      return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
    });
  }, [showBrandSections, visibleSlots]);

  const toggleFacet = (key: Exclude<keyof FilterState, 'priceRanges'>, value: string) => {
    setFilters((prev) => {
      const current = prev[key];
      const next = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      return { ...prev, [key]: next };
    });
  };

  const togglePriceRange = (rangeId: PriceRangeId) => {
    setFilters((prev) => {
      const current = prev.priceRanges;
      const next = current.includes(rangeId)
        ? current.filter((r) => r !== rangeId)
        : [...current, rangeId];
      return { ...prev, priceRanges: next };
    });
  };

  const activeSubObj = meta.subcategories.find((s) => s.slug === sub);
  const deptLabel = language === 'vi' ? DEPT_META_VI[dept].label : meta.label;
  const deptHeading = language === 'vi' ? DEPT_META_VI[dept].heading : meta.heading;
  const deptDesc = language === 'vi' ? DEPT_META_VI[dept].description : meta.description;
  const activeSubLabel = activeSubObj
    ? translateSubcategory(activeSubObj.slug, activeSubObj.label, language)
    : undefined;

  const pageTitle =
    mode === 'search'
      ? searchQuery
        ? language === 'vi'
          ? `Kết Quả Tìm Kiếm Cho "${searchQuery}"`
          : `Search Results for "${searchQuery}"`
        : language === 'vi'
          ? 'Tất Cả Sản Phẩm Maison Solène'
          : 'All Maison Solène Pieces'
      : activeSubLabel
        ? language === 'vi'
          ? `${deptLabel} — ${activeSubLabel}`
          : `${meta.label}'s ${activeSubObj!.label}`
        : deptHeading;

  const handlePillsScroll = () => {
    const el = pillsRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 0) {
      setPillScrollPct(100);
      return;
    }
    const pct = Math.min(100, Math.max(25, ((el.scrollLeft + el.clientWidth) / el.scrollWidth) * 100));
    setPillScrollPct(pct);
  };

  return (
    <main className="ms-page-offset">
      <div className="ms-container ms-plp-header">
        {/* Breadcrumb */}
        <nav className="ms-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">{t.homeCrumb}</Link>
          <span>/</span>
          {mode === 'search' ? (
            <span>{t.searchCrumb}</span>
          ) : (
            <>
              <Link to={`/category/${dept}`}>{deptLabel.toUpperCase()}</Link>
              {activeSubLabel && (
                <>
                  <span>/</span>
                  <span>{activeSubLabel.toUpperCase()}</span>
                </>
              )}
            </>
          )}
        </nav>

        <h1 className="ms-plp-title">{pageTitle}</h1>

        {!isKnownDept && (
          <p style={{ fontSize: '13px', color: 'var(--ms-gold-text)', marginBottom: '10px' }}>
            {language === 'vi'
              ? `Không tìm thấy danh mục "${slug}". Đang hiển thị Bộ Sưu Tập Nữ.`
              : `Category "${slug}" was not found. Showing items from Women's Collection instead.`}
          </p>
        )}

        <p className="ms-plp-desc">
          {mode === 'search'
            ? language === 'vi'
              ? 'Khám phá các thiết kế Maison Solène chế tác với biểu tượng monogram MS đặc trưng.'
              : 'Explore curated Maison Solène pieces crafted with our signature MS monogram hardware and embroidery.'
            : expandedDesc
              ? `${deptDesc} ${
                  language === 'vi'
                    ? 'Mỗi đơn hàng đều đi kèm giao hàng tiêu chuẩn miễn phí và tùy chọn hộp quà xanh navy Maison Solène.'
                    : 'Each piece arrives with complimentary standard shipping and optional Maison Solène signature navy gift-box presentation.'
                }`
              : deptDesc}
        </p>

        {mode === 'category' && (
          <button
            type="button"
            onClick={() => setExpandedDesc((e) => !e)}
            style={{
              marginTop: '6px',
              fontSize: '12px',
              textDecoration: 'underline',
              textUnderlineOffset: '3px',
              color: 'var(--ms-navy)',
            }}
          >
            {expandedDesc ? t.viewLess : t.viewMore}
          </button>
        )}

        {/* Horizontal Sub-Category Pill Strip */}
        {mode === 'category' && (
          <div className="ms-plp-pills-wrap">
            <div ref={pillsRef} className="ms-hscroll" onScroll={handlePillsScroll}>
              <Link
                to={`/category/${dept}`}
                className={`ms-pill ms-pill-outline ${!sub ? 'is-active' : ''}`}
              >
                {t.allPrefix} {deptLabel}
              </Link>
              {meta.subcategories.map((item) => (
                <Link
                  key={item.slug}
                  to={`/category/${dept}/${item.slug}`}
                  className={`ms-pill ms-pill-outline ${sub === item.slug ? 'is-active' : ''}`}
                >
                  {translateSubcategory(item.slug, item.label, language)}
                </Link>
              ))}
            </div>
            <div className="ms-plp-pills-progress" aria-hidden="true">
              <div className="ms-plp-pills-progress-fill" style={{ width: `${pillScrollPct}%` }} />
            </div>
          </div>
        )}
      </div>

      {/* Toolbar */}
      <div className="ms-container">
        <div className="ms-plp-toolbar">
          <div>
            <h2 className="ms-serif" style={{ fontSize: '24px', color: 'var(--ms-navy)' }}>
              Maison Solène
            </h2>
            <p style={{ fontSize: '11px', color: 'var(--ms-muted)', marginTop: '2px' }}>
              {t.showingOf(visibleSlots.length, filteredSlots.length)}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setFilterOpen(true)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              minHeight: '44px',
              paddingInline: '8px',
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--ms-navy)',
            }}
          >
            <SlidersHorizontal size={16} strokeWidth={1.6} />
            <span>{t.filterAndSort}{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}</span>
          </button>
        </div>
      </div>

      {/* Product Grid — 2-col Mobile / 3-col Desktop with ultra-tight 2px gap */}
      <div className="ms-container" style={{ paddingInline: 0 }}>
        {visibleSlots.length === 0 ? (
          <div style={{ padding: '64px 20px', textAlign: 'center' }}>
            <p className="ms-serif" style={{ fontSize: '26px', marginBottom: '12px' }}>
              {t.noMatch}
            </p>
            <button
              type="button"
              className="ms-btn-outline"
              onClick={() => setFilters(EMPTY_FILTERS)}
            >
              {t.clearAllFilters}
            </button>
          </div>
        ) : showBrandSections && brandSections.length > 1 ? (
          <div>
            {brandSections.map(([collectionName, items]) => (
              <section key={collectionName} aria-label={collectionName}>
                <div className="ms-plp-line-divider">
                  <h3 className="ms-serif" style={{ fontSize: '26px', color: 'var(--ms-navy)' }}>
                    {collectionName}
                  </h3>
                  <span className="ms-eyebrow" style={{ color: 'var(--ms-muted)' }}>
                    {items.length} {items.length === 1 ? t.pieceSingular : t.piecePlural}
                  </span>
                </div>
                <div className="ms-plp-grid">
                  {items.map((slot) => (
                    <ProductSlotCard key={slot.id} slot={slot} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="ms-plp-grid">
            {visibleSlots.map((slot) => (
              <ProductSlotCard key={slot.id} slot={slot} />
            ))}
          </div>
        )}
      </div>

      {/* Pagination / Load More */}
      {filteredSlots.length > 0 && (
        <div
          className="ms-container"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '16px',
            paddingBlock: '44px 16px',
          }}
        >
          <p className="ms-eyebrow" style={{ color: 'var(--ms-muted)' }}>
            {t.showingOfUpper(visibleSlots.length, filteredSlots.length)}
          </p>
          <div style={{ width: '200px', height: '2px', background: 'var(--ms-border)' }}>
            <div
              style={{
                width: `${(visibleSlots.length / filteredSlots.length) * 100}%`,
                height: '100%',
                background: 'var(--ms-navy)',
              }}
            />
          </div>
          {visibleCount < filteredSlots.length && (
            <button
              type="button"
              className="ms-btn-outline"
              style={{ minWidth: '220px' }}
              onClick={() => setVisibleCount((c) => c + 24)}
            >
              {t.loadMore}
            </button>
          )}
        </div>
      )}

      {/* Filter & Sort Slide-Over Drawer */}
      <SlideDrawer
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        title={language === 'vi' ? 'Lọc & Sắp Xếp' : 'Filter & Sort'}
        side="right"
        size="half"
        footer={
          <div style={{ display: 'flex', gap: '10px' }}>
            {activeFilterCount > 0 && (
              <button
                type="button"
                className="ms-btn-outline"
                onClick={() => setFilters(EMPTY_FILTERS)}
              >
                {t.clearAll}
              </button>
            )}
            <button
              type="button"
              className="ms-btn-primary ms-btn-full"
              onClick={() => setFilterOpen(false)}
            >
              {t.done} ({filteredSlots.length})
            </button>
          </div>
        }
      >
        {/* SORT BY Pills */}
        <div style={{ marginBottom: '28px' }}>
          <p className="ms-label" style={{ fontWeight: 600, marginBottom: '14px' }}>
            {t.sortBy}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {SORT_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                className={`ms-pill ms-pill-outline ${sort === opt.value ? 'is-active' : ''}`}
                style={{ borderRadius: '6px', minHeight: '38px', fontSize: '12px' }}
                onClick={() => setSort(opt.value)}
              >
                {language === 'vi' ? SORT_LABELS_VI[opt.value] : opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* 7 Facet Accordions */}
        <div>
          {FILTER_ACCORDIONS.map((acc) => {
            const isOpen = openAccordion === acc.id;
            return (
              <div key={acc.id} className="ms-filter-acc">
                <button
                  type="button"
                  className="ms-filter-acc-btn"
                  aria-expanded={isOpen}
                  onClick={() => setOpenAccordion(isOpen ? null : acc.id)}
                >
                  <span>{language === 'vi' ? (FILTER_ACCORDION_VI[acc.id] ?? acc.label) : acc.label}</span>
                  {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>

                {isOpen && (
                  <div style={{ paddingBottom: '18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {acc.id === 'categories' &&
                      facetOptions.categories.map(([val, label]) => (
                        <label
                          key={val}
                          style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
                        >
                          <input
                            type="checkbox"
                            checked={filters.categories.includes(val)}
                            onChange={() => toggleFacet('categories', val)}
                          />
                          <span>{translateSubcategory(val, label, language)}</span>
                        </label>
                      ))}

                    {acc.id === 'sizes' && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {facetOptions.sizes.map((sz) => {
                          const active = filters.sizes.includes(sz);
                          return (
                            <button
                              key={sz}
                              type="button"
                              className={`ms-size-btn ${active ? 'is-active' : ''}`}
                              style={{ paddingInline: '14px' }}
                              onClick={() => toggleFacet('sizes', sz)}
                            >
                              {sz}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {acc.id === 'colors' && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                        {facetOptions.colors.map((sw) => {
                          const active = filters.colors.includes(sw.id);
                          return (
                            <button
                              key={sw.id}
                              type="button"
                              onClick={() => toggleFacet('colors', sw.id)}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '8px',
                                padding: '6px 12px',
                                border: `1px solid ${active ? 'var(--ms-navy)' : 'var(--ms-border)'}`,
                                borderRadius: '999px',
                                fontSize: '12px',
                              }}
                            >
                              <span
                                style={{
                                  width: '14px',
                                  height: '14px',
                                  borderRadius: '999px',
                                  background: sw.hex,
                                  border: '1px solid rgba(4,30,58,0.2)',
                                }}
                              />
                              <span>{translateColor(sw.label, language)}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {acc.id === 'collections' &&
                      facetOptions.collections.map((col) => (
                        <label
                          key={col}
                          style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
                        >
                          <input
                            type="checkbox"
                            checked={filters.collections.includes(col)}
                            onChange={() => toggleFacet('collections', col)}
                          />
                          <span>{col}</span>
                        </label>
                      ))}

                    {acc.id === 'styles' &&
                      facetOptions.styles.map((st) => (
                        <label
                          key={st}
                          style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
                        >
                          <input
                            type="checkbox"
                            checked={filters.styles.includes(st)}
                            onChange={() => toggleFacet('styles', st)}
                          />
                          <span>{translateStyleTag(st, language)}</span>
                        </label>
                      ))}

                    {acc.id === 'certifications' &&
                      facetOptions.certifications.map((cert) => (
                        <label
                          key={cert}
                          style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
                        >
                          <input
                            type="checkbox"
                            checked={filters.certifications.includes(cert)}
                            onChange={() => toggleFacet('certifications', cert)}
                          />
                          <span>{translateCert(cert, language)}</span>
                        </label>
                      ))}

                    {acc.id === 'price' &&
                      PRICE_RANGES.map((range) => (
                        <label
                          key={range.id}
                          style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
                        >
                          <input
                            type="checkbox"
                            checked={filters.priceRanges.includes(range.id)}
                            onChange={() => togglePriceRange(range.id)}
                          />
                          <span>{language === 'vi' ? PRICE_RANGE_VI[range.id] : range.label}</span>
                        </label>
                      ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </SlideDrawer>
    </main>
  );
};
