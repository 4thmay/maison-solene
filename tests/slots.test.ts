import { describe, expect, it } from 'vitest';
import {
  ALL_EMPTY_SLOTS,
  DEPARTMENT_META,
  filterAndSortSlots,
  formatPrice,
  getSlotById,
  getSlotsByDepartment,
  searchSlots,
  type DepartmentSlug,
} from '../src/data/slots';
import { getCompleteTheLook } from '../src/data/outfitStylist';
import { FOOTER_COLUMNS, MEGA_MENU_DATA, MOBILE_MENU_TREE, TOP_NAV_ITEMS } from '../src/data/navigation';
import { BOUTIQUE_LOCATIONS, BRAND_CRAFTSMANSHIP_ASSETS, INFO_TOPICS } from '../src/data/brandAssets';

describe('Maison Solène Luxury Product Catalog & Navigation', () => {
  it('provides distinct department-scoped real products across all 156 zero-duplicate catalog items and 50 subcategories', () => {
    const women = getSlotsByDepartment('women');
    const men = getSlotsByDepartment('men');
    const kids = getSlotsByDepartment('kids-baby');
    const home = getSlotsByDepartment('home');
    const gifts = getSlotsByDepartment('gifts');
    const sale = getSlotsByDepartment('sale');

    expect(women.length).toBe(51);
    expect(men.length).toBe(41);
    expect(kids.length).toBe(19);
    expect(home.length).toBe(14);
    expect(gifts.length).toBe(10);
    expect(sale.length).toBe(21);
    expect(ALL_EMPTY_SLOTS.length).toBe(156);

    // Zero duplicate primary images AND zero shared swatch images across all 156 products (5 Homepage + 151 Studio)
    const primaryImages = ALL_EMPTY_SLOTS.map((p) => p.image);
    expect(new Set(primaryImages).size).toBe(156);
    const allSwatchImages = ALL_EMPTY_SLOTS.flatMap((p) => p.swatches.map((s) => s.image));
    expect(allSwatchImages.length).toBe(156);
    expect(new Set(allSwatchImages).size).toBe(156);

    // Zero Men's footwear/belt items inside Women's department
    for (const p of women) {
      expect(p.image).not.toMatch(/06_leather_loafer|25_men_belt_wallet/);
    }

    // Every subcategory pill in every department must have at least 1 dedicated product
    for (const deptSlug of Object.keys(DEPARTMENT_META) as DepartmentSlug[]) {
      const deptSlots = getSlotsByDepartment(deptSlug);
      for (const sub of DEPARTMENT_META[deptSlug].subcategories) {
        const directMatches = deptSlots.filter((p) => p.subcategory === sub.slug);
        expect(directMatches.length, `Missing direct items for ${deptSlug}/${sub.slug}`).toBeGreaterThanOrEqual(1);
      }
    }

    // Every product image & altImage must exist in public/ and use zero legacy AI-human model photos
    const publicImages = new Set(
      Object.keys(import.meta.glob('../public/images/**/*.{jpg,jpeg,png}')).map((p) =>
        p.replace('../public', '')
      )
    );
    const legacyAiModels = /\/images\/products\/(women-|men-|kids-|editorial-couple)/;
    for (const p of ALL_EMPTY_SLOTS) {
      expect(p.image).not.toMatch(legacyAiModels);
      expect(p.altImage).not.toMatch(legacyAiModels);
      expect(publicImages.has(p.image), `Missing image ${p.image}`).toBe(true);
      expect(publicImages.has(p.altImage), `Missing altImage ${p.altImage}`).toBe(true);
    }

    // All Mega-Menu tiles across all 7 top nav items must have unique IDs AND zero duplicate link routes per department
    for (const [key, rails] of Object.entries(MEGA_MENU_DATA)) {
      const deptRoutes: string[] = [];
      for (const rail of rails) {
        const tileIds = rail.featuredTiles.map((t) => t.id);
        expect(new Set(tileIds).size, `Duplicate tile IDs in ${key}/${rail.id}`).toBe(tileIds.length);
        for (const t of rail.featuredTiles) {
          expect(publicImages.has(t.image), `Missing MegaMenu image ${t.image}`).toBe(true);
        }
        for (const l of [...rail.links, ...(rail.secondaryLinks ?? [])]) {
          deptRoutes.push(l.to);
        }
      }
      expect(new Set(deptRoutes).size, `Duplicate MegaMenu link route inside ${key}`).toBe(deptRoutes.length);
    }
    expect(Object.keys(MEGA_MENU_DATA)).toEqual(['women', 'men', 'kids-baby', 'home', 'gifts', 'discover', 'sale']);

    expect(women[0].id).toBe('women-slot-01');
    expect(women[0].title).toBe('Cable-Knit Wool-Cashmere V-Neck Sweater');
    expect(women[0].price).toBe(228);
    expect(women[0].priceDisplay).toBe('$228.00');
    expect(women[0].image).toBe('/images/studio/01_women_sweater.jpg');
    expect(men[0].id).toBe('men-slot-01');
    expect(men[0].title).toBe('Estate-Rib Cashmere Quarter-Zip Pullover');
    expect(ALL_EMPTY_SLOTS.every((p) => p.price > 0 && p.image.startsWith('/images/'))).toBe(true);
    expect(getSlotById('does-not-exist')).toBeUndefined();
    expect(formatPrice(1150)).toBe('$1,150.00');
  });

  it('assigns category-appropriate variant size presets', () => {
    const women = getSlotsByDepartment('women');
    const home = getSlotsByDepartment('home');
    const gifts = getSlotsByDepartment('gifts');
    const kids = getSlotsByDepartment('kids-baby');
    const womenShoes = getSlotsByDepartment('women', 'shoes');

    expect(women[0].sizes).toEqual(['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL']);
    expect(home[0].sizes).toEqual(['Standard', 'Queen', 'King']);
    expect(gifts[0].sizes).toEqual(['One Size']);
    expect(kids[0].sizes).toEqual(['2T', '4T', '6', '8', '10', '12', '14']);
    expect(womenShoes.length).toBeGreaterThan(0);
    expect(womenShoes[0].sizes).toEqual(['US 6', 'US 7', 'US 8', 'US 9', 'US 10', 'US 11']);
  });

  it('filters by category and price range and sorts accurately by real USD price', () => {
    const women = getSlotsByDepartment('women');
    const sweaters = filterAndSortSlots(
      women,
      { categories: ['sweaters'], sizes: [], colors: [], collections: [], styles: [], certifications: [], priceRanges: [] },
      'recommended'
    );
    expect(sweaters.length).toBeGreaterThan(0);
    expect(sweaters.every((s) => s.subcategory === 'sweaters')).toBe(true);

    const over1000 = filterAndSortSlots(
      women,
      { categories: [], sizes: [], colors: [], collections: [], styles: [], certifications: [], priceRanges: ['over-1000'] },
      'recommended'
    );
    expect(over1000.length).toBeGreaterThan(0);
    expect(over1000.every((s) => s.price > 1000)).toBe(true);

    const highToLow = filterAndSortSlots(
      women,
      { categories: [], sizes: [], colors: [], collections: [], styles: [], certifications: [], priceRanges: [] },
      'price-high'
    );
    const lowToHigh = filterAndSortSlots(
      women,
      { categories: [], sizes: [], colors: [], collections: [], styles: [], certifications: [], priceRanges: [] },
      'price-low'
    );
    expect(highToLow[0].price).toBeGreaterThan(lowToHigh[0].price);
  });

  it('safely handles empty, special-character, and real product search queries', () => {
    const emptyRes = searchSlots('');
    const weirdRes = searchSlots('###$$$***');
    const trenchRes = searchSlots('trench');

    expect(emptyRes.slots.length).toBeGreaterThan(0);
    expect(weirdRes.slots.length).toBeGreaterThan(0);
    expect(trenchRes.slots.some((p) => p.title.toLowerCase().includes('trench'))).toBe(true);
  });

  it('contains zero third-party brand references', () => {
    const combined = JSON.stringify({
      ALL_EMPTY_SLOTS,
      TOP_NAV_ITEMS,
      MEGA_MENU_DATA,
      MOBILE_MENU_TREE,
      FOOTER_COLUMNS,
      BRAND_CRAFTSMANSHIP_ASSETS,
      BOUTIQUE_LOCATIONS,
      INFO_TOPICS,
    });
    expect(combined).not.toMatch(/ralph\s*lauren|polo\s*bear|double\s*rl|purple\s*label/i);
    expect(BRAND_CRAFTSMANSHIP_ASSETS.length).toBe(7);
  });

  it('converts USD to VND (1 USD = 26,000 VND) and curates non-duplicate Complete the Look outfits', () => {
    expect(formatPrice(1, 'en')).toBe('$1.00');
    expect(formatPrice(1, 'vi')).toBe('26.000 VNĐ');
    expect(formatPrice(125, 'vi')).toBe('3.250.000 VNĐ');

    // Men's Polo must pair with Bottom + Outerwear + Shoes + Accessory + Watch (ZERO duplicate tops!)
    const menPolo = getSlotById('men-slot-03')!;
    const menLook = getCompleteTheLook(menPolo, ALL_EMPTY_SLOTS);
    expect(menLook.length).toBe(5);
    expect(menLook.map((p) => p.role)).toEqual(['bottom', 'outerwear', 'shoes', 'accessory', 'watch']);

    // Women's Dress must pair with Outerwear + Bag + Shoes + Accessory + Fragrance (ZERO duplicate dresses or pants!)
    const womenDress = ALL_EMPTY_SLOTS.find((s) => s.department === 'women' && s.subcategory === 'dresses')!;
    const womenLook = getCompleteTheLook(womenDress, ALL_EMPTY_SLOTS);
    expect(womenLook.length).toBe(5);
    expect(womenLook.map((p) => p.role)).toEqual(['outerwear', 'bag', 'shoes', 'accessory', 'fragrance']);
  });
});
