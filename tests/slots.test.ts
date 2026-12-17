import { describe, expect, it } from 'vitest';
import {
  filterAndSortSlots,
  getSlotById,
  getSlotsByDepartment,
  searchSlots,
  ALL_EMPTY_SLOTS,
} from '../src/data/slots';
import { FOOTER_COLUMNS, MEGA_MENU_DATA, MOBILE_MENU_TREE, TOP_NAV_ITEMS } from '../src/data/navigation';
import { BOUTIQUE_LOCATIONS, BRAND_CRAFTSMANSHIP_ASSETS, INFO_TOPICS } from '../src/data/brandAssets';

describe('Maison Solène Empty Slot Data & Navigation', () => {
  it('generates distinct department-scoped empty slots with $ — price placeholders', () => {
    const women = getSlotsByDepartment('women');
    const men = getSlotsByDepartment('men');

    expect(women.length).toBeGreaterThanOrEqual(24);
    expect(men.length).toBeGreaterThanOrEqual(24);
    expect(women[0].id).toBe('women-slot-01');
    expect(men[0].id).toBe('men-slot-01');
    expect(women[0].id).not.toBe(men[0].id);
    expect(women.every((s) => s.priceDisplay === '$ —')).toBe(true);
    expect(getSlotById('women-slot-01')?.department).toBe('women');
    expect(getSlotById('does-not-exist')).toBeUndefined();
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

  it('filters and sorts empty slots without breaking placeholder copy', () => {
    const women = getSlotsByDepartment('women');
    const filtered = filterAndSortSlots(
      women,
      { categories: ['sweaters'], sizes: [], colors: [], collections: [], styles: [], certifications: [] },
      'recommended'
    );
    expect(filtered.length).toBeGreaterThan(0);
    expect(filtered.length).toBeLessThan(women.length);
    expect(filtered.every((s) => s.subcategory === 'sweaters')).toBe(true);

    const highToLow = filterAndSortSlots(
      women,
      { categories: [], sizes: [], colors: [], collections: [], styles: [], certifications: [] },
      'price-high'
    );
    const lowToHigh = filterAndSortSlots(
      women,
      { categories: [], sizes: [], colors: [], collections: [], styles: [], certifications: [] },
      'price-low'
    );
    expect(highToLow[0].id).not.toBe(lowToHigh[0].id);
  });

  it('safely handles empty and special-character search queries', () => {
    const emptyRes = searchSlots('');
    const weirdRes = searchSlots('###$$$***');
    const sweaterRes = searchSlots('sweater');

    expect(emptyRes.slots.length).toBeGreaterThan(0);
    expect(weirdRes.slots.length).toBeGreaterThan(0);
    expect(sweaterRes.suggestions.length).toBeGreaterThan(0);
    expect(sweaterRes.relatedCategories.length).toBeGreaterThan(0);
  });

  it('contains zero third-party Ralph Lauren / Polo brand references', () => {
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
