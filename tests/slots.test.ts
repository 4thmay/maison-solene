import { describe, expect, it } from 'vitest';
import {
  ALL_EMPTY_SLOTS,
  filterAndSortSlots,
  formatPrice,
  getSlotById,
  getSlotsByDepartment,
  searchSlots,
} from '../src/data/slots';
import { FOOTER_COLUMNS, MEGA_MENU_DATA, MOBILE_MENU_TREE, TOP_NAV_ITEMS } from '../src/data/navigation';
import { BOUTIQUE_LOCATIONS, BRAND_CRAFTSMANSHIP_ASSETS, INFO_TOPICS } from '../src/data/brandAssets';

describe('Maison Solène Luxury Product Catalog & Navigation', () => {
  it('provides distinct department-scoped real products with valid USD pricing and imagery', () => {
    const women = getSlotsByDepartment('women');
    const men = getSlotsByDepartment('men');

    expect(women.length).toBe(15);
    expect(men.length).toBe(12);
    expect(getSlotsByDepartment('women', 'polo-shirts').length).toBeGreaterThanOrEqual(2);
    expect(getSlotsByDepartment('men', 'polo-shirts').length).toBeGreaterThanOrEqual(2);
    expect(getSlotsByDepartment('kids-baby', 'polo-shirts').length).toBeGreaterThanOrEqual(1);
    expect(women[0].id).toBe('women-slot-01');
    expect(women[0].title).toBe('Cable-Knit Wool-Cashmere V-Neck Sweater');
    expect(women[0].price).toBe(228);
    expect(women[0].priceDisplay).toBe('$228.00');
    expect(women[0].image).toBe('/images/products/women-cashmere-sweater.jpg');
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
});
