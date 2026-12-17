# Maison Solène — Luxury Fashion Storefront UI Design Document

**Date:** 2026-12-18  
**Brand:** Maison Solène (intertwined gold `MS` monogram + black uppercase serif `MAISON SOLÈNE` wordmark)  
**Primary Language:** English  
**Target Devices:** Mobile-first (primary audience on smartphones) with full Desktop (`1440px+`) optimization  
**Visual Reference:** `https://www.ralphlauren.com` (audited live across desktop `1440×900` and mobile `390×844` viewports)

---

## 1. Intent & Why

Maison Solène needs a complete, multi-screen luxury fashion storefront **UI shell** modeled faithfully on Ralph Lauren's visual architecture, layout rhythm, and interactive flows—rebranded exclusively for **Maison Solène** with its gold `MS` monogram and wordmark.

The site is currently at the **interface & structure stage**: no real product catalog exists yet, so every product tile, gallery image, editorial frame, and cart/wishlist slot must remain **cleanly empty (placeholder slots)** while preserving full interactive navigation, drawers, filters, and checkout flows. Because most end users will browse on mobile phones, mobile ergonomics (thumb-friendly controls, smooth horizontal snap strips, full-height/bottom drawers, 2-column tight grids, accordion footer) are treated as first-class alongside the full desktop editorial experience.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- Recreate every major screen and interactive overlay of the Ralph Lauren storefront experience under the **Maison Solène** brand in **English**.
- Optimize primarily for **mobile (`375px–430px`)** while delivering full editorial fidelity on **tablet** and **desktop (`1280px–1440px+`)**.
- Leave **every product slot empty** of real products (no stock clothing photos, no fabricated retail inventory) using refined luxury-minimal placeholder frames and metadata placeholders.
- Keep all UI interactions functional with client-side mock state (navigation, mega-menu, 3-level mobile drawer, search overlay, filter/sort drawer, quick shop, variant selection, add-to-bag drawer, shopping bag, checkout UI, account/wishlist toggle).
- Structure slot data in a single clean TypeScript data layer (`src/data/slots.ts`) so real products and photography can be plugged in later without rewriting UI components.

### Non-Goals
- Real e-commerce backend, payment processing, authentication servers, inventory APIs, or database persistence.
- Populating real fashion photography, real SKUs, real prices, or real customer reviews.
- Multi-language / Vietnamese localization in this first phase (UI copy is strictly English for now; region/language selector UI is present visually).

### Anti-Goals (What would count as failure)
- Leaving any Ralph Lauren, Polo, RRL, Purple Label, or third-party branding/copy anywhere in the UI.
- Filling product tiles with fake clothing photos or invented fashion item names when the user explicitly requested empty product slots.
- Delivering only a homepage instead of all interconnected screens.
- Treating mobile as a shrunk-down desktop layout (cramped tap targets, overflowing mega-menus, broken carousels, or unreadable text).
- Making empty slots look like broken images or crude gray wireframes instead of an intentional, high-fashion Maison Solène shell.

---

## 3. Constraints

- **Brand Logo Asset:** Uploaded logo image at `/Users/quanh/.gemini/antigravity/brain/02d54c07-d3f1-47a6-a048-e18d4a05b12f/.user_uploaded/media_1797529027766_b71f8cb1.png` is copied into `public/images/maison-solene-logo.png`. *(Builder call)* The PNG lockup is rendered on light white surfaces where the full stacked crest fits naturally (Account Sign-In header, My Profile crest badge, Checkout confirmation, with `mix-blend-mode: multiply` over `#FFFFFF`), while a matched vector `<BrandLogo />` component (`MS` intertwined monogram + wide-tracked serif `MAISON SOLÈNE` wordmark) handles razor-sharp rendering across all 3 color modes: white-on-dark (hero/discover), navy-on-light (sticky header/drawers/footer), and gold accent (watermarks/badges).
- **Workspace:** Greenfield project inside `/Users/quanh/Documents/Maison Solène`.
- **Empty Product Slots Rule:** Every product card, PDP image frame, editorial banner slot, mega-menu feature tile, search recommendation, cart item thumbnail, and lookbook card must display an intentional empty placeholder slot—never real product photos or fake fashion item names.
- **No Horizontal Overflow:** Zero unwanted horizontal page scrolling across `360px`, `390px`, `768px`, `1024px`, and `1440px` viewports.
- **Touch Accessibility:** All interactive mobile controls (nav icons, hamburger, size buttons, filter toggles, close buttons, qty steppers) must meet ≥44×44px touch target sizing.

---

## 4. Approaches Considered

| Approach | Summary | Trade-offs |
|---|---|---|
| **Approach A: React + Vite + TypeScript *(Selected)*** | Multi-route SPA (`react-router-dom`) with reusable luxury UI components, shared client state (Bag, Wishlist, Drawers, Account preview mode), and centralized CSS design tokens. | Requires `npm run dev` / `npm run build` to run; best balance of speed, mobile smoothness, component reuse across 11+ screens, and clean handoff to a real product catalog later. |
| **Approach B: Next.js (App Router) + TypeScript** | Full-stack SSR/file-based routing framework ready for production SEO deployment. | Heavier build/runtime overhead than needed for a pure UI shell with empty slots. |
| **Approach C: Static Multi-Page HTML / CSS / Vanilla JS** | Plain `.html` files per screen with shared stylesheet and vanilla scripts, openable directly via `file://`. | Duplicating and maintaining Header, Mega-Menu, 3-level Mobile Drawer, Search, and Bag state across 10+ HTML files becomes brittle and harder to evolve into a real storefront. |

**Decision:** The user selected **Approach A (React + Vite + TypeScript)**.

---

## 5. Design System & Visual Tokens

Derived directly from the live `ralphlauren.com` desktop and mobile audit, harmonized with Maison Solène's gold `MS` monogram:

### Color Palette
- **Primary Brand Navy:** `#041E3A` — top announcement bar, primary sharp-cornered CTA buttons (`ADD TO BAG`, `DONE`, `PROCEED TO CHECKOUT`, `SUBMIT`, `SEARCH`), active borders, primary dark ink.
- **Primary Canvas:** `#FFFFFF` — page background, sticky header, slide-over drawers.
- **Subtle Secondary Surface:** `#F7F6F4` — mega-menu left rail, Order Summary card, `Complete the Look` sub-panel inside Add-to-Bag drawer, search input fill.
- **Empty Slot Studio Canvas:** `#ECE8E1` (with subtle warm radial highlight `#F3F0EA` and `1px solid #E2DDD5`) — matches Ralph Lauren's signature warm taupe/stone studio photography backdrop while clearly indicating an empty slot.
- **Dark Editorial Empty Slot Surface:** `#161E29` / `#1C2532` (deep atmospheric charcoal-navy gradient) — used for Hero 1, Section 3 dark carousel, Section 5 banner, and `/discover` backdrop so white serif overlays and transparent white headers read with crisp contrast.
- **Heritage Gold Accent:** `#9C7A3C` (derived from the uploaded `MS` gold monogram, darkened slightly for WCAG legibility on white as `#8A6A32`) — used for `GIFTS` & `SALE` nav highlights, the `MS` monogram emblem, and delicate hairline accents.
- **Muted Text / Metadata:** `#6D6E71` (secondary labels, brand line, helper text).
- **Hairline Borders:** `#E1E1E1` (section dividers, accordions, drawer headers) and `#C8C8C8` (inactive inputs/size buttons).

### Typography
- **Editorial Display Serif:** `'Cormorant Garamond', Georgia, serif` (weights `400`, `500`, `600`) — Hero H1/H2 (`36px–56px` mobile/desktop), PLP/PDP page titles, product slot titles, drawer headings (`Filter & Sort`, `Size Chart`, `Item Added to Bag`), mobile menu Level 1 categories.
- **Primary UI Sans:** `'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif` (weights `400`, `500`, `600`) — body copy, sub-copy, collection label (`Maison Solène`), prices, form inputs, mobile menu Level 2/3 items.
- **Tracked Micro-Labels / Navigation:** `'IBM Plex Mono', 'DM Sans', monospace` (or uppercase tracked `DM Sans` at `10px–12px`, `letter-spacing: 0.14em`, weight `500`) — top promo bar, desktop nav items (`MEN`, `WOMEN`, `KIDS & BABY`, `HOME`, `GIFTS`, `DISCOVER`, `SALE`), breadcrumbs, `FILTER & SORT`, `SHOP NOW`, badges, and primary CTA buttons.

### Geometry, Spacing & Controls
- **Primary CTAs (`ADD TO BAG`, `PROCEED TO CHECKOUT`, `DONE`, `SUBMIT`, `SEARCH`):** `border-radius: 0px`, height `48px–52px`, uppercase tracked text, solid `#041E3A` fill with `#FFFFFF` text (or `1px solid #041E3A` white outline variant for secondary CTAs like `CONTINUE SHOPPING`).
- **Editorial Hero Links:** No box/background; clean uppercase tracked text (`SHOP NOW`, `EXPLORE NOW`, `WATCH THE FILM`) with a `1px` bottom underline (`padding-bottom: 4px`).
- **Category Pills, Sort Chips, Qty Stepper, Quick-Shop Mobile Icon:** Pill radius (`999px`).
- **PDP Size Selector Buttons (`XXS`–`XXL`):** Subtle rounded rectangle (`border-radius: 4px`), min height `44px`.
- **Color Swatch Slots:** Circular (`20px` on cards, `28px` on PDP) with a `2px` white inner gap and `1px solid #041E3A` outer ring when selected.
- **PLP Grid Gutter:** Ultra-tight `2px` column gap (matching Ralph Lauren's editorial wall-to-wall look) with generous vertical spacing (`32px–44px`) between rows.

---

## 6. Empty Product Slot Specification

Every product or media area uses a unified, refined **Empty Slot** system:

1. **Empty Product Card (`ProductSlotCard`):**
   - **Image Frame (`4:5` portrait aspect ratio):** Warm-stone studio canvas (`#ECE8E1`), subtle centered `MS` gold-tinted hairline monogram (`opacity: 0.28`), and discreet micro-label in the lower center (`PRODUCT SLOT 01`).
   - **Card Interactions:**
     - **Mobile:** Circular white `Bag+` Quick Shop icon anchored bottom-left of image (`36px` visual / `44px` hit area); tapping card navigates to `/product/:slotId`.
     - **Desktop Hover:** Subtly shifts frame to alternate studio tone (`ALT VIEW`), reveals `< >` slide chevrons and a bottom `QUICK SHOP` white/translucent bar.
   - **Metadata Area (below image, left-aligned, tight editorial spacing):**
     - Row 1: Serif slot title (`Product Slot 01` — clickable) + right-aligned Wishlist Heart toggle button.
     - Row 2: Collection line (`Maison Solène` in `12px` muted sans).
     - Row 3: 3–4 neutral empty swatch circles (`Stone`, `Ivory`, `Navy`, `Obsidian` placeholders + `+ 2` text) that interactively switch active ring.
     - Row 4: Price placeholder (`$ —`).
2. **Empty Editorial / Campaign Frame (`EditorialSlot`):**
   - Used for Homepage Hero, 50/50 splits, carousels, Mega-Menu promo tiles, and `/discover` cards.
   - Deep charcoal-navy or warm stone editorial gradient backdrop with subtle architectural framing lines, `MS` crest watermark, and unobtrusive corner dimension/slot tag (e.g., `EDITORIAL SLOT · HERO 01`) while keeping the real luxury English typography overlay (`Easy Gifts`, `Our Favorites`, `SHOP NOW`, etc.) crisp and legible.
3. **Data Layer & Category-Scoped Slots (`src/data/slots.ts`) *(Builder calls)*:**
   - **Department-scoped IDs:** Each shoppable department (`women`, `men`, `kids-baby`, `home`, `gifts`, `sale`) generates its own scoped empty slots (e.g., `women-slot-01`–`women-slot-24`, `men-slot-01`–`men-slot-24`, `home-slot-01`–`home-slot-16`, etc.) so wishlisting, bag items, and `/product/:slotId` breadcrumbs never collide across categories.
   - **Category-aware variant presets:** Each `ProductSlot` carries a `sizePreset` (`apparel`: `XXS`–`XXL`, `shoes`: `US 6`–`11`, `kids`: `2T`–`14`, `home`: `Standard / Queen / King`, `one-size`: `One Size`) so Quick Shop, PDP size validation, and the Size Chart drawer adapt naturally to the department while staying strictly empty of real inventory.
   - **Structural filter/sort metadata:** Slots include lightweight hidden structural attributes (subcategory tag, swatch group, size preset, slot index) while all visible card text remains placeholder (`Product Slot 01`, `Maison Solène`, `$ —`). This makes `FILTER & SORT` genuinely narrow the `DONE (N SLOTS)` count and reorder slots without inventing fake product copy.
   - **One-file catalog swap:** Clean typed interfaces (`ProductSlot`, `EditorialSlot`, `CategoryDefinition`, `NavCategory`) let real images, titles, SKUs, and prices drop straight into `src/data/slots.ts` later without editing UI components.

---

## 7. Complete Screen & Route Architecture (11 Screen Groups)

### 7.1 Global Shell (Persistent Across All Routes)
- **Top Announcement Bar (`#041E3A`, `40px` mobile / `44px` desktop):** Centered rotating message (`Complimentary Standard Shipping on All Orders | Details`) + right-aligned `US English` (globe icon) and `Find a Store` (pin icon, links to `/stores`) on desktop.
- **Sticky Navigation Header (`64px` mobile / `70px` desktop) *(Builder call on 3 header modes)*:**
  - Supports 3 clean visual states matching the live Ralph Lauren audit:
    1. `transparent-light` — on `/` (Homepage) and `/discover`: transparent with `#FFFFFF` wordmark/nav/icons overlaid on dark editorial imagery, transitioning smoothly to solid `#FFFFFF` + `#041E3A` ink on scroll (or desktop hover).
    2. `transparent-dark` — on Mobile (`< 1024px`) `/product/:slotId` only: transparent over the light warm-stone `4:5` swipe gallery with `#041E3A` dark navy icons (compact layout matching mobile PDP), transitioning to solid `#FFFFFF` on scroll. On Desktop (`>= 1024px`) `/product/:slotId`, the header stays `solid`.
    3. `solid` — on all other interior pages (`/category`, `/search`, `/cart`, `/checkout`, `/account`, `/wishlist`, `/stores`, `/info`): solid `#FFFFFF` background with `#041E3A` ink and bottom hairline.
  - **Desktop Layout:** Left `MAISON SOLÈNE` wide-tracked serif wordmark + 7 inline uppercase nav items (`MEN`, `WOMEN`, `KIDS & BABY`, `HOME`, `GIFTS` in gold, `DISCOVER`, `SALE` in gold); Right 4 outline icons (`Search`, `Account`, `Wishlist`, `Bag` with circular count badge).
  - **Mobile Layout:** Left `MAISON SOLÈNE` wordmark (compact tracked serif); Right `Search`, `Bag` (with filled badge), and minimalist **2-line hamburger** (`Menu`) button.
- **Desktop Mega-Menu (triggered on hover/click of `MEN`, `WOMEN`, `KIDS & BABY`, `HOME`, `GIFTS`, `SALE`):**
  - Full-width dropdown below header.
  - Left rail (`#F7F6F4`, `240px`): sub-category triggers (`What's New`, `Gifts`, `Clothing`, `Bags`, `Shoes`, `Accessories`, `Our Collections`, `Sale`) with active underline.
  - Right panel (`#FFFFFF`): uppercase section heading with hairline rule, vertical link column, and **3 portrait `EditorialSlot` feature tiles** (`Our Favorites`, `Seasonal Dressing`, `The Gift Guide`).
- **Mobile 3-Level Slide-Over Menu Drawer (`100vw` full-height overlay):**
  - *Level 1:* Top `Sign In / Welcome >` account row, 7 serif top-level categories with `>` chevrons (`Gifts` & `Sale` in gold), hairline divider, and bottom icon utility links (`LIVE CHAT`, `WISHLIST`, `STORES`, `US ENGLISH`).
  - *Level 2 (`< Women  ×`):* Bold sans-serif sub-categories (`What's New`, `Clothing >`, `Bags >`, `Shoes >`, `Accessories >`, `Gifts`, `Sale`) + horizontal scrollable editorial slot tiles at bottom.
  - *Level 3 (`< Clothing  ×`):* Flat link list (`All Clothing`, `Sweaters`, `Shirts & Blouses`, `Dresses`, `Coats & Jackets`, `Blazers`, `Pants`, `Denim`), each navigating to `/category/:slug`.
- **Search Overlay & Search Results Route (`/search?q=...`) *(Builder call)*:**
  - *Desktop empty state:* Centered gray-tinted search bar + `×`, left `TRENDING SEARCHES` list, right 4-column `Recommended For You` empty product slots.
  - *Desktop live typing:* Left column shows matching query suggestions + `RELATED CATEGORIES`; right column shows `Featured Products` (`VIEW ALL` pill button + 4-column empty product slots).
  - *Mobile state:* Full-width search input + `×`, horizontally scrollable pill chips with search icon (`Sweater`, `Coat`, `Tailoring`, `Cashmere`, `Gift Box`), and horizontal snap-scroll `Recommended For You` empty product slots.
  - *Submitting search / tapping a chip or `VIEW ALL`:* Navigates to `/search?q=<query>`, which reuses the full PLP layout (query heading, `FILTER & SORT` drawer, 2-col mobile / 3-col desktop empty product slot grid).
- **Global Footer:**
  - **Desktop (4-column layout with vertical hairlines):** Col 1 `CUSTOMER SERVICE` (8 links), Col 2 `COMPANY` (7 links), Col 3 `MORE FROM MAISON SOLÈNE` (6 links), Col 4 `SIGN UP FOR EMAILS` (sharp input + `#041E3A` `SUBMIT` button + privacy notice). Below: centered 5 square navy social icons + horizontal legal links + `© 2026 MAISON SOLÈNE. ALL RIGHTS RESERVED.`
  - **Mobile:** Newsletter signup block on top -> **3 full-width collapsible `+`/`−` accordions** (`CUSTOMER SERVICE`, `COMPANY`, `MORE FROM MAISON SOLÈNE`) -> centered 5 social icons -> stacked centered legal links -> copyright.

### 7.2 Homepage (`/`) — 7 Editorial Sections
Mirrors Ralph Lauren's exact 7-section vertical cadence (all imagery uses refined `EditorialSlot` frames):
1. **Hero 1 (Full-Bleed `100vh` / `720px` desktop, `82vh` mobile):** Centered `MS` monogram + `MAISON SOLÈNE` eyebrow, large serif H1 (`Signature Gifting`), underlined `SHOP NOW` CTA, bottom-right motion pause/play toggle (`||`).
2. **Section 2 (50/50 Split 2-Column Editorial, stacked on mobile):** Left `Our Favorites` + sub-copy + `SHOP NOW`; Right `The Knitwear Edit` + sub-copy + `SHOP NOW`.
3. **Section 3 (Full-Bleed Dark Editorial Carousel):** Horizontal 5-slot showcase (`Men`, `Women`, `Atelier`, `Accessories`, `Home`) with desktop `< >` controls, mobile swipe-snap (~1.35 cards visible), and uppercase captions below each tile.
4. **Section 4 (50/50 Split 2-Column Editorial, stacked on mobile):** Left `The Gift Guide` (`EXPLORE NOW` + `GIFT FINDER`); Right `Gift Cards` (`SHOP NOW`).
5. **Section 5 (Full-Bleed Editorial Banner):** `Maison Solène Home` + sub-copy + `SHOP NOW`.
6. **Section 6 (50/50 Split Dual Story Block, stacked on mobile):** Left `The Atelier Edit` with 4 inline category links (`MEN`, `WOMEN`, `ACCESSORIES`, `HOME`); Right `Chapter II / The Solène Chronicles` (`WATCH THE FILM`).
7. **Section 7 (Multi-Card "The World of Maison Solène" Carousel):** 6 horizontal editorial cards (`For Him: Luxury Gifts`, `For Her: Luxury Gifts`, `Solène Home`, `Solène Heritage`, `Solène Atelier`, `Solène Collection`) with `< >` controls and category CTAs.

### 7.3 Category / Product Listing Page (`/category/:slug` and `/category/:slug/:sub`)
- **Intro Block:** Breadcrumb (`WOMEN / CLOTHING /`), serif H1 (`Women's All Clothing`), 2-line editorial blurb with working `View More` / `View Less` toggle.
- **Horizontal Sub-Category Pill Strip:** Scrollable rounded-pill buttons (`All`, `Sweaters`, `Shirts & Blouses`, `Dresses`, `Jackets`, `Blazers`, `Pants`, `Accessories`) with a thin horizontal scroll progress indicator bar on mobile.
- **Section Toolbar:** Left serif collection heading (`Maison Solène`), right `FILTER & SORT` button with sliders icon (and active filter count badge).
- **Filter & Sort Slide-Over Drawer (Right `~480px–560px` desktop / `100vw` mobile):**
  - Header: Serif `Filter & Sort` + `×`.
  - `SORT BY`: 6 selectable pill chips (`Recommended`, `New Arrivals`, `Best Sellers`, `Price Low To High`, `Price High To Low`, `Top Rated`).
  - 7 collapsible accordions: `Shop My Style`, `Material Certifications`, `Category`, `Size`, `Collection`, `Color`, `Price` (with interactive checkbox/swatch selections & `Clear All`).
  - Sticky bottom bar: full-width sharp `#041E3A` CTA `DONE (12 SLOTS)`.
- **Empty Product Grid:** **2 columns on mobile (`2px` gap)**, **3 columns on desktop (`2px` gap)** displaying 12 empty `ProductSlotCard` items + centered `Showing 12 of 24 Slots` progress indicator & sharp outlined `LOAD MORE` button (loads additional empty slots).

### 7.4 Product Detail Page (`/product/:slotId`)
- **Desktop (`1024px+`) 2-Column Split:**
  - *Left (`58%`):* Vertical full-bleed stack of 4 empty `4:5` image slots (`Slot View 01`–`04`) with floating translucent pill `COMPLETE THE LOOK ⌄` anchored over the first frame (smooth-scrolls to the pairing section).
  - *Right (`42%`, sticky):* Breadcrumb, serif H1 (`Product Slot 01`) + Wishlist heart, collection line (`Maison Solène`), price placeholder (`$ —`), circular color swatch selector with label, `SIZE:` label + `Size Chart` trigger, rounded-rect size grid (`XXS`, `XS`, `S`, `M`, `L`, `XL`, `XXL`), full-width sharp navy `ADD TO BAG` button (validates size selection with gentle prompt if unselected), BNPL placeholder line, `FREE SHIPPING ON ALL ORDERS` row, `FIND IN-STORE >` row, sustainability badge row, and **4 right-arrow drawer triggers**:
    - `Product Details` -> opens 50%-width right slide-over drawer (2-column spec placeholders)
    - `Free Shipping And Returns` -> opens right slide-over drawer
    - `Material Certifications` -> opens right slide-over drawer
    - `Product Reviews (0)` -> opens right slide-over drawer (empty review state)
  - *Size Chart Drawer (50% right slide-over):* Segmented `BODY` / `PRODUCT` toggle, `in` / `cm` unit toggle, clean zebra-striped measurement table.
  - *Sticky Top Mini-Bar (appears when scrolling past primary CTA on desktop):* Thumbnail slot + title + price on left, active swatch + sharp navy `ADD TO BAG` on right.
- **Mobile (`< 1024px`):**
  - Transparent overlay header over a **full-bleed horizontal snap-swipeable 6-slot gallery** (`aspect-ratio: 4/5`) with floating `1 | 6` counter pill bottom-left and circular hanger-icon `Complete the Look` button bottom-right.
  - Below gallery: Breadcrumb, serif title + heart, collection, price, touch-friendly swatches & size buttons, full-width `ADD TO BAG`, shipping/store rows, and the 4 full-screen slide-over drawers.
  - Sticky bottom mobile bar (`ADD TO BAG` + selected size) appears when scrolling past the inline CTA.
- **Lower PDP Sections (Desktop & Mobile):**
  - `Complete the Look` editorial pairing module (3 empty slot pairings + `< 1 | 3 >` pager + `Quick Shop` triggers).
  - `You May Also Like` horizontal carousel (4 columns desktop / 1.6 cards swipe on mobile) of empty product slots.

### 7.5 Quick Shop (Desktop Modal / Mobile Bottom Sheet)
- Opens from any product card's `QUICK SHOP` bar (desktop) or circular `Bag+` button (mobile).
- Shows empty slot image preview, slot title, price placeholder, color swatches, size selector, sharp navy `ADD TO BAG` button, and `View Full Details` link to `/product/:slotId`.

### 7.6 Add-to-Bag Slide-Over Drawer
- Triggered immediately when adding any slot to the bag.
- **Desktop:** 2-panel right slide-over — left `#F7F6F4` narrow column (`Complete the Look` vertical stack of 3 empty slots) + right white panel (`✓ Item Added to Bag`, slot thumbnail, selected color/size/price placeholder, sharp solid navy `CHECKOUT (N)`, sharp outlined `CONTINUE SHOPPING`, and `View Shopping Bag` link).
- **Mobile:** Full-width bottom/right drawer focusing on confirmation, `CHECKOUT (N)` CTA, `CONTINUE SHOPPING`, and horizontal `Complete the Look` strip below.

### 7.7 Full Shopping Bag Page (`/cart`)
- **Populated State (2-column `65% / 32%` desktop; stacked mobile):**
  - *Left:* Serif `Shopping Bag` heading, list of added slot rows (empty thumbnail slot, title, selected Color & Size, SKU slot ID, edit/wishlist/remove icons, pill `- QTY: 1 +` stepper, standard shipping line, price placeholder), navy signature gift-box banner (`Add the perfect finishing touch with our signature Maison Solène gift boxes` + `View Gift Options ⌄` expandable toggle), and `Complimentary Additions` empty-slot carousel.
  - *Right (`#F7F6F4` Order Summary card):* `ORDER SUMMARY` header, Subtotal / Standard Shipping (`Complimentary`) / Estimated Total (`$ —`), expandable `Apply Promo Code ⌄` input, complimentary shipping progress bar, sharp solid navy `PROCEED TO CHECKOUT` button (links to `/checkout`), `OR` divider, Express Checkout placeholder buttons, and `Need Help?` footer line.
- **Empty Bag State:** Clean empty state with `MS` monogram, `Your Shopping Bag Is Empty` serif heading, sharp navy `CONTINUE SHOPPING` button, and `Recommended For You` empty slots. (Users can add/remove items freely to inspect both states.)

### 7.8 Checkout Flow (`/checkout`)
- Distraction-free luxury checkout header (centered `MAISON SOLÈNE` wordmark + `Return to Bag` link).
- **Mobile:** Collapsible `Order Summary` accordion at top; **Desktop:** 2-column layout with sticky right Order Summary.
- Clean sequential form sections (UI-only, no real payment processing):
  1. `1. Contact & Express Checkout` (email input, guest/sign-in toggle)
  2. `2. Shipping Address` (first/last name, address, city, state/region, postal code, phone)
  3. `3. Delivery Method` (Standard Complimentary / Two-Day / Next-Day radio cards)
  4. `4. Payment` (card UI fields + Billing address checkbox — marked clearly as UI preview)
  5. Sharp navy `PLACE ORDER (UI PREVIEW)` button -> transitions cleanly to an **Order Confirmation** screen (`/checkout/confirmation`) with order summary slot and `CONTINUE SHOPPING`.

### 7.9 Account & Wishlist (`/account`, `/wishlist`)
- Includes a subtle top preview switch (`Guest Sign-In View` / `Member Dashboard View`) so the user can inspect both states effortlessly:
  - **Guest Sign-In / Create Account Screen:** Split 2-column desktop / tabbed mobile (`Sign In` form with sharp navy `SIGN IN` CTA + `Create Account` benefits & form).
  - **Member Dashboard View (modeled on Ralph Lauren's `/pplp/account`):** Subtle atmospheric stone/cloud header banner with serif `Welcome back, Guest`, 7-tab horizontal scrollable sub-nav (`Overview`, `Wishlist`, `Orders/Returns`, `MS Wardrobe`, `Profile`, `Addresses`, `Payments`), and 2-column white dashboard cards (`Your Next Purchase` empty order state with pill category CTAs, `My Profile` completion card featuring a circular **Maison Solène `MS` gold monogram crest**, `Closest Boutique`, `Wishlist` preview, and `Recently Viewed` empty slots).
- **`/wishlist`:** Dedicated Saved Items screen showing all hearted product slots (or clean empty state when none are saved) with quick `MOVE TO BAG` action.
- **Account Tabs & Secondary Utility Triggers *(Builder call)*:**
  - All 7 `/account` tabs (`Overview`, `Wishlist`, `Orders/Returns`, `MS Wardrobe`, `Profile`, `Addresses`, `Payments`) render real interactive UI panels (clean empty states or UI-only forms for profile/address/payment slots) so zero tabs are dead.
  - Auxiliary triggers have clean, non-dead targets: Promo `Details` opens a shipping/promo details modal; `US English` opens a Region & Language selector modal (English active); `LIVE CHAT` opens a sleek Client Services concierge drawer; PDP `FIND IN-STORE >` opens a boutique availability slide-over drawer; Homepage `GIFT FINDER` routes to `/category/gifts`; `WATCH THE FILM` opens an editorial film-slot modal; Footer links route to live screens (`/account`, `/stores`, `/discover`, `/category/gifts`) or a reusable `/info/:topic` Client Services & Brand Info page.

### 7.10 Discover (`/discover`) & Store Locator (`/stores`)
- **`/discover` (World of Maison Solène):** Full-bleed dark atmospheric editorial canvas (`100vh`), left serif heading (`Discover / What's New` + sub-copy), right horizontally scrollable tall campaign `EditorialSlot` cards (`Fall/Holiday 2026`, `The Gift Guide`, `Atelier Craftsmanship`, `Timeless Silhouettes`) with `< >` arrows & progress bar, and a sticky bottom sub-navigation bar (`What's New`, `Men's World`, `Women's World`, `Solène Home`, `Our Story`, `Craftsmanship`, `Boutiques`).
- **`/stores` (Find a Boutique):** Centered `FIND A STORE NEAR YOU` layout (`View All Stores` link, `SEARCH WITHIN THE US` with `CITY, STATE, OR ZIP` + `RADIUS` dropdown + sharp navy `SEARCH` button, `OR` divider, `SEARCH INTERNATIONALLY` country dropdown + `SEARCH`), interactive placeholder boutique results list, and a 4-column `You May Also Like` empty product slot carousel.

---

## 8. Builder Decisions (Left to Implementation)

The following implementation details are left to the engineering plan and builder:
- Exact folder structure under `src/` (`components/`, `pages/`, `context/`, `data/`, `styles/`).
- Styling implementation: clean modular CSS + `src/styles/tokens.css` (custom properties for colors, type scale, spacing, z-index layers, breakpoints) so there is zero utility bloat and razor-sharp fidelity to the Ralph Lauren design system.
- Client-side state persistence (`localStorage` optional or in-memory React Context for Bag, Wishlist, and Filters) — in-memory React Context with optional `localStorage` sync is recommended so refreshing during review preserves items cleanly.
- Accessibility basics: semantic landmarks (`header`, `nav`, `main`, `footer`), `Escape` key closes drawers/modals, focus-visible outlines, `aria-expanded` / `aria-label` on icon-only controls.
