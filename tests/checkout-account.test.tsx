import React from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { App } from '../src/App';
import { StoreProvider, useStore } from '../src/context/StoreContext';
import { CartPage } from '../src/pages/CartPage';

const SeedBagAndRenderCart: React.FC = () => {
  const { addToBag } = useStore();
  return (
    <>
      <button onClick={() => addToBag('women-slot-01', 'M', 'Cream Ivory', '#EDE8DF')}>
        Seed Item
      </button>
      <CartPage />
    </>
  );
};

describe('Cart, Checkout, Account, Wishlist, Discover, Stores & Fallback Routes', () => {
  it('calculates real CartPage totals, Qty stepper, and SOLENE10 10% promo code', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <StoreProvider>
          <SeedBagAndRenderCart />
        </StoreProvider>
      </MemoryRouter>
    );

    expect(screen.getByText(/Your Shopping Bag Is Empty/i)).toBeInTheDocument();

    await user.click(screen.getByText('Seed Item'));
    expect(screen.getByText(/QTY: 1/i)).toBeInTheDocument();
    expect(screen.getAllByText('$228.00').length).toBeGreaterThanOrEqual(2);

    await user.click(screen.getByRole('button', { name: /increase quantity/i }));
    expect(screen.getByText(/QTY: 2/i)).toBeInTheDocument();
    expect(screen.getAllByText('$456.00').length).toBeGreaterThanOrEqual(2);

    await user.click(screen.getByRole('button', { name: /apply promo code/i }));
    await user.type(screen.getByPlaceholderText(/enter promo code/i), 'SOLENE10');
    await user.click(screen.getByRole('button', { name: /^APPLY$/i }));
    expect(screen.getByText('-$45.60')).toBeInTheDocument();
    expect(screen.getByText('$410.40')).toBeInTheDocument();
  });

  it('blocks empty-bag checkout and completes full Checkout flow into Order Confirmation', async () => {
    const user = userEvent.setup();
    window.localStorage.clear();

    // 1. Empty bag blocks Place Order
    const emptyView = render(
      <MemoryRouter initialEntries={['/checkout']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByText(/shopping bag is currently empty/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /PLACE ORDER/i })).toBeDisabled();
    emptyView.unmount();

    // 2. Seed a real item into bag and complete checkout across all payment methods
    window.localStorage.setItem(
      'ms_bag_v2',
      JSON.stringify([
        {
          key: 'women-slot-01__Cream Ivory__M',
          slotId: 'women-slot-01',
          sku: 'MS-WOM-1001',
          title: 'Cable-Knit Wool-Cashmere V-Neck Sweater',
          collection: 'Solène Atelier',
          department: 'Women',
          price: 228,
          image: '/images/studio/01_women_sweater.jpg',
          colorLabel: 'Cream Ivory',
          colorHex: '#EDE8DF',
          size: 'M',
          quantity: 1,
        },
      ])
    );

    render(
      <MemoryRouter initialEntries={['/checkout']}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: /Checkout/i })).toBeInTheDocument();
    await user.type(screen.getByPlaceholderText('you@example.com'), 'guest@maisonsolene.com');
    await user.type(screen.getByLabelText(/first name/i), 'Claire');
    await user.type(screen.getByLabelText(/last name/i), 'Laurent');

    // Switch through added payment methods (COD, VietQR, E-Wallets, Apple Pay / PayPal)
    await user.click(screen.getByRole('radio', { name: /Cash on Delivery \(COD\)/i }));
    await user.click(screen.getByRole('radio', { name: /Bank Transfer \/ VietQR/i }));
    expect(screen.getByText(/0071 0009 86868/i)).toBeInTheDocument();
    await user.click(screen.getByRole('radio', { name: /E-Wallets \(MoMo \/ VNPay \/ ZaloPay\)/i }));
    await user.click(screen.getByRole('button', { name: /^VNPay$/i }));
    await user.click(screen.getByRole('radio', { name: /Apple Pay \/ PayPal/i }));
    await user.click(screen.getByRole('button', { name: /^PayPal$/i }));

    await user.click(screen.getByRole('button', { name: /PLACE ORDER/i }));

    expect(screen.getByText(/Order Confirmed/i)).toBeInTheDocument();
    expect(screen.getByText(/PayPal/i)).toBeInTheDocument();
  });

  it('toggles Guest Sign-In vs Member Dashboard and renders all 7 Account tabs', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/account']}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByText(/Welcome back, Guest/i)).toBeInTheDocument();
    for (const tab of ['Wishlist', 'Orders/Returns', 'MS Wardrobe', 'Profile', 'Addresses', 'Payments', 'Overview']) {
      await user.click(screen.getByRole('button', { name: tab }));
      expect(screen.getByRole('button', { name: tab })).toHaveAttribute('aria-pressed', 'true');
    }

    await user.click(screen.getByRole('button', { name: /Sign In \/ Register/i }));
    expect(screen.getByRole('button', { name: /^SIGN IN$/i })).toBeInTheDocument();
  });

  it('renders DiscoverPage with campaign showcase, bottom sub-nav, and Maison Solène logo craftsmanship', () => {
    render(
      <MemoryRouter initialEntries={['/discover']}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByText(/Maison Solène Logo Craftsmanship/i)).toBeInTheDocument();
    expect(screen.getByText(/Engraved Brass Buttons & Trench Buckle/i)).toBeInTheDocument();
    expect(screen.getByText(/Handbag Turn-Lock Clasp & Foil Stamp/i)).toBeInTheDocument();
  });

  it('renders StoresPage search and handles unknown routes cleanly', () => {
    const { unmount } = render(
      <MemoryRouter initialEntries={['/stores']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: /FIND A STORE NEAR YOU/i })).toBeInTheDocument();
    unmount();

    render(
      <MemoryRouter initialEntries={['/totally-unknown-route']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByText(/Page Not Found/i)).toBeInTheDocument();
  });
});
