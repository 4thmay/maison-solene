import type { DepartmentSlug } from './slots';

export interface TopNavItem {
  id: string;
  label: string;
  to: string;
  department?: DepartmentSlug;
  accent?: 'gold';
}

export const TOP_NAV_ITEMS: TopNavItem[] = [
  { id: 'men', label: 'MEN', to: '/category/men', department: 'men' },
  { id: 'women', label: 'WOMEN', to: '/category/women', department: 'women' },
  { id: 'kids-baby', label: 'KIDS & BABY', to: '/category/kids-baby', department: 'kids-baby' },
  { id: 'home', label: 'HOME', to: '/category/home', department: 'home' },
  { id: 'gifts', label: 'GIFTS', to: '/category/gifts', department: 'gifts', accent: 'gold' },
  { id: 'discover', label: 'DISCOVER', to: '/discover' },
  { id: 'sale', label: 'SALE', to: '/category/sale', department: 'sale', accent: 'gold' },
];

export interface MegaMenuRailItem {
  id: string;
  label: string;
  accent?: 'gold';
  heading: string;
  links: { label: string; to: string }[];
  secondaryLinks?: { label: string; to: string }[];
  featuredTiles: { eyebrow: string; title: string; to: string; image: string }[];
}

export const MEGA_MENU_DATA: Record<DepartmentSlug, MegaMenuRailItem[]> = {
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
        { eyebrow: 'GIFTING', title: 'Our Favorites', to: '/category/gifts/for-her', image: '/images/brand/accessory-handbag-clasp.jpg' },
        { eyebrow: 'MAISON SOLÈNE POLO', title: 'Holiday Dressing', to: '/category/women/dresses', image: '/images/products/women-navy-dress.jpg' },
        { eyebrow: 'MAISON SOLÈNE', title: 'The Gift Guide', to: '/category/gifts', image: '/images/products/hero-signature-gifting.jpg' },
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
        { eyebrow: 'GIFTING', title: 'For Her', to: '/category/gifts/for-her', image: '/images/brand/accessory-scarf-giftbox.jpg' },
        { eyebrow: 'CABLE SHOP', title: 'Cashmere Icons', to: '/category/women/sweaters', image: '/images/products/women-cashmere-sweater.jpg' },
        { eyebrow: 'CARDS', title: 'Gift Cards', to: '/category/gifts/gift-cards', image: '/images/products/hero-signature-gifting.jpg' },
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
        { label: 'Skirts', to: '/category/women/dresses' },
        { label: 'Sleepwear', to: '/category/women/sweatshirts' },
        { label: 'Shorts', to: '/category/women/pants' },
        { label: 'Vintage & Archive', to: '/discover' },
      ],
      featuredTiles: [
        { eyebrow: 'MAISON SOLÈNE POLO', title: 'New Arrivals', to: '/category/women/polo-shirts', image: '/images/products/women-trench-coat.jpg' },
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
        { eyebrow: 'PETITE', title: 'Tailored Fit', to: '/category/women/blazers', image: '/images/products/women-navy-dress.jpg' },
        { eyebrow: 'KNITWEAR', title: 'Cable Sweaters', to: '/category/women/sweaters', image: '/images/products/women-cashmere-sweater.jpg' },
        { eyebrow: 'OUTERWEAR', title: 'Trench Coats', to: '/category/women/jackets', image: '/images/products/women-trench-coat.jpg' },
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
        { eyebrow: 'EXTENDED SIZES', title: 'Signature Classics', to: '/category/women', image: '/images/products/women-quilted-vest.jpg' },
        { eyebrow: 'TAILORING', title: 'Evening Dresses', to: '/category/women/dresses', image: '/images/products/women-navy-dress.jpg' },
        { eyebrow: 'KNITS', title: 'Cashmere Shop', to: '/category/women/sweaters', image: '/images/products/women-cashmere-sweater.jpg' },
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
        { eyebrow: 'SIGNATURE CLASP', title: 'The Solène Bag', to: '/category/women/bags', image: '/images/brand/accessory-handbag-clasp.jpg' },
        { eyebrow: 'LEATHER', title: 'Belts & Cardholders', to: '/category/women/accessories', image: '/images/brand/accessory-leather-goods.jpg' },
        { eyebrow: 'CRAFT', title: 'Hardware Details', to: '/discover', image: '/images/brand/apparel-buttons-buckle.jpg' },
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
        { eyebrow: 'FOOTWEAR', title: 'The MS Loafer', to: '/category/women/shoes', image: '/images/brand/accessory-eyewear-loafer.jpg' },
        { eyebrow: 'OUTERWEAR', title: 'Equestrian Edit', to: '/category/women/jackets', image: '/images/products/women-quilted-vest.jpg' },
        { eyebrow: 'DISCOVER', title: 'Craftsmanship', to: '/discover', image: '/images/brand/accessory-handbag-clasp.jpg' },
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
        { eyebrow: 'SILK', title: 'Jacquard Scarves', to: '/category/women/accessories', image: '/images/brand/accessory-scarf-giftbox.jpg' },
        { eyebrow: 'EYEWEAR', title: 'Tortoise Frames', to: '/category/women/accessories', image: '/images/brand/accessory-eyewear-loafer.jpg' },
        { eyebrow: 'LEATHER', title: 'MS Buckle Belts', to: '/category/women/accessories', image: '/images/brand/accessory-leather-goods.jpg' },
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
        { eyebrow: 'FRAGRANCE', title: 'Eau de Parfum', to: '/category/women/fragrance', image: '/images/brand/accessory-scarf-giftbox.jpg' },
        { eyebrow: 'GIFTING', title: 'Signature Box', to: '/category/gifts', image: '/images/products/hero-signature-gifting.jpg' },
        { eyebrow: 'HOME', title: 'Home Scents', to: '/category/home', image: '/images/products/home-cashmere-throw.jpg' },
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
        { eyebrow: 'BESPOKE', title: 'MS Embroidery', to: '/info/craftsmanship', image: '/images/brand/apparel-knit-embroidery.jpg' },
        { eyebrow: 'MONOGRAM', title: 'Brass Hardware', to: '/info/craftsmanship', image: '/images/brand/apparel-buttons-buckle.jpg' },
        { eyebrow: 'ATELIER', title: 'Woven Labels', to: '/info/craftsmanship', image: '/images/brand/apparel-blazer-label.jpg' },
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
        { eyebrow: 'SOLÈNE POLO', title: 'Timeless Icons', to: '/category/women/polo-shirts', image: '/images/products/women-cashmere-sweater.jpg' },
        { eyebrow: 'COLLECTION', title: 'Runway Tailoring', to: '/category/women/dresses', image: '/images/products/women-navy-dress.jpg' },
        { eyebrow: 'ATELIER', title: 'Craftsmanship', to: '/discover', image: '/images/brand/apparel-blazer-label.jpg' },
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
        { eyebrow: 'SEASONAL EDIT', title: 'Womenswear', to: '/category/sale/women-edit', image: '/images/products/women-trench-coat.jpg' },
        { eyebrow: 'LIMITED', title: 'Accessories', to: '/category/sale/accessories-edit', image: '/images/brand/accessory-eyewear-loafer.jpg' },
        { eyebrow: 'NEW IN', title: 'Latest Arrivals', to: '/category/women', image: '/images/products/women-quilted-vest.jpg' },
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
        { eyebrow: 'THE POLO SHOP', title: 'Iconic Polos', to: '/category/men/polo-shirts', image: '/images/products/men-quarterzip-pullover.jpg' },
        { eyebrow: 'OUTERWEAR', title: 'Wool Overcoats', to: '/category/men/coats-jackets', image: '/images/products/men-wool-overcoat.jpg' },
        { eyebrow: 'GIFTING', title: 'For Him', to: '/category/gifts/for-him', image: '/images/products/hero-signature-gifting.jpg' },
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
        { label: 'Gift Cards', to: '/category/gifts/gift-cards' },
      ],
      featuredTiles: [
        { eyebrow: 'GIFTING', title: 'Cashmere Sets', to: '/category/gifts/for-him', image: '/images/products/hero-signature-gifting.jpg' },
        { eyebrow: 'LEATHER', title: 'Belts & Wallets', to: '/category/gifts/leather-goods', image: '/images/brand/accessory-leather-goods.jpg' },
        { eyebrow: 'KNITWEAR', title: 'Quarter-Zips', to: '/category/men/sweaters', image: '/images/products/men-quarterzip-pullover.jpg' },
      ],
    },
    {
      id: 'clothing',
      label: 'Clothing',
      heading: "MEN'S CLOTHING",
      links: [
        { label: 'All Clothing', to: '/category/men' },
        { label: 'Polo Shirts', to: '/category/men/polo-shirts' },
        { label: 'Sweaters', to: '/category/men/sweaters' },
        { label: 'Coats & Jackets', to: '/category/men/coats-jackets' },
        { label: 'Casual Shirts', to: '/category/men/shirts' },
        { label: 'Hoodies & Sweatshirts', to: '/category/men/sweatshirts' },
        { label: 'T-Shirts', to: '/category/men/polo-shirts' },
      ],
      secondaryLinks: [
        { label: 'Suits & Blazers', to: '/category/men/tailoring' },
        { label: 'Dress Shirts', to: '/category/men/shirts' },
        { label: 'Pants', to: '/category/men/pants' },
        { label: 'Jeans', to: '/category/men/pants' },
        { label: 'Shorts', to: '/category/men/pants' },
        { label: 'Sleepwear & Lounge', to: '/category/men/sweatshirts' },
      ],
      featuredTiles: [
        { eyebrow: 'MAISON SOLÈNE POLO', title: 'Tailored Classics', to: '/category/men/polo-shirts', image: '/images/products/men-wool-overcoat.jpg' },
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
        { eyebrow: 'BIG & TALL', title: 'Quarter-Zips', to: '/category/men/sweaters', image: '/images/products/men-quarterzip-pullover.jpg' },
        { eyebrow: 'OUTERWEAR', title: 'Overcoats', to: '/category/men/coats-jackets', image: '/images/products/men-wool-overcoat.jpg' },
        { eyebrow: 'TAILORING', title: 'Blazers', to: '/category/men/tailoring', image: '/images/brand/apparel-blazer-label.jpg' },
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
        { eyebrow: 'FOOTWEAR', title: 'MS-Bar Loafers', to: '/category/men/shoes', image: '/images/brand/accessory-eyewear-loafer.jpg' },
        { eyebrow: 'LEATHER', title: 'Belts & Wallets', to: '/category/men/accessories', image: '/images/brand/accessory-leather-goods.jpg' },
        { eyebrow: 'CRAFT', title: 'Brass Details', to: '/discover', image: '/images/brand/apparel-buttons-buckle.jpg' },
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
        { eyebrow: 'LEATHER', title: 'Belts & Cardholders', to: '/category/men/accessories', image: '/images/brand/accessory-leather-goods.jpg' },
        { eyebrow: 'EYEWEAR', title: 'Heritage Frames', to: '/category/men/accessories', image: '/images/brand/accessory-eyewear-loafer.jpg' },
        { eyebrow: 'WINTER', title: 'Cashmere Sets', to: '/category/gifts/for-him', image: '/images/products/hero-signature-gifting.jpg' },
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
        { eyebrow: 'FRAGRANCE', title: 'Pour Homme', to: '/category/men/fragrance', image: '/images/products/hero-signature-gifting.jpg' },
        { eyebrow: 'GIFTING', title: 'Signature Box', to: '/category/gifts/for-him', image: '/images/brand/accessory-scarf-giftbox.jpg' },
        { eyebrow: 'TAILORING', title: 'Atelier Edit', to: '/category/men/tailoring', image: '/images/brand/apparel-blazer-label.jpg' },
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
        { eyebrow: 'SOLÈNE POLO', title: 'Classic Icons', to: '/category/men/polo-shirts', image: '/images/products/men-quarterzip-pullover.jpg' },
        { eyebrow: 'ATELIER', title: 'Italian Tailoring', to: '/category/men/tailoring', image: '/images/brand/apparel-blazer-label.jpg' },
        { eyebrow: 'COLLECTION', title: 'Winter Overcoats', to: '/category/men/coats-jackets', image: '/images/products/men-wool-overcoat.jpg' },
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
        { eyebrow: 'SEASONAL EDIT', title: 'Menswear', to: '/category/sale/men-edit', image: '/images/products/men-wool-overcoat.jpg' },
        { eyebrow: 'KNITWEAR', title: 'Pullovers', to: '/category/sale/men-edit', image: '/images/products/men-quarterzip-pullover.jpg' },
        { eyebrow: 'LEATHER', title: 'Belts', to: '/category/sale/accessories-edit', image: '/images/brand/accessory-leather-goods.jpg' },
      ],
    },
  ],
  'kids-baby': [
    {
      id: 'all-kids',
      label: 'Kids & Baby',
      heading: 'KIDS & BABY',
      links: [
        { label: 'All Kids & Baby', to: '/category/kids-baby' },
        { label: 'Polo Shirts', to: '/category/kids-baby/polo-shirts' },
        { label: 'Sweaters & Cardigans', to: '/category/kids-baby/knitwear' },
        { label: 'Outerwear', to: '/category/kids-baby/outerwear' },
        { label: 'Baby Gifts', to: '/category/kids-baby/baby' },
        { label: 'Accessories', to: '/category/kids-baby/accessories' },
      ],
      featuredTiles: [
        { eyebrow: 'KIDS', title: 'Heirloom Knits', to: '/category/kids-baby/knitwear', image: '/images/products/kids-knit-cardigan.jpg' },
        { eyebrow: 'NEWBORN', title: 'Baby Gifts', to: '/category/kids-baby/baby', image: '/images/brand/accessory-scarf-giftbox.jpg' },
        { eyebrow: 'OUTERWEAR', title: 'Heritage Coats', to: '/category/kids-baby/outerwear', image: '/images/brand/apparel-buttons-buckle.jpg' },
      ],
    },
  ],
  home: [
    {
      id: 'all-home',
      label: 'Home Collection',
      heading: 'MAISON SOLÈNE HOME',
      links: [
        { label: 'Shop All Home', to: '/category/home' },
        { label: 'Bedding', to: '/category/home/bedding' },
        { label: 'Throws & Pillows', to: '/category/home/throws-pillows' },
        { label: 'Dining & Entertaining', to: '/category/home/dining' },
        { label: 'Objects & Gifting', to: '/category/home/decor' },
      ],
      featuredTiles: [
        { eyebrow: 'LIVING', title: 'Cashmere Throws', to: '/category/home/throws-pillows', image: '/images/products/home-cashmere-throw.jpg' },
        { eyebrow: 'TABLE', title: 'Silk Entertaining', to: '/category/home/dining', image: '/images/brand/accessory-scarf-giftbox.jpg' },
        { eyebrow: 'GIFTING', title: 'Home Suites', to: '/category/home/decor', image: '/images/products/hero-signature-gifting.jpg' },
      ],
    },
  ],
  gifts: [
    {
      id: 'gift-guide',
      label: 'The Gift Guide',
      accent: 'gold',
      heading: 'THE GIFT GUIDE',
      links: [
        { label: 'All Signature Gifts', to: '/category/gifts' },
        { label: 'Gifts For Her', to: '/category/gifts/for-her' },
        { label: 'Gifts For Him', to: '/category/gifts/for-him' },
        { label: 'Home Gifts', to: '/category/gifts/for-home' },
        { label: 'Leather Goods', to: '/category/gifts/leather-goods' },
        { label: 'Gift Cards', to: '/category/gifts/gift-cards' },
      ],
      featuredTiles: [
        { eyebrow: 'FOR HER', title: 'Luxury Gifts', to: '/category/gifts/for-her', image: '/images/brand/accessory-handbag-clasp.jpg' },
        { eyebrow: 'FOR HIM', title: 'Luxury Gifts', to: '/category/gifts/for-him', image: '/images/products/hero-signature-gifting.jpg' },
        { eyebrow: 'PRESENTATION', title: 'Signature Box', to: '/category/gifts', image: '/images/brand/accessory-scarf-giftbox.jpg' },
      ],
    },
  ],
  sale: [
    {
      id: 'seasonal-sale',
      label: 'Seasonal Edit',
      accent: 'gold',
      heading: 'PRIVATE SEASONAL EDIT',
      links: [
        { label: 'Shop All Sale', to: '/category/sale' },
        { label: "Women's Edit", to: '/category/sale/women-edit' },
        { label: "Men's Edit", to: '/category/sale/men-edit' },
        { label: 'Accessories', to: '/category/sale/accessories-edit' },
        { label: 'Home', to: '/category/sale/home-edit' },
      ],
      featuredTiles: [
        { eyebrow: 'WOMEN', title: 'Seasonal Edit', to: '/category/sale/women-edit', image: '/images/products/women-trench-coat.jpg' },
        { eyebrow: 'MEN', title: 'Seasonal Edit', to: '/category/sale/men-edit', image: '/images/products/men-wool-overcoat.jpg' },
        { eyebrow: 'HOME', title: 'Living Edit', to: '/category/sale/home-edit', image: '/images/products/home-cashmere-throw.jpg' },
      ],
    },
  ],
};

/* Mobile 3-level drill-down navigation tree */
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
  featured?: { eyebrow: string; title: string; to: string }[];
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
          { label: 'Casual Shirts', to: '/category/men/shirts' },
          { label: 'Hoodies & Sweatshirts', to: '/category/men/sweatshirts' },
          { label: 'Suits & Blazers', to: '/category/men/tailoring' },
          { label: 'Pants & Jeans', to: '/category/men/pants' },
        ],
      },
      { id: 'm-big-tall', label: 'Big & Tall', to: '/category/men' },
      { id: 'm-shoes', label: 'Shoes', to: '/category/men/shoes' },
      { id: 'm-acc', label: 'Bags & Accessories', to: '/category/men/accessories' },
      { id: 'm-frag', label: 'Fragrance', to: '/category/men/fragrance' },
      { id: 'm-cyo', label: 'Create Your Own', to: '/info/craftsmanship' },
      { id: 'm-brands', label: 'Our Brands', to: '/discover' },
      { id: 'm-sale', label: 'Sale', accent: 'gold', to: '/category/sale/men-edit' },
    ],
    featured: [
      { eyebrow: 'MEN', title: 'Tailored Overcoats', to: '/category/men/coats-jackets' },
      { eyebrow: 'THE POLO SHOP', title: 'Iconic Polos & Knits', to: '/category/men/polo-shirts' },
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
      { eyebrow: 'WOMEN', title: 'Cable Shop', to: '/category/women/sweaters' },
      { eyebrow: 'ATELIER', title: 'Signature Bags', to: '/category/women/bags' },
    ],
  },
  {
    id: 'kids-baby',
    label: 'Kids & Baby',
    groups: [
      { label: 'All Kids & Baby', id: 'k-all', to: '/category/kids-baby' },
      { label: 'Polo Shirts', id: 'k-polo', to: '/category/kids-baby/polo-shirts' },
      { label: 'Knitwear', id: 'k-knit', to: '/category/kids-baby/knitwear' },
      { label: 'Outerwear', id: 'k-out', to: '/category/kids-baby/outerwear' },
      { label: 'Baby Gifts', id: 'k-baby', to: '/category/kids-baby/baby' },
    ],
  },
  {
    id: 'home',
    label: 'Home',
    groups: [
      { label: 'All Home', id: 'h-all', to: '/category/home' },
      { label: 'Bedding', id: 'h-bed', to: '/category/home/bedding' },
      { label: 'Throws & Pillows', id: 'h-throw', to: '/category/home/throws-pillows' },
      { label: 'Dining & Entertaining', id: 'h-dine', to: '/category/home/dining' },
      { label: 'Objects & Gifting', id: 'h-dec', to: '/category/home/decor' },
    ],
  },
  {
    id: 'gifts',
    label: 'Gifts',
    accent: 'gold',
    groups: [
      { label: 'All Gifts', id: 'g-all', to: '/category/gifts' },
      { label: 'For Her', id: 'g-her', to: '/category/gifts/for-her' },
      { label: 'For Him', id: 'g-him', to: '/category/gifts/for-him' },
      { label: 'For Home', id: 'g-home', to: '/category/gifts/for-home' },
      { label: 'Leather Goods', id: 'g-leather', to: '/category/gifts/leather-goods' },
      { label: 'Gift Cards', id: 'g-cards', to: '/category/gifts/gift-cards' },
    ],
  },
  {
    id: 'discover',
    label: 'Discover',
    to: '/discover',
  },
  {
    id: 'sale',
    label: 'Sale',
    accent: 'gold',
    groups: [
      { label: 'Shop All Sale', id: 's-all', to: '/category/sale' },
      { label: "Women's Edit", id: 's-women', to: '/category/sale/women-edit' },
      { label: "Men's Edit", id: 's-men', to: '/category/sale/men-edit' },
      { label: 'Accessories', id: 's-acc', to: '/category/sale/accessories-edit' },
      { label: 'Home', id: 's-home', to: '/category/sale/home-edit' },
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
