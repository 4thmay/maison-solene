import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { StoreProvider } from '../src/context/StoreContext';
import { CategoryPage } from '../src/pages/CategoryPage';
import { ProductDetailPage } from '../src/pages/ProductDetailPage';
import { QuickShopSheet } from '../src/components/QuickShopSheet';
import { AddToBagDrawer } from '../src/components/AddToBagDrawer';
import pagesCss from '../src/styles/pages.css?raw';
import componentsCss from '../src/styles/components.css?raw';

const srcModules = import.meta.glob('../src/**/*.{ts,tsx,css}', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

describe('Final Review Regression Fixes', () => {
  it('resets stale size-validation error when reopening QuickShopSheet on the same product', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/category/women']}>
        <StoreProvider>
          <Routes>
            <Route path="/category/:slug" element={<CategoryPage />} />
          </Routes>
          <QuickShopSheet />
        </StoreProvider>
      </MemoryRouter>
    );

    await user.click(
      screen.getByRole('button', { name: 'Quick shop Cable-Knit Wool-Cashmere V-Neck Sweater' })
    );
    await user.click(screen.getByRole('button', { name: /ADD TO BAG/i }));
    expect(screen.getByRole('alert')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    await user.click(
      screen.getByRole('button', { name: 'Quick shop Cable-Knit Wool-Cashmere V-Neck Sweater' })
    );
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('rotates displayed Complete the Look cards on PDP when clicking Next pairing', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/product/women-slot-01']}>
        <StoreProvider>
          <Routes>
            <Route path="/product/:slotId" element={<ProductDetailPage />} />
          </Routes>
        </StoreProvider>
      </MemoryRouter>
    );

    const beforeTitles = screen.getAllByTestId('ctl-card-title').map((el) => el.textContent);
    expect(beforeTitles).toEqual([
      'Heritage Double-Breasted Gabardine Trench Coat',
      'Belted Pleated Silk-Wool Midi Dress',
      'Diamond-Quilted Equestrian Vest',
    ]);

    await user.click(screen.getByRole('button', { name: /next pairing/i }));

    const afterTitles = screen.getAllByTestId('ctl-card-title').map((el) => el.textContent);
    expect(afterTitles).toEqual([
      'Belted Pleated Silk-Wool Midi Dress',
      'Diamond-Quilted Equestrian Vest',
      'Oatmeal Herringbone Wool Tailored Blazer',
    ]);
  });

  it('places Item Added to Bag confirmation before Complete the Look on mobile via dedicated classes', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/product/women-slot-01']}>
        <StoreProvider>
          <Routes>
            <Route path="/product/:slotId" element={<ProductDetailPage />} />
          </Routes>
          <AddToBagDrawer />
        </StoreProvider>
      </MemoryRouter>
    );

    await user.click(screen.getByRole('button', { name: /^M$/i }));
    await user.click(screen.getAllByRole('button', { name: /^ADD TO BAG$/i })[0]);

    expect(screen.getByTestId('bag-drawer-confirm')).toHaveClass('ms-bag-drawer-confirm');
    expect(screen.getByTestId('bag-drawer-ctl')).toHaveClass('ms-bag-drawer-ctl');
  });

  it('keeps Checkout desktop hiding, mobile-first AddToBag ordering, >=44px touch targets, and zero third-party brand strings in src/', () => {
    expect(pagesCss).toMatch(/\.ms-mobile-only-summary[\s\S]*display:\s*none/);
    expect(pagesCss).toMatch(/\.ms-bag-drawer-confirm[\s\S]*order:\s*-1/);
    expect(componentsCss).toMatch(/\.ms-promo-desktop-extra/);
    expect(componentsCss).toMatch(/\.ms-mobile-quickshop-btn[\s\S]*min-width:\s*44px/);

    const files = Object.entries(srcModules);
    expect(files.length).toBeGreaterThan(20);
    for (const [file, content] of files) {
      expect(content, `Third-party reference found in ${file}`).not.toMatch(
        /ralph\s*lauren|polo\s*bear|double\s*rl|purple\s*label/i
      );
    }
  });
});
