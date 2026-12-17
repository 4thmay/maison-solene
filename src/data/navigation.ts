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
  featuredTiles: { eyebrow: string; title: string; to: string; slotTag: string }[];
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
        { label: 'Trending Silhouettes', to: '/category/women/sweaters' },
        { label: 'Our Favorite Gifts', to: '/category/gifts/for-her' },
        { label: 'Seasonal Evening Dressing', to: '/category/women/blazers' },
        { label: 'Solène Atelier Collection', to: '/discover' },
      ],
      featuredTiles: [
        { eyebrow: 'GIFTING', title: 'Our Favorites', to: '/category/gifts/for-her', slotTag: 'FEATURE 01' },
        { eyebrow: 'MAISON SOLÈNE', title: 'Evening Dressing', to: '/category/women/dresses', slotTag: 'FEATURE 02' },
        { eyebrow: 'THE HOUSE', title: 'The Gift Guide', to: '/category/gifts', slotTag: 'FEATURE 03' },
      ],
    },
    {
      id: 'clothing',
      label: 'Clothing',
      heading: 'CLOTHING',
      links: [
        { label: 'All Clothing', to: '/category/women' },
        { label: 'Sweaters', to: '/category/women/sweaters' },
        { label: 'Shirts & Blouses', to: '/category/women/shirts-blouses' },
        { label: 'Dresses', to: '/category/women/dresses' },
        { label: 'Jackets & Coats', to: '/category/women/jackets' },
        { label: 'Blazers', to: '/category/women/blazers' },
        { label: 'Pants & Tailoring', to: '/category/women/pants' },
      ],
      featuredTiles: [
        { eyebrow: 'KNITWEAR', title: 'Cashmere Icons', to: '/category/women/sweaters', slotTag: 'FEATURE 01' },
        { eyebrow: 'OUTERWEAR', title: 'Signature Trench', to: '/category/women/jackets', slotTag: 'FEATURE 02' },
        { eyebrow: 'ATELIER', title: 'Tailored Blazers', to: '/category/women/blazers', slotTag: 'FEATURE 03' },
      ],
    },
    {
      id: 'bags',
      label: 'Bags',
      heading: 'BAGS & LEATHER GOODS',
      links: [
        { label: 'All Handbags', to: '/category/women/bags' },
        { label: 'Structured Totes', to: '/category/women/bags' },
        { label: 'Clasp Shoulder Bags', to: '/category/women/bags' },
        { label: 'Small Leather Goods', to: '/category/women/accessories' },
      ],
      featuredTiles: [
        { eyebrow: 'SIGNATURE CLASP', title: 'The Solène Bag', to: '/category/women/bags', slotTag: 'FEATURE 01' },
        { eyebrow: 'LEATHER', title: 'Cardholders', to: '/category/women/accessories', slotTag: 'FEATURE 02' },
        { eyebrow: 'CRAFT', title: 'Hardware Details', to: '/discover', slotTag: 'FEATURE 03' },
      ],
    },
    {
      id: 'shoes',
      label: 'Shoes',
      heading: 'FOOTWEAR',
      links: [
        { label: 'All Shoes', to: '/category/women/shoes' },
        { label: 'Suede Loafers', to: '/category/women/shoes' },
        { label: 'Boots & Heels', to: '/category/women/shoes' },
      ],
      featuredTiles: [
        { eyebrow: 'FOOTWEAR', title: 'The MS Loafer', to: '/category/women/shoes', slotTag: 'FEATURE 01' },
        { eyebrow: 'SEASONAL', title: 'Evening Heels', to: '/category/women/shoes', slotTag: 'FEATURE 02' },
        { eyebrow: 'DISCOVER', title: 'Craftsmanship', to: '/discover', slotTag: 'FEATURE 03' },
      ],
    },
    {
      id: 'accessories',
      label: 'Accessories',
      heading: 'ACCESSORIES',
      links: [
        { label: 'All Accessories', to: '/category/women/accessories' },
        { label: 'Belts & Buckles', to: '/category/women/accessories' },
        { label: 'Silk Scarves', to: '/category/women/accessories' },
        { label: 'Eyewear', to: '/category/women/accessories' },
      ],
      featuredTiles: [
        { eyebrow: 'SILK', title: 'Jacquard Scarves', to: '/category/women/accessories', slotTag: 'FEATURE 01' },
        { eyebrow: 'EYEWEAR', title: 'Tortoise Frames', to: '/category/women/accessories', slotTag: 'FEATURE 02' },
        { eyebrow: 'GIFTING', title: 'Signature Boxes', to: '/category/gifts', slotTag: 'FEATURE 03' },
      ],
    },
    {
      id: 'gifts',
      label: 'Gifts',
      accent: 'gold',
      heading: 'GIFTS FOR HER',
      links: [
        { label: 'All Gifts For Her', to: '/category/gifts/for-her' },
        { label: 'Small Leather Goods', to: '/category/gifts/leather-goods' },
        { label: 'Gift Cards', to: '/category/gifts/gift-cards' },
      ],
      featuredTiles: [
        { eyebrow: 'GIFTING', title: 'For Her', to: '/category/gifts/for-her', slotTag: 'FEATURE 01' },
        { eyebrow: 'PACKAGING', title: 'Signature Box', to: '/category/gifts', slotTag: 'FEATURE 02' },
        { eyebrow: 'CARDS', title: 'Gift Cards', to: '/category/gifts/gift-cards', slotTag: 'FEATURE 03' },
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
        { eyebrow: 'SEASONAL EDIT', title: 'Womenswear', to: '/category/sale/women-edit', slotTag: 'FEATURE 01' },
        { eyebrow: 'LIMITED', title: 'Accessories', to: '/category/sale/accessories-edit', slotTag: 'FEATURE 02' },
        { eyebrow: 'NEW IN', title: 'Latest Arrivals', to: '/category/women', slotTag: 'FEATURE 03' },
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
        { label: 'Winter Tailoring', to: '/category/men/tailoring' },
        { label: 'Cashmere Knitwear', to: '/category/men/sweaters' },
        { label: 'Gifts For Him', to: '/category/gifts/for-him' },
      ],
      featuredTiles: [
        { eyebrow: 'TAILORING', title: 'The Solène Suit', to: '/category/men/tailoring', slotTag: 'FEATURE 01' },
        { eyebrow: 'OUTERWEAR', title: 'Heritage Trench', to: '/category/men/coats-jackets', slotTag: 'FEATURE 02' },
        { eyebrow: 'GIFTING', title: 'For Him', to: '/category/gifts/for-him', slotTag: 'FEATURE 03' },
      ],
    },
    {
      id: 'clothing',
      label: 'Clothing',
      heading: "MEN'S CLOTHING",
      links: [
        { label: 'All Clothing', to: '/category/men' },
        { label: 'Sweaters', to: '/category/men/sweaters' },
        { label: 'Shirts', to: '/category/men/shirts' },
        { label: 'Coats & Jackets', to: '/category/men/coats-jackets' },
        { label: 'Tailoring', to: '/category/men/tailoring' },
        { label: 'Trousers', to: '/category/men/trousers' },
      ],
      featuredTiles: [
        { eyebrow: 'KNITWEAR', title: 'Fine Gauge Wool', to: '/category/men/sweaters', slotTag: 'FEATURE 01' },
        { eyebrow: 'OUTERWEAR', title: 'Coats & Jackets', to: '/category/men/coats-jackets', slotTag: 'FEATURE 02' },
        { eyebrow: 'ATELIER', title: 'Tailored Trousers', to: '/category/men/trousers', slotTag: 'FEATURE 03' },
      ],
    },
    {
      id: 'bags-shoes',
      label: 'Bags & Shoes',
      heading: 'BAGS & FOOTWEAR',
      links: [
        { label: 'Leather Bags', to: '/category/men/bags' },
        { label: 'Suede Loafers & Shoes', to: '/category/men/shoes' },
        { label: 'Belts & Accessories', to: '/category/men/accessories' },
      ],
      featuredTiles: [
        { eyebrow: 'FOOTWEAR', title: 'Loafers', to: '/category/men/shoes', slotTag: 'FEATURE 01' },
        { eyebrow: 'LEATHER', title: 'Belts & Wallets', to: '/category/men/accessories', slotTag: 'FEATURE 02' },
        { eyebrow: 'TRAVEL', title: 'Weekenders', to: '/category/men/bags', slotTag: 'FEATURE 03' },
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
        { label: 'Boys', to: '/category/kids-baby/boys' },
        { label: 'Girls', to: '/category/kids-baby/girls' },
        { label: 'Baby', to: '/category/kids-baby/baby' },
        { label: 'Knitwear & Outerwear', to: '/category/kids-baby/knitwear' },
      ],
      featuredTiles: [
        { eyebrow: 'FAMILY', title: 'Boys Edit', to: '/category/kids-baby/boys', slotTag: 'FEATURE 01' },
        { eyebrow: 'FAMILY', title: 'Girls Edit', to: '/category/kids-baby/girls', slotTag: 'FEATURE 02' },
        { eyebrow: 'NEWBORN', title: 'Baby Gifts', to: '/category/kids-baby/baby', slotTag: 'FEATURE 03' },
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
        { label: 'Home Fragrance', to: '/category/home/fragrance' },
      ],
      featuredTiles: [
        { eyebrow: 'BEDROOM', title: 'Fine Linens', to: '/category/home/bedding', slotTag: 'FEATURE 01' },
        { eyebrow: 'LIVING', title: 'Cashmere Throws', to: '/category/home/throws-pillows', slotTag: 'FEATURE 02' },
        { eyebrow: 'TABLE', title: 'Entertaining', to: '/category/home/dining', slotTag: 'FEATURE 03' },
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
        { eyebrow: 'FOR HER', title: 'Luxury Gifts', to: '/category/gifts/for-her', slotTag: 'FEATURE 01' },
        { eyebrow: 'FOR HIM', title: 'Luxury Gifts', to: '/category/gifts/for-him', slotTag: 'FEATURE 02' },
        { eyebrow: 'PRESENTATION', title: 'Signature Box', to: '/category/gifts', slotTag: 'FEATURE 03' },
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
        { eyebrow: 'WOMEN', title: 'Seasonal Edit', to: '/category/sale/women-edit', slotTag: 'FEATURE 01' },
        { eyebrow: 'MEN', title: 'Seasonal Edit', to: '/category/sale/men-edit', slotTag: 'FEATURE 02' },
        { eyebrow: 'HOME', title: 'Living Edit', to: '/category/sale/home-edit', slotTag: 'FEATURE 03' },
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
      {
        id: 'm-clothing',
        label: 'Clothing',
        children: [
          { label: 'All Clothing', to: '/category/men' },
          { label: 'Sweaters', to: '/category/men/sweaters' },
          { label: 'Shirts', to: '/category/men/shirts' },
          { label: 'Coats & Jackets', to: '/category/men/coats-jackets' },
          { label: 'Tailoring', to: '/category/men/tailoring' },
          { label: 'Trousers', to: '/category/men/trousers' },
        ],
      },
      { id: 'm-bags', label: 'Bags', to: '/category/men/bags' },
      { id: 'm-shoes', label: 'Shoes', to: '/category/men/shoes' },
      { id: 'm-acc', label: 'Accessories', to: '/category/men/accessories' },
    ],
    featured: [
      { eyebrow: 'MEN', title: 'Tailored Outerwear', to: '/category/men/coats-jackets' },
      { eyebrow: 'GIFTING', title: 'For Him', to: '/category/gifts/for-him' },
    ],
  },
  {
    id: 'women',
    label: 'Women',
    groups: [
      { id: 'w-new', label: "What's New", to: '/category/women' },
      {
        id: 'w-clothing',
        label: 'Clothing',
        children: [
          { label: 'All Clothing', to: '/category/women' },
          { label: 'Sweaters', to: '/category/women/sweaters' },
          { label: 'Shirts & Blouses', to: '/category/women/shirts-blouses' },
          { label: 'Dresses', to: '/category/women/dresses' },
          { label: 'Jackets & Coats', to: '/category/women/jackets' },
          { label: 'Blazers', to: '/category/women/blazers' },
          { label: 'Pants', to: '/category/women/pants' },
        ],
      },
      { id: 'w-bags', label: 'Bags', to: '/category/women/bags' },
      { id: 'w-shoes', label: 'Shoes', to: '/category/women/shoes' },
      { id: 'w-acc', label: 'Accessories', to: '/category/women/accessories' },
      { id: 'w-gifts', label: 'Gifts', to: '/category/gifts/for-her' },
    ],
    featured: [
      { eyebrow: 'WOMEN', title: 'The Knitwear Edit', to: '/category/women/sweaters' },
      { eyebrow: 'ATELIER', title: 'Signature Bags', to: '/category/women/bags' },
    ],
  },
  {
    id: 'kids-baby',
    label: 'Kids & Baby',
    groups: [
      { label: 'All Kids & Baby', id: 'k-all', to: '/category/kids-baby' },
      { label: 'Boys', id: 'k-boys', to: '/category/kids-baby/boys' },
      { label: 'Girls', id: 'k-girls', to: '/category/kids-baby/girls' },
      { label: 'Baby', id: 'k-baby', to: '/category/kids-baby/baby' },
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
      { label: 'Home Fragrance', id: 'h-frag', to: '/category/home/fragrance' },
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
