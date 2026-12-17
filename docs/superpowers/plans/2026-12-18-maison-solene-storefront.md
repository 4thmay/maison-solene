# Maison Solène Storefront UI Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the complete, mobile-first and desktop-responsive English luxury fashion storefront UI for **Maison Solène** (11 screen groups + interactive overlays, modeled on `ralphlauren.com`, with every product slot intentionally empty and ready for future catalog data).

**Architecture:** Single-page React + Vite + TypeScript application using `react-router-dom`, centralized CSS design tokens (`src/styles/tokens.css`), deterministic department-scoped empty slot data (`src/data/slots.ts`), and lightweight React Context stores for Bag, Wishlist, Account preview mode, and global UI drawers (Mega-Menu, 3-level Mobile Drawer, Search Overlay, Quick Shop, Add-to-Bag Drawer, Utility Modals). All product cards, galleries, and cart thumbnails remain clean empty placeholder slots while preserving end-to-end interactive flows; the uploaded brand logo plus clothing & generated accessory logo craftsmanship assets are stored in `public/images/brand/` and showcased in brand/packaging/account surfaces.

**Tech Stack:** React 19, Vite 6, TypeScript 5, `react-router-dom` v7, `lucide-react` (thin luxury line icons), Vitest + `@testing-library/react` + `jsdom` (unit & interaction verification), modular CSS with CSS custom properties.

**Spec:** [2026-12-18-maison-solene-storefront-design.md](file:///Users/quanh/Documents/Maison%20Sole%CC%80ne/docs/superpowers/specs/2026-12-18-maison-solene-storefront-design.md)

## Global Constraints

- **Brand purity:** Zero occurrences of `Ralph Lauren`, `Polo`, `RRL`, `Purple Label`, or `Double RL` anywhere in code, routes, ARIA labels, or copy. Exclusive brand is **Maison Solène** (`MS` monogram).
- **Empty product slots:** Every product card, PDP gallery frame, search result card, quick-shop preview, wishlist tile, and cart thumbnail MUST stay empty of real products (no stock clothing photography, no invented SKU descriptions or fake retail prices — price renders as `$ —`, title as `Product Slot NN` / slot label, studio backdrop `#ECE8E1`).
- **Primary language:** English across all visible UI copy, labels, headings, and routes.
- **Mobile-first & responsive:** Optimized first for `375px–430px` phones (≥44×44px touch targets, 2-col `2px`-gutter PLP grid, horizontal swipe-snap galleries/chips, 3-level slide-out mobile menu, 3-accordion mobile footer) and full desktop `1440px` editorial fidelity (3-col PLP grid, 2-col PDP split + 50% right slide-over drawers, 4-col footer, Mega-Menu). Zero unintended horizontal page overflow at `360px`, `390px`, `768px`, `1024px`, and `1440px`.
- **Design tokens:** Primary Navy `#041E3A`, Canvas `#FFFFFF`, Secondary Surface `#F7F6F4`, Warm-Stone Empty Slot `#ECE8E1`, Dark Editorial `#161E29`, Heritage Gold `#9C7A3C` / `#8A6A32`, Muted `#6D6E71`, Hairlines `#E1E1E1`. Sharp `0px` radius on primary CTAs; `999px` pill radius on chips/steppers; `4px` on PDP size buttons.
- **Brand logo & craftsmanship assets:** Uploaded primary logo at `public/images/maison-solene-logo.png`, clothing logo references + generated accessory logo assets at `public/images/brand/`, and matched vector `<BrandLogo />` supporting `white`, `navy`, and `gold` modes.

## Review Focus

1. **Invalid or unknown URL routes/IDs** (`/category/nonexistent`, `/product/bad-id`, `/search` with empty or special-char query): must gracefully resolve to a valid fallback or clean luxury Not Found state rather than crashing with `undefined` access.
2. **Adding to Bag without selecting a size** on PDP or Quick Shop: must block submission, display an inline size-required message, and move focus/highlight to the size grid without opening the Add-to-Bag drawer.
3. **Overlay / Drawer stacking & scroll locking** (opening Search while Mobile Menu is open, pressing `Escape`, navigating to a route from inside Mega-Menu / Mobile Menu / Add-to-Bag Drawer): opening a new global overlay must close others, route changes must auto-close open drawers and restore `body` scroll, and `Escape` must dismiss the topmost overlay.
4. **Header contrast across the 3 visual modes** (`transparent-light` on `/` and `/discover`, `transparent-dark` on mobile `< 1024px` PDP over light `#ECE8E1` gallery, `solid` on all other routes and on scroll): text/icons must never become invisible against their background.
5. **Cross-department slot uniqueness & quantity edge cases** (wishlisting/adding `women-slot-01` and `men-slot-01` simultaneously, decrementing cart quantity from `1` to `0` removing the item, clearing filters resetting `DONE (N SLOTS)`): state updates must never collide across departments or leave 0-quantity ghost rows in the bag.

---

## File Map

```
Maison Solène/
├── index.html                          # Google Fonts (Cormorant Garamond, DM Sans, IBM Plex Mono) + title/favicon
├── package.json                        # React, Vite, TS, react-router-dom, lucide-react, Vitest, RTL
├── vite.config.ts                      # Vite + Vitest jsdom config
├── public/images/
│   ├── maison-solene-logo.png          # Uploaded primary MS + MAISON SOLÈNE lockup
│   └── brand/                          # Uploaded clothing logo refs + 4 generated accessory logo assets
├── src/
│   ├── main.tsx                        # Root mount + BrowserRouter + Providers
│   ├── App.tsx                         # All routes + ScrollToTop + GlobalShell + Drawers
│   ├── styles/
│   │   ├── tokens.css                  # Design tokens (colors, fonts, radii, z-index, breakpoints)
│   │   ├── reset.css                   # Base typography, focus-visible, no-overflow, touch helpers
│   │   └── components.css              # Shared buttons, drawers, modals, carousels, slot primitives
│   ├── data/
│   │   ├── navigation.ts               # 7 top-level nav items, mega-menu columns, mobile 3-level tree, footer columns
│   │   ├── slots.ts                    # Department-scoped empty ProductSlots, EditorialSlots, size presets, filter/sort helpers
│   │   └── brandAssets.ts              # Clothing & accessory logo craftsmanship showcase entries + boutiques + info topics
│   ├── context/
│   │   └── StoreContext.tsx            # Bag, Wishlist, UI Overlays (single-active), Account preview mode, Toast/Modals
│   ├── components/
│   │   ├── BrandLogo.tsx               # Matched SVG MS monogram + tracked MAISON SOLÈNE wordmark (white/navy/gold)
│   │   ├── EmptySlots.tsx              # ProductSlotCard (mobile Bag+ & desktop hover Quick Shop) + EditorialSlot
│   │   ├── Header.tsx                  # Promo bar + 3-mode sticky header + desktop icons + mobile 2-line menu
│   │   ├── MegaMenu.tsx                # Desktop full-width dropdown (left #F7F6F4 rail + links + 3 EditorialSlots)
│   │   ├── MobileMenuDrawer.tsx        # 3-level drill-down mobile slide-over drawer
│   │   ├── SearchOverlay.tsx           # Desktop & mobile search overlay with trending chips & live results
│   │   ├── Footer.tsx                  # 4-col desktop footer / 3-accordion mobile footer + newsletter
│   │   ├── QuickShopSheet.tsx          # Desktop modal / mobile bottom-sheet Quick Shop
│   │   ├── AddToBagDrawer.tsx          # 2-panel desktop (Complete the Look + Confirmation) / mobile sheet
│   │   ├── UtilityModals.tsx           # Promo Details, Region Selector, Live Chat Concierge, Editorial Film modal
│   │   └── SlideDrawer.tsx             # Reusable accessible slide-over drawer (Escape, backdrop, focus, scroll lock)
│   └── pages/
│       ├── HomePage.tsx                # 7 Ralph Lauren-cadence editorial sections
│       ├── CategoryPage.tsx            # PLP + /search?q= reuse + Filter & Sort slide-over drawer + 2/3-col grid
│       ├── ProductDetailPage.tsx       # Desktop 2-col / Mobile swipe gallery + 4 right drawers + Size Chart + sticky bars
│       ├── CartPage.tsx                # Full Shopping Bag (populated + empty states, gift box banner, Order Summary)
│       ├── CheckoutPage.tsx            # Contact, Shipping, Delivery, Payment UI preview + Order Confirmation
│       ├── AccountPage.tsx             # Guest Sign-In / Create Account + 7-tab Member Dashboard (MS crest profile)
│       ├── WishlistPage.tsx            # Saved empty product slots + Move to Bag
│       ├── DiscoverPage.tsx            # Full-bleed dark editorial campaign showcase + Brand Logo & Accessory Craftsmanship strip + sticky bottom sub-nav
│       ├── StoresPage.tsx              # Find a Boutique (US + International search) + You May Also Like carousel
│       └── InfoPage.tsx                # Reusable Client Services / Company / Legal page for footer links
└── tests/
    ├── slots.test.ts                   # Department scoping, filtering, sorting, search matching, brand purity
    ├── storeContext.test.tsx           # Bag add/qty/remove, wishlist cross-dept isolation, single-overlay exclusivity
    ├── navigation.test.tsx             # 3-mode header, Mega-Menu, Mobile 3-level drill-down, Search -> /search?q=
    ├── plp-pdp.test.tsx                # PLP filter count updates, PDP size validation, 4 drawers, Add-to-Bag flow
    └── checkout-account.test.tsx       # Cart empty/populated, Checkout confirmation, Account 7 tabs + Guest toggle, fallback routes
```

---

### Task 1: Project Scaffolding, Brand Assets & Design Tokens

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`
- Copy assets: `public/images/maison-solene-logo.png`, `public/images/brand/apparel-buttons-buckle.jpg`, `public/images/brand/apparel-knit-embroidery.jpg`, `public/images/brand/apparel-blazer-label.jpg` (plus verify the 4 generated accessory images in `public/images/brand/`)
- Create: `src/styles/tokens.css`, `src/styles/reset.css`, `src/styles/components.css`
- Create: `src/components/BrandLogo.tsx`
- Test: `tests/setup.ts`

**Interfaces:**
- Produces:
  - CSS custom properties in `src/styles/tokens.css` (`--ms-navy: #041E3A`, `--ms-canvas: #FFFFFF`, `--ms-surface: #F7F6F4`, `--ms-stone: #ECE8E1`, `--ms-dark: #161E29`, `--ms-gold: #9C7A3C`, `--ms-gold-text: #8A6A32`, `--ms-muted: #6D6E71`, `--ms-border: #E1E1E1`, `--font-serif`, `--font-sans`, `--font-mono`).
  - `BrandLogo({ variant, tone, size }: { variant: 'wordmark' | 'monogram' | 'lockup'; tone: 'navy' | 'white' | 'gold'; size?: 'sm' | 'md' | 'lg' })` exported from `src/components/BrandLogo.tsx`.

- [ ] **Step 1: Initialize Vite React-TS project files & install dependencies**
  Create `package.json` with `react`, `react-dom`, `react-router-dom`, `lucide-react`, and devDependencies `vite`, `@vitejs/plugin-react`, `typescript`, `@types/react`, `@types/react-dom`, `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom`. Create `tsconfig.json` and `vite.config.ts` (configuring `test: { environment: 'jsdom', setupFiles: './tests/setup.ts' }`). Run `npm install`.
- [ ] **Step 2: Copy brand logo, clothing & generated accessory craftsmanship images into `public/images/`**
  Copy uploaded primary logo to `public/images/maison-solene-logo.png`, the 3 uploaded clothing craftsmanship images to `public/images/brand/` (`apparel-buttons-buckle.jpg`, `apparel-knit-embroidery.jpg`, `apparel-blazer-label.jpg`), and the 4 generated accessory logo images from `/Users/quanh/.gemini/antigravity/brain/02d54c07-d3f1-47a6-a048-e18d4a05b12f/` into `public/images/brand/` (`accessory-handbag-clasp.jpg`, `accessory-leather-goods.jpg`, `accessory-eyewear-loafer.jpg`, `accessory-scarf-giftbox.jpg`).
- [ ] **Step 3: Create `index.html` with luxury Google Fonts & favicon**
  Load `Cormorant Garamond` (400, 500, 600), `DM Sans` (400, 500, 600), and `IBM Plex Mono` (400, 500); set title `Maison Solène | Official Luxury Storefront` and viewport meta (`viewport-fit=cover`).
- [ ] **Step 4: Write `src/styles/tokens.css`, `src/styles/reset.css`, `src/styles/components.css`**
  Implement exact spec tokens, mobile-first breakpoints (`--bp-md: 768px`, `--bp-lg: 1024px`, `--bp-xl: 1280px`), sharp `0px` primary CTAs, pill chips, `4px` size buttons, touch target `min-height: 44px`, and reusable drawer/modal/carousel primitives.
- [ ] **Step 5: Implement `src/components/BrandLogo.tsx`**
  Create matched vector `MS` intertwined monogram SVG and tracked uppercase serif `MAISON SOLÈNE` wordmark supporting `navy`, `white`, and `gold` tones, plus `lockup` option referencing `/images/maison-solene-logo.png` on light surfaces.
- [ ] **Step 6: Verify build & Vitest harness**
  Run: `npx vitest run` (with smoke setup) and `npm run build` — Expected: zero TypeScript or Vite errors.

---

### Task 2: Department-Scoped Empty Slot Data Layer & Navigation Tree

**Files:**
- Create: `src/data/slots.ts`, `src/data/navigation.ts`, `src/data/brandAssets.ts`
- Test: `tests/slots.test.ts`

**Interfaces:**
- Produces in `src/data/slots.ts`:
  - `export type DepartmentSlug = 'men' | 'women' | 'kids-baby' | 'home' | 'gifts' | 'sale';`
  - `export type SizePreset = 'apparel' | 'shoes' | 'kids' | 'home' | 'one-size';`
  - `export interface SwatchSlot { id: string; label: string; hex: string; }`
  - `export interface ProductSlot { id: string; slotNumber: number; title: string; collection: string; priceDisplay: '$ —'; department: DepartmentSlug; subcategory: string; sizePreset: SizePreset; sizes: string[]; swatches: SwatchSlot[]; extraColorCount: number; badge?: 'NEW ARRIVAL' | 'TRENDING'; materialCert?: string; styleTag: string; sortRank: { recommended: number; newest: number; bestSeller: number; priceOrder: number; rating: number }; }`
  - `export interface EditorialSlotData { id: string; slotTag: string; eyebrow?: string; title: string; subtitle?: string; theme: 'dark' | 'stone' | 'warm-navy'; ctas: { label: string; to: string; action?: 'film' }[]; }`
  - `export function getSlotsByDepartment(dept: DepartmentSlug, subcategory?: string): ProductSlot[]`
  - `export function getSlotById(id: string): ProductSlot | undefined`
  - `export function filterAndSortSlots(slots: ProductSlot[], filters: FilterState, sort: SortOption): ProductSlot[]`
  - `export function searchSlots(query: string): { suggestions: string[]; relatedCategories: { label: string; to: string }[]; slots: ProductSlot[] }`
- Produces in `src/data/navigation.ts`:
  - `TOP_NAV_ITEMS` (7 items: `MEN`, `WOMEN`, `KIDS & BABY`, `HOME`, `GIFTS`, `DISCOVER`, `SALE` — `GIFTS` & `SALE` marked `accent: 'gold'`)
  - `MEGA_MENU_DATA`, `MOBILE_MENU_TREE`, `FOOTER_COLUMNS` (3 link columns + newsletter metadata)
- Produces in `src/data/brandAssets.ts`:
  - `BRAND_CRAFTSMANSHIP_ASSETS` (3 clothing logo refs + 4 generated accessory logo visuals with captions for `/discover` & `/info/craftsmanship`), `BOUTIQUE_LOCATIONS`, `INFO_TOPICS`.

- [ ] **Step 1: Write failing tests in `tests/slots.test.ts`**
  Assert:
  - `getSlotsByDepartment('women')` returns 24 slots with IDs `women-slot-01`..`women-slot-24` and `priceDisplay === '$ —'`, distinct from `men-slot-01`.
  - Non-apparel departments assign category-aware `sizes` (`home` -> `['Standard', 'Queen', 'King']`, `gifts` -> `['One Size']`, `kids-baby` -> `['2T','4T','6','8','10','12','14']`, `shoes` subcategory -> `['US 6','US 7','US 8','US 9','US 10','US 11']`).
  - `filterAndSortSlots` narrows slot count when filtering by `size` or `swatch` and reorders cleanly for `Price High To Low` vs `Recommended`.
  - `searchSlots('')` and `searchSlots('###$$$')` safely return structured results without throwing.
  - Brand purity check: serialized `slots`, `navigation`, and `brandAssets` contain zero matches for `/ralph\s*lauren|polo\s*bear|double\s*rl|purple\s*label/i`.
- [ ] **Step 2: Run `npx vitest run tests/slots.test.ts`** — Expected: FAIL (modules missing).
- [ ] **Step 3: Implement `src/data/slots.ts`, `src/data/navigation.ts`, `src/data/brandAssets.ts`**
  Build deterministic department slot generator, filter/sort/search utilities, complete 3-level navigation structure, and craftsmanship/boutique/info data.
- [ ] **Step 4: Run `npx vitest run tests/slots.test.ts`** — Expected: PASS.

---

### Task 3: Global Store Context & Reusable Empty Slot / Drawer Primitives

**Files:**
- Create: `src/context/StoreContext.tsx`
- Create: `src/components/SlideDrawer.tsx`, `src/components/EmptySlots.tsx`
- Test: `tests/storeContext.test.tsx`

**Interfaces:**
- Consumes: `ProductSlot`, `EditorialSlotData`, `getSlotById` from `src/data/slots.ts`; `BrandLogo` from `src/components/BrandLogo.tsx`.
- Produces in `src/context/StoreContext.tsx`:
  - `export type ActiveOverlay = null | 'mobile-menu' | 'search' | 'add-to-bag' | 'quick-shop' | 'promo-details' | 'region' | 'live-chat' | 'film';`
  - `export interface BagItem { key: string; slotId: string; title: string; collection: string; department: string; colorLabel: string; colorHex: string; size: string; quantity: number; }`
  - `useStore()` returning `{ bag, bagCount, addToBag, updateBagQty, removeBagItem, clearBag, lastAddedItem, wishlistIds, toggleWishlist, isWishlisted, activeOverlay, openOverlay, closeOverlay, quickShopSlotId, openQuickShop, accountMode, setAccountMode, region, setRegion }`.
- Produces in `src/components/SlideDrawer.tsx`:
  - `SlideDrawer({ open, onClose, title, side, width, children })` supporting `Escape` close, backdrop click close, body scroll lock, and `role="dialog" aria-modal="true"`.
- Produces in `src/components/EmptySlots.tsx`:
  - `ProductSlotCard({ slot, compact? })` — `4:5` `#ECE8E1` studio frame with faint `MS` watermark, `PRODUCT SLOT NN` micro-label, mobile circular `Bag+` quick-shop button, desktop hover alternate-slot + `QUICK SHOP` bar, serif title + wishlist heart, `Maison Solène` line, interactive neutral swatch circles, `$ —`.
  - `EditorialSlot({ data, aspect, align, fullBleed? })` — dark/stone editorial empty frame with subtle architectural hairline, `MS` monogram, slot tag, real serif headline & underlined uppercase CTAs.

- [ ] **Step 1: Write failing tests in `tests/storeContext.test.tsx`**
  Assert:
  - Adding `women-slot-01` (size `M`) and `men-slot-01` (size `M`) creates 2 distinct bag items (`bagCount === 2`) and wishlisting one does not mark the other.
  - Calling `updateBagQty(key, 0)` removes the item cleanly (no 0-qty ghost row).
  - Opening `'search'` while `'mobile-menu'` is active atomically closes `'mobile-menu'` (single-active overlay rule).
  - Pressing `Escape` inside `SlideDrawer` invokes `onClose`.
- [ ] **Step 2: Run `npx vitest run tests/storeContext.test.tsx`** — Expected: FAIL.
- [ ] **Step 3: Implement `StoreContext.tsx`, `SlideDrawer.tsx`, `EmptySlots.tsx`**
  Wire `localStorage` persistence (safely wrapped in try/catch), single-active overlay switching, and pixel-faithful empty slot primitives.
- [ ] **Step 4: Run `npx vitest run tests/storeContext.test.tsx`** — Expected: PASS.

---

### Task 4: Global Shell — 3-Mode Header, Mega-Menu, 3-Level Mobile Menu, Search Overlay, Footer & Utility Modals

**Files:**
- Create: `src/components/Header.tsx`, `src/components/MegaMenu.tsx`, `src/components/MobileMenuDrawer.tsx`, `src/components/SearchOverlay.tsx`, `src/components/Footer.tsx`, `src/components/UtilityModals.tsx`
- Test: `tests/navigation.test.tsx`

**Interfaces:**
- Consumes: `TOP_NAV_ITEMS`, `MEGA_MENU_DATA`, `MOBILE_MENU_TREE`, `FOOTER_COLUMNS` (`src/data/navigation.ts`); `searchSlots`, `getSlotsByDepartment` (`src/data/slots.ts`); `useStore` (`src/context/StoreContext.tsx`); `BrandLogo`, `ProductSlotCard`, `EditorialSlot`, `SlideDrawer`.
- Produces:
  - `Header()` — computes mode from route & scroll (`transparent-light` on `/` & `/discover`; `transparent-dark` on mobile `< 1024px` `/product/*`; `solid` everywhere else and once scrolled `> 24px`). Exposes `data-header-mode` attribute for clean styling & tests.
  - `MegaMenu({ activeDept, onClose })`, `MobileMenuDrawer()`, `SearchOverlay()`, `Footer()`, `UtilityModals()`.

- [ ] **Step 1: Write failing tests in `tests/navigation.test.tsx`**
  Assert:
  - `Header` sets `data-header-mode="transparent-light"` on `/` and `/discover`, `data-header-mode="solid"` on `/category/women` and `/cart`, and `data-header-mode="transparent-dark"` on `/product/women-slot-01` when mobile viewport flag/matchMedia matches `< 1024px`.
  - Mobile menu drills down `Level 1 (Women)` -> `Level 2 (Clothing)` -> `Level 3 (Sweaters)` with working Back buttons and auto-closes upon navigation.
  - Typing `sweater` in `SearchOverlay` renders suggestions + empty featured slots; clicking `VIEW ALL` or submitting navigates to `/search?q=sweater`.
  - Mobile `Footer` toggles all 3 accordions (`CUSTOMER SERVICE`, `COMPANY`, `MORE FROM MAISON SOLÈNE`) and validates newsletter email submit feedback.
- [ ] **Step 2: Run `npx vitest run tests/navigation.test.tsx`** — Expected: FAIL.
- [ ] **Step 3: Implement `Header.tsx`, `MegaMenu.tsx`, `MobileMenuDrawer.tsx`, `SearchOverlay.tsx`, `Footer.tsx`, `UtilityModals.tsx`**
  Match Ralph Lauren's exact desktop (`114px`: `44px` navy promo bar + `70px` nav) and mobile (`108px`: promo bar + wordmark/Search/Bag/2-line menu) proportions, gold `GIFTS`/`SALE` accents, and route-change auto-close effect.
- [ ] **Step 4: Run `npx vitest run tests/navigation.test.tsx`** — Expected: PASS.

---

### Task 5: Homepage (`/`) & Category / Search Listing Page (`/category/:slug`, `/search`)

**Files:**
- Create: `src/pages/HomePage.tsx`, `src/pages/CategoryPage.tsx`
- Create: `src/components/QuickShopSheet.tsx`, `src/components/AddToBagDrawer.tsx`
- Test: `tests/plp-pdp.test.tsx` (Part 1 — PLP & Quick Shop)

**Interfaces:**
- Consumes: `getSlotsByDepartment`, `filterAndSortSlots`, `searchSlots` (`src/data/slots.ts`); `useStore`, `ProductSlotCard`, `EditorialSlot`, `SlideDrawer`.
- Produces:
  - `HomePage()` — all 7 editorial sections from spec Section 7.2 (Hero 1 with pause toggle, 50/50 split ×3, Section 3 dark 5-slot carousel, Section 5 full-bleed banner, Section 7 6-card World of Maison Solène carousel).
  - `CategoryPage({ mode?: 'category' | 'search' })` — breadcrumb, serif H1, expandable `View More` intro, scrollable pill sub-category strip with mobile progress underline, section toolbar + `FILTER & SORT` slide-over drawer (6 Sort pills, 7 facet accordions, `Clear All`, sharp navy `DONE (N SLOTS)`), 2-col mobile / 3-col desktop `2px`-gap grid, and `LOAD MORE` pagination.
  - `QuickShopSheet()` & `AddToBagDrawer()` (2-panel desktop with `#F7F6F4` `Complete the Look` rail + right confirmation; mobile stacked sheet).

- [ ] **Step 1: Write failing tests in `tests/plp-pdp.test.tsx` covering Home, PLP & Quick Shop**
  Assert:
  - `HomePage` renders all 7 editorial sections with zero Ralph Lauren branding.
  - `CategoryPage` opens `Filter & Sort` drawer, toggling a color/size facet updates `DONE (N SLOTS)`, clicking `Clear All` restores full slot count, and `/category/unknown-dept` gracefully renders a valid fallback view without crashing.
  - `QuickShopSheet` prevents adding to bag without a size (shows inline prompt), and once size is chosen adds to bag and transitions to `AddToBagDrawer`.
- [ ] **Step 2: Run `npx vitest run tests/plp-pdp.test.tsx`** — Expected: FAIL.
- [ ] **Step 3: Implement `HomePage.tsx`, `CategoryPage.tsx`, `QuickShopSheet.tsx`, `AddToBagDrawer.tsx`**
- [ ] **Step 4: Run `npx vitest run tests/plp-pdp.test.tsx`** — Expected: PASS.

---

### Task 6: Product Detail Page (`/product/:slotId`) & All PDP Slide-Over Drawers

**Files:**
- Create: `src/pages/ProductDetailPage.tsx`
- Modify: `tests/plp-pdp.test.tsx` (append PDP assertions)

**Interfaces:**
- Consumes: `getSlotById`, `getSlotsByDepartment` (`src/data/slots.ts`); `useStore`, `ProductSlotCard`, `SlideDrawer`.
- Produces:
  - `ProductDetailPage()` implementing Desktop 2-col split (`58%` vertical 4-slot image stack with floating `COMPLETE THE LOOK ⌄` pill + `42%` sticky info panel + sticky top scroll mini-bar) and Mobile layout (full-bleed swipeable 6-slot gallery with `1 | 6` counter & circular hanger button + sticky bottom `ADD TO BAG` bar on scroll), size/swatch validation, 5 slide-over right drawers (`Size Chart` with `BODY`/`PRODUCT` & `in`/`cm` toggles, `Product Details`, `Free Shipping And Returns`, `Material Certifications`, `Product Reviews (0)`, plus `Find In-Store` boutique availability drawer), and `Complete the Look` + `You May Also Like` empty carousels.

- [ ] **Step 1: Add failing PDP tests to `tests/plp-pdp.test.tsx`**
  Assert:
  - Navigating to `/product/women-slot-01` renders breadcrumb `WOMEN`, 6-slot counter `1 | 6`, `Size Chart` drawer toggling `BODY`/`PRODUCT` and `in`/`cm`, and all 4 info drawer triggers (`Product Details`, `Free Shipping And Returns`, `Material Certifications`, `Product Reviews (0)`).
  - Clicking `ADD TO BAG` without choosing a size displays inline error and does not add to bag; selecting size `M` and clicking `ADD TO BAG` opens `Item Added to Bag` drawer.
  - Navigating to `/product/invalid-id-999` renders a clean luxury fallback screen without throwing.
- [ ] **Step 2: Run `npx vitest run tests/plp-pdp.test.tsx`** — Expected: FAIL.
- [ ] **Step 3: Implement `src/pages/ProductDetailPage.tsx`**
- [ ] **Step 4: Run `npx vitest run tests/plp-pdp.test.tsx`** — Expected: PASS.

---

### Task 7: Shopping Bag (`/cart`), Checkout (`/checkout`), Account (`/account`), Wishlist (`/wishlist`), Discover (`/discover`), Stores (`/stores`), Info (`/info/:topic`) & App Router Wiring

**Files:**
- Create: `src/pages/CartPage.tsx`, `src/pages/CheckoutPage.tsx`, `src/pages/AccountPage.tsx`, `src/pages/WishlistPage.tsx`, `src/pages/DiscoverPage.tsx`, `src/pages/StoresPage.tsx`, `src/pages/InfoPage.tsx`
- Create: `src/App.tsx`, `src/main.tsx`
- Test: `tests/checkout-account.test.tsx`

**Interfaces:**
- Consumes: `useStore`, `getSlotsByDepartment`, `BRAND_CRAFTSMANSHIP_ASSETS`, `BOUTIQUE_LOCATIONS`, `INFO_TOPICS`, all components from Tasks 3–6.
- Produces:
  - Complete client-side routing table in `src/App.tsx`:
    - `/` -> `HomePage`
    - `/category/:slug` & `/category/:slug/:sub` -> `CategoryPage`
    - `/search` -> `CategoryPage` (`mode="search"`)
    - `/product/:slotId` -> `ProductDetailPage`
    - `/cart` -> `CartPage` (both populated & empty states, signature gift-box banner with `View Gift Options`, Order Summary + promo accordion)
    - `/checkout` & `/checkout/confirmation` -> `CheckoutPage` (4-section UI preview + collapsible mobile Order Summary + Confirmation with `maison-solene-logo.png`)
    - `/account` -> `AccountPage` (Guest Sign-In / Create Account toggle + 7-tab Member Dashboard with circular `MS` logo crest on `My Profile`)
    - `/wishlist` -> `WishlistPage`
    - `/discover` -> `DiscoverPage` (full-bleed dark editorial campaign showcase + **Maison Solène Craftsmanship & Logo Signature** strip featuring the 3 uploaded clothing logos + 4 generated accessory logos + sticky bottom sub-nav)
    - `/stores` -> `StoresPage`
    - `/info/:topic` -> `InfoPage`
    - `*` -> clean luxury fallback page with `RETURN TO HOMEPAGE` CTA

- [ ] **Step 1: Write failing tests in `tests/checkout-account.test.tsx`**
  Assert:
  - `CartPage` renders empty state when bag is empty, and populated state with working `+`/`−` Qty stepper, `Apply Promo Code` toggle, and `PROCEED TO CHECKOUT` link when items exist.
  - `CheckoutPage` renders all 4 sections and submitting transitions cleanly to Order Confirmation.
  - `AccountPage` switches between `Guest Sign-In View` and `Member Dashboard View`, and all 7 tabs (`Overview`, `Wishlist`, `Orders/Returns`, `MS Wardrobe`, `Profile`, `Addresses`, `Payments`) render non-empty panels.
  - `DiscoverPage` displays the dark campaign carousel, sticky bottom sub-nav, and the Maison Solène Brand Craftsmanship logo showcase (clothing + accessories).
  - Unknown route `/does-not-exist` renders clean luxury Not Found view without crashing.
- [ ] **Step 2: Run `npx vitest run tests/checkout-account.test.tsx`** — Expected: FAIL.
- [ ] **Step 3: Implement all remaining pages, `src/App.tsx`, and `src/main.tsx`**
- [ ] **Step 4: Run full test suite & production build**
  Run: `npx vitest run` and `npm run build` — Expected: 100% PASS, 0 errors.

---

### Task 8: Visual & Responsive Browser Verification (Mobile `390×844` + Desktop `1440×900`)

**Files:**
- Modify: any CSS polish needed after live visual inspection across mobile and desktop viewports.

- [ ] **Step 1: Start local Vite dev server (`npm run dev`) as a background daemon**
- [ ] **Step 2: Verify live rendered app in the browser subagent at both Mobile (`390×844`) and Desktop (`1440×900`)**
  Inspect:
  - Homepage (all 7 sections, transparent-to-white sticky header, footer accordions on mobile vs 4-col desktop)
  - Desktop Mega-Menu & Mobile 3-level Menu Drawer
  - Search Overlay & `/search?q=sweater`
  - PLP (`/category/women/clothing`) 2-col mobile & 3-col desktop empty product slots + Filter & Sort drawer
  - PDP (`/product/women-slot-01`) mobile transparent-dark header + swipe gallery & desktop 2-col split + Size Chart / Details / Add-to-Bag drawers
  - Shopping Bag (`/cart`), Checkout (`/checkout`), Account (`/account` Guest + Dashboard), Discover (`/discover` with clothing & accessory logo craftsmanship showcase), Store Locator (`/stores`)
  - Confirm zero console errors, zero broken images, and zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`) at both `390px` and `1440px`.
- [ ] **Step 3: Fix any spacing/contrast/responsive issues found, re-run `npx vitest run` and `npm run build`, and confirm clean pass.**
