import { EXTENDED_CATALOG } from './extendedCatalog';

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
}

export interface ProductGalleryFrame {
  src: string;
  label: string;
  position?: string;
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
  needsDedicatedPhoto?: boolean;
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

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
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
  needsDedicatedPhoto?: boolean;
}

const DEFAULT_REVIEWS: ProductReview[] = [
  {
    author: 'Claire D.',
    date: 'November 2026',
    rating: 5,
    title: 'Impeccable drape and understated monogram',
    body: 'The champagne-gold MS detail feels refined rather than loud, and the weight of the fabric rivals heritage Parisian houses.',
  },
  {
    author: 'Marcus H.',
    date: 'October 2026',
    rating: 5,
    title: 'Arrived in the navy signature box',
    body: 'True to size with exquisite finishing along the seams and brushed brass hardware. Worth every dollar.',
  },
];

function hydrateProduct(seed: SeedProduct, index: number): ProductSlot {
  const deptMeta = DEPARTMENT_META[seed.department];
  const subObj = deptMeta.subcategories.find((s) => s.slug === seed.subcategory);
  return {
    id: seed.id,
    slotNumber: seed.slotNumber,
    sku: `MS-${seed.department.slice(0, 3).toUpperCase()}-${String(1040 + index * 17)}`,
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
    swatches: seed.swatchKeys.map((k) => SWATCH_LIB[k] ?? SWATCH_LIB.ivory),
    extraColorCount: seed.extraColorCount,
    image: seed.image,
    altImage: seed.altImage,
    imagePosition: seed.imagePosition ?? 'center top',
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
    reviewCount: seed.reviews.length + 14 + (index % 19),
    reviews: seed.reviews,
    needsDedicatedPhoto: seed.needsDedicatedPhoto,
    sortRank: {
      recommended: seed.slotNumber,
      newest: (index * 5) % 48,
      bestSeller: (index * 7) % 48,
      priceOrder: seed.price,
      rating: 100 - Math.round(seed.rating * 10),
    },
  };
}

const RAW_CATALOG: SeedProduct[] = [
  /* ===================== WOMEN (12) ===================== */
  {
    id: 'women-slot-01',
    slotNumber: 1,
    title: 'Cable-Knit Wool-Cashmere V-Neck Sweater',
    collection: 'Maison Solène',
    price: 228,
    department: 'women',
    subcategory: 'sweaters',
    sizePreset: 'apparel',
    swatchKeys: ['ivory', 'navy', 'camel'],
    extraColorCount: 2,
    image: '/images/products/women-cashmere-sweater.jpg',
    altImage: '/images/brand/apparel-knit-embroidery.jpg',
    gallery: [
      { src: '/images/products/women-cashmere-sweater.jpg', label: 'Front Studio Look', position: 'center top' },
      { src: '/images/brand/apparel-knit-embroidery.jpg', label: 'Champagne-Gold MS Chest Embroidery', position: 'center center' },
      { src: '/images/products/editorial-couple-knitwear.jpg', label: 'Editorial Styling', position: '25% 25%' },
      { src: '/images/brand/accessory-scarf-giftbox.jpg', label: 'Signature Gift Presentation', position: 'center center' },
    ],
    description: 'Knit from an ultrasoft Italian wool-cashmere blend in sculptural fisherman cables and finished with our champagne-gold embroidered MS crest.',
    details: [
      'Slim tailored fit; intended to hit at the hip.',
      '80% Responsible Wool, 20% Traceable Cashmere.',
      'Rib-knit V-neckline, cuffs, and hem.',
      'Signature champagne-gold embroidered MS monogram at left chest.',
    ],
    care: 'Hand wash cold or dry clean.',
    origin: 'Crafted in Italy',
    badge: 'TRENDING',
    materialCert: 'Responsible Wool',
    styleTag: 'Quiet Luxury',
    rating: 4.9,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'women-slot-02',
    slotNumber: 2,
    title: 'Heritage Double-Breasted Gabardine Trench Coat',
    collection: 'Solène Atelier',
    price: 895,
    department: 'women',
    subcategory: 'jackets',
    sizePreset: 'apparel',
    swatchKeys: ['khaki', 'navy', 'obsidian'],
    extraColorCount: 1,
    image: '/images/products/women-trench-coat.jpg',
    altImage: '/images/brand/apparel-buttons-buckle.jpg',
    gallery: [
      { src: '/images/products/women-trench-coat.jpg', label: 'Front Belted Silhouette', position: 'center top' },
      { src: '/images/brand/apparel-buttons-buckle.jpg', label: 'Engraved Antique Brass MS Buttons & Buckle', position: 'center center' },
      { src: '/images/brand/apparel-blazer-label.jpg', label: 'Interior Woven Label & Jacquard Lining', position: 'center center' },
      { src: '/images/brand/accessory-handbag-clasp.jpg', label: 'Paired Leather Hardware', position: 'center center' },
    ],
    description: 'Cut from water-repellent organic cotton gabardine with storm flaps and custom antique brushed brass MS engraved buttons and waist buckle.',
    details: [
      'Classic double-breasted trench silhouette with storm gun flap.',
      '100% Organic Cotton Gabardine; tone-on-tone MS jacquard lining.',
      'Custom antique brushed brass buttons and belt buckle engraved with MS.',
      'Belted cuffs and two angled welt pockets.',
    ],
    care: 'Specialist dry clean only.',
    origin: 'Crafted in Italy',
    badge: 'NEW ARRIVAL',
    materialCert: 'Organic Cotton',
    styleTag: 'Classic Tailoring',
    rating: 5.0,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'women-slot-03',
    slotNumber: 3,
    title: 'Belted Pleated Silk-Wool Midi Dress',
    collection: 'Solène Collection',
    price: 598,
    department: 'women',
    subcategory: 'dresses',
    sizePreset: 'apparel',
    swatchKeys: ['navy', 'obsidian', 'burgundy'],
    extraColorCount: 1,
    image: '/images/products/women-navy-dress.jpg',
    altImage: '/images/brand/apparel-buttons-buckle.jpg',
    gallery: [
      { src: '/images/products/women-navy-dress.jpg', label: 'Full Tailored Silhouette', position: 'center top' },
      { src: '/images/brand/apparel-blazer-label.jpg', label: 'Atelier Silk Lining & Neck Label', position: 'center center' },
      { src: '/images/brand/accessory-handbag-clasp.jpg', label: 'Evening Pairing', position: 'center center' },
      { src: '/images/brand/accessory-scarf-giftbox.jpg', label: 'Presentation Box', position: 'center center' },
    ],
    description: 'Architectural knife pleats meet fluid virgin wool-silk crepe, cinched with a slim calfskin belt and sculpted brushed-gold MS clasp.',
    details: [
      'Fitted bodice with full knife-pleated midi skirt.',
      '72% Virgin Wool, 28% Mulberry Silk.',
      'Removable navy calfskin belt with sculpted antique brass MS clasp.',
      'Concealed center-back zip closure.',
    ],
    care: 'Dry clean only.',
    origin: 'Crafted in France',
    badge: 'NEW ARRIVAL',
    materialCert: 'Responsible Wool',
    styleTag: 'Evening',
    rating: 4.9,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'women-slot-04',
    slotNumber: 4,
    title: 'Diamond-Quilted Equestrian Vest',
    collection: 'Maison Solène',
    price: 348,
    department: 'women',
    subcategory: 'jackets',
    sizePreset: 'apparel',
    swatchKeys: ['olive', 'navy', 'camel'],
    extraColorCount: 2,
    image: '/images/products/women-quilted-vest.jpg',
    altImage: '/images/brand/apparel-buttons-buckle.jpg',
    gallery: [
      { src: '/images/products/women-quilted-vest.jpg', label: 'Layered Studio Look', position: 'center top' },
      { src: '/images/brand/apparel-buttons-buckle.jpg', label: 'Brushed Brass Hardware Detail', position: 'center center' },
      { src: '/images/brand/apparel-knit-embroidery.jpg', label: 'Layered Cashmere Embroidery', position: 'center center' },
      { src: '/images/brand/accessory-eyewear-loafer.jpg', label: 'Weekend Footwear Pairing', position: 'center center' },
    ],
    description: 'Lightweight diamond-quilted countryside gilet trimmed in brushed brass MS snap fasteners and subtle champagne-gold chest embroidery.',
    details: [
      'Slightly contoured equestrian silhouette ideal over fine knitwear.',
      'Water-resistant matte shell with recycled down-alternative fill.',
      'Antique brushed brass MS snap placket and concealed zip.',
      'Embroidered MS monogram crest at left chest.',
    ],
    care: 'Machine wash cold gentle cycle.',
    origin: 'Imported',
    badge: 'TRENDING',
    materialCert: 'Organic Cotton',
    styleTag: 'Weekend Resort',
    rating: 4.8,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'women-slot-05',
    slotNumber: 5,
    title: 'Oatmeal Herringbone Wool Tailored Blazer',
    collection: 'Solène Atelier',
    price: 695,
    department: 'women',
    subcategory: 'blazers',
    sizePreset: 'apparel',
    swatchKeys: ['taupe', 'camel', 'navy'],
    extraColorCount: 1,
    image: '/images/brand/apparel-blazer-label.jpg',
    altImage: '/images/products/women-trench-coat.jpg',
    imagePosition: 'center center',
    gallery: [
      { src: '/images/brand/apparel-blazer-label.jpg', label: 'Woven Neck Label & MS Jacquard Lining', position: 'center center' },
      { src: '/images/brand/apparel-buttons-buckle.jpg', label: 'Engraved Brass Hardware', position: 'center center' },
      { src: '/images/products/editorial-couple-knitwear.jpg', label: 'Atelier Layering', position: '25% 25%' },
      { src: '/images/brand/accessory-scarf-giftbox.jpg', label: 'Silk & Packaging', position: 'center center' },
    ],
    description: 'Tailored from flecked Italian herringbone wool and lined entirely in custom champagne silk jacquard woven with tone-on-tone MS monograms.',
    details: [
      'Structured notched lapel with subtle waist suppression.',
      '100% Virgin Wool exterior; 100% MS jacquard silk-cupro lining.',
      'Woven ivory MAISON SOLÈNE interior atelier label.',
      'Four-button working cuffs with brushed brass MS buttons.',
    ],
    care: 'Dry clean only.',
    origin: 'Crafted in Italy',
    materialCert: 'Responsible Wool',
    styleTag: 'Classic Tailoring',
    rating: 5.0,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'women-slot-06',
    slotNumber: 6,
    title: 'Solène Turn-Lock Grained Calfskin Handbag',
    collection: 'Solène Collection',
    price: 1150,
    department: 'women',
    subcategory: 'bags',
    sizePreset: 'one-size',
    swatchKeys: ['taupe', 'cognac', 'obsidian'],
    extraColorCount: 2,
    image: '/images/brand/accessory-handbag-clasp.jpg',
    altImage: '/images/brand/accessory-leather-goods.jpg',
    imagePosition: 'center center',
    gallery: [
      { src: '/images/brand/accessory-handbag-clasp.jpg', label: 'Engraved Antique Brass MS Turn-Lock Clasp', position: 'center center' },
      { src: '/images/brand/accessory-leather-goods.jpg', label: 'Matching Small Leather Goods', position: 'center center' },
      { src: '/images/brand/accessory-scarf-giftbox.jpg', label: 'Signature Navy Dust Box', position: 'center center' },
      { src: '/images/products/women-trench-coat.jpg', label: 'Styled with Trench Coat', position: 'center top' },
    ],
    description: 'Hand-stitched from full-grain French taupe calfskin featuring our signature circular antique brushed brass MS turn-lock clasp and gold-foil stamp.',
    details: [
      'Supple full-grain LWG-certified calfskin with contrast saddle stitching.',
      'Circular antique brushed brass turn-lock hardware engraved with MS.',
      'Subtle gold-foil MAISON SOLÈNE embossing beneath the flap.',
      'Includes detachable crossbody strap and signature dust bag.',
    ],
    care: 'Wipe with soft dry cloth; store in provided dust bag.',
    origin: 'Crafted in Italy',
    badge: 'NEW ARRIVAL',
    materialCert: 'LWG Leather',
    styleTag: 'Quiet Luxury',
    rating: 5.0,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'women-slot-07',
    slotNumber: 7,
    title: 'Atelier Pure Cashmere Crewneck Sweater',
    collection: 'Solène Atelier',
    price: 398,
    department: 'women',
    subcategory: 'sweaters',
    sizePreset: 'apparel',
    swatchKeys: ['ivory', 'camel', 'navy'],
    extraColorCount: 3,
    image: '/images/brand/apparel-knit-embroidery.jpg',
    altImage: '/images/products/women-cashmere-sweater.jpg',
    imagePosition: 'center center',
    gallery: [
      { src: '/images/brand/apparel-knit-embroidery.jpg', label: 'Champagne-Gold MS Monogram Crest', position: 'center center' },
      { src: '/images/products/women-cashmere-sweater.jpg', label: 'Studio Knitwear Silhouette', position: 'center top' },
      { src: '/images/products/editorial-couple-knitwear.jpg', label: 'Chalet Editorial Look', position: '25% 25%' },
      { src: '/images/brand/accessory-scarf-giftbox.jpg', label: 'Signature Box', position: 'center center' },
    ],
    description: 'Two-ply Scottish-spun pure cashmere jersey crewneck showcasing our iconic champagne-gold MS monogram embroidered directly over the chest.',
    details: [
      'Relaxed classic crewneck fit.',
      '100% Traceable Two-Ply Grade-A Cashmere.',
      'Fine rib-knit collar, cuffs, and waist.',
      'High-density champagne-gold MS embroidery at left chest.',
    ],
    care: 'Hand wash cold with cashmere shampoo.',
    origin: 'Crafted in Scotland',
    materialCert: 'Traceable Cashmere',
    styleTag: 'Quiet Luxury',
    rating: 4.9,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'women-slot-08',
    slotNumber: 8,
    title: 'Sand Suede MS-Bar Penny Loafer',
    collection: 'Maison Solène',
    price: 495,
    department: 'women',
    subcategory: 'shoes',
    sizePreset: 'shoes',
    swatchKeys: ['khaki', 'cognac', 'obsidian'],
    extraColorCount: 1,
    image: '/images/brand/accessory-eyewear-loafer.jpg',
    altImage: '/images/brand/accessory-handbag-clasp.jpg',
    imagePosition: '85% 58%',
    gallery: [
      { src: '/images/brand/accessory-eyewear-loafer.jpg', label: 'Antique Brass MS Bar Ornament', position: '85% 58%' },
      { src: '/images/brand/accessory-eyewear-loafer.jpg', label: 'Full Accessories Editorial', position: 'center center' },
      { src: '/images/brand/accessory-leather-goods.jpg', label: 'Coordinating Leather Trim', position: 'center center' },
      { src: '/images/brand/accessory-scarf-giftbox.jpg', label: 'Boutique Packaging', position: 'center center' },
    ],
    description: 'Hand-sewn Italian sand suede moccasin loafer finished with a brushed antique brass MS bar ornament across the saddle strap.',
    details: [
      'Velvety water-treated Italian calf suede upper.',
      'Hand-stitched apron toe with leather-lined cushioned footbed.',
      'Custom antique brushed brass bar engraved with MS monogram.',
      'Blake-stitched leather sole with rubber heel insert.',
    ],
    care: 'Brush gently with a suede brush.',
    origin: 'Crafted in Italy',
    materialCert: 'LWG Leather',
    styleTag: 'Classic Tailoring',
    rating: 4.9,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'women-slot-09',
    slotNumber: 9,
    title: 'Jacquard MS Monogram Silk Twill Scarf',
    collection: 'Maison Solène',
    price: 245,
    department: 'women',
    subcategory: 'accessories',
    sizePreset: 'one-size',
    swatchKeys: ['ivory', 'navy', 'camel'],
    extraColorCount: 2,
    image: '/images/brand/accessory-scarf-giftbox.jpg',
    altImage: '/images/products/hero-signature-gifting.jpg',
    imagePosition: '18% 50%',
    gallery: [
      { src: '/images/brand/accessory-scarf-giftbox.jpg', label: 'Tone-on-Tone MS Jacquard Silk Twill', position: '18% 50%' },
      { src: '/images/brand/accessory-scarf-giftbox.jpg', label: 'Presented with Signature Navy Gift Box', position: 'center center' },
      { src: '/images/products/women-trench-coat.jpg', label: 'Styled with Outerwear', position: 'center top' },
      { src: '/images/products/hero-signature-gifting.jpg', label: 'Gifting Suite', position: 'center center' },
    ],
    description: 'Luminous champagne-ivory mulberry silk twill woven in Como with a repeating tone-on-tone MS monogram jacquard border and hand-rolled edges.',
    details: [
      '90 cm × 90 cm classic carré silhouette.',
      '100% Italian Mulberry Silk Twill.',
      'Hand-rolled and hand-stitched hem.',
      'Arrives folded in our signature deep navy gold-foil gift box.',
    ],
    care: 'Dry clean only.',
    origin: 'Crafted in Como, Italy',
    badge: 'TRENDING',
    materialCert: 'Traceable Cashmere',
    styleTag: 'Quiet Luxury',
    rating: 5.0,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'women-slot-10',
    slotNumber: 10,
    title: 'Tortoiseshell Acetate MS Temple Sunglasses',
    collection: 'Solène Collection',
    price: 320,
    department: 'women',
    subcategory: 'accessories',
    sizePreset: 'one-size',
    swatchKeys: ['cognac', 'obsidian'],
    extraColorCount: 1,
    image: '/images/brand/accessory-eyewear-loafer.jpg',
    altImage: '/images/brand/accessory-handbag-clasp.jpg',
    imagePosition: '18% 46%',
    gallery: [
      { src: '/images/brand/accessory-eyewear-loafer.jpg', label: 'Brushed Gold MS Temple Plaque', position: '18% 46%' },
      { src: '/images/brand/accessory-eyewear-loafer.jpg', label: 'Paired with Sand Suede Loafer', position: 'center center' },
      { src: '/images/brand/accessory-scarf-giftbox.jpg', label: 'Signature Case & Gift Box', position: 'center center' },
      { src: '/images/products/women-trench-coat.jpg', label: 'Resort Styling', position: 'center top' },
    ],
    description: 'Sculpted dark Havana tortoiseshell Mazzucchelli acetate frames accented by an inlaid antique brushed brass MS plaque at each temple.',
    details: [
      'Hand-polished Italian bio-acetate frame.',
      '100% UVA/UVB protective warm brown gradient lenses.',
      'Inlaid brushed gold MS monogram temple plaques.',
      'Includes embossed leather case and microfiber cloth.',
    ],
    care: 'Clean with provided microfiber cloth.',
    origin: 'Crafted in Italy',
    materialCert: 'LWG Leather',
    styleTag: 'Weekend Resort',
    rating: 4.8,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'women-slot-11',
    slotNumber: 11,
    title: 'Cognac Calfskin MS Engraved Belt',
    collection: 'Maison Solène',
    price: 265,
    department: 'women',
    subcategory: 'accessories',
    sizePreset: 'one-size',
    swatchKeys: ['cognac', 'obsidian', 'taupe'],
    extraColorCount: 1,
    image: '/images/brand/accessory-leather-goods.jpg',
    altImage: '/images/brand/apparel-buttons-buckle.jpg',
    imagePosition: '28% 36%',
    gallery: [
      { src: '/images/brand/accessory-leather-goods.jpg', label: 'Antique Brass MS Plate Buckle', position: '28% 36%' },
      { src: '/images/brand/accessory-leather-goods.jpg', label: 'Paired with Grained Cardholder', position: 'center center' },
      { src: '/images/products/women-cashmere-sweater.jpg', label: 'Waist Styling', position: 'center bottom' },
      { src: '/images/brand/accessory-scarf-giftbox.jpg', label: 'Gift Packaging', position: 'center center' },
    ],
    description: 'Vegetable-tanned Italian cognac calfskin belt paired with a solid brushed antique brass plaque buckle deeply engraved with the MS monogram.',
    details: [
      '32 mm width fits tailored trousers, denim, and trench coats.',
      '100% Vegetable-Tanned Full-Grain Calfskin.',
      'Solid antique brushed brass buckle with engraved MS crest.',
      'Hand-painted burnished edges with tonal topstitching.',
    ],
    care: 'Condition occasionally with neutral leather balm.',
    origin: 'Crafted in Italy',
    materialCert: 'LWG Leather',
    styleTag: 'Classic Tailoring',
    rating: 4.9,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'women-slot-12',
    slotNumber: 12,
    title: 'Double-Faced Camel Cashmere Chalet Coat',
    collection: 'Solène Atelier',
    price: 1490,
    department: 'women',
    subcategory: 'jackets',
    sizePreset: 'apparel',
    swatchKeys: ['camel', 'ivory', 'navy'],
    extraColorCount: 1,
    image: '/images/products/editorial-couple-knitwear.jpg',
    altImage: '/images/brand/apparel-blazer-label.jpg',
    imagePosition: '26% 24%',
    gallery: [
      { src: '/images/products/editorial-couple-knitwear.jpg', label: 'Winter Chalet Campaign', position: '26% 24%' },
      { src: '/images/brand/apparel-blazer-label.jpg', label: 'Woven MAISON SOLÈNE Label', position: 'center center' },
      { src: '/images/products/women-cashmere-sweater.jpg', label: 'Under-Layer Knitwear', position: 'center top' },
      { src: '/images/brand/accessory-handbag-clasp.jpg', label: 'Tonal Handbag Pairing', position: 'center center' },
    ],
    description: 'Unlined hand-finished double-faced wool-cashmere wrap coat in warm camel, tailored for effortless drape over chunky cable knits.',
    details: [
      'Relaxed wrap-front overcoat with generous notched lapel.',
      '90% Virgin Wool, 10% Pure Cashmere double-faced cloth.',
      'Hand-felled seams throughout for featherlight warmth.',
      'Signature woven MAISON SOLÈNE label at interior collar.',
    ],
    care: 'Dry clean only.',
    origin: 'Crafted in Italy',
    badge: 'NEW ARRIVAL',
    materialCert: 'Traceable Cashmere',
    styleTag: 'Quiet Luxury',
    rating: 5.0,
    reviews: DEFAULT_REVIEWS,
  },

  {
    id: 'women-slot-13',
    slotNumber: 13,
    title: 'Skinny Fit Stretch Cotton Mesh Polo Shirt',
    collection: 'Maison Solène Polo',
    price: 110,
    department: 'women',
    subcategory: 'polo-shirts',
    sizePreset: 'apparel',
    swatchKeys: ['ivory', 'navy', 'camel'],
    extraColorCount: 4,
    image: '/images/brand/apparel-knit-embroidery.jpg',
    altImage: '/images/products/women-cashmere-sweater.jpg',
    imagePosition: 'center center',
    gallery: [
      { src: '/images/brand/apparel-knit-embroidery.jpg', label: 'Signature Champagne-Gold MS Chest Crest', position: 'center center' },
      { src: '/images/products/women-cashmere-sweater.jpg', label: 'Knitwear Styling', position: 'center top' },
    ],
    description: 'An icon of the Maison Solène Polo line—breathable stretch cotton piqué tailored with a five-button placket and embroidered MS crest.',
    details: [
      'Skinny fit; ribbed polo collar and armbands.',
      '97% Organic Cotton, 3% Elastane breathable piqué mesh.',
      'Signature champagne-gold embroidered MS monogram at left chest.',
    ],
    care: 'Machine wash cold.',
    origin: 'Imported',
    badge: 'TRENDING',
    materialCert: 'Organic Cotton',
    styleTag: 'Classic Tailoring',
    rating: 4.9,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'women-slot-14',
    slotNumber: 14,
    title: 'Cashmere-Blend Long-Sleeve Knit Polo',
    collection: 'Maison Solène Polo',
    price: 268,
    department: 'women',
    subcategory: 'polo-shirts',
    sizePreset: 'apparel',
    swatchKeys: ['ivory', 'navy', 'taupe'],
    extraColorCount: 2,
    image: '/images/products/women-cashmere-sweater.jpg',
    altImage: '/images/brand/apparel-knit-embroidery.jpg',
    gallery: [
      { src: '/images/products/women-cashmere-sweater.jpg', label: 'Fine-Gauge Cashmere Polo', position: 'center top' },
      { src: '/images/brand/apparel-knit-embroidery.jpg', label: 'Embroidered MS Crest', position: 'center center' },
    ],
    description: 'Elevated long-sleeve polo sweater spun from wool-cashmere with mother-of-pearl buttons and our signature gold MS monogram.',
    details: ['80% Wool, 20% Traceable Cashmere.', 'Ribbed spread polo collar.', 'Embroidered MS crest at left chest.'],
    care: 'Hand wash cold.',
    origin: 'Crafted in Italy',
    badge: 'NEW ARRIVAL',
    materialCert: 'Responsible Wool',
    styleTag: 'Quiet Luxury',
    rating: 4.9,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'women-slot-15',
    slotNumber: 15,
    title: 'Solène Eau de Parfum Spray',
    collection: 'Maison Solène',
    price: 165,
    department: 'women',
    subcategory: 'fragrance',
    sizePreset: 'one-size',
    swatchKeys: ['navy', 'ivory'],
    extraColorCount: 0,
    image: '/images/brand/accessory-scarf-giftbox.jpg',
    altImage: '/images/products/hero-signature-gifting.jpg',
    imagePosition: '76% 45%',
    gallery: [
      { src: '/images/brand/accessory-scarf-giftbox.jpg', label: 'Signature Navy Foil-Stamped Presentation', position: '76% 45%' },
    ],
    description: 'Luminous notes of white iris, bergamot, warm amber, and cedarwood housed in our signature deep navy and champagne-gold packaging.',
    details: ['100 ml / 3.4 fl. oz. Eau de Parfum.', 'Crafted in Grasse, France.', 'Presented in foil-stamped navy gift box.'],
    care: 'Store away from direct sunlight.',
    origin: 'Crafted in France',
    materialCert: 'Organic Cotton',
    styleTag: 'Evening',
    rating: 5.0,
    reviews: DEFAULT_REVIEWS,
  },

  /* ===================== MEN (9) ===================== */
  {
    id: 'men-slot-01',
    slotNumber: 1,
    title: 'Estate-Rib Cashmere Quarter-Zip Pullover',
    collection: 'Maison Solène',
    price: 298,
    department: 'men',
    subcategory: 'sweaters',
    sizePreset: 'apparel',
    swatchKeys: ['navy', 'ivory', 'camel'],
    extraColorCount: 3,
    image: '/images/products/men-quarterzip-pullover.jpg',
    altImage: '/images/brand/apparel-knit-embroidery.jpg',
    gallery: [
      { src: '/images/products/men-quarterzip-pullover.jpg', label: 'Front Studio Portrait', position: 'center top' },
      { src: '/images/brand/apparel-knit-embroidery.jpg', label: 'Champagne-Gold MS Embroidery Detail', position: 'center center' },
      { src: '/images/brand/accessory-leather-goods.jpg', label: 'Leather Accessories Pairing', position: 'center center' },
      { src: '/images/products/hero-signature-gifting.jpg', label: 'Gifting Presentation', position: 'center center' },
    ],
    description: 'Plush midnight-navy estate-rib wool-cashmere quarter-zip pullover finished with an antique brass zipper pull and champagne-gold MS chest crest.',
    details: [
      'Classic tailored fit designed to layer effortlessly over Oxford shirts.',
      '85% Extra-Fine Merino Wool, 15% Traceable Cashmere.',
      'Custom antique brushed brass quarter-zip hardware.',
      'Champagne-gold embroidered MS monogram at left chest.',
    ],
    care: 'Hand wash cold or dry clean.',
    origin: 'Crafted in Italy',
    badge: 'TRENDING',
    materialCert: 'Responsible Wool',
    styleTag: 'Quiet Luxury',
    rating: 4.9,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'men-slot-02',
    slotNumber: 2,
    title: 'Double-Breasted Italian Wool-Cashmere Overcoat',
    collection: 'Solène Atelier',
    price: 1695,
    department: 'men',
    subcategory: 'coats-jackets',
    sizePreset: 'apparel',
    swatchKeys: ['navy', 'obsidian', 'camel'],
    extraColorCount: 1,
    image: '/images/products/men-wool-overcoat.jpg',
    altImage: '/images/brand/apparel-buttons-buckle.jpg',
    gallery: [
      { src: '/images/products/men-wool-overcoat.jpg', label: 'Structured Peak-Lapel Front', position: 'center top' },
      { src: '/images/brand/apparel-buttons-buckle.jpg', label: 'Engraved Antique Brass MS Buttons', position: 'center center' },
      { src: '/images/brand/apparel-blazer-label.jpg', label: 'MS Jacquard Lining & Atelier Label', position: 'center center' },
      { src: '/images/brand/accessory-leather-goods.jpg', label: 'Coordinating Leather Goods', position: 'center center' },
    ],
    description: 'Architectural six-button midnight-navy Italian wool-cashmere overcoat accented with our custom antique brushed brass MS engraved crest buttons.',
    details: [
      'Tailored structured shoulder with bold peak lapels.',
      '90% Virgin Italian Wool, 10% Pure Cashmere.',
      'Six custom antique brushed brass buttons engraved with MS.',
      'Full tone-on-tone MS monogram silk-jacquard lining.',
    ],
    care: 'Specialist dry clean only.',
    origin: 'Crafted in Italy',
    badge: 'NEW ARRIVAL',
    materialCert: 'Responsible Wool',
    styleTag: 'Classic Tailoring',
    rating: 5.0,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'men-slot-03',
    slotNumber: 3,
    title: 'Bordeaux Melton Wool Atelier Topcoat',
    collection: 'Solène Collection',
    price: 1450,
    department: 'men',
    subcategory: 'coats-jackets',
    sizePreset: 'apparel',
    swatchKeys: ['burgundy', 'navy', 'obsidian'],
    extraColorCount: 1,
    image: '/images/products/editorial-couple-knitwear.jpg',
    altImage: '/images/brand/apparel-blazer-label.jpg',
    imagePosition: '76% 18%',
    gallery: [
      { src: '/images/products/editorial-couple-knitwear.jpg', label: 'Winter Campaign Look', position: '76% 18%' },
      { src: '/images/brand/apparel-blazer-label.jpg', label: 'Atelier Neck Label & Lining', position: 'center center' },
      { src: '/images/products/men-wool-overcoat.jpg', label: 'Tailoring Fit Reference', position: 'center top' },
      { src: '/images/brand/accessory-scarf-giftbox.jpg', label: 'Signature Packaging', position: 'center center' },
    ],
    description: 'Rich bordeaux heavy-melton double-breasted topcoat tailored for alpine evenings and city winter dressing.',
    details: [
      'Double-breasted silhouette with sharp notched lapels.',
      '100% Italian Melton Virgin Wool.',
      'Custom horn-and-brass MS buttons.',
      'Two interior breast pockets and full jacquard lining.',
    ],
    care: 'Dry clean only.',
    origin: 'Crafted in Italy',
    materialCert: 'Responsible Wool',
    styleTag: 'Evening',
    rating: 4.9,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'men-slot-04',
    slotNumber: 4,
    title: 'Oatmeal Herringbone Tailored Suit Jacket',
    collection: 'Solène Atelier',
    price: 895,
    department: 'men',
    subcategory: 'tailoring',
    sizePreset: 'apparel',
    swatchKeys: ['taupe', 'navy', 'camel'],
    extraColorCount: 2,
    image: '/images/brand/apparel-blazer-label.jpg',
    altImage: '/images/products/men-wool-overcoat.jpg',
    imagePosition: 'center center',
    gallery: [
      { src: '/images/brand/apparel-blazer-label.jpg', label: 'Woven Neck Label & MS Jacquard Lining', position: 'center center' },
      { src: '/images/products/men-wool-overcoat.jpg', label: 'Tailoring Silhouette', position: 'center top' },
      { src: '/images/brand/apparel-buttons-buckle.jpg', label: 'Brushed Brass Hardware', position: 'center center' },
      { src: '/images/brand/accessory-leather-goods.jpg', label: 'Cognac Leather Pairing', position: 'center center' },
    ],
    description: 'Half-canvas Italian herringbone tweed sport coat finished inside with a woven ivory MAISON SOLÈNE label and champagne MS jacquard lining.',
    details: [
      'Soft natural shoulder with half-canvas chest construction.',
      '100% Italian Herringbone Wool.',
      'Tone-on-tone MS monogram jacquard lining.',
      'Double rear vent and working surgeon cuffs.',
    ],
    care: 'Dry clean only.',
    origin: 'Crafted in Italy',
    materialCert: 'Responsible Wool',
    styleTag: 'Classic Tailoring',
    rating: 5.0,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'men-slot-05',
    slotNumber: 5,
    title: 'Cognac Calfskin MS Plaque Belt',
    collection: 'Maison Solène',
    price: 265,
    department: 'men',
    subcategory: 'accessories',
    sizePreset: 'one-size',
    swatchKeys: ['cognac', 'obsidian'],
    extraColorCount: 1,
    image: '/images/brand/accessory-leather-goods.jpg',
    altImage: '/images/brand/apparel-buttons-buckle.jpg',
    imagePosition: '28% 36%',
    gallery: [
      { src: '/images/brand/accessory-leather-goods.jpg', label: 'Brushed Brass MS Buckle', position: '28% 36%' },
      { src: '/images/brand/accessory-leather-goods.jpg', label: 'Full Leather Duo', position: 'center center' },
      { src: '/images/brand/accessory-scarf-giftbox.jpg', label: 'Gift Box Presentation', position: 'center center' },
    ],
    description: 'Smooth saddle-cognac full-grain calfskin dress belt with a sculpted antique brushed brass buckle deeply engraved with the MS monogram.',
    details: [
      '35 mm classic menswear width.',
      '100% Vegetable-Tanned Italian Calfskin.',
      'Solid antique brushed brass plaque buckle.',
      'Presented in a navy flannel pouch and gift box.',
    ],
    care: 'Wipe with soft dry cloth.',
    origin: 'Crafted in Italy',
    materialCert: 'LWG Leather',
    styleTag: 'Classic Tailoring',
    rating: 4.9,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'men-slot-06',
    slotNumber: 6,
    title: 'Grained Calfskin MS Foil Cardholder',
    collection: 'Maison Solène',
    price: 185,
    department: 'men',
    subcategory: 'accessories',
    sizePreset: 'one-size',
    swatchKeys: ['cognac', 'obsidian', 'navy'],
    extraColorCount: 2,
    image: '/images/brand/accessory-leather-goods.jpg',
    altImage: '/images/brand/accessory-scarf-giftbox.jpg',
    imagePosition: '72% 72%',
    gallery: [
      { src: '/images/brand/accessory-leather-goods.jpg', label: 'Gold-Foil MS Monogram Detail', position: '72% 72%' },
      { src: '/images/brand/accessory-leather-goods.jpg', label: 'Paired with Cognac Belt', position: 'center center' },
      { src: '/images/brand/accessory-scarf-giftbox.jpg', label: 'Signature Gift Box', position: 'center center' },
    ],
    description: 'Slim five-slot grained cognac calfskin cardholder finished with saddle stitching and a crisp champagne-gold foil MS emblem.',
    details: [
      'Four exterior card slots plus center bill slip pocket.',
      '100% LWG-Certified Grained Calfskin.',
      'Champagne-gold foil-stamped MS monogram.',
      'Ultra-slim profile for tailored jacket pockets.',
    ],
    care: 'Avoid moisture; buff with soft dry cloth.',
    origin: 'Crafted in Italy',
    badge: 'TRENDING',
    materialCert: 'LWG Leather',
    styleTag: 'Quiet Luxury',
    rating: 4.9,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'men-slot-07',
    slotNumber: 7,
    title: 'Sand Suede MS-Bar Driving Loafer',
    collection: 'Solène Collection',
    price: 525,
    department: 'men',
    subcategory: 'shoes',
    sizePreset: 'shoes',
    swatchKeys: ['khaki', 'cognac', 'navy'],
    extraColorCount: 1,
    image: '/images/brand/accessory-eyewear-loafer.jpg',
    altImage: '/images/brand/accessory-leather-goods.jpg',
    imagePosition: '85% 58%',
    gallery: [
      { src: '/images/brand/accessory-eyewear-loafer.jpg', label: 'Brushed Brass MS Bar Detail', position: '85% 58%' },
      { src: '/images/brand/accessory-eyewear-loafer.jpg', label: 'Accessories Editorial', position: 'center center' },
      { src: '/images/brand/accessory-scarf-giftbox.jpg', label: 'Dust Bags & Box', position: 'center center' },
    ],
    description: 'Unlined Italian sand suede penny loafer crafted with a hand-sewn apron and custom brushed antique brass MS bar ornament.',
    details: [
      'Soft unlined Italian calf suede for glove-like comfort.',
      'Custom antique brushed brass MS ornament.',
      'Leather lining with padded heel cup.',
      'Flexible stitched leather outsole.',
    ],
    care: 'Protect with suede spray; brush lightly.',
    origin: 'Crafted in Italy',
    materialCert: 'LWG Leather',
    styleTag: 'Weekend Resort',
    rating: 4.8,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'men-slot-08',
    slotNumber: 8,
    title: 'Tortoiseshell Acetate Heritage Sunglasses',
    collection: 'Maison Solène',
    price: 320,
    department: 'men',
    subcategory: 'accessories',
    sizePreset: 'one-size',
    swatchKeys: ['cognac', 'obsidian'],
    extraColorCount: 1,
    image: '/images/brand/accessory-eyewear-loafer.jpg',
    altImage: '/images/brand/accessory-scarf-giftbox.jpg',
    imagePosition: '18% 46%',
    gallery: [
      { src: '/images/brand/accessory-eyewear-loafer.jpg', label: 'Brushed Gold MS Temple Plaque', position: '18% 46%' },
      { src: '/images/brand/accessory-eyewear-loafer.jpg', label: 'Styled Duo', position: 'center center' },
    ],
    description: 'Bold architectural tortoiseshell acetate sunglasses featuring five-barrel hinges and inlaid brushed gold MS temple plaques.',
    details: [
      'Handcrafted Italian dark Havana acetate.',
      'Polarized 100% UV-protective bronze lenses.',
      'Brushed brass MS temple hardware.',
      'Includes monogrammed leather case.',
    ],
    care: 'Wipe with included lens cloth.',
    origin: 'Crafted in Italy',
    materialCert: 'LWG Leather',
    styleTag: 'Weekend Resort',
    rating: 4.9,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'men-slot-09',
    slotNumber: 9,
    title: 'Cable-Knit Cashmere Beanie & Scarf Gift Set',
    collection: 'Maison Solène',
    price: 345,
    department: 'men',
    subcategory: 'sweaters',
    sizePreset: 'one-size',
    swatchKeys: ['camel', 'navy', 'ivory'],
    extraColorCount: 2,
    image: '/images/products/hero-signature-gifting.jpg',
    altImage: '/images/brand/accessory-scarf-giftbox.jpg',
    imagePosition: '49% 52%',
    gallery: [
      { src: '/images/products/hero-signature-gifting.jpg', label: 'Gift Box Presentation', position: 'center center' },
      { src: '/images/brand/apparel-knit-embroidery.jpg', label: 'Embroidered MS Monogram', position: 'center center' },
      { src: '/images/brand/accessory-scarf-giftbox.jpg', label: 'Signature Navy Box', position: 'center center' },
    ],
    description: 'Warm camel cable-knit pure cashmere beanie and matching fringed scarf embroidered with gold MS crests inside our navy gift box.',
    details: [
      'Two-piece cold-weather gift set in 100% traceable cashmere.',
      'Signature champagne-gold MS embroidery on both pieces.',
      'Arrives tissue-wrapped in a deep navy gold-foil Maison Solène box.',
    ],
    care: 'Dry clean or hand wash cold.',
    origin: 'Crafted in Scotland',
    badge: 'NEW ARRIVAL',
    materialCert: 'Traceable Cashmere',
    styleTag: 'Quiet Luxury',
    rating: 5.0,
    reviews: DEFAULT_REVIEWS,
  },

  {
    id: 'men-slot-10',
    slotNumber: 10,
    title: 'Custom Slim Fit Mesh Polo Shirt',
    collection: 'Maison Solène Polo',
    price: 115,
    department: 'men',
    subcategory: 'polo-shirts',
    sizePreset: 'apparel',
    swatchKeys: ['navy', 'ivory', 'olive'],
    extraColorCount: 5,
    image: '/images/products/men-quarterzip-pullover.jpg',
    altImage: '/images/brand/apparel-knit-embroidery.jpg',
    gallery: [
      { src: '/images/products/men-quarterzip-pullover.jpg', label: 'Maison Solène Polo Midnight Navy', position: 'center top' },
      { src: '/images/brand/apparel-knit-embroidery.jpg', label: 'Champagne-Gold MS Chest Embroidery', position: 'center center' },
    ],
    description: 'Our iconic breathable cotton mesh Polo Shirt cut in a tailored Custom Slim Fit and finished with the signature embroidered MS crest.',
    details: [
      'Custom Slim Fit: trim through the chest and waist.',
      '100% Breathable Organic Cotton Piqué Mesh.',
      'Two-button placket with genuine mother-of-pearl buttons.',
      'Champagne-gold embroidered MS monogram at left chest.',
    ],
    care: 'Machine wash cold.',
    origin: 'Imported',
    badge: 'TRENDING',
    materialCert: 'Organic Cotton',
    styleTag: 'Classic Tailoring',
    rating: 4.9,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'men-slot-11',
    slotNumber: 11,
    title: 'Classic Fit Soft Cotton Polo Shirt',
    collection: 'Maison Solène Polo',
    price: 110,
    department: 'men',
    subcategory: 'polo-shirts',
    sizePreset: 'apparel',
    swatchKeys: ['ivory', 'navy', 'burgundy'],
    extraColorCount: 4,
    image: '/images/brand/apparel-knit-embroidery.jpg',
    altImage: '/images/products/men-quarterzip-pullover.jpg',
    imagePosition: 'center center',
    gallery: [
      { src: '/images/brand/apparel-knit-embroidery.jpg', label: 'Embroidered MS Monogram Crest', position: 'center center' },
      { src: '/images/products/men-quarterzip-pullover.jpg', label: 'Styled Fit', position: 'center top' },
    ],
    description: 'Ultra-soft combed cotton interlock Polo Shirt offering an easy Classic Fit with ribbed collar and gold MS chest embroidery.',
    details: ['Classic Fit with tennis tail hem.', '100% Combed Interlock Cotton.', 'Embroidered MS crest at left chest.'],
    care: 'Machine wash cold.',
    origin: 'Imported',
    materialCert: 'Organic Cotton',
    styleTag: 'Weekend Resort',
    rating: 4.8,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'men-slot-12',
    slotNumber: 12,
    title: 'Solène Pour Homme Eau de Parfum',
    collection: 'Maison Solène',
    price: 155,
    department: 'men',
    subcategory: 'fragrance',
    sizePreset: 'one-size',
    swatchKeys: ['navy', 'obsidian'],
    extraColorCount: 0,
    image: '/images/products/hero-signature-gifting.jpg',
    altImage: '/images/brand/accessory-scarf-giftbox.jpg',
    imagePosition: 'center center',
    gallery: [
      { src: '/images/products/hero-signature-gifting.jpg', label: 'Signature Navy Gifting Suite', position: 'center center' },
    ],
    description: 'Crisp cypress, Italian bergamot, smoked vetiver, and aged leather presented in our signature deep navy Maison Solène box.',
    details: ['100 ml / 3.4 fl. oz. Eau de Parfum.', 'Crafted in France.', 'Signature navy gift packaging.'],
    care: 'Store cool and dry.',
    origin: 'Crafted in France',
    materialCert: 'Organic Cotton',
    styleTag: 'Evening',
    rating: 4.9,
    reviews: DEFAULT_REVIEWS,
  },

  /* ===================== KIDS & BABY (6) ===================== */
  {
    id: 'kids-baby-slot-01',
    slotNumber: 1,
    title: 'Heirloom Cable-Knit Cotton Cardigan',
    collection: 'Maison Solène',
    price: 125,
    department: 'kids-baby',
    subcategory: 'knitwear',
    sizePreset: 'kids',
    swatchKeys: ['ivory', 'navy', 'camel'],
    extraColorCount: 2,
    image: '/images/products/kids-knit-cardigan.jpg',
    altImage: '/images/brand/apparel-knit-embroidery.jpg',
    gallery: [
      { src: '/images/products/kids-knit-cardigan.jpg', label: 'Flat-Lay Studio View', position: 'center center' },
      { src: '/images/brand/apparel-knit-embroidery.jpg', label: 'Gold MS Chest Embroidery', position: 'center center' },
      { src: '/images/brand/apparel-buttons-buckle.jpg', label: 'Engraved Brass Buttons', position: 'center center' },
    ],
    description: 'Combed organic cotton cable-knit cardigan finished with miniature antique brushed brass MS buttons and champagne-gold chest embroidery.',
    details: [
      '100% Organic Combed Cotton—breathable and gentle on skin.',
      'Miniature antique brass buttons engraved with MS.',
      'Champagne-gold embroidered MS crest on left chest.',
    ],
    care: 'Machine wash cold gentle cycle; lay flat to dry.',
    origin: 'Imported',
    badge: 'NEW ARRIVAL',
    materialCert: 'Organic Cotton',
    styleTag: 'Quiet Luxury',
    rating: 5.0,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'kids-baby-slot-02',
    slotNumber: 2,
    title: 'Junior Pure Cashmere Crewneck Sweater',
    collection: 'Solène Atelier',
    price: 165,
    department: 'kids-baby',
    subcategory: 'knitwear',
    sizePreset: 'kids',
    swatchKeys: ['ivory', 'navy'],
    extraColorCount: 1,
    image: '/images/brand/apparel-knit-embroidery.jpg',
    altImage: '/images/products/kids-knit-cardigan.jpg',
    imagePosition: 'center center',
    gallery: [
      { src: '/images/brand/apparel-knit-embroidery.jpg', label: 'Embroidered MS Monogram', position: 'center center' },
      { src: '/images/products/kids-knit-cardigan.jpg', label: 'Coordinating Cable Knit', position: 'center center' },
    ],
    description: 'Cloud-soft cream cashmere crewneck crafted for family gatherings and heirloom gifting, featuring our delicate gold MS chest monogram.',
    details: [
      '100% Traceable Cashmere.',
      'Rib-knit cuffs and hem for growing comfort.',
      'Signature gold MS embroidery at left chest.',
    ],
    care: 'Hand wash cold.',
    origin: 'Imported',
    materialCert: 'Traceable Cashmere',
    styleTag: 'Classic Tailoring',
    rating: 4.9,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'kids-baby-slot-03',
    slotNumber: 3,
    title: 'Heirloom Cashmere Baby Throw Blanket',
    collection: 'Maison Solène',
    price: 240,
    department: 'kids-baby',
    subcategory: 'baby',
    sizePreset: 'one-size',
    swatchKeys: ['camel', 'ivory'],
    extraColorCount: 1,
    image: '/images/products/home-cashmere-throw.jpg',
    altImage: '/images/brand/accessory-scarf-giftbox.jpg',
    imagePosition: '45% 68%',
    gallery: [
      { src: '/images/products/home-cashmere-throw.jpg', label: 'Embroidered Corner MS Monogram', position: '45% 68%' },
      { src: '/images/brand/accessory-scarf-giftbox.jpg', label: 'Navy Keepsake Gift Box', position: 'center center' },
    ],
    description: 'Feather-soft herringbone cashmere baby blanket with hand-knotted fringe and champagne-gold MS corner embroidery in a keepsake navy box.',
    details: [
      '80 cm × 100 cm nursery & stroller size.',
      '100% Traceable Cashmere.',
      'Delivered in our deep navy Maison Solène gift box.',
    ],
    care: 'Hand wash cold.',
    origin: 'Crafted in Scotland',
    badge: 'TRENDING',
    materialCert: 'Traceable Cashmere',
    styleTag: 'Quiet Luxury',
    rating: 5.0,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'kids-baby-slot-04',
    slotNumber: 4,
    title: 'Junior Cable-Knit Cashmere Beanie & Scarf',
    collection: 'Maison Solène',
    price: 135,
    department: 'kids-baby',
    subcategory: 'accessories',
    sizePreset: 'one-size',
    swatchKeys: ['camel', 'ivory', 'navy'],
    extraColorCount: 1,
    image: '/images/products/hero-signature-gifting.jpg',
    altImage: '/images/products/kids-knit-cardigan.jpg',
    imagePosition: '49% 52%',
    gallery: [
      { src: '/images/products/hero-signature-gifting.jpg', label: 'Boxed Cashmere Duo', position: '49% 52%' },
      { src: '/images/products/kids-knit-cardigan.jpg', label: 'Paired Knitwear', position: 'center center' },
    ],
    description: 'Soft camel cable-knit wool-cashmere winter hat and scarf set detailed with miniature gold MS monograms.',
    details: ['80% Merino Wool, 20% Cashmere.', 'Embroidered MS crest on cuff and scarf hem.', 'Includes signature gift box.'],
    care: 'Hand wash cold.',
    origin: 'Imported',
    materialCert: 'Responsible Wool',
    styleTag: 'Weekend Resort',
    rating: 4.9,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'kids-baby-slot-05',
    slotNumber: 5,
    title: 'Newborn Silk-Trimmed Signature Gift Box',
    collection: 'Solène Atelier',
    price: 195,
    department: 'kids-baby',
    subcategory: 'baby',
    sizePreset: 'one-size',
    swatchKeys: ['navy', 'ivory'],
    extraColorCount: 0,
    image: '/images/brand/accessory-scarf-giftbox.jpg',
    altImage: '/images/products/kids-knit-cardigan.jpg',
    imagePosition: 'center center',
    gallery: [
      { src: '/images/brand/accessory-scarf-giftbox.jpg', label: 'Signature Presentation', position: 'center center' },
      { src: '/images/products/kids-knit-cardigan.jpg', label: 'Included Heirloom Cardigan', position: 'center center' },
    ],
    description: 'Ready-to-present newborn keepsake box pairing our combed-cotton cable cardigan with monogrammed silk-twill presentation wrap.',
    details: ['Includes deep navy gold-foil rigid keepsake box.', 'Custom grosgrain ribbon closure.', 'Complimentary handwritten gift card.'],
    care: 'See garment care tag.',
    origin: 'Crafted in Italy',
    materialCert: 'Organic Cotton',
    styleTag: 'Quiet Luxury',
    rating: 5.0,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'kids-baby-slot-06',
    slotNumber: 6,
    title: 'Junior Heritage Brass-Button Trench Coat',
    collection: 'Solène Collection',
    price: 285,
    department: 'kids-baby',
    subcategory: 'outerwear',
    sizePreset: 'kids',
    swatchKeys: ['khaki', 'navy'],
    extraColorCount: 1,
    image: '/images/brand/apparel-buttons-buckle.jpg',
    altImage: '/images/products/kids-knit-cardigan.jpg',
    imagePosition: 'center center',
    gallery: [
      { src: '/images/brand/apparel-buttons-buckle.jpg', label: 'Antique Brass MS Buttons & Buckle', position: 'center center' },
      { src: '/images/products/women-trench-coat.jpg', label: 'Mini-Me Heritage Styling', position: 'center top' },
    ],
    description: 'Water-repellent cotton twill double-breasted trench scaled for children with authentic engraved brass MS buttons and belt.',
    details: ['100% Organic Cotton Gabardine.', 'Engraved antique brass MS hardware.', 'Soft brushed cotton lining.'],
    care: 'Dry clean or gentle wash.',
    origin: 'Imported',
    materialCert: 'Organic Cotton',
    styleTag: 'Classic Tailoring',
    rating: 4.8,
    reviews: DEFAULT_REVIEWS,
  },

  {
    id: 'kids-baby-slot-07',
    slotNumber: 7,
    title: 'Kids Classic Cotton Mesh Polo Shirt',
    collection: 'Maison Solène Polo',
    price: 58,
    department: 'kids-baby',
    subcategory: 'polo-shirts',
    sizePreset: 'kids',
    swatchKeys: ['ivory', 'navy', 'camel'],
    extraColorCount: 3,
    image: '/images/products/kids-knit-cardigan.jpg',
    altImage: '/images/brand/apparel-knit-embroidery.jpg',
    gallery: [
      { src: '/images/products/kids-knit-cardigan.jpg', label: 'Heirloom Kids MS Embroidery', position: 'center center' },
    ],
    description: 'Soft breathable cotton mesh Polo Shirt scaled for boys and girls with delicate champagne-gold MS chest embroidery.',
    details: ['100% Organic Cotton Piqué.', 'Ribbed polo collar & two-button placket.', 'Embroidered MS chest crest.'],
    care: 'Machine wash cold.',
    origin: 'Imported',
    badge: 'TRENDING',
    materialCert: 'Organic Cotton',
    styleTag: 'Weekend Resort',
    rating: 4.9,
    reviews: DEFAULT_REVIEWS,
  },

  /* ===================== HOME (6) ===================== */
  {
    id: 'home-slot-01',
    slotNumber: 1,
    title: 'Herringbone Cashmere Monogram Throw Blanket',
    collection: 'Maison Solène Home',
    price: 495,
    department: 'home',
    subcategory: 'throws-pillows',
    sizePreset: 'home',
    swatchKeys: ['camel', 'ivory', 'taupe'],
    extraColorCount: 2,
    image: '/images/products/home-cashmere-throw.jpg',
    altImage: '/images/brand/apparel-knit-embroidery.jpg',
    gallery: [
      { src: '/images/products/home-cashmere-throw.jpg', label: 'Living Room Styling', position: 'center center' },
      { src: '/images/products/home-cashmere-throw.jpg', label: 'Embroidered MS Corner Detail', position: '46% 85%' },
      { src: '/images/brand/accessory-scarf-giftbox.jpg', label: 'Signature Presentation Box', position: 'center center' },
    ],
    description: 'Loom-woven camel and ivory herringbone pure cashmere throw trimmed in twisted fringe and embroidered with a champagne-gold MS corner crest.',
    details: [
      '140 cm × 190 cm generous sofa & bed drape.',
      '100% Traceable Scottish Cashmere.',
      'Oversized champagne-gold embroidered MS corner emblem.',
    ],
    care: 'Dry clean only.',
    origin: 'Crafted in Scotland',
    badge: 'NEW ARRIVAL',
    materialCert: 'Traceable Cashmere',
    styleTag: 'Quiet Luxury',
    rating: 5.0,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'home-slot-02',
    slotNumber: 2,
    title: 'Belgian Linen Embroidered MS Cushion Pair',
    collection: 'Maison Solène Home',
    price: 260,
    department: 'home',
    subcategory: 'throws-pillows',
    sizePreset: 'home',
    swatchKeys: ['ivory', 'taupe', 'khaki'],
    extraColorCount: 1,
    image: '/images/products/home-cashmere-throw.jpg',
    altImage: '/images/brand/apparel-blazer-label.jpg',
    imagePosition: '68% 30%',
    gallery: [
      { src: '/images/products/home-cashmere-throw.jpg', label: 'Embroidered Linen Cushion Pair', position: '68% 30%' },
      { src: '/images/products/home-cashmere-throw.jpg', label: 'Full Salon Setting', position: 'center center' },
    ],
    description: 'Pair of washed ivory Belgian flax-linen cushions accented with our intertwined gold MS monogram embroidery and feather-down inserts.',
    details: [
      'Set of two 50 cm × 50 cm cushions with concealed zip.',
      '100% Belgian Linen; ethically sourced feather-down insert.',
      'Champagne-gold MS embroidery at upper corner.',
    ],
    care: 'Remove insert; dry clean or gentle cold wash.',
    origin: 'Crafted in Belgium',
    materialCert: 'Organic Cotton',
    styleTag: 'Quiet Luxury',
    rating: 4.9,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'home-slot-03',
    slotNumber: 3,
    title: 'Signature Navy Keepsake Valet Box',
    collection: 'Maison Solène Home',
    price: 145,
    department: 'home',
    subcategory: 'decor',
    sizePreset: 'one-size',
    swatchKeys: ['navy', 'obsidian'],
    extraColorCount: 0,
    image: '/images/brand/accessory-scarf-giftbox.jpg',
    altImage: '/images/products/hero-signature-gifting.jpg',
    imagePosition: '80% 45%',
    gallery: [
      { src: '/images/brand/accessory-scarf-giftbox.jpg', label: 'Gold-Foil MS Emblem & Grosgrain Ribbon', position: '80% 45%' },
      { src: '/images/products/hero-signature-gifting.jpg', label: 'Stacked Presentation Suite', position: 'center center' },
    ],
    description: 'Textured deep midnight-navy architectural storage & valet box stamped in matte champagne gold with the Maison Solène monogram.',
    details: ['Structured bookcloth exterior in signature #041E3A navy.', 'Suede-lined interior tray for jewelry or silk scarves.', 'Matte gold-foil MS emblem.'],
    care: 'Dust with dry soft cloth.',
    origin: 'Crafted in Italy',
    materialCert: 'LWG Leather',
    styleTag: 'Classic Tailoring',
    rating: 4.9,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'home-slot-04',
    slotNumber: 4,
    title: 'Champagne Jacquard Silk Table Runner',
    collection: 'Maison Solène Home',
    price: 320,
    department: 'home',
    subcategory: 'dining',
    sizePreset: 'one-size',
    swatchKeys: ['ivory', 'camel'],
    extraColorCount: 1,
    image: '/images/brand/accessory-scarf-giftbox.jpg',
    altImage: '/images/products/home-cashmere-throw.jpg',
    imagePosition: '20% 52%',
    gallery: [
      { src: '/images/brand/accessory-scarf-giftbox.jpg', label: 'Tone-on-Tone MS Silk Jacquard', position: '20% 52%' },
      { src: '/images/products/home-cashmere-throw.jpg', label: 'Paired Neutral Textiles', position: 'center center' },
    ],
    description: 'Luminous champagne-ivory silk-linen jacquard table runner woven with subtle repeating MS monograms for holiday entertaining.',
    details: ['45 cm × 240 cm dining table length.', '60% Italian Mulberry Silk, 40% Fine Linen.', 'Mitered double-stitched border.'],
    care: 'Dry clean only.',
    origin: 'Crafted in Italy',
    materialCert: 'Organic Cotton',
    styleTag: 'Evening',
    rating: 4.8,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'home-slot-05',
    slotNumber: 5,
    title: 'Atelier Pure Cashmere Bed Blanket',
    collection: 'Maison Solène Home',
    price: 680,
    department: 'home',
    subcategory: 'bedding',
    sizePreset: 'home',
    swatchKeys: ['ivory', 'camel', 'navy'],
    extraColorCount: 2,
    image: '/images/brand/apparel-knit-embroidery.jpg',
    altImage: '/images/products/home-cashmere-throw.jpg',
    imagePosition: 'center center',
    gallery: [
      { src: '/images/brand/apparel-knit-embroidery.jpg', label: 'Plush Cashmere Knit & MS Crest', position: 'center center' },
      { src: '/images/products/home-cashmere-throw.jpg', label: 'Layered Bedroom Drape', position: 'center center' },
    ],
    description: 'Generously proportioned pure cream cashmere knit blanket finished with rib-trimmed borders and tonal champagne MS crest embroidery.',
    details: ['Available in Standard, Queen, and King.', '100% Traceable Two-Ply Cashmere.', 'Wide tubular rib-knit edge.'],
    care: 'Dry clean only.',
    origin: 'Crafted in Scotland',
    badge: 'TRENDING',
    materialCert: 'Traceable Cashmere',
    styleTag: 'Quiet Luxury',
    rating: 5.0,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'home-slot-06',
    slotNumber: 6,
    title: 'Heirloom Holiday Gifting Suite',
    collection: 'Maison Solène Home',
    price: 540,
    department: 'home',
    subcategory: 'decor',
    sizePreset: 'one-size',
    swatchKeys: ['navy', 'camel', 'burgundy'],
    extraColorCount: 1,
    image: '/images/products/hero-signature-gifting.jpg',
    altImage: '/images/brand/accessory-scarf-giftbox.jpg',
    imagePosition: 'center center',
    gallery: [
      { src: '/images/products/hero-signature-gifting.jpg', label: 'Complete Signature Gift Suite', position: 'center center' },
      { src: '/images/brand/accessory-scarf-giftbox.jpg', label: 'Silk & Navy Box Detail', position: 'center center' },
    ],
    description: 'Curated home and winter-warmth gift ensemble combining camel cable-knit cashmere essentials inside stacked navy Maison Solène boxes.',
    details: ['Includes cashmere travel set and keepsake presentation boxes.', 'Finished with navy and bordeaux grosgrain ribbons.'],
    care: 'Dry clean cashmere pieces.',
    origin: 'Crafted in Italy',
    materialCert: 'Traceable Cashmere',
    styleTag: 'Evening',
    rating: 5.0,
    reviews: DEFAULT_REVIEWS,
  },

  /* ===================== GIFTS (9) ===================== */
  {
    id: 'gifts-slot-01',
    slotNumber: 1,
    title: 'Signature Boxed Cashmere Beanie & Scarf Set',
    collection: 'Maison Solène',
    price: 345,
    department: 'gifts',
    subcategory: 'for-him',
    sizePreset: 'one-size',
    swatchKeys: ['camel', 'navy', 'ivory'],
    extraColorCount: 2,
    image: '/images/products/hero-signature-gifting.jpg',
    altImage: '/images/brand/accessory-scarf-giftbox.jpg',
    gallery: [
      { src: '/images/products/hero-signature-gifting.jpg', label: 'Open Navy Gift Box Presentation', position: 'center center' },
      { src: '/images/brand/accessory-scarf-giftbox.jpg', label: 'Signature Foil-Stamped Box', position: 'center center' },
    ],
    description: 'Our signature holiday gift: camel cable-knit cashmere beanie and matching scarf with gold MS embroidery inside a rigid navy box.',
    details: ['100% Traceable Cashmere.', 'Gold MS crest embroidery.', 'Complimentary gift note enclosed.'],
    care: 'Dry clean only.',
    origin: 'Crafted in Scotland',
    badge: 'TRENDING',
    materialCert: 'Traceable Cashmere',
    styleTag: 'Quiet Luxury',
    rating: 5.0,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'gifts-slot-02',
    slotNumber: 2,
    title: 'Solène Turn-Lock Calfskin Handbag Gift Edition',
    collection: 'Solène Collection',
    price: 1150,
    department: 'gifts',
    subcategory: 'for-her',
    sizePreset: 'one-size',
    swatchKeys: ['taupe', 'cognac'],
    extraColorCount: 1,
    image: '/images/brand/accessory-handbag-clasp.jpg',
    altImage: '/images/brand/accessory-scarf-giftbox.jpg',
    imagePosition: 'center center',
    gallery: [
      { src: '/images/brand/accessory-handbag-clasp.jpg', label: 'Antique Brass MS Turn-Lock Clasp', position: 'center center' },
      { src: '/images/brand/accessory-scarf-giftbox.jpg', label: 'Gift Box Presentation', position: 'center center' },
    ],
    description: 'Taupe grained calfskin structured handbag accented with our circular antique brass MS clasp, wrapped in ribboned navy packaging.',
    details: ['Full-grain LWG-certified calfskin.', 'Circular antique brass MS clasp.', 'Signature dust bag & gift box included.'],
    care: 'Store in dust bag.',
    origin: 'Crafted in Italy',
    badge: 'NEW ARRIVAL',
    materialCert: 'LWG Leather',
    styleTag: 'Quiet Luxury',
    rating: 5.0,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'gifts-slot-03',
    slotNumber: 3,
    title: 'Jacquard Silk Twill Scarf & Signature Box',
    collection: 'Maison Solène',
    price: 245,
    department: 'gifts',
    subcategory: 'for-her',
    sizePreset: 'one-size',
    swatchKeys: ['ivory', 'navy'],
    extraColorCount: 2,
    image: '/images/brand/accessory-scarf-giftbox.jpg',
    altImage: '/images/products/hero-signature-gifting.jpg',
    imagePosition: 'center center',
    gallery: [
      { src: '/images/brand/accessory-scarf-giftbox.jpg', label: 'Silk Jacquard & Foil-Stamped Navy Box', position: 'center center' },
      { src: '/images/products/hero-signature-gifting.jpg', label: 'Holiday Gifting Collection', position: 'center center' },
    ],
    description: 'Ivory-champagne silk twill scarf woven with subtle MS monograms, tied in our foil-stamped deep navy presentation box.',
    details: ['100% Como Mulberry Silk.', 'Hand-rolled edges.', 'Includes navy ribbon gift box.'],
    care: 'Dry clean only.',
    origin: 'Crafted in Italy',
    badge: 'TRENDING',
    materialCert: 'Traceable Cashmere',
    styleTag: 'Evening',
    rating: 5.0,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'gifts-slot-04',
    slotNumber: 4,
    title: 'Cognac Belt & Cardholder Leather Gift Set',
    collection: 'Maison Solène',
    price: 420,
    department: 'gifts',
    subcategory: 'leather-goods',
    sizePreset: 'one-size',
    swatchKeys: ['cognac', 'obsidian'],
    extraColorCount: 1,
    image: '/images/brand/accessory-leather-goods.jpg',
    altImage: '/images/brand/accessory-scarf-giftbox.jpg',
    imagePosition: 'center center',
    gallery: [
      { src: '/images/brand/accessory-leather-goods.jpg', label: 'Engraved Brass Buckle & Foil Cardholder', position: 'center center' },
      { src: '/images/brand/accessory-scarf-giftbox.jpg', label: 'Navy Presentation Box', position: 'center center' },
    ],
    description: 'Paired cognac Italian calfskin belt with antique brass MS buckle and matching grained cardholder foil-stamped with the MS emblem.',
    details: ['Includes 35 mm belt + 5-slot cardholder.', '100% Vegetable-Tanned Italian Calfskin.', 'Presented in a ribboned navy gift box.'],
    care: 'Buff with dry cloth.',
    origin: 'Crafted in Italy',
    materialCert: 'LWG Leather',
    styleTag: 'Classic Tailoring',
    rating: 4.9,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'gifts-slot-05',
    slotNumber: 5,
    title: 'Tortoiseshell Eyewear & Suede Loafer Set',
    collection: 'Solène Atelier',
    price: 780,
    department: 'gifts',
    subcategory: 'for-her',
    sizePreset: 'one-size',
    swatchKeys: ['khaki', 'cognac'],
    extraColorCount: 1,
    image: '/images/brand/accessory-eyewear-loafer.jpg',
    altImage: '/images/brand/accessory-handbag-clasp.jpg',
    imagePosition: 'center center',
    gallery: [
      { src: '/images/brand/accessory-eyewear-loafer.jpg', label: 'Resort Accessories Pairing', position: 'center center' },
      { src: '/images/brand/accessory-scarf-giftbox.jpg', label: 'Signature Packaging', position: 'center center' },
    ],
    description: 'Effortless resort gifting pairing our dark Havana MS-temple sunglasses with hand-sewn sand suede MS-bar loafers.',
    details: ['Italian bio-acetate eyewear + Italian suede loafers.', 'Coordinated brushed brass MS hardware.'],
    care: 'See individual care guides.',
    origin: 'Crafted in Italy',
    materialCert: 'LWG Leather',
    styleTag: 'Weekend Resort',
    rating: 4.9,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'gifts-slot-06',
    slotNumber: 6,
    title: 'Herringbone Cashmere Home Gift Throw',
    collection: 'Maison Solène Home',
    price: 495,
    department: 'gifts',
    subcategory: 'for-home',
    sizePreset: 'one-size',
    swatchKeys: ['camel', 'ivory'],
    extraColorCount: 1,
    image: '/images/products/home-cashmere-throw.jpg',
    altImage: '/images/brand/accessory-scarf-giftbox.jpg',
    gallery: [
      { src: '/images/products/home-cashmere-throw.jpg', label: 'Cashmere Throw & Monogram Detail', position: 'center center' },
      { src: '/images/brand/accessory-scarf-giftbox.jpg', label: 'Presentation Box', position: 'center center' },
    ],
    description: 'A timeless housewarming gift: plush camel herringbone cashmere throw embroidered with the gold MS crest.',
    details: ['100% Traceable Scottish Cashmere.', 'Arrives folded in navy keepsake packaging.'],
    care: 'Dry clean only.',
    origin: 'Crafted in Scotland',
    materialCert: 'Traceable Cashmere',
    styleTag: 'Quiet Luxury',
    rating: 5.0,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'gifts-slot-07',
    slotNumber: 7,
    title: 'Estate-Rib Quarter-Zip Gift Edition',
    collection: 'Maison Solène',
    price: 298,
    department: 'gifts',
    subcategory: 'for-him',
    sizePreset: 'apparel',
    swatchKeys: ['navy', 'ivory'],
    extraColorCount: 2,
    image: '/images/products/men-quarterzip-pullover.jpg',
    altImage: '/images/brand/apparel-knit-embroidery.jpg',
    gallery: [
      { src: '/images/products/men-quarterzip-pullover.jpg', label: 'Midnight Navy Quarter-Zip', position: 'center top' },
      { src: '/images/brand/apparel-knit-embroidery.jpg', label: 'Gold MS Embroidery', position: 'center center' },
    ],
    description: 'Our most-gifted menswear knit: midnight-navy wool-cashmere estate-rib quarter-zip finished with a gold MS chest crest.',
    details: ['85% Merino Wool, 15% Cashmere.', 'Brushed brass zipper pull.', 'Complimentary gift wrapping.'],
    care: 'Hand wash cold.',
    origin: 'Crafted in Italy',
    materialCert: 'Responsible Wool',
    styleTag: 'Quiet Luxury',
    rating: 4.9,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'gifts-slot-08',
    slotNumber: 8,
    title: 'Cable-Knit V-Neck Cashmere Gift Sweater',
    collection: 'Maison Solène',
    price: 228,
    department: 'gifts',
    subcategory: 'for-her',
    sizePreset: 'apparel',
    swatchKeys: ['ivory', 'navy', 'camel'],
    extraColorCount: 2,
    image: '/images/products/women-cashmere-sweater.jpg',
    altImage: '/images/brand/apparel-knit-embroidery.jpg',
    gallery: [
      { src: '/images/products/women-cashmere-sweater.jpg', label: 'Cream Cashmere V-Neck', position: 'center top' },
      { src: '/images/brand/apparel-knit-embroidery.jpg', label: 'MS Chest Crest', position: 'center center' },
    ],
    description: 'Iconic cream cable-knit wool-cashmere sweater boxed with satin tissue and a gold-embossed Maison Solène gift card.',
    details: ['80% Wool, 20% Cashmere.', 'Champagne-gold MS chest monogram.'],
    care: 'Hand wash cold.',
    origin: 'Crafted in Italy',
    materialCert: 'Responsible Wool',
    styleTag: 'Quiet Luxury',
    rating: 4.9,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'gifts-slot-09',
    slotNumber: 9,
    title: 'Maison Solène Presentation Gift Card',
    collection: 'Maison Solène',
    price: 250,
    department: 'gifts',
    subcategory: 'gift-cards',
    sizePreset: 'one-size',
    swatchKeys: ['navy', 'ivory'],
    extraColorCount: 0,
    image: '/images/brand/accessory-scarf-giftbox.jpg',
    altImage: '/images/products/hero-signature-gifting.jpg',
    imagePosition: '78% 45%',
    gallery: [
      { src: '/images/brand/accessory-scarf-giftbox.jpg', label: 'Embossed Navy Presentation Box', position: '78% 45%' },
      { src: '/images/products/hero-signature-gifting.jpg', label: 'Gifting Suite', position: 'center center' },
    ],
    description: 'Redeemable online and in all Maison Solène boutiques worldwide, presented in a deep navy foil-stamped envelope and ribboned sleeve.',
    details: ['No expiration date or service fees.', 'Complimentary express envelope shipping or instant digital delivery.'],
    care: 'Treat as cash.',
    origin: 'Issued by Maison Solène',
    materialCert: 'Organic Cotton',
    styleTag: 'Quiet Luxury',
    rating: 5.0,
    reviews: DEFAULT_REVIEWS,
  },

  /* ===================== SALE (9) ===================== */
  {
    id: 'sale-slot-01',
    slotNumber: 1,
    title: 'Diamond-Quilted Equestrian Vest',
    collection: 'Maison Solène',
    price: 245,
    originalPrice: 348,
    department: 'sale',
    subcategory: 'women-edit',
    sizePreset: 'apparel',
    swatchKeys: ['olive', 'navy'],
    extraColorCount: 1,
    image: '/images/products/women-quilted-vest.jpg',
    altImage: '/images/brand/apparel-buttons-buckle.jpg',
    gallery: [
      { src: '/images/products/women-quilted-vest.jpg', label: 'Front Studio Look', position: 'center top' },
      { src: '/images/brand/apparel-buttons-buckle.jpg', label: 'Brass Hardware', position: 'center center' },
    ],
    description: 'Seasonal privilege on our stone-olive quilted equestrian vest with antique brushed brass MS snaps.',
    details: ['30% seasonal edit privilege.', 'Embroidered MS chest crest.', 'Water-resistant matte shell.'],
    care: 'Machine wash cold.',
    origin: 'Imported',
    badge: 'SEASONAL EDIT',
    materialCert: 'Organic Cotton',
    styleTag: 'Weekend Resort',
    rating: 4.8,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'sale-slot-02',
    slotNumber: 2,
    title: 'Belted Pleated Silk-Wool Midi Dress',
    collection: 'Solène Collection',
    price: 418,
    originalPrice: 598,
    department: 'sale',
    subcategory: 'women-edit',
    sizePreset: 'apparel',
    swatchKeys: ['navy', 'obsidian'],
    extraColorCount: 1,
    image: '/images/products/women-navy-dress.jpg',
    altImage: '/images/brand/apparel-blazer-label.jpg',
    gallery: [
      { src: '/images/products/women-navy-dress.jpg', label: 'Front Silhouette', position: 'center top' },
      { src: '/images/brand/apparel-blazer-label.jpg', label: 'Atelier Finishing', position: 'center center' },
    ],
    description: 'Midnight-navy wool-silk pleated dress with sculpted brushed-gold MS belt clasp, featured in our Private Seasonal Edit.',
    details: ['72% Virgin Wool, 28% Silk.', 'Sculpted brass MS waist clasp.'],
    care: 'Dry clean only.',
    origin: 'Crafted in France',
    badge: 'SEASONAL EDIT',
    materialCert: 'Responsible Wool',
    styleTag: 'Evening',
    rating: 4.9,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'sale-slot-03',
    slotNumber: 3,
    title: 'Estate-Rib Cashmere Quarter-Zip Pullover',
    collection: 'Maison Solène',
    price: 215,
    originalPrice: 298,
    department: 'sale',
    subcategory: 'men-edit',
    sizePreset: 'apparel',
    swatchKeys: ['navy', 'camel'],
    extraColorCount: 2,
    image: '/images/products/men-quarterzip-pullover.jpg',
    altImage: '/images/brand/apparel-knit-embroidery.jpg',
    gallery: [
      { src: '/images/products/men-quarterzip-pullover.jpg', label: 'Studio View', position: 'center top' },
      { src: '/images/brand/apparel-knit-embroidery.jpg', label: 'MS Chest Embroidery', position: 'center center' },
    ],
    description: 'Seasonal privilege on our midnight-navy merino-cashmere quarter-zip pullover with gold MS crest.',
    details: ['85% Merino Wool, 15% Cashmere.', 'Brushed brass zipper pull.'],
    care: 'Hand wash cold.',
    origin: 'Crafted in Italy',
    badge: 'SEASONAL EDIT',
    materialCert: 'Responsible Wool',
    styleTag: 'Quiet Luxury',
    rating: 4.9,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'sale-slot-04',
    slotNumber: 4,
    title: 'Heritage Double-Breasted Trench Coat',
    collection: 'Solène Atelier',
    price: 625,
    originalPrice: 895,
    department: 'sale',
    subcategory: 'women-edit',
    sizePreset: 'apparel',
    swatchKeys: ['khaki', 'navy'],
    extraColorCount: 1,
    image: '/images/products/women-trench-coat.jpg',
    altImage: '/images/brand/apparel-buttons-buckle.jpg',
    gallery: [
      { src: '/images/products/women-trench-coat.jpg', label: 'Belted Gabardine Trench', position: 'center top' },
      { src: '/images/brand/apparel-buttons-buckle.jpg', label: 'Engraved MS Brass Hardware', position: 'center center' },
    ],
    description: 'Limited seasonal privilege on our iconic khaki organic gabardine trench coat with engraved brass MS buttons and buckle.',
    details: ['100% Organic Cotton Gabardine.', 'Engraved antique brushed brass MS hardware.'],
    care: 'Dry clean only.',
    origin: 'Crafted in Italy',
    badge: 'SEASONAL EDIT',
    materialCert: 'Organic Cotton',
    styleTag: 'Classic Tailoring',
    rating: 5.0,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'sale-slot-05',
    slotNumber: 5,
    title: 'Double-Breasted Wool-Cashmere Overcoat',
    collection: 'Solène Atelier',
    price: 1185,
    originalPrice: 1695,
    department: 'sale',
    subcategory: 'men-edit',
    sizePreset: 'apparel',
    swatchKeys: ['navy', 'obsidian'],
    extraColorCount: 0,
    image: '/images/products/men-wool-overcoat.jpg',
    altImage: '/images/brand/apparel-buttons-buckle.jpg',
    gallery: [
      { src: '/images/products/men-wool-overcoat.jpg', label: 'Midnight Navy Overcoat', position: 'center top' },
      { src: '/images/brand/apparel-buttons-buckle.jpg', label: 'Antique Brass MS Buttons', position: 'center center' },
    ],
    description: 'Tailored Italian wool-cashmere overcoat with engraved MS brass buttons, offered in limited sizes.',
    details: ['90% Virgin Wool, 10% Cashmere.', 'MS jacquard lining.'],
    care: 'Dry clean only.',
    origin: 'Crafted in Italy',
    badge: 'SEASONAL EDIT',
    materialCert: 'Responsible Wool',
    styleTag: 'Classic Tailoring',
    rating: 5.0,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'sale-slot-06',
    slotNumber: 6,
    title: 'Tortoiseshell Acetate MS Sunglasses',
    collection: 'Solène Collection',
    price: 224,
    originalPrice: 320,
    department: 'sale',
    subcategory: 'accessories-edit',
    sizePreset: 'one-size',
    swatchKeys: ['cognac', 'obsidian'],
    extraColorCount: 0,
    image: '/images/brand/accessory-eyewear-loafer.jpg',
    altImage: '/images/brand/accessory-scarf-giftbox.jpg',
    imagePosition: '18% 46%',
    gallery: [
      { src: '/images/brand/accessory-eyewear-loafer.jpg', label: 'Brushed Gold MS Temple Plaque', position: '18% 46%' },
    ],
    description: 'Hand-polished dark Havana acetate sunglasses featuring brushed brass MS temple hardware.',
    details: ['100% UV protection.', 'Embossed leather case included.'],
    care: 'Wipe with lens cloth.',
    origin: 'Crafted in Italy',
    badge: 'SEASONAL EDIT',
    materialCert: 'LWG Leather',
    styleTag: 'Weekend Resort',
    rating: 4.8,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'sale-slot-07',
    slotNumber: 7,
    title: 'Cognac Calfskin MS Buckle Belt',
    collection: 'Maison Solène',
    price: 185,
    originalPrice: 265,
    department: 'sale',
    subcategory: 'accessories-edit',
    sizePreset: 'one-size',
    swatchKeys: ['cognac', 'obsidian'],
    extraColorCount: 1,
    image: '/images/brand/accessory-leather-goods.jpg',
    altImage: '/images/brand/apparel-buttons-buckle.jpg',
    imagePosition: '28% 36%',
    gallery: [
      { src: '/images/brand/accessory-leather-goods.jpg', label: 'Solid Brass MS Buckle', position: '28% 36%' },
    ],
    description: 'Full-grain cognac calfskin belt with solid antique brass MS buckle.',
    details: ['100% Italian Calfskin.', 'Solid brushed brass buckle.'],
    care: 'Buff with dry cloth.',
    origin: 'Crafted in Italy',
    badge: 'SEASONAL EDIT',
    materialCert: 'LWG Leather',
    styleTag: 'Classic Tailoring',
    rating: 4.9,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'sale-slot-08',
    slotNumber: 8,
    title: 'Herringbone Cashmere Throw Blanket',
    collection: 'Maison Solène Home',
    price: 345,
    originalPrice: 495,
    department: 'sale',
    subcategory: 'home-edit',
    sizePreset: 'home',
    swatchKeys: ['camel', 'ivory'],
    extraColorCount: 1,
    image: '/images/products/home-cashmere-throw.jpg',
    altImage: '/images/brand/apparel-knit-embroidery.jpg',
    gallery: [
      { src: '/images/products/home-cashmere-throw.jpg', label: 'Cashmere Throw & Monogram', position: 'center center' },
    ],
    description: 'Scottish-woven camel herringbone cashmere throw finished with a gold MS embroidered corner crest.',
    details: ['100% Traceable Cashmere.', 'Hand-twisted fringe.'],
    care: 'Dry clean only.',
    origin: 'Crafted in Scotland',
    badge: 'SEASONAL EDIT',
    materialCert: 'Traceable Cashmere',
    styleTag: 'Quiet Luxury',
    rating: 5.0,
    reviews: DEFAULT_REVIEWS,
  },
  {
    id: 'sale-slot-09',
    slotNumber: 9,
    title: 'Oatmeal Herringbone Tailored Blazer',
    collection: 'Solène Atelier',
    price: 485,
    originalPrice: 695,
    department: 'sale',
    subcategory: 'men-edit',
    sizePreset: 'apparel',
    swatchKeys: ['taupe', 'camel'],
    extraColorCount: 1,
    image: '/images/brand/apparel-blazer-label.jpg',
    altImage: '/images/products/editorial-couple-knitwear.jpg',
    imagePosition: 'center center',
    gallery: [
      { src: '/images/brand/apparel-blazer-label.jpg', label: 'Woven Neck Label & MS Jacquard Lining', position: 'center center' },
    ],
    description: 'Italian herringbone wool tailored jacket with signature woven MAISON SOLÈNE neck label and silk jacquard MS lining.',
    details: ['100% Virgin Wool.', 'Tone-on-tone MS jacquard lining.'],
    care: 'Dry clean only.',
    origin: 'Crafted in Italy',
    badge: 'SEASONAL EDIT',
    materialCert: 'Responsible Wool',
    styleTag: 'Classic Tailoring',
    rating: 5.0,
    reviews: DEFAULT_REVIEWS,
  },
];

export const ALL_EMPTY_SLOTS: ProductSlot[] = [...RAW_CATALOG, ...EXTENDED_CATALOG].map((seed, idx) =>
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

export const TRENDING_SEARCHES = ['Sweater', 'Polo', 'Hoodies', 'Trench Coat', 'Gift Box'];

const SEARCH_SUGGESTION_POOL = [
  'Polo Shirt',
  'Custom Slim Fit Mesh Polo Shirt',
  'Cashmere-Blend Long-Sleeve Knit Polo',
  'Cable-Knit Wool-Cashmere V-Neck Sweater',
  'Heritage Double-Breasted Gabardine Trench Coat',
  'Estate-Rib Cashmere Quarter-Zip Pullover',
  'Double-Breasted Italian Wool-Cashmere Overcoat',
  'Belted Pleated Silk-Wool Midi Dress',
  'Solène Turn-Lock Grained Calfskin Handbag',
  'Jacquard MS Monogram Silk Twill Scarf',
  'Sand Suede MS-Bar Penny Loafer',
  'Herringbone Cashmere Monogram Throw Blanket',
  'Cognac Calfskin MS Plaque Belt',
  'Tortoiseshell Acetate MS Temple Sunglasses',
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
        { label: "Men's Coats & Jackets", to: '/category/men/coats-jackets' },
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

  const slots = matchedSlots.length > 0 ? matchedSlots.slice(0, 12) : SLOTS_BY_DEPT.women.slice(0, 8);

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

/* Homepage 7 Editorial Sections — Full Maison Solène Campaign Photography */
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
      image: '/images/products/editorial-couple-knitwear.jpg',
      imagePosition: 'center 20%',
      ctas: [{ label: 'SHOP NOW', to: '/category/women' }],
    },
    {
      id: 'home-split-02',
      slotTag: 'CABLE SHOP',
      eyebrow: 'MAISON SOLÈNE',
      title: 'Cable Shop',
      subtitle: 'From iconic sweaters to elevated throw blankets and winter accessories, there is a cable-knit style for everyone.',
      theme: 'dark',
      image: '/images/products/women-cashmere-sweater.jpg',
      imagePosition: 'center 15%',
      ctas: [{ label: 'SHOP NOW', to: '/category/women/sweaters' }],
    },
  ] satisfies EditorialSlotData[],

  darkCarousel: [
    {
      id: 'home-strip-01',
      slotTag: 'MEN',
      eyebrow: 'MEN · $298.00',
      title: 'Estate-Rib Quarter-Zip',
      image: '/images/products/men-quarterzip-pullover.jpg',
      to: '/product/men-slot-01',
    },
    {
      id: 'home-strip-02',
      slotTag: 'WOMEN',
      eyebrow: 'WOMEN · $895.00',
      title: 'Heritage Gabardine Trench',
      image: '/images/products/women-trench-coat.jpg',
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
      image: '/images/products/kids-knit-cardigan.jpg',
      to: '/product/kids-baby-slot-01',
    },
    {
      id: 'home-strip-05',
      slotTag: 'HOME',
      eyebrow: 'HOME · $495.00',
      title: 'Cashmere Monogram Throw',
      image: '/images/products/home-cashmere-throw.jpg',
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
    image: '/images/products/home-cashmere-throw.jpg',
    imagePosition: 'center 58%',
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
      image: '/images/brand/apparel-buttons-buckle.jpg',
      imagePosition: 'center center',
      ctas: [
        { label: 'MEN', to: '/category/men/polo-shirts' },
        { label: 'WOMEN', to: '/category/women/polo-shirts' },
        { label: 'BOYS', to: '/category/kids-baby/polo-shirts' },
        { label: 'GIRLS', to: '/category/kids-baby/knitwear' },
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
      image: '/images/products/men-wool-overcoat.jpg',
      cta: 'SHOP MEN',
      to: '/category/men',
    },
    {
      id: 'world-02',
      slotTag: 'FOR HER',
      eyebrow: 'FOR HER',
      title: 'Evening Tailoring',
      image: '/images/products/women-navy-dress.jpg',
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
      title: 'Quilted Countryside',
      image: '/images/products/women-quilted-vest.jpg',
      cta: 'EXPLORE',
      to: '/category/women/jackets',
    },
    {
      id: 'world-05',
      slotTag: 'HOME',
      eyebrow: 'MAISON SOLÈNE HOME',
      title: 'Serene Interiors',
      image: '/images/products/home-cashmere-throw.jpg',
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
