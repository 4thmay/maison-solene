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
      id: 'clothing',
      label: 'Clothing',
      heading: 'CLOTHING',
      links: [
        { label: 'All Clothing', to: '/category/women' },
        { label: 'Polo Shirts', to: '/category/women/polo-shirts' },
        { label: 'Sweaters', to: '/category/women/sweaters' },
        { label: 'Dresses & Jumpsuits', to: '/category/women/dresses' },
        { label: 'Coats & Jackets', to: '/category/women/jackets' },
        { label: 'Shirts & Blouses', to: '/category/women/shirts-blouses' },
      ],
      secondaryLinks: [
        { label: 'Blazers', to: '/category/women/blazers' },
        { label: 'Sweatshirts & Sweatpants', to: '/category/women/sweatshirts' },
        { label: 'Pants', to: '/category/women/pants' },
        { label: 'Skirts', to: '/category/women/skirts' },
      ],
      featuredTiles: [
        { id: 'w-cl-1', eyebrow: 'CABLE SHOP', title: 'Cashmere Sweaters', to: '/category/women/sweaters', image: '/images/studio/01_women_sweater.jpg' },
        { id: 'w-cl-2', eyebrow: 'OUTERWEAR', title: 'Trench Coats', to: '/category/women/jackets', image: '/images/studio/02_outerwear_trench.jpg' },
        { id: 'w-cl-3', eyebrow: 'TAILORING', title: 'Evening Dresses', to: '/category/women/dresses', image: '/images/studio/12_women_dress.jpg' },
      ],
    },
    {
      id: 'bags',
      label: 'Bags',
      heading: 'BAGS & LEATHER GOODS',
      links: [
        { label: 'All Handbags', to: '/category/women/bags' },
      ],
      featuredTiles: [
        { id: 'w-bg-1', eyebrow: 'SIGNATURE CLASP', title: 'The Solène Bag', to: '/category/women/bags', image: '/images/studio/05_leather_handbag.jpg' },
        { id: 'w-bg-2', eyebrow: 'LEATHER', title: 'Midnight Navy Edition', to: '/category/women/bags', image: '/images/studio/05_leather_handbag__navy.jpg' },
        { id: 'w-bg-3', eyebrow: 'ATELIER', title: 'Bordeaux Calfskin', to: '/category/women/bags', image: '/images/studio/05_leather_handbag__burgundy.jpg' },
      ],
    },
    {
      id: 'shoes',
      label: 'Shoes',
      heading: 'FOOTWEAR',
      links: [
        { label: 'All Shoes', to: '/category/women/shoes' },
      ],
      featuredTiles: [
        { id: 'w-sh-1', eyebrow: 'FOOTWEAR', title: 'Obsidian Chelsea Boot', to: '/category/women/shoes', image: '/images/studio/18_women_boot.jpg' },
        { id: 'w-sh-2', eyebrow: 'LEATHER', title: 'Cognac Ankle Boot', to: '/category/women/shoes', image: '/images/studio/18_women_boot__cognac.jpg' },
        { id: 'w-sh-3', eyebrow: 'ATELIER', title: 'Bordeaux Leather Boot', to: '/category/women/shoes', image: '/images/studio/18_women_boot__burgundy.jpg' },
      ],
    },
    {
      id: 'accessories',
      label: 'Accessories',
      heading: 'ACCESSORIES',
      links: [
        { label: 'Silk Scarves & Eyewear', to: '/category/women/accessories' },
      ],
      featuredTiles: [
        { id: 'w-ac-1', eyebrow: 'SILK', title: 'Jacquard Scarf & Eyewear', to: '/category/women/accessories', image: '/images/studio/17_women_scarf_acc.jpg' },
        { id: 'w-ac-2', eyebrow: 'BLAZERS', title: 'Tailored Wool Blazers', to: '/category/women/blazers', image: '/images/studio/13_women_blazer.jpg' },
        { id: 'w-ac-3', eyebrow: 'KNITWEAR', title: 'Signature Polos', to: '/category/women/polo-shirts', image: '/images/studio/10_women_polo.jpg' },
      ],
    },
    {
      id: 'fragrance',
      label: 'Fragrance',
      heading: 'FRAGRANCE',
      links: [
        { label: 'Solène Eau de Parfum', to: '/category/women/fragrance' },
      ],
      featuredTiles: [
        { id: 'w-fr-1', eyebrow: 'FRAGRANCE', title: 'Eau de Parfum', to: '/category/women/fragrance', image: '/images/studio/08_fragrance_parfum.jpg' },
        { id: 'w-fr-2', eyebrow: 'SHIRTS', title: 'Tailored Poplin Shirts', to: '/category/women/shirts-blouses', image: '/images/studio/11_women_shirt.jpg' },
        { id: 'w-fr-3', eyebrow: 'SKIRTS', title: 'Pleated Midi Skirts', to: '/category/women/skirts', image: '/images/studio/16_women_skirt.jpg' },
      ],
    },
  ],
  men: [
    {
      id: 'clothing',
      label: 'Clothing',
      heading: "MEN'S CLOTHING",
      links: [
        { label: 'All Clothing', to: '/category/men' },
        { label: 'Polo Shirts', to: '/category/men/polo-shirts' },
        { label: 'Sweaters', to: '/category/men/sweaters' },
        { label: 'Coats & Jackets', to: '/category/men/coats-jackets' },
        { label: 'Shirts', to: '/category/men/shirts' },
      ],
      secondaryLinks: [
        { label: 'Hoodies & Sweatshirts', to: '/category/men/sweatshirts' },
        { label: 'Suits & Blazers', to: '/category/men/tailoring' },
        { label: 'Pants & Chinos', to: '/category/men/pants' },
      ],
      featuredTiles: [
        { id: 'm-cl-1', eyebrow: 'THE POLO SHOP', title: 'Iconic Polos', to: '/category/men/polo-shirts', image: '/images/studio/03_men_polo.jpg' },
        { id: 'm-cl-2', eyebrow: 'OUTERWEAR', title: 'Wool Overcoats', to: '/category/men/coats-jackets', image: '/images/studio/20_men_overcoat.jpg' },
        { id: 'm-cl-3', eyebrow: 'TAILORING', title: 'Italian Suits', to: '/category/men/tailoring', image: '/images/studio/23_men_suit.jpg' },
      ],
    },
    {
      id: 'shoes',
      label: 'Shoes',
      heading: "MEN'S FOOTWEAR",
      links: [
        { label: 'All Shoes', to: '/category/men/shoes' },
      ],
      featuredTiles: [
        { id: 'm-sh-1', eyebrow: 'FOOTWEAR', title: 'MS-Bar Loafers', to: '/category/men/shoes', image: '/images/studio/06_leather_loafer.jpg' },
        { id: 'm-sh-2', eyebrow: 'LEATHER', title: 'Chelsea Dress Boots', to: '/category/men/shoes', image: '/images/studio/26_men_boot.jpg' },
        { id: 'm-sh-3', eyebrow: 'ATELIER', title: 'Midnight Navy Loafers', to: '/category/men/shoes', image: '/images/studio/06_leather_loafer__navy.jpg' },
      ],
    },
    {
      id: 'accessories',
      label: 'Bags & Accessories',
      heading: 'BAGS & ACCESSORIES',
      links: [
        { label: 'Belts & Cardholders', to: '/category/men/accessories' },
      ],
      featuredTiles: [
        { id: 'm-ac-1', eyebrow: 'LEATHER', title: 'Cognac Belt & Wallet', to: '/category/men/accessories', image: '/images/studio/25_men_belt_wallet.jpg' },
        { id: 'm-ac-2', eyebrow: 'LEATHER', title: 'Obsidian Belt Set', to: '/category/men/accessories', image: '/images/studio/25_men_belt_wallet__obsidian.jpg' },
        { id: 'm-ac-3', eyebrow: 'ATELIER', title: 'Bordeaux Leather Set', to: '/category/men/accessories', image: '/images/studio/25_men_belt_wallet__burgundy.jpg' },
      ],
    },
    {
      id: 'watches',
      label: 'Watches',
      heading: 'FINE TIMEPIECES',
      links: [
        { label: 'All Maison Solène Watches', to: '/category/men/watches' },
      ],
      featuredTiles: [
        { id: 'm-wt-1', eyebrow: 'HOROLOGY', title: 'Atelier Timepieces', to: '/category/men/watches', image: '/images/studio/07_fine_watch.jpg' },
        { id: 'm-wt-2', eyebrow: 'KNITWEAR', title: 'Quarter-Zip Sweaters', to: '/category/men/sweaters', image: '/images/studio/19_men_sweater.jpg' },
        { id: 'm-wt-3', eyebrow: 'SHIRTS', title: 'Brushed Oxford Shirts', to: '/category/men/shirts', image: '/images/studio/21_men_shirt__navy.jpg' },
      ],
    },
    {
      id: 'fragrance',
      label: 'Fragrance',
      heading: "MEN'S FRAGRANCE",
      links: [
        { label: 'Solène Pour Homme', to: '/category/men/fragrance' },
      ],
      featuredTiles: [
        { id: 'm-fr-1', eyebrow: 'FRAGRANCE', title: 'Pour Homme', to: '/category/men/fragrance', image: '/images/studio/27_men_fragrance.jpg' },
        { id: 'm-fr-2', eyebrow: 'CASUAL', title: 'Fleece Hoodies', to: '/category/men/sweatshirts', image: '/images/studio/22_men_hoodie.jpg' },
        { id: 'm-fr-3', eyebrow: 'PANTS', title: 'Tailored Chinos', to: '/category/men/pants', image: '/images/studio/24_men_pants.jpg' },
      ],
    },
  ],
  'kids-baby': [
    {
      id: 'boys-girls',
      label: 'Boys & Girls',
      heading: 'BOYS & GIRLS',
      links: [
        { label: 'All Kids & Baby', to: '/category/kids-baby' },
        { label: 'Boys', to: '/category/kids-baby/boys' },
        { label: 'Girls', to: '/category/kids-baby/girls' },
      ],
      featuredTiles: [
        { id: 'k-bg-1', eyebrow: 'BOYS', title: 'Boys Polo Classics', to: '/category/kids-baby/boys', image: '/images/studio/28_kids_boys_polo.jpg' },
        { id: 'k-bg-2', eyebrow: 'GIRLS', title: 'Cable-Knit Dresses', to: '/category/kids-baby/girls', image: '/images/studio/29_kids_girls_dress.jpg' },
        { id: 'k-bg-3', eyebrow: 'OUTERWEAR', title: 'Quilted Barn Jackets', to: '/category/kids-baby/outerwear', image: '/images/studio/30_kids_outerwear.jpg' },
      ],
    },
    {
      id: 'apparel',
      label: 'Kids Apparel',
      heading: 'KIDS APPAREL',
      links: [
        { label: 'Polo Shirts', to: '/category/kids-baby/polo-shirts' },
        { label: 'Knitwear', to: '/category/kids-baby/knitwear' },
        { label: 'Outerwear', to: '/category/kids-baby/outerwear' },
      ],
      featuredTiles: [
        { id: 'k-ap-1', eyebrow: 'KNITWEAR', title: 'Heirloom Knit Sets', to: '/category/kids-baby/knitwear', image: '/images/studio/04_kids_knitwear.jpg' },
        { id: 'k-ap-2', eyebrow: 'OUTERWEAR', title: 'Midnight Barn Jacket', to: '/category/kids-baby/outerwear', image: '/images/studio/30_kids_outerwear__navy.jpg' },
        { id: 'k-ap-3', eyebrow: 'POLO', title: 'Bordeaux Tipped Polo', to: '/category/kids-baby/polo-shirts', image: '/images/studio/28_kids_boys_polo__burgundy.jpg' },
      ],
    },
    {
      id: 'baby',
      label: 'Baby',
      heading: 'BABY (0–24 MONTHS)',
      links: [
        { label: 'All Baby', to: '/category/kids-baby/baby' },
      ],
      featuredTiles: [
        { id: 'k-bb-1', eyebrow: 'NEWBORN', title: 'Ivory Knit Romper', to: '/category/kids-baby/baby', image: '/images/studio/31_kids_baby_romper.jpg' },
        { id: 'k-bb-2', eyebrow: 'BABY', title: 'Midnight Knit Romper', to: '/category/kids-baby/baby', image: '/images/studio/31_kids_baby_romper__navy.jpg' },
        { id: 'k-bb-3', eyebrow: 'BABY', title: 'Heritage Khaki Romper', to: '/category/kids-baby/baby', image: '/images/studio/31_kids_baby_romper__khaki.jpg' },
      ],
    },
    {
      id: 'accessories',
      label: 'Accessories',
      heading: 'KIDS ACCESSORIES',
      links: [
        { label: 'Knit Hats & Booties', to: '/category/kids-baby/accessories' },
      ],
      featuredTiles: [
        { id: 'k-ac-1', eyebrow: 'WINTER', title: 'Navy Knit Gift Set', to: '/category/kids-baby/accessories', image: '/images/studio/04_kids_knitwear__navy.jpg' },
        { id: 'k-ac-2', eyebrow: 'KNITWEAR', title: 'Camel Cardigan Set', to: '/category/kids-baby/knitwear', image: '/images/studio/04_kids_knitwear__camel.jpg' },
      ],
    },
  ],
  home: [
    {
      id: 'bedding-bath',
      label: 'Bedding & Bath',
      heading: 'BEDDING & BATH',
      links: [
        { label: 'Shop All Home', to: '/category/home' },
        { label: 'Bedding', to: '/category/home/bedding' },
        { label: 'Throws & Pillows', to: '/category/home/throws-pillows' },
        { label: 'Towels & Robes', to: '/category/home/bath' },
      ],
      featuredTiles: [
        { id: 'h-bb-1', eyebrow: 'BEDDING', title: 'Sateen Duvet Suite', to: '/category/home/bedding', image: '/images/studio/33_home_bedding_1.jpg' },
        { id: 'h-bb-2', eyebrow: 'LIVING', title: 'Cashmere Throws', to: '/category/home/throws-pillows', image: '/images/studio/09_home_gifting.jpg' },
        { id: 'h-bb-3', eyebrow: 'BATH', title: 'Monogrammed Bath Linens', to: '/category/home/bath', image: '/images/studio/34_home_bath_1.jpg' },
      ],
    },
    {
      id: 'dining-living',
      label: 'Dining & Rugs',
      heading: 'DINING & RUGS',
      links: [
        { label: 'Dining & Entertaining', to: '/category/home/dining' },
        { label: 'Rugs & Woven Textiles', to: '/category/home/rugs' },
      ],
      featuredTiles: [
        { id: 'h-dl-1', eyebrow: 'TABLE', title: 'Tabletop & Crystal', to: '/category/home/dining', image: '/images/studio/35_home_dining_1.jpg' },
        { id: 'h-dl-2', eyebrow: 'LIVING', title: 'Hand-Knotted Wool Rugs', to: '/category/home/rugs', image: '/images/studio/38_home_rug_1.jpg' },
      ],
    },
    {
      id: 'decor',
      label: 'Décor, Lighting & Scent',
      heading: 'DÉCOR, LIGHTING & SCENT',
      links: [
        { label: 'Objects & Valet Boxes', to: '/category/home/decor' },
        { label: 'Lighting & Candle Holders', to: '/category/home/lighting' },
        { label: 'Home Fragrance', to: '/category/home/fragrance' },
      ],
      featuredTiles: [
        { id: 'h-dc-1', eyebrow: 'OBJECTS', title: 'Signature Valet Trays', to: '/category/home/decor', image: '/images/studio/36_home_decor_1.jpg' },
        { id: 'h-dc-2', eyebrow: 'LIGHTING', title: 'Brass Table Lamps', to: '/category/home/lighting', image: '/images/studio/37_home_lighting_1.jpg' },
        { id: 'h-dc-3', eyebrow: 'FRAGRANCE', title: 'Atelier Candles', to: '/category/home/fragrance', image: '/images/studio/39_home_room_fragrance.jpg' },
      ],
    },
  ],
  gifts: [
    {
      id: 'for-everyone',
      label: 'By Recipient',
      accent: 'gold',
      heading: 'GIFTS BY RECIPIENT',
      links: [
        { label: 'All Signature Gifts', to: '/category/gifts' },
        { label: 'Gifts For Her', to: '/category/gifts/for-her' },
        { label: 'Gifts For Him', to: '/category/gifts/for-him' },
        { label: 'Boys & Girls Gifts', to: '/category/gifts/kids-gifts' },
        { label: 'Home Gifts', to: '/category/gifts/for-home' },
      ],
      featuredTiles: [
        { id: 'g-fe-1', eyebrow: 'FOR HER', title: 'Silk Scarf Gift Box', to: '/category/gifts/for-her', image: '/images/studio/41_gift_scarf_box.jpg' },
        { id: 'g-fe-2', eyebrow: 'FOR HIM', title: 'Eyewear & Loafer Pairing', to: '/category/gifts/for-him', image: '/images/studio/43_gift_eyewear_loafer.jpg' },
        { id: 'g-fe-3', eyebrow: 'PRESENTATION', title: 'Signature Navy Box', to: '/category/gifts', image: '/images/studio/44_gift_hero_box.jpg' },
      ],
    },
    {
      id: 'leather-cards',
      label: 'Leather & Gift Cards',
      heading: 'LEATHER GOODS & GIFT CARDS',
      links: [
        { label: 'Leather Goods', to: '/category/gifts/leather-goods' },
        { label: 'Gift Cards', to: '/category/gifts/gift-cards' },
      ],
      featuredTiles: [
        { id: 'g-lc-1', eyebrow: 'GIFT CARDS', title: 'Signature Gift Card', to: '/category/gifts/gift-cards', image: '/images/studio/40_gift_card_suite.jpg' },
        { id: 'g-lc-2', eyebrow: 'LEATHER', title: 'Heritage Leather Gifts', to: '/category/gifts/leather-goods', image: '/images/studio/26_men_boot__burgundy.jpg' },
      ],
    },
  ],
  discover: [
    {
      id: 'world-of-ms',
      label: 'World of Maison Solène',
      heading: 'DISCOVER THE HOUSE',
      links: [
        { label: 'Solène Magazine', to: '/discover' },
        { label: 'Our Story', to: '/info/about' },
        { label: 'Craftsmanship & Logo Signature', to: '/info/craftsmanship' },
        { label: 'Sustainability & Ethics', to: '/info/sustainability' },
        { label: 'Boutiques & Flagships', to: '/stores' },
      ],
      featuredTiles: [
        { id: 'd-w-1', eyebrow: 'ATELIER', title: 'Signature Hardware', to: '/info/craftsmanship', image: '/images/studio/05_leather_handbag.jpg' },
        { id: 'd-w-2', eyebrow: 'HOROLOGY', title: 'Swiss Timepieces', to: '/discover', image: '/images/studio/07_fine_watch.jpg' },
        { id: 'd-w-3', eyebrow: 'LIVING', title: 'Maison Solène Home', to: '/category/home', image: '/images/studio/39_home_cashmere_edit.jpg' },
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
        { id: 's-all-1', eyebrow: 'WOMEN', title: 'Womenswear Edit', to: '/category/sale/women-edit', image: '/images/studio/02_outerwear_trench__navy.jpg' },
        { id: 's-all-2', eyebrow: 'MEN', title: 'Menswear Edit', to: '/category/sale/men-edit', image: '/images/studio/20_men_overcoat__navy.jpg' },
        { id: 's-all-3', eyebrow: 'HOME', title: 'Home Living Edit', to: '/category/sale/home-edit', image: '/images/studio/33_home_bedding_2.jpg' },
      ],
    },
  ],
};

/* Mobile 3-level drill-down navigation tree — full parity with 0 duplicate destinations per department */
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
      {
        id: 'm-clothing',
        label: 'Clothing',
        children: [
          { label: 'All Clothing', to: '/category/men' },
          { label: 'Polo Shirts', to: '/category/men/polo-shirts' },
          { label: 'Sweaters', to: '/category/men/sweaters' },
          { label: 'Coats & Jackets', to: '/category/men/coats-jackets' },
          { label: 'Shirts', to: '/category/men/shirts' },
          { label: 'Hoodies & Sweatshirts', to: '/category/men/sweatshirts' },
          { label: 'Suits & Blazers', to: '/category/men/tailoring' },
          { label: 'Pants & Chinos', to: '/category/men/pants' },
        ],
      },
      { id: 'm-shoes', label: 'Shoes', to: '/category/men/shoes' },
      { id: 'm-acc', label: 'Bags & Accessories', to: '/category/men/accessories' },
      { id: 'm-watches', label: 'Watches', to: '/category/men/watches' },
      { id: 'm-frag', label: 'Fragrance', to: '/category/men/fragrance' },
    ],
    featured: [
      { eyebrow: 'MEN', title: 'Wool Overcoats', to: '/category/men/coats-jackets', image: '/images/studio/20_men_overcoat.jpg' },
      { eyebrow: 'THE POLO SHOP', title: 'Iconic Polos', to: '/category/men/polo-shirts', image: '/images/studio/03_men_polo.jpg' },
    ],
  },
  {
    id: 'women',
    label: 'Women',
    groups: [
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
          { label: 'Pants', to: '/category/women/pants' },
          { label: 'Skirts', to: '/category/women/skirts' },
        ],
      },
      { id: 'w-bags', label: 'Bags', to: '/category/women/bags' },
      { id: 'w-shoes', label: 'Shoes', to: '/category/women/shoes' },
      { id: 'w-acc', label: 'Accessories', to: '/category/women/accessories' },
      { id: 'w-frag', label: 'Fragrance', to: '/category/women/fragrance' },
    ],
    featured: [
      { eyebrow: 'WOMEN', title: 'Cable Shop', to: '/category/women/sweaters', image: '/images/studio/01_women_sweater.jpg' },
      { eyebrow: 'ATELIER', title: 'Signature Bags', to: '/category/women/bags', image: '/images/studio/05_leather_handbag.jpg' },
    ],
  },
  {
    id: 'kids-baby',
    label: 'Kids & Baby',
    groups: [
      { id: 'k-all', label: 'All Kids & Baby', to: '/category/kids-baby' },
      {
        id: 'k-categories',
        label: 'Boys & Girls',
        children: [
          { label: 'Boys', to: '/category/kids-baby/boys' },
          { label: 'Girls', to: '/category/kids-baby/girls' },
          { label: 'Polo Shirts', to: '/category/kids-baby/polo-shirts' },
          { label: 'Knitwear', to: '/category/kids-baby/knitwear' },
          { label: 'Outerwear', to: '/category/kids-baby/outerwear' },
        ],
      },
      { id: 'k-baby', label: 'Baby', to: '/category/kids-baby/baby' },
      { id: 'k-acc', label: 'Accessories', to: '/category/kids-baby/accessories' },
    ],
    featured: [
      { eyebrow: 'KIDS', title: 'Heirloom Knits', to: '/category/kids-baby/knitwear', image: '/images/studio/04_kids_knitwear.jpg' },
      { eyebrow: 'BABY', title: 'Knit Rompers', to: '/category/kids-baby/baby', image: '/images/studio/31_kids_baby_romper.jpg' },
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
    ],
    featured: [
      { eyebrow: 'HOME', title: 'Cashmere Throws', to: '/category/home/throws-pillows', image: '/images/studio/09_home_gifting.jpg' },
      { eyebrow: 'TABLE', title: 'Dining Suite', to: '/category/home/dining', image: '/images/studio/35_home_dining_1.jpg' },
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
      { eyebrow: 'GIFT GUIDE', title: 'Signature Box', to: '/category/gifts', image: '/images/studio/44_gift_hero_box.jpg' },
      { eyebrow: 'FOR HER', title: 'Silk Scarf Box', to: '/category/gifts/for-her', image: '/images/studio/41_gift_scarf_box.jpg' },
    ],
  },
  {
    id: 'discover',
    label: 'Discover',
    groups: [
      { id: 'd-new', label: 'Solène Magazine', to: '/discover' },
      { id: 'd-craft', label: 'Craftsmanship & Logo Signature', to: '/info/craftsmanship' },
      { id: 'd-story', label: 'Our Story', to: '/info/about' },
      { id: 'd-sust', label: 'Sustainability & Ethics', to: '/info/sustainability' },
      { id: 'd-stores', label: 'Boutiques & Flagships', to: '/stores' },
    ],
    featured: [
      { eyebrow: 'THE HOUSE', title: 'World of Maison Solène', to: '/discover', image: '/images/studio/07_fine_watch.jpg' },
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
      { eyebrow: 'SEASONAL EDIT', title: 'Womenswear Sale', to: '/category/sale/women-edit', image: '/images/studio/02_outerwear_trench__navy.jpg' },
      { eyebrow: 'SEASONAL EDIT', title: 'Menswear Sale', to: '/category/sale/men-edit', image: '/images/studio/20_men_overcoat__navy.jpg' },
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
      { label: 'Admin Portal', to: '/admin' },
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
