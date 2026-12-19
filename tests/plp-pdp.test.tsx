import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { StoreProvider } from '../src/context/StoreContext';
import { HomePage } from '../src/pages/HomePage';
import { CategoryPage } from '../src/pages/CategoryPage';
import { QuickShopSheet } from '../src/components/QuickShopSheet';
import { AddToBagDrawer } from '../src/components/AddToBagDrawer';
import { ProductDetailPage } from '../src/pages/ProductDetailPage';

describe('Homepage, Category Listing (PLP), QuickShop & AddToBagDrawer', () => {
  it('renders all 7 editorial sections on Homepage with real imagery and zero third-party copy', () => {
    const { container } = render(
      <MemoryRouter>
        <StoreProvider>
          <HomePage />
        </StoreProvider>
      </MemoryRouter>
    );

    expect(screen.getByText('Signature Gifting')).toBeInTheDocument();
    expect(screen.getByText('Our Favorites')).toBeInTheDocument();
    expect(screen.getByText('Cable Shop')).toBeInTheDocument();
    expect(screen.getByText('The Gift Guide')).toBeInTheDocument();
    expect(screen.getByText('Home Gifts')).toBeInTheDocument();
    expect(screen.getByText('Polo & Crest Shop')).toBeInTheDocument();
    expect(screen.getByText('The Solène Chronicles')).toBeInTheDocument();
    expect(screen.getByText('The World of Maison Solène')).toBeInTheDocument();
    expect(container.querySelectorAll('img').length).toBeGreaterThanOrEqual(14);
    expect(container.textContent).not.toMatch(/ralph\s*lauren|polo\s*ralph|polo\s*bear|double\s*rl|purple\s*label/i);
  });

  it('filters real catalog items by category and price range in CategoryPage Filter & Sort drawer', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/category/women']}>
        <StoreProvider>
          <Routes>
            <Route path="/category/:slug" element={<CategoryPage />} />
          </Routes>
        </StoreProvider>
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: /Women's All Clothing/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /filter & sort/i }));

    expect(screen.getByRole('button', { name: /DONE \(51\)/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /^CATEGORY$/i }));
    await user.click(screen.getByLabelText(/^Sweaters$/i));
    expect(screen.getByRole('button', { name: /DONE \(6\)/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /clear all/i }));
    expect(screen.getByRole('button', { name: /DONE \(51\)/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /^PRICE$/i }));
    await user.click(screen.getByLabelText(/Over \$1,000/i));
    expect(screen.getByRole('button', { name: /DONE \(\d+\)/i })).toBeInTheDocument();
  });

  it('handles unknown category slugs safely without crashing', () => {
    render(
      <MemoryRouter initialEntries={['/category/nonexistent-dept']}>
        <StoreProvider>
          <Routes>
            <Route path="/category/:slug" element={<CategoryPage />} />
          </Routes>
        </StoreProvider>
      </MemoryRouter>
    );
    expect(screen.getByText(/Showing items from Women's Collection/i)).toBeInTheDocument();
  });

  it('validates size selection in QuickShopSheet and transitions to AddToBagDrawer', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/category/women']}>
        <StoreProvider>
          <Routes>
            <Route path="/category/:slug" element={<CategoryPage />} />
          </Routes>
          <QuickShopSheet />
          <AddToBagDrawer />
        </StoreProvider>
      </MemoryRouter>
    );

    await user.click(
      screen.getByRole('button', { name: 'Quick shop Cable-Knit Wool-Cashmere V-Neck Sweater' })
    );
    expect(screen.getByRole('dialog', { name: /quick shop/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /ADD TO BAG/i }));
    expect(screen.getByText(/please select a size/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /^M$/i }));
    await user.click(screen.getByRole('button', { name: /ADD TO BAG/i }));
    expect(screen.getByText(/Item Added to Bag/i)).toBeInTheDocument();
  });
});

describe('Product Detail Page (PDP) & Slide-Over Drawers', () => {
  it('renders PDP real gallery, Size Chart BODY/PRODUCT & in/cm toggles, and real reviews', async () => {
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

    expect(
      screen.getByRole('heading', { name: 'Cable-Knit Wool-Cashmere V-Neck Sweater' })
    ).toBeInTheDocument();
    expect(screen.queryByText('1 | 4')).not.toBeInTheDocument();
    expect(
      screen.getAllByAltText(/Cable-Knit Wool-Cashmere V-Neck Sweater — Cream Ivory — Full View/i).length
    ).toBe(2); // 1 mobile + 1 desktop responsive frame
    expect(screen.getByText('$57.00')).toBeInTheDocument(); // 228 / 4 installments

    await user.click(screen.getByRole('button', { name: /size chart/i }));
    expect(screen.getByRole('dialog', { name: /size chart/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /^PRODUCT$/i }));
    await user.click(screen.getByRole('button', { name: /^cm$/i }));
    expect(screen.getByText(/Garment Measurements \(cm\)/i)).toBeInTheDocument();
    await user.keyboard('{Escape}');

    await user.click(screen.getByRole('button', { name: /product details/i }));
    expect(screen.getByRole('dialog', { name: /product details/i })).toBeInTheDocument();
    await user.keyboard('{Escape}');

    await user.click(screen.getAllByRole('button', { name: /^ADD TO BAG$/i })[0]);
    expect(screen.getByText(/please select a size/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /^M$/i }));
    await user.click(screen.getAllByRole('button', { name: /^ADD TO BAG$/i })[0]);
    expect(screen.getByText(/Item Added to Bag/i)).toBeInTheDocument();
  });

  it('handles invalid product slot IDs with a clean fallback view', () => {
    render(
      <MemoryRouter initialEntries={['/product/invalid-id-999']}>
        <StoreProvider>
          <Routes>
            <Route path="/product/:slotId" element={<ProductDetailPage />} />
          </Routes>
        </StoreProvider>
      </MemoryRouter>
    );

    expect(screen.getByText(/Product Not Found/i)).toBeInTheDocument();
  });
});
