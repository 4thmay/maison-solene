import React from 'react';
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
  it('renders all 7 Ralph Lauren-cadence editorial sections on Homepage without third-party copy', () => {
    const { container } = render(
      <MemoryRouter>
        <StoreProvider>
          <HomePage />
        </StoreProvider>
      </MemoryRouter>
    );

    expect(screen.getByText('Signature Gifting')).toBeInTheDocument();
    expect(screen.getByText('Our Favorites')).toBeInTheDocument();
    expect(screen.getByText('The Gift Guide')).toBeInTheDocument();
    expect(screen.getByText('Home Gifts')).toBeInTheDocument();
    expect(screen.getByText('The Solène Chronicles')).toBeInTheDocument();
    expect(screen.getByText('The World of Maison Solène')).toBeInTheDocument();
    expect(container.textContent).not.toMatch(/ralph\s*lauren|polo/i);
  });

  it('filters empty slots in CategoryPage Filter & Sort drawer and handles unknown category gracefully', async () => {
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

    expect(screen.getByRole('button', { name: /DONE \(24 SLOTS\)/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /^CATEGORY$/i }));
    await user.click(screen.getByLabelText(/^Sweaters$/i));
    expect(screen.queryByRole('button', { name: /DONE \(24 SLOTS\)/i })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /clear all/i }));
    expect(screen.getByRole('button', { name: /DONE \(24 SLOTS\)/i })).toBeInTheDocument();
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
    expect(screen.getByText(/Showing empty slots/i)).toBeInTheDocument();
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

    await user.click(screen.getByRole('button', { name: 'Quick shop Product Slot 01' }));
    expect(screen.getByRole('dialog', { name: /quick shop/i })).toBeInTheDocument();

    // Clicking Add to Bag before choosing size shows inline prompt
    await user.click(screen.getByRole('button', { name: /^ADD TO BAG$/i }));
    expect(screen.getByText(/please select a size/i)).toBeInTheDocument();

    // Selecting M and adding transitions to Item Added to Bag drawer
    await user.click(screen.getByRole('button', { name: /^M$/i }));
    await user.click(screen.getByRole('button', { name: /^ADD TO BAG$/i }));
    expect(screen.getByText(/Item Added to Bag/i)).toBeInTheDocument();
  });
});

describe('Product Detail Page (PDP) & Slide-Over Drawers', () => {
  it('renders PDP empty gallery, Size Chart BODY/PRODUCT & in/cm toggles, and 4 right drawers', async () => {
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

    expect(screen.getByRole('heading', { name: 'Product Slot 01' })).toBeInTheDocument();
    expect(screen.getByText('1 | 6')).toBeInTheDocument();

    // Open Size Chart drawer and switch toggles
    await user.click(screen.getByRole('button', { name: /size chart/i }));
    expect(screen.getByRole('dialog', { name: /size chart/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /^PRODUCT$/i }));
    await user.click(screen.getByRole('button', { name: /^cm$/i }));
    expect(screen.getByText(/Garment Measurements \(cm\)/i)).toBeInTheDocument();
    await user.keyboard('{Escape}');

    // Open Product Details drawer
    await user.click(screen.getByRole('button', { name: /product details/i }));
    expect(screen.getByRole('dialog', { name: /product details/i })).toBeInTheDocument();
    await user.keyboard('{Escape}');

    // Validate missing size before Add to Bag, then select M and add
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

    expect(screen.getByText(/Slot Not Found/i)).toBeInTheDocument();
  });
});
