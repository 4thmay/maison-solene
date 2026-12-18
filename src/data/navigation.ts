import type { DepartmentSlug } from './slots';

export type MegaMenuKey = DepartmentSlug | 'discover';

export interface TopNavItem {
  id: string;
  label: string;
  to: string;
  department?: DepartmentSlug;
  megaMenuKey: MegaMenuKey;
  accent?: 'gold';
}

export const TOP_NAV_ITEMS: TopNavItem[] = [
  { id: 'men', label: 'MEN', to: '/category/men', department: 'men', megaMenuKey: 'men' },
  { id: 'women', label: 'WOMEN', to: '/category/women', department: 'women', megaMenuKey: 'women' },
  { id: 'kids-baby', label: 'KIDS & BABY', to: '/category/kids-baby', department: 'kids-baby', megaMenuKey: 'kids-baby' },
  { id: 'home', label: 'HOME', to: '/category/home', department: 'home', megaMenuKey: 'home' },
  { id: 'gifts', label: 'GIFTS', to: '/category/gifts', department: 'gifts', megaMenuKey: 'gifts', accent: 'gold' },
  { id: 'discover', label: 'DISCOVER', to: '/discover', megaMenuKey: 'discover' },
  { id: 'sale', label: 'SALE', to: '/category/sale', department: 'sale', megaMenuKey: 'sale', accent: 'gold' },
];

export interface MegaMenuRailItem {
  id: string;
  label: string;
  accent?: 'gold';
  heading: string;
  links: { label: string; to: string }[];
  secondaryLinks?: { label: string; to: string }[];
  featuredTiles: { id: string; eyebrow: string; title: string; to: string; image: string }[];
}

export const MEGA_MENU_DATA: Record<MegaMenuKey, MegaMenuRailItem[]> = {
  women: [
    {
      id: 'whats-new',
      label: "What's New",
      heading: "WHAT'S NEW",
      links: [
        { label: 'New Arrivals', to: '/category/women' },
        { label: 'Exclusively At Maison Solène', to: '/category/women/dresses' },
        { label: 'Trending', to: '/category/women/sweaters' },
        { label: 'Our Favorite Gifts', to: '/category/gifts/for-her' },
        { label: 'Solène Polo Holiday Dressing', to: '/category/women/polo-shirts' },
        { label: 'Cable Shop', to: '/category/women/sweaters' },
        { label: 'Collection Holiday', to: '/category/women/dresses' },
        { label: 'Family Style', to: '/category/kids-baby' },
      ],
      featuredTiles: [
        { id: 'w-wn-1', eyebrow: 'GIFTING', title: 'Our Favorites', to: '/category/gifts/for-her', image: '/images/brand/accessory-handbag-clasp.jpg' },
        { id: 'w-wn-2', eyebrow: 'MAISON SOLÈNE POLO', title: 'Holiday Dressing', to: '/category/women/dresses', image: '/images/products/women-navy-dress.jpg' },
        { id: 'w-wn-3', eyebrow: 'MAISON SOLÈNE', title: 'The Gift Guide', to: '/category/gifts', image: '/images/products/hero-signature-gifting.jpg' },
      ],
    },
    {
      id: 'gifts',
      label: 'Gifts',
      accent: 'gold',
      heading: 'GIFTS FOR HER',
      links: [
        { label: 'All Gifts For Her', to: '/category/gifts/for-her' },
        { label: 'Cashmere & Cable Gifts', to: '/category/women/sweaters' },
        { label: 'Polo Shirts & Classics', to: '/category/women/polo-shirts' },
        { label: 'Small Leather Goods', to: '/category/gifts/leather-goods' },
        { label: 'Gift Cards', to: '/category/gifts/gift-cards' },
      ],
      featuredTiles: [
        { id: 'w-g-1', eyebrow: 'GIFTING', title: 'For Her', to: '/category/gifts/for-her', image: '/images/brand/accessory-scarf-giftbox.jpg' },
        { id: 'w-g-2', eyebrow: 'CABLE SHOP', title: 'Cashmere Icons', to: '/category/women/sweaters', image: '/images/products/women-cashmere-sweater.jpg' },
        { id: 'w-g-3', eyebrow: 'CARDS', title: 'Gift Cards', to: '/category/gifts/gift-cards', image: '/images/products/hero-signature-gifting.jpg' },
      ],
    },
    {
      id: 'clothing',
      label: 'Clothing',
      heading: 'CLOTHING',
      links: [
        { label: 'All Clothing', to: '/category/women' },
        { label: 'Sweaters', to: '/category/women/sweaters' },
        { label: 'Dresses & Jumpsuits', to: '/category/women/dresses' },
        { label: 'Coats & Jackets', to: '/category/women/jackets' },
        { label: 'Shirts & Blouses', to: '/category/women/shirts-blouses' },
        { label: 'Blazers', to: '/category/women/blazers' },
        { label: 'Sweatshirts & Sweatpants', to: '/category/women/sweatshirts' },
        { label: 'T-Shirts', to: '/category/women/polo-shirts' },
      ],
      secondaryLinks: [
        { label: 'Polo Shirts', to: '/category/women/polo-shirts' },
        { label: 'Pants', to: '/category/women/pants' },
        { label: 'Jeans', to: '/category/women/pants' },
        { label: 'Skirts', to: '/category/women/skirts' },
        { label: 'Sleepwear', to: '/category/women/sweatshirts' },
        { label: 'Shorts', to: '/category/women/pants' },
        { label: 'Vintage & Archive', to: '/discover' },
      ],
      featuredTiles: [
        { id: 'w-cl-1', eyebrow: 'MAISON SOLÈNE POLO', title: 'New Arrivals', to: '/category/women/polo-shirts', image: '/images/products/women-trench-coat.jpg' },
      ],
    },
    {
      id: 'petite',
      label: 'Petite (Sizes 0P-14P)',
      heading: 'PETITE (SIZES 0P–14P)',
      links: [
        { label: 'All Petite', to: '/category/women' },
        { label: 'Petite Sweaters', to: '/category/women/sweaters' },
        { label: 'Petite Polo Shirts', to: '/category/women/polo-shirts' },
        { label: 'Petite Dresses', to: '/category/women/dresses' },
        { label: 'Petite Coats & Blazers', to: '/category/women/jackets' },
      ],
      featuredTiles: [
        { id: 'w-pt-1', eyebrow: 'PETITE', title: 'Tailored Fit', to: '/category/women/blazers', image: '/images/products/women-navy-dress.jpg' },
        { id: 'w-pt-2', eyebrow: 'KNITWEAR', title: 'Cable Sweaters', to: '/category/women/sweaters', image: '/images/products/women-cashmere-sweater.jpg' },
        { id: 'w-pt-3', eyebrow: 'OUTERWEAR', title: 'Trench Coats', to: '/category/women/jackets', image: '/images/products/women-trench-coat.jpg' },
      ],
    },
    {
      id: 'extended-sizes',
      label: 'Extended Sizes (00-22)',
      heading: 'EXTENDED SIZES (00–22)',
      links: [
        { label: 'All Extended Sizes', to: '/category/women' },
        { label: 'Sweaters & Cardigans', to: '/category/women/sweaters' },
        { label: 'Polo Shirts & Tops', to: '/category/women/polo-shirts' },
        { label: 'Dresses & Tailoring', to: '/category/women/dresses' },
      ],
      featuredTiles: [
        { id: 'w-ex-1', eyebrow: 'EXTENDED SIZES', title: 'Signature Classics', to: '/category/women', image: '/images/products/women-quilted-vest.jpg' },
        { id: 'w-ex-2', eyebrow: 'TAILORING', title: 'Evening Dresses', to: '/category/women/dresses', image: '/images/products/women-navy-dress.jpg' },
        { id: 'w-ex-3', eyebrow: 'KNITS', title: 'Cashmere Shop', to: '/category/women/sweaters', image: '/images/products/women-cashmere-sweater.jpg' },
      ],
    },
    {
      id: 'bags',
      label: 'Bags',
      heading: 'BAGS & LEATHER GOODS',
      links: [
        { label: 'All Handbags', to: '/category/women/bags' },
        { label: 'Turn-Lock Clasp Bags', to: '/category/women/bags' },
        { label: 'Structured Totes', to: '/category/women/bags' },
        { label: 'Wallets & Cardholders', to: '/category/women/accessories' },
      ],
      featuredTiles: [
        { id: 'w-bg-1', eyebrow: 'SIGNATURE CLASP', title: 'The Solène Bag', to: '/category/women/bags', image: '/images/brand/accessory-handbag-clasp.jpg' },
        { id: 'w-bg-2', eyebrow: 'LEATHER', title: 'Belts & Cardholders', to: '/category/women/accessories', image: '/images/brand/accessory-leather-goods.jpg' },
        { id: 'w-bg-3', eyebrow: 'CRAFT', title: 'Hardware Details', to: '/discover', image: '/images/brand/apparel-buttons-buckle.jpg' },
      ],
    },
    {
      id: 'shoes',
      label: 'Shoes',
      heading: 'FOOTWEAR',
      links: [
        { label: 'All Shoes', to: '/category/women/shoes' },
        { label: 'Suede Penny Loafers', to: '/category/women/shoes' },
        { label: 'Boots & Riding Boots', to: '/category/women/shoes' },
        { label: 'Heels & Flats', to: '/category/women/shoes' },
      ],
      featuredTiles: [
        { id: 'w-sh-1', eyebrow: 'FOOTWEAR', title: 'The MS Loafer', to: '/category/women/shoes', image: '/images/brand/accessory-eyewear-loafer.jpg' },
        { id: 'w-sh-2', eyebrow: 'OUTERWEAR', title: 'Equestrian Edit', to: '/category/women/jackets', image: '/images/products/women-quilted-vest.jpg' },
        { id: 'w-sh-3', eyebrow: 'DISCOVER', title: 'Craftsmanship', to: '/discover', image: '/images/brand/accessory-handbag-clasp.jpg' },
      ],
    },
    {
      id: 'accessories',
      label: 'Accessories',
      heading: 'ACCESSORIES',
      links: [
        { label: 'All Accessories', to: '/category/women/accessories' },
        { label: 'Belts & Brass Buckles', to: '/category/women/accessories' },
        { label: 'Silk Scarves & Wraps', to: '/category/women/accessories' },
        { label: 'Sunglasses & Eyewear', to: '/category/women/accessories' },
        { label: 'Hats & Cold Weather', to: '/category/gifts' },
      ],
      featuredTiles: [
        { id: 'w-ac-1', eyebrow: 'SILK', title: 'Jacquard Scarves', to: '/category/women/accessories', image: '/images/brand/accessory-scarf-giftbox.jpg' },
        { id: 'w-ac-2', eyebrow: 'EYEWEAR', title: 'Tortoise Frames', to: '/category/women/accessories', image: '/images/brand/accessory-eyewear-loafer.jpg' },
        { id: 'w-ac-3', eyebrow: 'LEATHER', title: 'MS Buckle Belts', to: '/category/women/accessories', image: '/images/brand/accessory-leather-goods.jpg' },
      ],
    },
    {
      id: 'fragrance',
      label: 'Fragrance',
      heading: 'FRAGRANCE',
      links: [
        { label: 'All Women Fragrance', to: '/category/women/fragrance' },
        { label: 'Solène Eau de Parfum', to: '/category/women/fragrance' },
        { label: 'Gift Sets', to: '/category/gifts' },
      ],
      featuredTiles: [
        { id: 'w-fr-1', eyebrow: 'FRAGRANCE', title: 'Eau de Parfum', to: '/category/women/fragrance', image: '/images/brand/accessory-scarf-giftbox.jpg' },
        { id: 'w-fr-2', eyebrow: 'GIFTING', title: 'Signature Box', to: '/category/gifts', image: '/images/products/hero-signature-gifting.jpg' },
        { id: 'w-fr-3', eyebrow: 'HOME', title: 'Home Scents', to: '/category/home/fragrance', image: '/images/products/home-cashmere-throw.jpg' },
      ],
    },
    {
      id: 'create-your-own',
      label: 'Create Your Own',
      heading: 'CREATE YOUR OWN',
      links: [
        { label: 'Custom Monogrammed Polos', to: '/category/women/polo-shirts' },
        { label: 'Monogrammed Cashmere Sweaters', to: '/category/women/sweaters' },
        { label: 'Custom Leather Stamping', to: '/category/women/bags' },
      ],
      featuredTiles: [
        { id: 'w-cyo-1', eyebrow: 'BESPOKE', title: 'MS Embroidery', to: '/info/craftsmanship', image: '/images/brand/apparel-knit-embroidery.jpg' },
        { id: 'w-cyo-2', eyebrow: 'MONOGRAM', title: 'Brass Hardware', to: '/info/craftsmanship', image: '/images/brand/apparel-buttons-buckle.jpg' },
        { id: 'w-cyo-3', eyebrow: 'ATELIER', title: 'Woven Labels', to: '/info/craftsmanship', image: '/images/brand/apparel-blazer-label.jpg' },
      ],
    },
    {
      id: 'our-brands',
      label: 'Our Brands',
      heading: 'OUR LINES',
      links: [
        { label: 'Maison Solène Polo', to: '/category/women/polo-shirts' },
        { label: 'Solène Collection', to: '/category/women/dresses' },
        { label: 'Solène Atelier', to: '/category/women/blazers' },
        { label: 'Maison Solène Home', to: '/category/home' },
      ],
      featuredTiles: [
        { id: 'w-ob-1', eyebrow: 'SOLÈNE POLO', title: 'Timeless Icons', to: '/category/women/polo-shirts', image: '/images/products/women-cashmere-sweater.jpg' },
        { id: 'w-ob-2', eyebrow: 'COLLECTION', title: 'Runway Tailoring', to: '/category/women/dresses', image: '/images/products/women-navy-dress.jpg' },
        { id: 'w-ob-3', eyebrow: 'ATELIER', title: 'Craftsmanship', to: '/discover', image: '/images/brand/apparel-blazer-label.jpg' },
      ],
    },
    {
      id: 'sale',
      label: 'Sale',
      accent: 'gold',
      heading: 'WOMEN SEASONAL EDIT',
      links: [
        { label: "Shop All Women's Sale", to: '/category/sale/women-edit' },
        { label: 'Accessories Sale', to: '/category/sale/accessories-edit' },
      ],
      featuredTiles: [
        { id: 'w-sl-1', eyebrow: 'SEASONAL EDIT', title: 'Womenswear Sale', to: '/category/sale/women-edit', image: '/images/products/women-trench-coat.jpg' },
        { id: 'w-sl-2', eyebrow: 'LIMITED', title: 'Accessories Sale', to: '/category/sale/accessories-edit', image: '/images/brand/accessory-eyewear-loafer.jpg' },
        { id: 'w-sl-3', eyebrow: 'NEW IN', title: 'Latest Arrivals', to: '/category/women', image: '/images/products/women-quilted-vest.jpg' },
      ],
    },
  ],
  men: [
    {
      id: 'whats-new',
      label: "What's New",
      heading: "MEN'S WHAT'S NEW",
      links: [
        { label: 'New Arrivals', to: '/category/men' },
        { label: 'The Polo Shop', to: '/category/men/polo-shirts' },
        { label: 'Winter Tailoring', to: '/category/men/tailoring' },
        { label: 'Cable Shop', to: '/category/men/sweaters' },
        { label: 'Gifts For Him', to: '/category/gifts/for-him' },
      ],
      featuredTiles: [
        { id: 'm-wn-1', eyebrow: 'THE POLO SHOP', title: 'Iconic Polos', to: '/category/men/polo-shirts', image: '/images/products/men-quarterzip-pullover.jpg' },
        { id: 'm-wn-2', eyebrow: 'OUTERWEAR', title: 'Wool Overcoats', to: '/category/men/coats-jackets', image: '/images/products/men-wool-overcoat.jpg' },
        { id: 'm-wn-3', eyebrow: 'GIFTING', title: 'For Him', to: '/category/gifts/for-him', image: '/images/products/hero-signature-gifting.jpg' },
      ],
    },
    {
      id: 'gifts',
      label: 'Gifts',
      accent: 'gold',
      heading: 'GIFTS FOR HIM',
      links: [
        { label: 'All Gifts For Him', to: '/category/gifts/for-him' },
        { label: 'Polo & Knitwear Gifts', to: '/category/men/polo-shirts' },
        { label: 'Leather Goods', to: '/category/gifts/leather-goods' },
        { label: 'Watches & Fragrance', to: '/category/men/watches' },
        { label: 'Gift Cards', to: '/category/gifts/gift-cards' },
      ],
      featuredTiles: [
        { id: 'm-g-1', eyebrow: 'GIFTING', title: 'Cashmere Sets', to: '/category/gifts/for-him', image: '/images/products/hero-signature-gifting.jpg' },
        { id: 'm-g-2', eyebrow: 'LEATHER', title: 'Belts & Wallets', to: '/category/gifts/leather-goods', image: '/images/brand/accessory-leather-goods.jpg' },
        { id: 'm-g-3', eyebrow: 'KNITWEAR', title: 'Quarter-Zips', to: '/category/men/sweaters', image: '/images/products/men-quarterzip-pullover.jpg' },
      ],
    },
    {
      id: 'clothing',
      label: 'Clothing',
      heading: "MEN'S CLOTHING",
      links: [
        { label: 'All Clothing', to: '/category/men' },
        { label: 'Polo Shirts', to: '/category/men/polo-shirts' },
        { label: 'Rugby Shirts', to: '/category/men/polo-shirts' },
        { label: 'Sweaters', to: '/category/men/sweaters' },
        { label: 'Coats & Jackets', to: '/category/men/coats-jackets' },
        { label: 'Casual Shirts', to: '/category/men/shirts' },
        { label: 'Hoodies & Sweatshirts', to: '/category/men/sweatshirts' },
        { label: 'T-Shirts', to: '/category/men/polo-shirts' },
      ],
      secondaryLinks: [
        { label: 'Suits & Blazers', to: '/category/men/tailoring' },
        { label: 'Dress Shirts', to: '/category/men/shirts' },
        { label: 'Pants & Chinos', to: '/category/men/pants' },
        { label: 'Jeans & Denim', to: '/category/men/pants' },
        { label: 'Shorts & Swimwear', to: '/category/men/pants' },
        { label: 'Matching Sets', to: '/category/men/sweatshirts' },
        { label: 'Sleepwear & Lounge', to: '/category/men/sweatshirts' },
        { label: 'Vintage & Archive', to: '/discover' },
      ],
      featuredTiles: [
        { id: 'm-cl-1', eyebrow: 'MAISON SOLÈNE POLO', title: 'Tailored Classics', to: '/category/men/polo-shirts', image: '/images/products/men-wool-overcoat.jpg' },
      ],
    },
    {
      id: 'big-tall',
      label: 'Big & Tall',
      heading: 'BIG & TALL',
      links: [
        { label: 'All Big & Tall', to: '/category/men' },
        { label: 'Big & Tall Polo Shirts', to: '/category/men/polo-shirts' },
        { label: 'Big & Tall Sweaters', to: '/category/men/sweaters' },
        { label: 'Big & Tall Coats & Jackets', to: '/category/men/coats-jackets' },
      ],
      featuredTiles: [
        { id: 'm-bt-1', eyebrow: 'BIG & TALL', title: 'Quarter-Zips', to: '/category/men/sweaters', image: '/images/products/men-quarterzip-pullover.jpg' },
        { id: 'm-bt-2', eyebrow: 'OUTERWEAR', title: 'Overcoats', to: '/category/men/coats-jackets', image: '/images/products/men-wool-overcoat.jpg' },
        { id: 'm-bt-3', eyebrow: 'TAILORING', title: 'Blazers', to: '/category/men/tailoring', image: '/images/brand/apparel-blazer-label.jpg' },
      ],
    },
    {
      id: 'shoes',
      label: 'Shoes',
      heading: "MEN'S FOOTWEAR",
      links: [
        { label: 'All Shoes', to: '/category/men/shoes' },
        { label: 'Suede Driving Loafers', to: '/category/men/shoes' },
        { label: 'Dress Shoes & Boots', to: '/category/men/shoes' },
      ],
      featuredTiles: [
        { id: 'm-sh-1', eyebrow: 'FOOTWEAR', title: 'MS-Bar Loafers', to: '/category/men/shoes', image: '/images/brand/accessory-eyewear-loafer.jpg' },
        { id: 'm-sh-2', eyebrow: 'LEATHER', title: 'Belts & Wallets', to: '/category/men/accessories', image: '/images/brand/accessory-leather-goods.jpg' },
        { id: 'm-sh-3', eyebrow: 'CRAFT', title: 'Brass Details', to: '/discover', image: '/images/brand/apparel-buttons-buckle.jpg' },
      ],
    },
    {
      id: 'accessories',
      label: 'Bags & Accessories',
      heading: 'BAGS & ACCESSORIES',
      links: [
        { label: 'All Accessories', to: '/category/men/accessories' },
        { label: 'Belts & Buckles', to: '/category/men/accessories' },
        { label: 'Wallets & Cardholders', to: '/category/men/accessories' },
        { label: 'Sunglasses', to: '/category/men/accessories' },
        { label: 'Hats & Scarves', to: '/category/men/sweaters' },
      ],
      featuredTiles: [
        { id: 'm-ac-1', eyebrow: 'LEATHER', title: 'Belts & Cardholders', to: '/category/men/accessories', image: '/images/brand/accessory-leather-goods.jpg' },
        { id: 'm-ac-2', eyebrow: 'EYEWEAR', title: 'Heritage Frames', to: '/category/men/accessories', image: '/images/brand/accessory-eyewear-loafer.jpg' },
        { id: 'm-ac-3', eyebrow: 'WINTER', title: 'Cashmere Sets', to: '/category/gifts/for-him', image: '/images/products/hero-signature-gifting.jpg' },
      ],
    },
    {
      id: 'watches',
      label: 'Watches',
      heading: 'FINE TIMEPIECES',
      links: [
        { label: 'All Maison Solène Watches', to: '/category/men/watches' },
        { label: 'Stirrup & Dress Watches', to: '/category/men/watches' },
        { label: 'Brushed Brass Heritage Chronographs', to: '/category/men/watches' },
      ],
      featuredTiles: [
        { id: 'm-wt-1', eyebrow: 'HOROLOGY', title: 'Atelier Timepieces', to: '/category/men/watches', image: '/images/brand/apparel-buttons-buckle.jpg' },
        { id: 'm-wt-2', eyebrow: 'LEATHER', title: 'Calfskin Straps', to: '/category/men/accessories', image: '/images/brand/accessory-leather-goods.jpg' },
        { id: 'm-wt-3', eyebrow: 'GIFTING', title: 'Valet Boxes', to: '/category/home/decor', image: '/images/brand/accessory-scarf-giftbox.jpg' },
      ],
    },
    {
      id: 'fragrance',
      label: 'Fragrance',
      heading: "MEN'S FRAGRANCE",
      links: [
        { label: 'All Men Fragrance', to: '/category/men/fragrance' },
        { label: 'Solène Pour Homme', to: '/category/men/fragrance' },
      ],
      featuredTiles: [
        { id: 'm-fr-1', eyebrow: 'FRAGRANCE', title: 'Pour Homme', to: '/category/men/fragrance', image: '/images/products/hero-signature-gifting.jpg' },
        { id: 'm-fr-2', eyebrow: 'GIFTING', title: 'Signature Box', to: '/category/gifts/for-him', image: '/images/brand/accessory-scarf-giftbox.jpg' },
        { id: 'm-fr-3', eyebrow: 'TAILORING', title: 'Atelier Edit', to: '/category/men/tailoring', image: '/images/brand/apparel-blazer-label.jpg' },
      ],
    },
    {
      id: 'create-your-own',
      label: 'Create Your Own',
      heading: 'CREATE YOUR OWN',
      links: [
        { label: 'Custom Monogrammed Polos', to: '/category/men/polo-shirts' },
        { label: 'Custom Cashmere Quarter-Zips', to: '/category/men/sweaters' },
        { label: 'Made-to-Measure Tailoring', to: '/category/men/tailoring' },
      ],
      featuredTiles: [
        { id: 'm-cyo-1', eyebrow: 'BESPOKE', title: 'MS Chest Crest', to: '/info/craftsmanship', image: '/images/brand/apparel-knit-embroidery.jpg' },
        { id: 'm-cyo-2', eyebrow: 'TAILORING', title: 'Woven Labels', to: '/info/craftsmanship', image: '/images/brand/apparel-blazer-label.jpg' },
        { id: 'm-cyo-3', eyebrow: 'HARDWARE', title: 'Engraved Brass', to: '/info/craftsmanship', image: '/images/brand/apparel-buttons-buckle.jpg' },
      ],
    },
    {
      id: 'our-brands',
      label: 'Our Brands',
      heading: 'OUR LINES',
      links: [
        { label: 'Maison Solène Polo', to: '/category/men/polo-shirts' },
        { label: 'Solène Atelier', to: '/category/men/tailoring' },
        { label: 'Solène Collection', to: '/category/men/coats-jackets' },
      ],
      featuredTiles: [
        { id: 'm-ob-1', eyebrow: 'SOLÈNE POLO', title: 'Classic Icons', to: '/category/men/polo-shirts', image: '/images/products/men-quarterzip-pullover.jpg' },
        { id: 'm-ob-2', eyebrow: 'ATELIER', title: 'Italian Tailoring', to: '/category/men/tailoring', image: '/images/brand/apparel-blazer-label.jpg' },
        { id: 'm-ob-3', eyebrow: 'COLLECTION', title: 'Winter Overcoats', to: '/category/men/coats-jackets', image: '/images/products/men-wool-overcoat.jpg' },
      ],
    },
    {
      id: 'sale',
      label: 'Sale',
      accent: 'gold',
      heading: "MEN'S SALE",
      links: [
        { label: "Shop All Men's Sale", to: '/category/sale/men-edit' },
        { label: 'Accessories Sale', to: '/category/sale/accessories-edit' },
      ],
      featuredTiles: [
        { id: 'm-sl-1', eyebrow: 'SEASONAL EDIT', title: 'Menswear Sale', to: '/category/sale/men-edit', image: '/images/products/men-wool-overcoat.jpg' },
        { id: 'm-sl-2', eyebrow: 'KNITWEAR', title: 'Pullover Sale', to: '/category/sale/men-edit', image: '/images/products/men-quarterzip-pullover.jpg' },
        { id: 'm-sl-3', eyebrow: 'LEATHER', title: 'Belt Sale', to: '/category/sale/accessories-edit', image: '/images/brand/accessory-leather-goods.jpg' },
      ],
    },
  ],
  'kids-baby': [
    {
      id: 'whats-new',
      label: "What's New",
      heading: "KIDS & BABY WHAT'S NEW",
      links: [
        { label: 'All Kids & Baby', to: '/category/kids-baby' },
        { label: 'Holiday Family Dressing', to: '/category/kids-baby/knitwear' },
        { label: 'The Kids Polo Shop', to: '/category/kids-baby/polo-shirts' },
        { label: 'Heirloom Baby Gifts', to: '/category/kids-baby/baby' },
      ],
      featuredTiles: [
        { id: 'k-wn-1', eyebrow: 'KIDS', title: 'Heirloom Knits', to: '/category/kids-baby/knitwear', image: '/images/products/kids-knit-cardigan.jpg' },
        { id: 'k-wn-2', eyebrow: 'NEWBORN', title: 'Baby Keepsakes', to: '/category/kids-baby/baby', image: '/images/brand/accessory-scarf-giftbox.jpg' },
        { id: 'k-wn-3', eyebrow: 'OUTERWEAR', title: 'Heritage Coats', to: '/category/kids-baby/outerwear', image: '/images/brand/apparel-buttons-buckle.jpg' },
      ],
    },
    {
      id: 'gifts',
      label: 'Gifts',
      accent: 'gold',
      heading: 'KIDS & BABY GIFTS',
      links: [
        { label: 'All Kids Gifts', to: '/category/gifts/kids-gifts' },
        { label: 'Newborn Gift Boxes', to: '/category/kids-baby/baby' },
        { label: 'Cashmere Baby Blankets', to: '/category/kids-baby/baby' },
      ],
      featuredTiles: [
        { id: 'k-g-1', eyebrow: 'GIFTING', title: 'Baby Box Sets', to: '/category/kids-baby/baby', image: '/images/brand/accessory-scarf-giftbox.jpg' },
        { id: 'k-g-2', eyebrow: 'KNITWEAR', title: 'Cable Cardigans', to: '/category/kids-baby/knitwear', image: '/images/products/kids-knit-cardigan.jpg' },
        { id: 'k-g-3', eyebrow: 'WINTER', title: 'Beanie & Scarf', to: '/category/kids-baby/accessories', image: '/images/products/hero-signature-gifting.jpg' },
      ],
    },
    {
      id: 'boys',
      label: 'Boys',
      heading: 'BOYS (SIZES 2T–20)',
      links: [
        { label: 'All Boys', to: '/category/kids-baby/boys' },
        { label: 'Boys Polo Shirts', to: '/category/kids-baby/polo-shirts' },
        { label: 'Boys Sweaters & Quarter-Zips', to: '/category/kids-baby/knitwear' },
        { label: 'Boys Coats & Jackets', to: '/category/kids-baby/outerwear' },
      ],
      featuredTiles: [
        { id: 'k-b-1', eyebrow: 'BOYS', title: 'Polo Classics', to: '/category/kids-baby/boys', image: '/images/products/kids-knit-cardigan.jpg' },
        { id: 'k-b-2', eyebrow: 'OUTERWEAR', title: 'Brass-Button Coats', to: '/category/kids-baby/outerwear', image: '/images/brand/apparel-buttons-buckle.jpg' },
        { id: 'k-b-3', eyebrow: 'ACCESSORIES', title: 'Cold Weather', to: '/category/kids-baby/accessories', image: '/images/products/hero-signature-gifting.jpg' },
      ],
    },
    {
      id: 'girls',
      label: 'Girls',
      heading: 'GIRLS (SIZES 2T–16)',
      links: [
        { label: 'All Girls', to: '/category/kids-baby/girls' },
        { label: 'Girls Cable Cardigans', to: '/category/kids-baby/knitwear' },
        { label: 'Girls Polo Shirts & Dresses', to: '/category/kids-baby/polo-shirts' },
        { label: 'Girls Coats & Trench', to: '/category/kids-baby/outerwear' },
      ],
      featuredTiles: [
        { id: 'k-gr-1', eyebrow: 'GIRLS', title: 'Cable Cardigans', to: '/category/kids-baby/girls', image: '/images/products/kids-knit-cardigan.jpg' },
        { id: 'k-gr-2', eyebrow: 'KNITWEAR', title: 'Cashmere Sweaters', to: '/category/kids-baby/knitwear', image: '/images/brand/apparel-knit-embroidery.jpg' },
        { id: 'k-gr-3', eyebrow: 'GIFTING', title: 'Signature Boxes', to: '/category/kids-baby/baby', image: '/images/brand/accessory-scarf-giftbox.jpg' },
      ],
    },
    {
      id: 'baby',
      label: 'Baby',
      heading: 'BABY (0–24 MONTHS)',
      links: [
        { label: 'All Baby', to: '/category/kids-baby/baby' },
        { label: 'Cashmere Baby Blankets', to: '/category/kids-baby/baby' },
        { label: 'Newborn Keepsake Boxes', to: '/category/kids-baby/baby' },
      ],
      featuredTiles: [
        { id: 'k-bb-1', eyebrow: 'BABY', title: 'Cashmere Blankets', to: '/category/kids-baby/baby', image: '/images/products/home-cashmere-throw.jpg' },
        { id: 'k-bb-2', eyebrow: 'KEEPSAKES', title: 'Gift Sets', to: '/category/kids-baby/baby', image: '/images/brand/accessory-scarf-giftbox.jpg' },
        { id: 'k-bb-3', eyebrow: 'KNITS', title: 'First Cardigans', to: '/category/kids-baby/knitwear', image: '/images/products/kids-knit-cardigan.jpg' },
      ],
    },
    {
      id: 'create-your-own',
      label: 'Create Your Own',
      heading: 'KIDS CUSTOM MONOGRAM',
      links: [
        { label: 'Monogrammed Kids Polos', to: '/category/kids-baby/polo-shirts' },
        { label: 'Embroidered Baby Blankets', to: '/category/kids-baby/baby' },
      ],
      featuredTiles: [
        { id: 'k-cyo-1', eyebrow: 'BESPOKE', title: 'MS Embroidery', to: '/info/craftsmanship', image: '/images/brand/apparel-knit-embroidery.jpg' },
      ],
    },
    {
      id: 'sale',
      label: 'Sale',
      accent: 'gold',
      heading: 'KIDS & BABY SALE',
      links: [{ label: 'Shop All Kids & Baby Sale', to: '/category/sale/kids-edit' }],
      featuredTiles: [
        { id: 'k-sl-1', eyebrow: 'SEASONAL EDIT', title: 'Kids & Baby Sale', to: '/category/sale/kids-edit', image: '/images/products/kids-knit-cardigan.jpg' },
      ],
    },
  ],
  home: [
    {
      id: 'whats-new',
      label: "What's New",
      heading: "HOME WHAT'S NEW",
      links: [
        { label: 'Shop All Home', to: '/category/home' },
        { label: 'Holiday Entertaining', to: '/category/home/dining' },
        { label: 'Winter Cashmere Throws', to: '/category/home/throws-pillows' },
        { label: 'Home Gifts', to: '/category/gifts/for-home' },
      ],
      featuredTiles: [
        { id: 'h-wn-1', eyebrow: 'LIVING', title: 'Cashmere Throws', to: '/category/home/throws-pillows', image: '/images/products/home-cashmere-throw.jpg' },
        { id: 'h-wn-2', eyebrow: 'TABLE', title: 'Silk Entertaining', to: '/category/home/dining', image: '/images/brand/accessory-scarf-giftbox.jpg' },
        { id: 'h-wn-3', eyebrow: 'GIFTING', title: 'Home Suites', to: '/category/home/decor', image: '/images/products/hero-signature-gifting.jpg' },
      ],
    },
    {
      id: 'bedding',
      label: 'Bedding',
      heading: 'BEDDING & LINENS',
      links: [
        { label: 'All Bedding', to: '/category/home/bedding' },
        { label: 'Cashmere Bed Blankets', to: '/category/home/bedding' },
        { label: 'Throws & Monogram Pillows', to: '/category/home/throws-pillows' },
      ],
      featuredTiles: [
        { id: 'h-bd-1', eyebrow: 'BEDROOM', title: 'Cashmere Blankets', to: '/category/home/bedding', image: '/images/products/home-cashmere-throw.jpg' },
        { id: 'h-bd-2', eyebrow: 'LINEN', title: 'MS Pillows', to: '/category/home/throws-pillows', image: '/images/brand/apparel-knit-embroidery.jpg' },
      ],
    },
    {
      id: 'bath',
      label: 'Towels & Robes',
      heading: 'BATH & ROBES',
      links: [
        { label: 'All Towels & Robes', to: '/category/home/bath' },
        { label: 'Monogrammed Bath Linens', to: '/category/home/bath' },
      ],
      featuredTiles: [
        { id: 'h-bt-1', eyebrow: 'BATH', title: 'Plush Robes', to: '/category/home/bath', image: '/images/brand/apparel-knit-embroidery.jpg' },
      ],
    },
    {
      id: 'dining',
      label: 'Dining & Entertaining',
      heading: 'DINING & ENTERTAINING',
      links: [
        { label: 'All Dining', to: '/category/home/dining' },
        { label: 'Jacquard Table Linens', to: '/category/home/dining' },
        { label: 'Serving & Barware', to: '/category/home/dining' },
      ],
      featuredTiles: [
        { id: 'h-dn-1', eyebrow: 'TABLE', title: 'Silk Jacquard', to: '/category/home/dining', image: '/images/brand/accessory-scarf-giftbox.jpg' },
      ],
    },
    {
      id: 'decor',
      label: 'Décor, Lighting & Rugs',
      heading: 'DÉCOR, LIGHTING & RUGS',
      links: [
        { label: 'Objects & Valet Boxes', to: '/category/home/decor' },
        { label: 'Lighting & Candle Holders', to: '/category/home/lighting' },
        { label: 'Rugs & Woven Textiles', to: '/category/home/rugs' },
        { label: 'Home Fragrance', to: '/category/home/fragrance' },
      ],
      featuredTiles: [
        { id: 'h-dc-1', eyebrow: 'OBJECTS', title: 'Navy Valet Boxes', to: '/category/home/decor', image: '/images/brand/accessory-scarf-giftbox.jpg' },
        { id: 'h-dc-2', eyebrow: 'LIVING', title: 'Woven Textiles', to: '/category/home/rugs', image: '/images/products/home-cashmere-throw.jpg' },
      ],
    },
    {
      id: 'sale',
      label: 'Sale',
      accent: 'gold',
      heading: 'HOME SALE',
      links: [{ label: 'Shop All Home Sale', to: '/category/sale/home-edit' }],
      featuredTiles: [
        { id: 'h-sl-1', eyebrow: 'HOME EDIT', title: 'Seasonal Privileges', to: '/category/sale/home-edit', image: '/images/products/home-cashmere-throw.jpg' },
      ],
    },
  ],
  gifts: [
    {
      id: 'for-everyone',
      label: 'For Everyone',
      accent: 'gold',
      heading: 'GIFTS BY RECIPIENT',
      links: [
        { label: 'All Signature Gifts', to: '/category/gifts' },
        { label: 'Gifts For Her', to: '/category/gifts/for-her' },
        { label: 'Gifts For Him', to: '/category/gifts/for-him' },
        { label: 'Boys & Girls Gifts', to: '/category/gifts/kids-gifts' },
        { label: 'Baby Gifts', to: '/category/kids-baby/baby' },
        { label: 'Home Gifts', to: '/category/gifts/for-home' },
      ],
      featuredTiles: [
        { id: 'g-fe-1', eyebrow: 'FOR HER', title: 'Luxury Gifts For Her', to: '/category/gifts/for-her', image: '/images/brand/accessory-handbag-clasp.jpg' },
        { id: 'g-fe-2', eyebrow: 'FOR HIM', title: 'Luxury Gifts For Him', to: '/category/gifts/for-him', image: '/images/products/hero-signature-gifting.jpg' },
        { id: 'g-fe-3', eyebrow: 'PRESENTATION', title: 'Signature Box', to: '/category/gifts', image: '/images/brand/accessory-scarf-giftbox.jpg' },
      ],
    },
    {
      id: 'curated-shops',
      label: 'Curated Shops',
      heading: 'THE GIFT GUIDE SHOPS',
      links: [
        { label: 'Our Favorites', to: '/category/gifts' },
        { label: 'Cable Shop', to: '/category/women/sweaters' },
        { label: 'Easy Gifts', to: '/category/gifts' },
        { label: 'Ready to Gift Leather Goods', to: '/category/gifts/leather-goods' },
        { label: 'Family Style', to: '/category/kids-baby' },
      ],
      featuredTiles: [
        { id: 'g-cs-1', eyebrow: 'CABLE SHOP', title: 'Iconic Cashmere', to: '/category/women/sweaters', image: '/images/products/women-cashmere-sweater.jpg' },
        { id: 'g-cs-2', eyebrow: 'LEATHER', title: 'Belt & Cardholder', to: '/category/gifts/leather-goods', image: '/images/brand/accessory-leather-goods.jpg' },
      ],
    },
    {
      id: 'gift-cards',
      label: 'Gift Cards & Services',
      heading: 'AT YOUR SERVICE',
      links: [
        { label: 'Gift Cards', to: '/category/gifts/gift-cards' },
        { label: 'Complimentary Navy Gift Boxes', to: '/info/shipping-delivery' },
        { label: 'Book a Private Styling Appointment', to: '/stores' },
      ],
      featuredTiles: [
        { id: 'g-gc-1', eyebrow: 'GIFT CARDS', title: 'Signature Sleeve', to: '/category/gifts/gift-cards', image: '/images/brand/accessory-scarf-giftbox.jpg' },
      ],
    },
  ],
  discover: [
    {
      id: 'world-of-ms',
      label: 'World of Maison Solène',
      heading: 'DISCOVER THE HOUSE',
      links: [
        { label: "What's New", to: '/discover' },
        { label: 'Our Story', to: '/info/about' },
        { label: 'Solène Magazine', to: '/discover' },
        { label: 'Timeless by Design', to: '/info/craftsmanship' },
        { label: 'Craftsmanship & Logo Signature', to: '/info/craftsmanship' },
      ],
      secondaryLinks: [
        { label: "Men's World", to: '/category/men' },
        { label: "Women's World", to: '/category/women' },
        { label: 'Maison Solène Home', to: '/category/home' },
        { label: 'Boutiques & Flagships', to: '/stores' },
        { label: 'Private Salons & Café', to: '/stores' },
      ],
      featuredTiles: [
        { id: 'd-w-1', eyebrow: 'FALL / HOLIDAY', title: 'The Solène Chronicles', to: '/discover', image: '/images/products/editorial-couple-knitwear.jpg' },
      ],
    },
  ],
  sale: [
    {
      id: 'seasonal-sale',
      label: 'All Sale',
      accent: 'gold',
      heading: 'PRIVATE SEASONAL EDIT',
      links: [
        { label: 'Shop All Sale', to: '/category/sale' },
        { label: "Women's Sale", to: '/category/sale/women-edit' },
        { label: "Men's Sale", to: '/category/sale/men-edit' },
        { label: 'Kids & Baby Sale', to: '/category/sale/kids-edit' },
        { label: 'Accessories Sale', to: '/category/sale/accessories-edit' },
        { label: 'Home Sale', to: '/category/sale/home-edit' },
      ],
      featuredTiles: [
        { id: 's-all-1', eyebrow: 'WOMEN', title: 'Womenswear Edit', to: '/category/sale/women-edit', image: '/images/products/women-trench-coat.jpg' },
        { id: 's-all-2', eyebrow: 'MEN', title: 'Menswear Edit', to: '/category/sale/men-edit', image: '/images/products/men-wool-overcoat.jpg' },
        { id: 's-all-3', eyebrow: 'HOME', title: 'Home Living Edit', to: '/category/sale/home-edit', image: '/images/products/home-cashmere-throw.jpg' },
      ],
    },
  ],
};

/* Mobile 3-level drill-down navigation tree — full parity across all 7 top items */
export interface MobileLevel3Link {
  label: string;
  to: string;
}

export interface MobileLevel2Group {
  id: string;
  label: string;
  accent?: 'gold';
  to?: string;
  children?: MobileLevel3Link[];
}

export interface MobileLevel1Item {
  id: string;
  label: string;
  accent?: 'gold';
  to?: string;
  groups?: MobileLevel2Group[];
  featured?: { eyebrow: string; title: string; to: string; image: string }[];
}

export const MOBILE_MENU_TREE: MobileLevel1Item[] = [
  {
    id: 'men',
    label: 'Men',
    groups: [
      { id: 'm-new', label: "What's New", to: '/category/men' },
      { id: 'm-gifts', label: 'Gifts', accent: 'gold', to: '/category/gifts/for-him' },
      {
        id: 'm-clothing',
        label: 'Clothing',
        children: [
          { label: 'All Clothing', to: '/category/men' },
          { label: 'Polo Shirts', to: '/category/men/polo-shirts' },
          { label: 'Sweaters', to: '/category/men/sweaters' },
          { label: 'Coats & Jackets', to: '/category/men/coats-jackets' },
          { label: 'Casual & Dress Shirts', to: '/category/men/shirts' },
          { label: 'Hoodies & Sweatshirts', to: '/category/men/sweatshirts' },
          { label: 'Suits & Blazers', to: '/category/men/tailoring' },
          { label: 'Pants & Jeans', to: '/category/men/pants' },
        ],
      },
      { id: 'm-big-tall', label: 'Big & Tall', to: '/category/men' },
      { id: 'm-shoes', label: 'Shoes', to: '/category/men/shoes' },
      { id: 'm-acc', label: 'Bags & Accessories', to: '/category/men/accessories' },
      { id: 'm-watches', label: 'Watches', to: '/category/men/watches' },
      { id: 'm-frag', label: 'Fragrance', to: '/category/men/fragrance' },
      { id: 'm-cyo', label: 'Create Your Own', to: '/info/craftsmanship' },
      { id: 'm-brands', label: 'Our Brands', to: '/discover' },
      { id: 'm-sale', label: 'Sale', accent: 'gold', to: '/category/sale/men-edit' },
    ],
    featured: [
      { eyebrow: 'MEN', title: 'Tailored Overcoats', to: '/category/men/coats-jackets', image: '/images/products/men-wool-overcoat.jpg' },
      { eyebrow: 'THE POLO SHOP', title: 'Iconic Polos & Knits', to: '/category/men/polo-shirts', image: '/images/products/men-quarterzip-pullover.jpg' },
    ],
  },
  {
    id: 'women',
    label: 'Women',
    groups: [
      { id: 'w-new', label: "What's New", to: '/category/women' },
      { id: 'w-gifts', label: 'Gifts', accent: 'gold', to: '/category/gifts/for-her' },
      {
        id: 'w-clothing',
        label: 'Clothing',
        children: [
          { label: 'All Clothing', to: '/category/women' },
          { label: 'Polo Shirts', to: '/category/women/polo-shirts' },
          { label: 'Sweaters', to: '/category/women/sweaters' },
          { label: 'Dresses & Jumpsuits', to: '/category/women/dresses' },
          { label: 'Coats & Jackets', to: '/category/women/jackets' },
          { label: 'Shirts & Blouses', to: '/category/women/shirts-blouses' },
          { label: 'Blazers', to: '/category/women/blazers' },
          { label: 'Sweatshirts & Sweatpants', to: '/category/women/sweatshirts' },
          { label: 'Pants & Jeans', to: '/category/women/pants' },
          { label: 'Skirts', to: '/category/women/skirts' },
        ],
      },
      { id: 'w-petite', label: 'Petite (Sizes 0P-14P)', to: '/category/women' },
      { id: 'w-ext', label: 'Extended Sizes (00-22)', to: '/category/women' },
      { id: 'w-bags', label: 'Bags', to: '/category/women/bags' },
      { id: 'w-shoes', label: 'Shoes', to: '/category/women/shoes' },
      { id: 'w-acc', label: 'Accessories', to: '/category/women/accessories' },
      { id: 'w-frag', label: 'Fragrance', to: '/category/women/fragrance' },
      { id: 'w-cyo', label: 'Create Your Own', to: '/info/craftsmanship' },
      { id: 'w-brands', label: 'Our Brands', to: '/discover' },
      { id: 'w-sale', label: 'Sale', accent: 'gold', to: '/category/sale/women-edit' },
    ],
    featured: [
      { eyebrow: 'WOMEN', title: 'Cable Shop', to: '/category/women/sweaters', image: '/images/products/women-cashmere-sweater.jpg' },
      { eyebrow: 'ATELIER', title: 'Signature Bags', to: '/category/women/bags', image: '/images/brand/accessory-handbag-clasp.jpg' },
    ],
  },
  {
    id: 'kids-baby',
    label: 'Kids & Baby',
    groups: [
      { id: 'k-all', label: 'All Kids & Baby', to: '/category/kids-baby' },
      {
        id: 'k-boys',
        label: 'Boys',
        children: [
          { label: 'All Boys', to: '/category/kids-baby/boys' },
          { label: 'Boys Polo Shirts', to: '/category/kids-baby/polo-shirts' },
          { label: 'Boys Knitwear', to: '/category/kids-baby/knitwear' },
          { label: 'Boys Outerwear', to: '/category/kids-baby/outerwear' },
        ],
      },
      {
        id: 'k-girls',
        label: 'Girls',
        children: [
          { label: 'All Girls', to: '/category/kids-baby/girls' },
          { label: 'Girls Cable Cardigans', to: '/category/kids-baby/knitwear' },
          { label: 'Girls Polo Shirts', to: '/category/kids-baby/polo-shirts' },
          { label: 'Girls Outerwear', to: '/category/kids-baby/outerwear' },
        ],
      },
      { id: 'k-baby', label: 'Baby Gifts', to: '/category/kids-baby/baby' },
      { id: 'k-sale', label: 'Kids Sale', accent: 'gold', to: '/category/sale/kids-edit' },
    ],
    featured: [
      { eyebrow: 'KIDS', title: 'Heirloom Knits', to: '/category/kids-baby/knitwear', image: '/images/products/kids-knit-cardigan.jpg' },
      { eyebrow: 'BABY', title: 'Keepsake Boxes', to: '/category/kids-baby/baby', image: '/images/brand/accessory-scarf-giftbox.jpg' },
    ],
  },
  {
    id: 'home',
    label: 'Home',
    groups: [
      { id: 'h-all', label: 'All Home', to: '/category/home' },
      {
        id: 'h-bedding-group',
        label: 'Bedding & Bath',
        children: [
          { label: 'Bedding', to: '/category/home/bedding' },
          { label: 'Throws & Pillows', to: '/category/home/throws-pillows' },
          { label: 'Towels & Robes', to: '/category/home/bath' },
        ],
      },
      {
        id: 'h-living-group',
        label: 'Dining & Décor',
        children: [
          { label: 'Dining & Entertaining', to: '/category/home/dining' },
          { label: 'Objects & Valet Boxes', to: '/category/home/decor' },
          { label: 'Lighting', to: '/category/home/lighting' },
          { label: 'Rugs & Textiles', to: '/category/home/rugs' },
          { label: 'Home Fragrance', to: '/category/home/fragrance' },
        ],
      },
      { id: 'h-sale', label: 'Home Sale', accent: 'gold', to: '/category/sale/home-edit' },
    ],
    featured: [
      { eyebrow: 'HOME', title: 'Cashmere Throws', to: '/category/home/throws-pillows', image: '/images/products/home-cashmere-throw.jpg' },
      { eyebrow: 'TABLE', title: 'Silk Jacquard', to: '/category/home/dining', image: '/images/brand/accessory-scarf-giftbox.jpg' },
    ],
  },
  {
    id: 'gifts',
    label: 'Gifts',
    accent: 'gold',
    groups: [
      { id: 'g-all', label: 'All Signature Gifts', to: '/category/gifts' },
      {
        id: 'g-recipient',
        label: 'Shop By Recipient',
        children: [
          { label: 'Gifts For Her', to: '/category/gifts/for-her' },
          { label: 'Gifts For Him', to: '/category/gifts/for-him' },
          { label: 'Boys & Girls Gifts', to: '/category/gifts/kids-gifts' },
          { label: 'Home Gifts', to: '/category/gifts/for-home' },
        ],
      },
      { id: 'g-leather', label: 'Leather Goods', to: '/category/gifts/leather-goods' },
      { id: 'g-cards', label: 'Gift Cards', to: '/category/gifts/gift-cards' },
    ],
    featured: [
      { eyebrow: 'GIFT GUIDE', title: 'Signature Box', to: '/category/gifts', image: '/images/products/hero-signature-gifting.jpg' },
      { eyebrow: 'FOR HER', title: 'Clasp Handbags', to: '/category/gifts/for-her', image: '/images/brand/accessory-handbag-clasp.jpg' },
    ],
  },
  {
    id: 'discover',
    label: 'Discover',
    groups: [
      { id: 'd-new', label: "What's New", to: '/discover' },
      { id: 'd-craft', label: 'Craftsmanship & Logo Signature', to: '/info/craftsmanship' },
      { id: 'd-story', label: 'Our Story', to: '/info/about' },
      { id: 'd-stores', label: 'Boutiques & Private Salons', to: '/stores' },
    ],
    featured: [
      { eyebrow: 'THE HOUSE', title: 'World of Maison Solène', to: '/discover', image: '/images/products/editorial-couple-knitwear.jpg' },
    ],
  },
  {
    id: 'sale',
    label: 'Sale',
    accent: 'gold',
    groups: [
      { label: 'Shop All Sale', id: 's-all', to: '/category/sale' },
      { label: "Women's Sale", id: 's-women', to: '/category/sale/women-edit' },
      { label: "Men's Sale", id: 's-men', to: '/category/sale/men-edit' },
      { label: 'Kids & Baby Sale', id: 's-kids', to: '/category/sale/kids-edit' },
      { label: 'Accessories Sale', id: 's-acc', to: '/category/sale/accessories-edit' },
      { label: 'Home Sale', id: 's-home', to: '/category/sale/home-edit' },
    ],
    featured: [
      { eyebrow: 'SEASONAL EDIT', title: 'Womenswear Sale', to: '/category/sale/women-edit', image: '/images/products/women-trench-coat.jpg' },
      { eyebrow: 'SEASONAL EDIT', title: 'Menswear Sale', to: '/category/sale/men-edit', image: '/images/products/men-wool-overcoat.jpg' },
    ],
  },
];

export interface FooterColumn {
  id: string;
  heading: string;
  links: { label: string; to: string; action?: 'live-chat' }[];
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    id: 'customer-service',
    heading: 'CUSTOMER SERVICE',
    links: [
      { label: 'My Account', to: '/account' },
      { label: 'Live Chat', to: '#live-chat', action: 'live-chat' },
      { label: 'Client Support', to: '/info/client-support' },
      { label: 'Shipping & Delivery', to: '/info/shipping-delivery' },
      { label: 'Returns & Exchanges Policy', to: '/info/returns-policy' },
      { label: 'Start a Free Return or Exchange', to: '/info/returns-policy' },
      { label: 'Check Order Status', to: '/account' },
      { label: 'Gift Cards', to: '/category/gifts/gift-cards' },
    ],
  },
  {
    id: 'company',
    heading: 'COMPANY',
    links: [
      { label: 'About Maison Solène', to: '/info/about' },
      { label: 'Careers', to: '/info/careers' },
      { label: 'World of Maison Solène', to: '/discover' },
      { label: 'Craftsmanship & Logo Signature', to: '/info/craftsmanship' },
      { label: 'Sustainability & Ethics', to: '/info/sustainability' },
      { label: 'Protecting Our Heritage', to: '/info/about' },
      { label: 'Satisfaction Guarantee', to: '/info/client-support' },
    ],
  },
  {
    id: 'more',
    heading: 'MORE FROM MAISON SOLÈNE',
    links: [
      { label: 'Personalize Your Experience', to: '/account' },
      { label: 'Find a Boutique', to: '/stores' },
      { label: 'Book a Private Appointment', to: '/stores' },
      { label: 'Mobile Experience', to: '/info/mobile-experience' },
      { label: 'Sitemap', to: '/info/sitemap' },
      { label: 'Contact Us', to: '/info/client-support' },
    ],
  },
];

export const LEGAL_LINKS = [
  { label: 'Company Information', to: '/info/about' },
  { label: 'Terms of Use', to: '/info/terms' },
  { label: 'Privacy Notice', to: '/info/privacy' },
  { label: 'Privacy Rights Request', to: '/info/privacy' },
  { label: 'Supply Chain Transparency', to: '/info/sustainability' },
  { label: 'Your Privacy Choices', to: '/info/privacy' },
  { label: 'Accessibility Statement', to: '/info/accessibility' },
];
