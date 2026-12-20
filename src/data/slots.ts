import { CATALOG_521_SEEDS } from './catalog521';

export type DepartmentSlug = 'men' | 'women' | 'kids-baby' | 'home' | 'gifts' | 'sale';

export type SizePreset = 'apparel' | 'shoes' | 'kids' | 'home' | 'one-size';

export type SortOption =
  | 'recommended'
  | 'new-arrivals'
  | 'best-sellers'
  | 'price-low'
  | 'price-high'
  | 'top-rated';

export type PriceRangeId = 'under-250' | '250-500' | '500-1000' | 'over-1000';

export interface SwatchSlot {
  id: string;
  label: string;
  hex: string;
  image?: string;
  imagePosition?: string;
}

export interface ProductGalleryFrame {
  src: string;
  label: string;
  position?: string;
  scale?: number;
}

export interface ProductReview {
  author: string;
  date: string;
  rating: number;
  title: string;
  body: string;
}

export interface ProductSlot {
  id: string;
  slotNumber: number;
  sku: string;
  title: string;
  collection: string;
  price: number;
  originalPrice?: number;
  priceDisplay: string;
  originalPriceDisplay?: string;
  department: DepartmentSlug;
  departmentLabel: string;
  subcategory: string;
  subcategoryLabel: string;
  sizePreset: SizePreset;
  sizes: string[];
  swatches: SwatchSlot[];
  extraColorCount: number;
  image: string;
  altImage: string;
  imagePosition?: string;
  altImagePosition?: string;
  gallery: ProductGalleryFrame[];
  description: string;
  details: string[];
  care: string;
  origin: string;
  badge?: 'NEW ARRIVAL' | 'TRENDING' | 'SEASONAL EDIT';
  materialCert?: string;
  styleTag: string;
  rating: number;
  reviewCount: number;
  reviews: ProductReview[];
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
  image: string;
  imagePosition?: string;
  ctas: { label: string; to: string; action?: 'film' | 'gift-quiz' }[];
}

export interface FilterState {
  categories: string[];
  sizes: string[];
  colors: string[];
  collections: string[];
  styles: string[];
  certifications: string[];
  priceRanges: PriceRangeId[];
}

export const EMPTY_FILTERS: FilterState = {
  categories: [],
  sizes: [],
  colors: [],
  collections: [],
  styles: [],
  certifications: [],
  priceRanges: [],
};

export const PRICE_RANGES: { id: PriceRangeId; label: string; min: number; max: number }[] = [
  { id: 'under-250', label: 'Under $250', min: 0, max: 249.99 },
  { id: '250-500', label: '$250 – $500', min: 250, max: 500 },
  { id: '500-1000', label: '$500 – $1,000', min: 500.01, max: 1000 },
  { id: 'over-1000', label: 'Over $1,000', min: 1000.01, max: Infinity },
];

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

export const USD_TO_VND_RATE = 26000;

export function formatPrice(amount: number, lang: 'en' | 'vi' = 'en'): string {
  if (lang === 'vi') {
    const vnd = Math.round(amount * USD_TO_VND_RATE);
    return `${new Intl.NumberFormat('vi-VN').format(vnd)} VNĐ`;
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatCompactCurrency(amount: number, lang: 'en' | 'vi' = 'en'): string {
  if (lang === 'vi') {
    const vnd = amount * USD_TO_VND_RATE;
    if (vnd >= 1_000_000_000) return `${(vnd / 1_000_000_000).toFixed(1)} tỷ`;
    if (vnd >= 1_000_000) return `${(vnd / 1_000_000).toFixed(1)} tr`;
    return `${Math.round(vnd / 1000)}k`;
  }
  return `$${(amount / 1000).toFixed(1)}k`;
}

const SWATCH_LIB: Record<string, SwatchSlot> = {
  ivory: { id: 'ivory', label: 'Cream Ivory', hex: '#EDE8DF' },
  navy: { id: 'navy', label: 'Midnight Navy', hex: '#041E3A' },
  camel: { id: 'camel', label: 'Warm Camel', hex: '#B4946B' },
  khaki: { id: 'khaki', label: 'Heritage Khaki', hex: '#C2B197' },
  olive: { id: 'olive', label: 'Stone Olive', hex: '#555A44' },
  taupe: { id: 'taupe', label: 'Atelier Taupe', hex: '#9D8E7E' },
  cognac: { id: 'cognac', label: 'Saddle Cognac', hex: '#8B4F2B' },
  burgundy: { id: 'burgundy', label: 'Bordeaux', hex: '#4B1F27' },
  obsidian: { id: 'obsidian', label: 'Obsidian', hex: '#1F1F22' },
};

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
      'Maison Solène designs for women with an enduring sense of poise: sculptural cashmere knitwear, architectural gabardine trench coats, and quiet-luxury tailoring finished with our signature brushed brass and embroidered MS monogram.',
    subcategories: [
      { slug: 'polo-shirts', label: 'Polo Shirts', sizePreset: 'apparel' },
      { slug: 'sweaters', label: 'Sweaters', sizePreset: 'apparel' },
      { slug: 'shirts-blouses', label: 'Shirts & Blouses', sizePreset: 'apparel' },
      { slug: 'dresses', label: 'Dresses', sizePreset: 'apparel' },
      { slug: 'jackets', label: 'Coats & Jackets', sizePreset: 'apparel' },
      { slug: 'blazers', label: 'Blazers', sizePreset: 'apparel' },
      { slug: 'sweatshirts', label: 'Sweatshirts', sizePreset: 'apparel' },
      { slug: 'pants', label: 'Pants & Jeans', sizePreset: 'apparel' },
      { slug: 'skirts', label: 'Skirts', sizePreset: 'apparel' },
      { slug: 'bags', label: 'Bags', sizePreset: 'one-size' },
      { slug: 'shoes', label: 'Shoes', sizePreset: 'shoes' },
      { slug: 'accessories', label: 'Accessories', sizePreset: 'one-size' },
      { slug: 'fragrance', label: 'Fragrance', sizePreset: 'one-size' },
    ],
  },
  men: {
    slug: 'men',
    label: 'Men',
    heading: "Men's All Clothing",
    description:
      'Rooted in quiet luxury and Parisian tailoring, Maison Solène menswear unites Italian wool-cashmere overcoats, estate-rib pullovers, and supple calfskin accessories finished with antique brushed brass MS hardware.',
    subcategories: [
      { slug: 'polo-shirts', label: 'Polo Shirts', sizePreset: 'apparel' },
      { slug: 'sweaters', label: 'Sweaters', sizePreset: 'apparel' },
      { slug: 'coats-jackets', label: 'Coats & Jackets', sizePreset: 'apparel' },
      { slug: 'shirts', label: 'Shirts', sizePreset: 'apparel' },
      { slug: 'sweatshirts', label: 'Hoodies & Sweatshirts', sizePreset: 'apparel' },
      { slug: 'tailoring', label: 'Suits & Blazers', sizePreset: 'apparel' },
      { slug: 'pants', label: 'Pants & Jeans', sizePreset: 'apparel' },
      { slug: 'shoes', label: 'Shoes', sizePreset: 'shoes' },
      { slug: 'accessories', label: 'Accessories', sizePreset: 'one-size' },
      { slug: 'watches', label: 'Watches', sizePreset: 'one-size' },
      { slug: 'fragrance', label: 'Fragrance', sizePreset: 'one-size' },
    ],
  },
  'kids-baby': {
    slug: 'kids-baby',
    label: 'Kids & Baby',
    heading: 'Kids & Baby Collection',
    description:
      'Heirloom-inspired wardrobe essentials crafted in combed cotton and soft cashmere, adorned with delicate champagne-gold MS embroidery and brushed brass buttons.',
    subcategories: [
      { slug: 'boys', label: 'Boys', sizePreset: 'kids' },
      { slug: 'girls', label: 'Girls', sizePreset: 'kids' },
      { slug: 'polo-shirts', label: 'Polo Shirts', sizePreset: 'kids' },
      { slug: 'knitwear', label: 'Knitwear', sizePreset: 'kids' },
      { slug: 'outerwear', label: 'Outerwear', sizePreset: 'kids' },
      { slug: 'baby', label: 'Baby Gifts', sizePreset: 'one-size' },
      { slug: 'accessories', label: 'Accessories', sizePreset: 'one-size' },
    ],
  },
  home: {
    slug: 'home',
    label: 'Home',
    heading: 'Maison Solène Home',
    description:
      'Elevate living spaces with herringbone cashmere throws, monogrammed Belgian linen cushions, and champagne silk jacquard accents woven in the Maison Solène palette.',
    subcategories: [
      { slug: 'throws-pillows', label: 'Throws & Pillows', sizePreset: 'home' },
      { slug: 'bedding', label: 'Bedding', sizePreset: 'home' },
      { slug: 'bath', label: 'Towels & Robes', sizePreset: 'apparel' },
      { slug: 'dining', label: 'Dining & Entertaining', sizePreset: 'one-size' },
      { slug: 'decor', label: 'Objects & Gifting', sizePreset: 'one-size' },
      { slug: 'lighting', label: 'Lighting', sizePreset: 'one-size' },
      { slug: 'rugs', label: 'Rugs', sizePreset: 'home' },
      { slug: 'fragrance', label: 'Home Fragrance', sizePreset: 'one-size' },
    ],
  },
  gifts: {
    slug: 'gifts',
    label: 'Gifts',
    heading: 'The Signature Gift Guide',
    description:
      'Thoughtful luxury pieces presented in our signature deep navy gift boxes foil-stamped with the champagne-gold Maison Solène monogram and navy grosgrain ribbon.',
    subcategories: [
      { slug: 'for-her', label: 'For Her', sizePreset: 'one-size' },
      { slug: 'for-him', label: 'For Him', sizePreset: 'one-size' },
      { slug: 'kids-gifts', label: 'Kids & Baby Gifts', sizePreset: 'kids' },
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
      'Curated seasonal privileges across Maison Solène Womenswear, Menswear, Kids & Baby, Home, and signature leather accessories.',
    subcategories: [
      { slug: 'women-edit', label: "Women's Edit", sizePreset: 'apparel' },
      { slug: 'men-edit', label: "Men's Edit", sizePreset: 'apparel' },
      { slug: 'kids-edit', label: 'Kids & Baby', sizePreset: 'kids' },
      { slug: 'accessories-edit', label: 'Accessories', sizePreset: 'one-size' },
      { slug: 'home-edit', label: 'Home', sizePreset: 'home' },
    ],
  },
};

export interface SeedProduct {
  id: string;
  slotNumber: number;
  title: string;
  collection: string;
  price: number;
  originalPrice?: number;
  department: DepartmentSlug;
  subcategory: string;
  sizePreset: SizePreset;
  swatchKeys: string[];
  swatchVariants?: { key: string; image: string; imagePosition?: string }[];
  extraColorCount: number;
  image: string;
  altImage: string;
  imagePosition?: string;
  altImagePosition?: string;
  gallery: ProductGalleryFrame[];
  description: string;
  details: string[];
  care: string;
  origin: string;
  badge?: 'NEW ARRIVAL' | 'TRENDING' | 'SEASONAL EDIT';
  materialCert: string;
  styleTag: string;
  rating: number;
  reviews: ProductReview[];
}

function hydrateProduct(seed: SeedProduct, index: number): ProductSlot {
  const deptMeta = DEPARTMENT_META[seed.department];
  const subObj = deptMeta.subcategories.find((s) => s.slug === seed.subcategory);
  return {
    id: seed.id,
    slotNumber: seed.slotNumber,
    sku: `MS-${seed.department.slice(0, 3).toUpperCase()}-${String(1001 + index)}`,
    title: seed.title,
    collection: seed.collection,
    price: seed.price,
    originalPrice: seed.originalPrice,
    priceDisplay: formatPrice(seed.price),
    originalPriceDisplay: seed.originalPrice ? formatPrice(seed.originalPrice) : undefined,
    department: seed.department,
    departmentLabel: deptMeta.label,
    subcategory: seed.subcategory,
    subcategoryLabel: subObj?.label ?? seed.subcategory,
    sizePreset: seed.sizePreset,
    sizes: SIZE_PRESETS[seed.sizePreset],
    swatches: seed.swatchVariants
      ? seed.swatchVariants.map((v) => {
          const base = SWATCH_LIB[v.key] ?? SWATCH_LIB.ivory;
          return { ...base, image: v.image, imagePosition: v.imagePosition };
        })
      : seed.swatchKeys.map((k) => {
          const base = SWATCH_LIB[k] ?? SWATCH_LIB.ivory;
          return { ...base, image: seed.image, imagePosition: seed.imagePosition };
        }),
    extraColorCount: seed.extraColorCount,
    image: seed.image,
    altImage: seed.altImage,
    imagePosition: seed.imagePosition ?? 'center 18%',
    altImagePosition: seed.altImagePosition ?? 'center center',
    gallery: seed.gallery,
    description: seed.description,
    details: seed.details,
    care: seed.care,
    origin: seed.origin,
    badge: seed.badge,
    materialCert: seed.materialCert,
    styleTag: seed.styleTag,
    rating: seed.rating,
    reviewCount: seed.reviews.length + 14 + (index % 23),
    reviews: seed.reviews,
    sortRank: {
      recommended: seed.slotNumber,
      newest: (index * 7) % 100,
      bestSeller: (index * 11) % 100,
      priceOrder: seed.price,
      rating: 100 - Math.round(seed.rating * 10),
    },
  };
}

export const ALL_EMPTY_SLOTS: ProductSlot[] = CATALOG_521_SEEDS.map((seed, idx) =>
  hydrateProduct(seed, idx)
);

const SLOTS_BY_DEPT: Record<DepartmentSlug, ProductSlot[]> = {
  women: ALL_EMPTY_SLOTS.filter((p) => p.department === 'women'),
  men: ALL_EMPTY_SLOTS.filter((p) => p.department === 'men'),
  'kids-baby': ALL_EMPTY_SLOTS.filter((p) => p.department === 'kids-baby'),
  home: ALL_EMPTY_SLOTS.filter((p) => p.department === 'home'),
  gifts: ALL_EMPTY_SLOTS.filter((p) => p.department === 'gifts'),
  sale: ALL_EMPTY_SLOTS.filter((p) => p.department === 'sale'),
};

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
    if (filters.priceRanges.length > 0) {
      const matchesPrice = filters.priceRanges.some((rangeId) => {
        const range = PRICE_RANGES.find((r) => r.id === rangeId);
        return range ? slot.price >= range.min && slot.price <= range.max : true;
      });
      if (!matchesPrice) return false;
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
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'top-rated':
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    case 'recommended':
    default:
      sorted.sort((a, b) => a.sortRank.recommended - b.sortRank.recommended);
      break;
  }

  return sorted;
}

export const TRENDING_SEARCHES = ['Sweater', 'Polo', 'Hoodies', 'Trench Coat', 'Watches'];

const SEARCH_SUGGESTION_POOL = [
  'Polo Shirt',
  'Custom Slim Fit Stretch Mesh Polo Shirt',
  'Cable-Knit Wool-Cashmere V-Neck Sweater',
  'Heritage Double-Breasted Gabardine Trench Coat',
  'Estate-Rib Cashmere Quarter-Zip Pullover',
  'Double-Breasted Italian Wool-Cashmere Overcoat',
  'Belted Pleated Silk-Wool Midi Dress',
  'Solène Turn-Lock Grained Calfskin Handbag',
  'Jacquard MS Monogram Silk Twill Scarf',
  'Sand Suede MS-Bar Penny Loafer',
  'Herringbone Cashmere Monogram Throw Blanket',
  'Atelier Automatic Dress Watch — 39 mm',
  'Solène Pour Homme Eau de Parfum',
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
        { label: "Men's Polo Shirts", to: '/category/men/polo-shirts' },
        { label: 'Signature Gifts', to: '/category/gifts' },
      ],
      slots: [...SLOTS_BY_DEPT.women.slice(0, 4), ...SLOTS_BY_DEPT.men.slice(0, 4)],
    };
  }

  const suggestions = SEARCH_SUGGESTION_POOL.filter((item) => item.toLowerCase().includes(clean));
  const finalSuggestions =
    suggestions.length > 0
      ? suggestions.slice(0, 6)
      : [`${rawQuery.trim()} in Women`, `${rawQuery.trim()} in Men`, `${rawQuery.trim()} in Gifts`];

  const matchedSlots = ALL_EMPTY_SLOTS.filter(
    (s) =>
      s.title.toLowerCase().includes(clean) ||
      s.description.toLowerCase().includes(clean) ||
      s.subcategoryLabel.toLowerCase().includes(clean) ||
      s.departmentLabel.toLowerCase().includes(clean) ||
      s.collection.toLowerCase().includes(clean) ||
      s.styleTag.toLowerCase().includes(clean)
  );

  const slots = matchedSlots.length > 0 ? matchedSlots.slice(0, 24) : SLOTS_BY_DEPT.women.slice(0, 8);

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

/* Homepage 7 Editorial Sections — 100% Real Human Editorial & Atelier Still-Life (Zero AI Human Models) */
export const HOME_EDITORIAL = {
  hero: {
    id: 'home-hero-01',
    slotTag: 'MAISON SOLÈNE HOLIDAY 2026',
    eyebrow: 'MAISON SOLÈNE',
    title: 'Signature Gifting',
    subtitle: 'Timeless cashmere and heirloom craftsmanship presented in our signature navy box.',
    theme: 'dark',
    image: '/images/products/hero-signature-gifting.jpg',
    imagePosition: 'center center',
    ctas: [{ label: 'SHOP NOW', to: '/category/gifts' }],
  } satisfies EditorialSlotData,

  splitOne: [
    {
      id: 'home-split-01',
      slotTag: 'OUR FAVORITES',
      eyebrow: 'MAISON SOLÈNE',
      title: 'Our Favorites',
      subtitle: 'Iconic camel coats, cable-knit cashmere, and foundational winter tailoring.',
      theme: 'warm-navy',
      image: '/images/catalog/men-overcoat-14805265.jpg',
      imagePosition: 'center 18%',
      ctas: [{ label: 'SHOP NOW', to: '/category/women' }],
    },
    {
      id: 'home-split-02',
      slotTag: 'CABLE SHOP',
      eyebrow: 'MAISON SOLÈNE',
      title: 'Cable Shop',
      subtitle: 'From iconic sweaters to elevated throw blankets and winter accessories, there is a cable-knit style for everyone.',
      theme: 'dark',
      image: '/images/catalog/women-knit-8856114.jpg',
      imagePosition: 'center 18%',
      ctas: [{ label: 'SHOP NOW', to: '/category/women/sweaters' }],
    },
  ] satisfies EditorialSlotData[],

  darkCarousel: [
    {
      id: 'home-strip-01',
      slotTag: 'MEN',
      eyebrow: 'MEN · $298.00',
      title: 'Estate-Rib Quarter-Zip',
      image: '/images/catalog/men-knitwear-36510855.jpg',
      to: '/product/men-slot-01',
    },
    {
      id: 'home-strip-02',
      slotTag: 'WOMEN',
      eyebrow: 'WOMEN · $895.00',
      title: 'Heritage Gabardine Trench',
      image: '/images/catalog/women-coats-4456728.jpg',
      to: '/product/women-slot-02',
    },
    {
      id: 'home-strip-03',
      slotTag: 'ACCESSORIES',
      eyebrow: 'LEATHER · $1,150.00',
      title: 'Solène Turn-Lock Handbag',
      image: '/images/brand/accessory-handbag-clasp.jpg',
      to: '/product/women-slot-06',
    },
    {
      id: 'home-strip-04',
      slotTag: 'KIDS & BABY',
      eyebrow: 'KIDS · $125.00',
      title: 'Heirloom Cable Cardigan',
      image: '/images/catalog/kids-girls-7671085.jpg',
      to: '/product/kids-baby-slot-01',
    },
    {
      id: 'home-strip-05',
      slotTag: 'HOME',
      eyebrow: 'HOME · $495.00',
      title: 'Cashmere Monogram Throw',
      image: '/images/catalog/home-throws-3965534.jpg',
      to: '/product/home-slot-01',
    },
  ],

  splitTwo: [
    {
      id: 'home-split-03',
      slotTag: 'THE GIFT GUIDE',
      eyebrow: 'CURATED BY THE HOUSE',
      title: 'The Gift Guide',
      subtitle: 'Discover thoughtful silk, cashmere, and leather pieces tailored for every name on your list.',
      theme: 'dark',
      image: '/images/brand/accessory-scarf-giftbox.jpg',
      imagePosition: 'center center',
      ctas: [
        { label: 'EXPLORE NOW', to: '/category/gifts' },
        { label: 'GIFT QUIZ', to: '/category/gifts', action: 'gift-quiz' },
      ],
    },
    {
      id: 'home-split-04',
      slotTag: 'GIFT CARDS',
      eyebrow: 'SIGNATURE PRESENTATION',
      title: 'Gift Cards',
      subtitle: 'Give the luxury of choice with a digital e-gift card or our signature foil-stamped navy presentation box.',
      theme: 'dark',
      image: '/images/products/hero-signature-gifting.jpg',
      imagePosition: 'center center',
      ctas: [{ label: 'SHOP NOW', to: '/category/gifts/gift-cards' }],
    },
  ] satisfies EditorialSlotData[],

  fullBanner: {
    id: 'home-banner-05',
    slotTag: 'MAISON SOLÈNE HOME',
    eyebrow: 'MAISON SOLÈNE HOME',
    title: 'Home Gifts',
    subtitle: 'Herringbone Scottish cashmere throws and monogrammed Belgian linen cushions for serene living.',
    theme: 'warm-navy',
    image: '/images/catalog/home-throws-5603255.jpg',
    imagePosition: 'center center',
    ctas: [{ label: 'SHOP NOW', to: '/category/home' }],
  } satisfies EditorialSlotData,

  splitThree: [
    {
      id: 'home-split-05',
      slotTag: 'POLO & CREST SHOP',
      eyebrow: 'MAISON SOLÈNE POLO',
      title: 'Polo & Crest Shop',
      subtitle: 'Timeless gifts featuring Maison Solène Polo classics, engraved brass hardware, and our signature MS crest.',
      theme: 'dark',
      image: '/images/catalog/men-polo-38010898.jpg',
      imagePosition: 'center 20%',
      ctas: [
        { label: 'MEN', to: '/category/men/polo-shirts' },
        { label: 'WOMEN', to: '/category/women/polo-shirts' },
        { label: 'BOYS', to: '/category/kids-baby/boys' },
        { label: 'GIRLS', to: '/category/kids-baby/girls' },
      ],
    },
    {
      id: 'home-split-06',
      slotTag: 'THE SOLÈNE CHRONICLES',
      eyebrow: 'CHAPTER II',
      title: 'The Solène Chronicles',
      subtitle: 'Step inside the atelier behind our woven silk labels and Italian herringbone tailoring.',
      theme: 'dark',
      image: '/images/brand/apparel-blazer-label.jpg',
      imagePosition: 'center center',
      ctas: [{ label: 'WATCH THE FILM', to: '/discover', action: 'film' }],
    },
  ] satisfies EditorialSlotData[],

  worldCarousel: [
    {
      id: 'world-01',
      slotTag: 'FOR HIM',
      eyebrow: 'FOR HIM',
      title: 'Luxury Outerwear',
      image: '/images/catalog/men-overcoat-24838994.jpg',
      cta: 'SHOP MEN',
      to: '/category/men',
    },
    {
      id: 'world-02',
      slotTag: 'FOR HER',
      eyebrow: 'FOR HER',
      title: 'Evening Tailoring',
      image: '/images/catalog/women-dresses-40823236.jpg',
      cta: 'SHOP WOMEN',
      to: '/category/women',
    },
    {
      id: 'world-03',
      slotTag: 'ACCESSORIES',
      eyebrow: 'FOOTWEAR & EYEWEAR',
      title: 'Resort Signatures',
      image: '/images/brand/accessory-eyewear-loafer.jpg',
      cta: 'SHOP NOW',
      to: '/category/women/shoes',
    },
    {
      id: 'world-04',
      slotTag: 'OUTERWEAR',
      eyebrow: 'SOLÈNE HERITAGE',
      title: 'Architectural Coats',
      image: '/images/catalog/women-coats-14330778.jpg',
      cta: 'EXPLORE',
      to: '/category/women/jackets',
    },
    {
      id: 'world-05',
      slotTag: 'HOME',
      eyebrow: 'MAISON SOLÈNE HOME',
      title: 'Serene Interiors',
      image: '/images/catalog/home-bedding-27553254.jpg',
      cta: 'SHOP HOME',
      to: '/category/home',
    },
    {
      id: 'world-06',
      slotTag: 'THE HOUSE',
      eyebrow: 'THE HOUSE',
      title: 'Craftsmanship & Logo',
      image: '/images/brand/accessory-handbag-clasp.jpg',
      cta: 'DISCOVER',
      to: '/discover',
    },
  ],
};
