export type DepartmentSlug = 'men' | 'women' | 'kids-baby' | 'home' | 'gifts' | 'sale';

export type SizePreset = 'apparel' | 'shoes' | 'kids' | 'home' | 'one-size';

export type SortOption =
  | 'recommended'
  | 'new-arrivals'
  | 'best-sellers'
  | 'price-low'
  | 'price-high'
  | 'top-rated';

export interface SwatchSlot {
  id: string;
  label: string;
  hex: string;
}

export interface ProductSlot {
  id: string;
  slotNumber: number;
  title: string;
  collection: string;
  priceDisplay: '$ —';
  department: DepartmentSlug;
  departmentLabel: string;
  subcategory: string;
  subcategoryLabel: string;
  sizePreset: SizePreset;
  sizes: string[];
  swatches: SwatchSlot[];
  extraColorCount: number;
  badge?: 'NEW ARRIVAL' | 'TRENDING';
  materialCert?: string;
  styleTag: string;
  sortRank: {
    recommended: number;
    newest: number;
    bestSeller: number;
    priceOrder: number;
    rating: number;
  };
}

export interface EditorialSlotData {
  id: string;
  slotTag: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  theme: 'dark' | 'stone' | 'warm-navy';
  ctas: { label: string; to: string; action?: 'film' }[];
}

export interface FilterState {
  categories: string[];
  sizes: string[];
  colors: string[];
  collections: string[];
  styles: string[];
  certifications: string[];
}

export const EMPTY_FILTERS: FilterState = {
  categories: [],
  sizes: [],
  colors: [],
  collections: [],
  styles: [],
  certifications: [],
};

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'new-arrivals', label: 'New Arrivals' },
  { value: 'best-sellers', label: 'Best Sellers' },
  { value: 'price-low', label: 'Price Low To High' },
  { value: 'price-high', label: 'Price High To Low' },
  { value: 'top-rated', label: 'Top Rated' },
];

export const SIZE_PRESETS: Record<SizePreset, string[]> = {
  apparel: ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'],
  shoes: ['US 6', 'US 7', 'US 8', 'US 9', 'US 10', 'US 11'],
  kids: ['2T', '4T', '6', '8', '10', '12', '14'],
  home: ['Standard', 'Queen', 'King'],
  'one-size': ['One Size'],
};

const NEUTRAL_SWATCHES: SwatchSlot[] = [
  { id: 'ivory', label: 'Ivory Stone', hex: '#EDE8DF' },
  { id: 'navy', label: 'Midnight Navy', hex: '#041E3A' },
  { id: 'camel', label: 'Warm Camel', hex: '#B4946B' },
  { id: 'obsidian', label: 'Obsidian', hex: '#1F1F22' },
  { id: 'taupe', label: 'Atelier Taupe', hex: '#8F8476' },
  { id: 'forest', label: 'Heritage Green', hex: '#23382E' },
];

export interface DepartmentMeta {
  slug: DepartmentSlug;
  label: string;
  heading: string;
  description: string;
  subcategories: { slug: string; label: string; sizePreset: SizePreset }[];
}

export const DEPARTMENT_META: Record<DepartmentSlug, DepartmentMeta> = {
  women: {
    slug: 'women',
    label: 'Women',
    heading: "Women's All Clothing",
    description:
      'Maison Solène designs for women with an enduring sense of poise: timeless tailoring, sculptural knitwear, and refined silhouettes crafted for every season.',
    subcategories: [
      { slug: 'sweaters', label: 'Sweaters', sizePreset: 'apparel' },
      { slug: 'shirts-blouses', label: 'Shirts & Blouses', sizePreset: 'apparel' },
      { slug: 'dresses', label: 'Dresses', sizePreset: 'apparel' },
      { slug: 'jackets', label: 'Jackets', sizePreset: 'apparel' },
      { slug: 'blazers', label: 'Blazers', sizePreset: 'apparel' },
      { slug: 'pants', label: 'Pants', sizePreset: 'apparel' },
      { slug: 'bags', label: 'Bags', sizePreset: 'one-size' },
      { slug: 'shoes', label: 'Shoes', sizePreset: 'shoes' },
      { slug: 'accessories', label: 'Accessories', sizePreset: 'one-size' },
    ],
  },
  men: {
    slug: 'men',
    label: 'Men',
    heading: "Men's All Clothing",
    description:
      'Rooted in quiet luxury and heritage craftsmanship, Maison Solène menswear pairs architectural outerwear with soft natural fibers and impeccable drape.',
    subcategories: [
      { slug: 'sweaters', label: 'Sweaters', sizePreset: 'apparel' },
      { slug: 'shirts', label: 'Shirts', sizePreset: 'apparel' },
      { slug: 'coats-jackets', label: 'Coats & Jackets', sizePreset: 'apparel' },
      { slug: 'tailoring', label: 'Tailoring', sizePreset: 'apparel' },
      { slug: 'trousers', label: 'Trousers', sizePreset: 'apparel' },
      { slug: 'bags', label: 'Bags', sizePreset: 'one-size' },
      { slug: 'shoes', label: 'Shoes', sizePreset: 'shoes' },
      { slug: 'accessories', label: 'Accessories', sizePreset: 'one-size' },
    ],
  },
  'kids-baby': {
    slug: 'kids-baby',
    label: 'Kids & Baby',
    heading: 'Kids & Baby Collection',
    description:
      'Heirloom-inspired wardrobe essentials crafted in breathable natural fabrics for every milestone and family gathering.',
    subcategories: [
      { slug: 'boys', label: 'Boys', sizePreset: 'kids' },
      { slug: 'girls', label: 'Girls', sizePreset: 'kids' },
      { slug: 'baby', label: 'Baby', sizePreset: 'kids' },
      { slug: 'outerwear', label: 'Outerwear', sizePreset: 'kids' },
      { slug: 'knitwear', label: 'Knitwear', sizePreset: 'kids' },
      { slug: 'accessories', label: 'Accessories', sizePreset: 'one-size' },
    ],
  },
  home: {
    slug: 'home',
    label: 'Home',
    heading: 'Maison Solène Home',
    description:
      'Elevate living spaces with serene textiles, hand-finished tableware, and sculptural accents crafted in the Maison Solène palette.',
    subcategories: [
      { slug: 'bedding', label: 'Bedding', sizePreset: 'home' },
      { slug: 'throws-pillows', label: 'Throws & Pillows', sizePreset: 'home' },
      { slug: 'dining', label: 'Dining & Entertaining', sizePreset: 'one-size' },
      { slug: 'fragrance', label: 'Home Fragrance', sizePreset: 'one-size' },
      { slug: 'decor', label: 'Objects & Decor', sizePreset: 'one-size' },
    ],
  },
  gifts: {
    slug: 'gifts',
    label: 'Gifts',
    heading: 'The Signature Gift Guide',
    description:
      'Thoughtful luxury pieces presented in our signature deep navy gift boxes embossed with the champagne-gold Maison Solène monogram.',
    subcategories: [
      { slug: 'for-her', label: 'For Her', sizePreset: 'one-size' },
      { slug: 'for-him', label: 'For Him', sizePreset: 'one-size' },
      { slug: 'for-home', label: 'For Home', sizePreset: 'one-size' },
      { slug: 'leather-goods', label: 'Leather Goods', sizePreset: 'one-size' },
      { slug: 'gift-cards', label: 'Gift Cards', sizePreset: 'one-size' },
    ],
  },
  sale: {
    slug: 'sale',
    label: 'Sale',
    heading: 'Private Seasonal Edit',
    description:
      'Discover curated past-season silhouettes across Womenswear, Menswear, Home, and Accessories—ready for your catalog slots.',
    subcategories: [
      { slug: 'women-edit', label: "Women's Edit", sizePreset: 'apparel' },
      { slug: 'men-edit', label: "Men's Edit", sizePreset: 'apparel' },
      { slug: 'accessories-edit', label: 'Accessories', sizePreset: 'one-size' },
      { slug: 'home-edit', label: 'Home', sizePreset: 'home' },
    ],
  },
};

const COLLECTIONS = ['Maison Solène', 'Solène Atelier', 'Solène Collection', 'MS Essentials'];
const STYLE_TAGS = ['Classic Tailoring', 'Quiet Luxury', 'Evening', 'Weekend Resort'];
const CERTIFICATIONS = ['Responsible Wool', 'Organic Cotton', 'LWG Leather', 'Traceable Cashmere'];

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function buildDepartmentSlots(dept: DepartmentSlug, count: number): ProductSlot[] {
  const meta = DEPARTMENT_META[dept];
  const items: ProductSlot[] = [];

  for (let i = 0; i < count; i++) {
    const sub = meta.subcategories[i % meta.subcategories.length];
    const slotNum = i + 1;
    const swatchStart = i % NEUTRAL_SWATCHES.length;
    const swatches: SwatchSlot[] = [
      NEUTRAL_SWATCHES[swatchStart],
      NEUTRAL_SWATCHES[(swatchStart + 1) % NEUTRAL_SWATCHES.length],
      NEUTRAL_SWATCHES[(swatchStart + 2) % NEUTRAL_SWATCHES.length],
    ];

    items.push({
      id: `${dept}-slot-${pad2(slotNum)}`,
      slotNumber: slotNum,
      title: `Product Slot ${pad2(slotNum)}`,
      collection: COLLECTIONS[i % COLLECTIONS.length],
      priceDisplay: '$ —',
      department: dept,
      departmentLabel: meta.label,
      subcategory: sub.slug,
      subcategoryLabel: sub.label,
      sizePreset: sub.sizePreset,
      sizes: SIZE_PRESETS[sub.sizePreset],
      swatches,
      extraColorCount: (i % 3) + 1,
      badge: i % 5 === 0 ? 'NEW ARRIVAL' : i % 7 === 0 ? 'TRENDING' : undefined,
      materialCert: CERTIFICATIONS[i % CERTIFICATIONS.length],
      styleTag: STYLE_TAGS[i % STYLE_TAGS.length],
      sortRank: {
        recommended: slotNum,
        newest: (slotNum * 7) % count,
        bestSeller: (slotNum * 11) % count,
        priceOrder: ((count - slotNum) * 5 + (slotNum % 3)) % (count * 2),
        rating: (slotNum * 3) % count,
      },
    });
  }

  return items;
}

const SLOTS_BY_DEPT: Record<DepartmentSlug, ProductSlot[]> = {
  women: buildDepartmentSlots('women', 24),
  men: buildDepartmentSlots('men', 24),
  'kids-baby': buildDepartmentSlots('kids-baby', 18),
  home: buildDepartmentSlots('home', 16),
  gifts: buildDepartmentSlots('gifts', 18),
  sale: buildDepartmentSlots('sale', 18),
};

export const ALL_EMPTY_SLOTS: ProductSlot[] = Object.values(SLOTS_BY_DEPT).flat();

const SLOT_MAP = new Map<string, ProductSlot>(ALL_EMPTY_SLOTS.map((s) => [s.id, s]));

export function isDepartmentSlug(value: string | undefined): value is DepartmentSlug {
  return Boolean(value && value in DEPARTMENT_META);
}

export function getSlotsByDepartment(dept: DepartmentSlug, subcategory?: string): ProductSlot[] {
  const all = SLOTS_BY_DEPT[dept] ?? SLOTS_BY_DEPT.women;
  if (!subcategory || subcategory === 'all' || subcategory === 'clothing' || subcategory === 'whats-new') {
    return all;
  }
  const matched = all.filter((s) => s.subcategory === subcategory);
  return matched.length > 0 ? matched : all;
}

export function getSlotById(id: string | undefined): ProductSlot | undefined {
  if (!id) return undefined;
  return SLOT_MAP.get(id);
}

export function filterAndSortSlots(
  slots: ProductSlot[],
  filters: FilterState,
  sort: SortOption
): ProductSlot[] {
  const filtered = slots.filter((slot) => {
    if (filters.categories.length > 0 && !filters.categories.includes(slot.subcategory)) {
      return false;
    }
    if (filters.sizes.length > 0 && !filters.sizes.some((sz) => slot.sizes.includes(sz))) {
      return false;
    }
    if (
      filters.colors.length > 0 &&
      !filters.colors.some((c) => slot.swatches.some((sw) => sw.id === c))
    ) {
      return false;
    }
    if (filters.collections.length > 0 && !filters.collections.includes(slot.collection)) {
      return false;
    }
    if (filters.styles.length > 0 && !filters.styles.includes(slot.styleTag)) {
      return false;
    }
    if (
      filters.certifications.length > 0 &&
      (!slot.materialCert || !filters.certifications.includes(slot.materialCert))
    ) {
      return false;
    }
    return true;
  });

  const sorted = [...filtered];
  switch (sort) {
    case 'new-arrivals':
      sorted.sort((a, b) => a.sortRank.newest - b.sortRank.newest);
      break;
    case 'best-sellers':
      sorted.sort((a, b) => a.sortRank.bestSeller - b.sortRank.bestSeller);
      break;
    case 'price-low':
      sorted.sort((a, b) => a.sortRank.priceOrder - b.sortRank.priceOrder);
      break;
    case 'price-high':
      sorted.sort((a, b) => b.sortRank.priceOrder - a.sortRank.priceOrder);
      break;
    case 'top-rated':
      sorted.sort((a, b) => a.sortRank.rating - b.sortRank.rating);
      break;
    case 'recommended':
    default:
      sorted.sort((a, b) => a.sortRank.recommended - b.sortRank.recommended);
      break;
  }

  return sorted;
}

export const TRENDING_SEARCHES = ['Sweater', 'Trench Coat', 'Tailoring', 'Cashmere', 'Gift Box'];

const SEARCH_SUGGESTION_POOL = [
  'Sweater',
  'Cashmere Sweater',
  'Cable Knit Sweater',
  'Tailored Blazer',
  'Trench Coat',
  'Leather Handbag',
  'Silk Scarf',
  'Suede Loafer',
  'Signature Gift Box',
  'Evening Dress',
  'Linen Shirt',
  'Home Throw Blanket',
];

export function searchSlots(rawQuery: string): {
  suggestions: string[];
  relatedCategories: { label: string; to: string }[];
  slots: ProductSlot[];
} {
  const clean = rawQuery.trim().toLowerCase().replace(/[^a-z0-9\s-]/g, '');

  if (!clean) {
    return {
      suggestions: TRENDING_SEARCHES,
      relatedCategories: [
        { label: "Women's Sweaters", to: '/category/women/sweaters' },
        { label: "Men's Tailoring", to: '/category/men/tailoring' },
        { label: 'Signature Gifts', to: '/category/gifts' },
      ],
      slots: [...SLOTS_BY_DEPT.women.slice(0, 6), ...SLOTS_BY_DEPT.men.slice(0, 6)],
    };
  }

  const suggestions = SEARCH_SUGGESTION_POOL.filter((item) => item.toLowerCase().includes(clean));
  const finalSuggestions =
    suggestions.length > 0
      ? suggestions.slice(0, 6)
      : [`${rawQuery.trim()} in Women`, `${rawQuery.trim()} in Men`, `${rawQuery.trim()} in Gifts`];

  const matchedSlots = ALL_EMPTY_SLOTS.filter(
    (s) =>
      s.subcategoryLabel.toLowerCase().includes(clean) ||
      s.departmentLabel.toLowerCase().includes(clean) ||
      s.collection.toLowerCase().includes(clean) ||
      s.styleTag.toLowerCase().includes(clean)
  );

  const slots = matchedSlots.length > 0 ? matchedSlots.slice(0, 12) : SLOTS_BY_DEPT.women.slice(0, 12);

  return {
    suggestions: finalSuggestions,
    relatedCategories: [
      { label: `${rawQuery.trim()} in Women's Clothing`, to: '/category/women' },
      { label: `${rawQuery.trim()} in Men's Clothing`, to: '/category/men' },
      { label: `${rawQuery.trim()} in Maison Solène Gifts`, to: '/category/gifts' },
    ],
    slots,
  };
}

/* Homepage 7 Editorial Sections — faithful to Ralph Lauren cadence */
export const HOME_EDITORIAL = {
  hero: {
    id: 'home-hero-01',
    slotTag: 'EDITORIAL SLOT · HERO 01 (16:9 / FULL BLEED)',
    eyebrow: 'MAISON SOLÈNE',
    title: 'Signature Gifting',
    subtitle: 'Timeless silhouettes and heirloom craftsmanship presented in our signature navy box.',
    theme: 'dark',
    ctas: [{ label: 'SHOP NOW', to: '/category/gifts' }],
  } satisfies EditorialSlotData,

  splitOne: [
    {
      id: 'home-split-01',
      slotTag: 'EDITORIAL SLOT · 02A',
      eyebrow: 'MAISON SOLÈNE',
      title: 'Our Favorites',
      subtitle: 'Iconic outerwear, refined tailoring, and foundational pieces for the season.',
      theme: 'warm-navy',
      ctas: [{ label: 'SHOP NOW', to: '/category/women' }],
    },
    {
      id: 'home-split-02',
      slotTag: 'EDITORIAL SLOT · 02B',
      eyebrow: 'SOLÈNE ATELIER',
      title: 'The Knitwear Edit',
      subtitle: 'From sculptural cashmere sweaters to heirloom-weight wool layers.',
      theme: 'dark',
      ctas: [{ label: 'SHOP NOW', to: '/category/women/sweaters' }],
    },
  ] satisfies EditorialSlotData[],

  darkCarousel: [
    { id: 'home-strip-01', slotTag: 'SLOT 03A', eyebrow: 'MEN', title: 'Tailored Outerwear', to: '/category/men/coats-jackets' },
    { id: 'home-strip-02', slotTag: 'SLOT 03B', eyebrow: 'WOMEN', title: 'Cashmere Knitwear', to: '/category/women/sweaters' },
    { id: 'home-strip-03', slotTag: 'SLOT 03C', eyebrow: 'ACCESSORIES', title: 'Leather Goods', to: '/category/women/bags' },
    { id: 'home-strip-04', slotTag: 'SLOT 03D', eyebrow: 'KIDS & BABY', title: 'Heirloom Essentials', to: '/category/kids-baby' },
    { id: 'home-strip-05', slotTag: 'SLOT 03E', eyebrow: 'HOME', title: 'Table & Textiles', to: '/category/home' },
  ],

  splitTwo: [
    {
      id: 'home-split-03',
      slotTag: 'EDITORIAL SLOT · 04A',
      eyebrow: 'CURATED BY THE HOUSE',
      title: 'The Gift Guide',
      subtitle: 'Discover thoughtful gestures tailored for every name on your list.',
      theme: 'dark',
      ctas: [
        { label: 'EXPLORE NOW', to: '/category/gifts' },
        { label: 'GIFT FINDER', to: '/category/gifts/for-her' },
      ],
    },
    {
      id: 'home-split-04',
      slotTag: 'EDITORIAL SLOT · 04B',
      eyebrow: 'INSTANT & CLASSIC',
      title: 'Gift Cards',
      subtitle: 'Delivered digitally or enclosed in our embossed gold-foil presentation sleeve.',
      theme: 'stone',
      ctas: [{ label: 'SHOP NOW', to: '/category/gifts/gift-cards' }],
    },
  ] satisfies EditorialSlotData[],

  fullBanner: {
    id: 'home-banner-05',
    slotTag: 'EDITORIAL SLOT · 05 (FULL BLEED)',
    eyebrow: 'MAISON SOLÈNE HOME',
    title: 'Home Gifts',
    subtitle: 'Architectural ceramics, brushed brass accents, and fine woven linens for serene entertaining.',
    theme: 'warm-navy',
    ctas: [{ label: 'SHOP NOW', to: '/category/home' }],
  } satisfies EditorialSlotData,

  splitThree: [
    {
      id: 'home-split-05',
      slotTag: 'EDITORIAL SLOT · 06A',
      eyebrow: 'SIGNATURE MONOGRAM',
      title: 'The Atelier Edit',
      subtitle: 'Embossed brass hardware, hand-finished seams, and signature jacquard linings.',
      theme: 'stone',
      ctas: [
        { label: 'MEN', to: '/category/men' },
        { label: 'WOMEN', to: '/category/women' },
        { label: 'ACCESSORIES', to: '/category/women/accessories' },
        { label: 'HOME', to: '/category/home' },
      ],
    },
    {
      id: 'home-split-06',
      slotTag: 'EDITORIAL SLOT · 06B',
      eyebrow: 'CHAPTER II',
      title: 'The Solène Chronicles',
      subtitle: 'Step inside the Parisian atelier behind our winter craftsmanship campaign.',
      theme: 'dark',
      ctas: [{ label: 'WATCH THE FILM', to: '/discover', action: 'film' }],
    },
  ] satisfies EditorialSlotData[],

  worldCarousel: [
    {
      id: 'world-01',
      slotTag: 'WORLD SLOT 01',
      eyebrow: 'FOR HIM',
      title: 'Luxury Gifts',
      cta: 'SHOP MEN',
      to: '/category/men',
    },
    {
      id: 'world-02',
      slotTag: 'WORLD SLOT 02',
      eyebrow: 'FOR HER',
      title: 'Luxury Gifts',
      cta: 'SHOP WOMEN',
      to: '/category/women',
    },
    {
      id: 'world-03',
      slotTag: 'WORLD SLOT 03',
      eyebrow: 'MAISON SOLÈNE HOME',
      title: 'Seasonal Entertaining',
      cta: 'SHOP NOW',
      to: '/category/home',
    },
    {
      id: 'world-04',
      slotTag: 'WORLD SLOT 04',
      eyebrow: 'SOLÈNE HERITAGE',
      title: 'New Arrivals',
      cta: 'EXPLORE',
      to: '/category/men/tailoring',
    },
    {
      id: 'world-05',
      slotTag: 'WORLD SLOT 05',
      eyebrow: 'SOLÈNE ATELIER',
      title: 'Evening Collection',
      cta: 'SHOP COLLECTION',
      to: '/category/women/dresses',
    },
    {
      id: 'world-06',
      slotTag: 'WORLD SLOT 06',
      eyebrow: 'THE HOUSE',
      title: 'Craftsmanship & Logo',
      cta: 'DISCOVER',
      to: '/discover',
    },
  ],
};
