export interface BrandCraftsmanshipAsset {
  id: string;
  category: 'Apparel' | 'Accessories' | 'Packaging';
  title: string;
  detail: string;
  image: string;
}

export const BRAND_CRAFTSMANSHIP_ASSETS: BrandCraftsmanshipAsset[] = [
  {
    id: 'craft-buttons-buckle',
    category: 'Apparel',
    title: 'Engraved Brass Buttons & Trench Buckle',
    detail: 'Antique brushed brass coat buttons and rectangular waist buckle finely engraved with the intertwined MS monogram.',
    image: '/images/brand/apparel-buttons-buckle.jpg',
  },
  {
    id: 'craft-knit-embroidery',
    category: 'Apparel',
    title: 'Champagne-Gold Knitwear Crest',
    detail: 'High-density tonal champagne-gold thread embroidery placed discreetly over the chest on pure cream cashmere.',
    image: '/images/brand/apparel-knit-embroidery.jpg',
  },
  {
    id: 'craft-blazer-label',
    category: 'Apparel',
    title: 'Woven Neck Label & Jacquard Lining',
    detail: 'Ivory woven atelier neck label paired with custom tone-on-tone MS monogram silk-twill tailoring lining.',
    image: '/images/brand/apparel-blazer-label.jpg',
  },
  {
    id: 'craft-handbag-clasp',
    category: 'Accessories',
    title: 'Handbag Turn-Lock Clasp & Foil Stamp',
    detail: 'Circular brushed antique brass MS turn-lock hardware paired with subtle gold-foil MAISON SOLÈNE leather embossing.',
    image: '/images/brand/accessory-handbag-clasp.jpg',
  },
  {
    id: 'craft-leather-goods',
    category: 'Accessories',
    title: 'Belt Buckle & Small Leather Goods',
    detail: 'Sculpted brass plate buckle engraved with the MS monogram alongside gold-foil stamped calfskin cardholders.',
    image: '/images/brand/accessory-leather-goods.jpg',
  },
  {
    id: 'craft-eyewear-loafer',
    category: 'Accessories',
    title: 'Eyewear Temple Plaque & Loafer Ornament',
    detail: 'Tortoiseshell acetate frames inlaid with a brushed gold MS temple plaque and matching suede loafer bar hardware.',
    image: '/images/brand/accessory-eyewear-loafer.jpg',
  },
  {
    id: 'craft-scarf-giftbox',
    category: 'Packaging',
    title: 'Jacquard Silk Scarf & Signature Gift Box',
    detail: 'Champagne silk twill woven with tone-on-tone MS monograms presented beside our deep navy #041E3A gold-foil gift box.',
    image: '/images/brand/accessory-scarf-giftbox.jpg',
  },
];

export interface BoutiqueLocation {
  id: string;
  name: string;
  city: string;
  country: string;
  region: 'US' | 'International';
  address: string;
  hours: string;
  phone: string;
  services: string[];
}

export const BOUTIQUE_LOCATIONS: BoutiqueLocation[] = [
  {
    id: 'nyc-madison',
    name: 'Maison Solène Flagship — Madison Avenue',
    city: 'New York, NY 10021',
    country: 'United States',
    region: 'US',
    address: '867 Madison Avenue, New York, NY 10021',
    hours: 'Mon–Sat 10:00 AM – 7:00 PM · Sun 12:00 PM – 6:00 PM',
    phone: '+1 (212) 555-0194',
    services: ['Private Styling', 'Bespoke Tailoring', 'Complimentary Gift Wrapping'],
  },
  {
    id: 'beverly-hills',
    name: 'Maison Solène — Rodeo Drive',
    city: 'Beverly Hills, CA 90210',
    country: 'United States',
    region: 'US',
    address: '444 N Rodeo Drive, Beverly Hills, CA 90210',
    hours: 'Mon–Sat 10:00 AM – 7:00 PM · Sun 11:00 AM – 6:00 PM',
    phone: '+1 (310) 555-0148',
    services: ['Private Salon', 'Made-to-Measure', 'Same-Day Courier'],
  },
  {
    id: 'paris-st-honore',
    name: 'Maison Solène — Rue Saint-Honoré',
    city: 'Paris 75001',
    country: 'France',
    region: 'International',
    address: '284 Rue Saint-Honoré, 75001 Paris, France',
    hours: 'Mon–Sat 10:30 AM – 7:30 PM',
    phone: '+33 1 42 68 55 00',
    services: ['Atelier Appointments', 'Monogramming', 'Private Salon'],
  },
  {
    id: 'london-bond',
    name: 'Maison Solène — New Bond Street',
    city: 'London W1S 4RR',
    country: 'United Kingdom',
    region: 'International',
    address: '142 New Bond Street, Mayfair, London',
    hours: 'Mon–Sat 10:00 AM – 7:00 PM · Sun 12:00 PM – 6:00 PM',
    phone: '+44 20 7946 0821',
    services: ['Private Styling', 'Home Consultation', 'Gift Concierge'],
  },
  {
    id: 'tokyo-ginza',
    name: 'Maison Solène — Ginza Flagship',
    city: 'Tokyo 104-0061',
    country: 'Japan',
    region: 'International',
    address: '4-6-16 Ginza, Chuo-ku, Tokyo, Japan',
    hours: 'Daily 11:00 AM – 8:00 PM',
    phone: '+81 3-5555-0192',
    services: ['VIP Lounge', 'Alterations', 'Complimentary Gift Wrapping'],
  },
];

export interface InfoTopic {
  slug: string;
  eyebrow: string;
  title: string;
  intro: string;
  sections: { heading: string; body: string }[];
}

export const INFO_TOPICS: Record<string, InfoTopic> = {
  'client-support': {
    slug: 'client-support',
    eyebrow: 'CLIENT SERVICES',
    title: 'Client Support',
    intro: 'Our dedicated Maison Solène advisors are available to assist with sizing, private styling, and order inquiries.',
    sections: [
      {
        heading: 'Contact Our Advisors',
        body: 'Reach our concierge daily from 8:00 AM – 10:00 PM EST via Live Chat, email at concierge@maisonsolene.com, or telephone at +1 (800) 555-0190.',
      },
      {
        heading: 'Private Styling & Appointments',
        body: 'Book an in-boutique or virtual consultation to preview upcoming seasonal collections once catalog pieces are released.',
      },
    ],
  },
  'shipping-delivery': {
    slug: 'shipping-delivery',
    eyebrow: 'CLIENT SERVICES',
    title: 'Shipping & Delivery',
    intro: 'Every online order from Maison Solène arrives with complimentary standard shipping and signature presentation.',
    sections: [
      {
        heading: 'Delivery Options',
        body: 'Complimentary Standard Shipping (3–5 business days), Express Two-Day Delivery, and Next-Day Air Courier are selectable at checkout.',
      },
      {
        heading: 'Signature Packaging',
        body: 'Orders may be enclosed in our deep navy textured gift box foil-stamped with the champagne-gold MS monogram and grosgrain ribbon.',
      },
    ],
  },
  'returns-policy': {
    slug: 'returns-policy',
    eyebrow: 'CLIENT SERVICES',
    title: 'Returns & Exchanges Policy',
    intro: 'Complimentary returns and exchanges are accepted within 30 days of delivery for unworn items in original packaging.',
    sections: [
      {
        heading: 'Complimentary Return Label',
        body: 'Initiate a return online through My Account or visit any Maison Solène boutique worldwide.',
      },
    ],
  },
  about: {
    slug: 'about',
    eyebrow: 'THE HOUSE',
    title: 'About Maison Solène',
    intro: 'Founded on quiet architectural elegance, Maison Solène unites timeless silhouettes with enduring craftsmanship.',
    sections: [
      {
        heading: 'Design Philosophy',
        body: 'Every detail—from antique brushed brass hardware to tone-on-tone jacquard silk linings—reflects restraint, proportion, and permanence.',
      },
    ],
  },
  craftsmanship: {
    slug: 'craftsmanship',
    eyebrow: 'THE HOUSE',
    title: 'Craftsmanship & Logo Signature',
    intro: 'Explore how the Maison Solène intertwined MS monogram is translated across apparel, leather goods, eyewear, footwear, and signature packaging.',
    sections: [
      {
        heading: 'Material Consistency',
        body: 'Our hardware uses custom antique brushed brass, paired with champagne-gold embroidery, woven ivory labels, and deep navy foil-stamped gift boxes.',
      },
    ],
  },
  sustainability: {
    slug: 'sustainability',
    eyebrow: 'RESPONSIBILITY',
    title: 'Sustainability & Ethics',
    intro: 'Maison Solène prioritizes traceable natural fibers, responsible wool standards, and enduring garment longevity.',
    sections: [
      {
        heading: 'Material Standards',
        body: 'We partner exclusively with certified mills and tanneries committed to transparent environmental stewardship.',
      },
    ],
  },
  careers: {
    slug: 'careers',
    eyebrow: 'COMPANY',
    title: 'Careers at Maison Solène',
    intro: 'Join our design ateliers, digital studios, and global boutiques.',
    sections: [
      {
        heading: 'Opportunities',
        body: 'Openings across Paris, New York, London, and Tokyo are published seasonally.',
      },
    ],
  },
  privacy: {
    slug: 'privacy',
    eyebrow: 'LEGAL',
    title: 'Privacy Notice',
    intro: 'Maison Solène respects your privacy and safeguards your personal preferences.',
    sections: [
      {
        heading: 'Interface Preview Notice',
        body: 'This storefront UI prototype stores Bag and Wishlist selections locally in your browser only and transmits no personal data to external servers.',
      },
    ],
  },
  terms: {
    slug: 'terms',
    eyebrow: 'LEGAL',
    title: 'Terms of Use',
    intro: 'Guidelines governing use of the Maison Solène digital storefront.',
    sections: [
      {
        heading: 'Storefront UI Shell',
        body: 'All product slots currently displayed are empty layout placeholders awaiting final catalog integration.',
      },
    ],
  },
  accessibility: {
    slug: 'accessibility',
    eyebrow: 'INCLUSIVE DESIGN',
    title: 'Accessibility Statement',
    intro: 'Maison Solène is committed to providing an accessible shopping experience across mobile and desktop devices.',
    sections: [
      {
        heading: 'Standards',
        body: 'We design to WCAG 2.2 AA contrast, keyboard navigation, and mobile touch-target guidelines.',
      },
    ],
  },
  'mobile-experience': {
    slug: 'mobile-experience',
    eyebrow: 'DIGITAL ATELIER',
    title: 'Mobile-First Experience',
    intro: 'Crafted primarily for effortless thumb navigation on smartphones while scaling seamlessly to widescreen desktops.',
    sections: [
      {
        heading: 'Responsive Craft',
        body: 'Swipeable look galleries, bottom-sheet quick shop, 3-level drill-down navigation, and collapsible accordions deliver frictionless mobile browsing.',
      },
    ],
  },
  sitemap: {
    slug: 'sitemap',
    eyebrow: 'DIRECTORY',
    title: 'Sitemap',
    intro: 'Navigate directly to every Maison Solène storefront screen.',
    sections: [
      {
        heading: 'Storefront Routes',
        body: 'Home (/), Departments (/category/women, /category/men, /category/kids-baby, /category/home, /category/gifts, /category/sale), Search (/search), Product Detail (/product/women-slot-01), Shopping Bag (/cart), Checkout (/checkout), Account (/account), Wishlist (/wishlist), Discover (/discover), and Boutiques (/stores).',
      },
    ],
  },
};
