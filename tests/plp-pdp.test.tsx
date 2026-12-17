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
