import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { StoreProvider, useStore } from '../src/context/StoreContext';
import { SlideDrawer } from '../src/components/SlideDrawer';
import { ProductSlotCard } from '../src/components/EmptySlots';
import { getSlotById } from '../src/data/slots';

const ContextHarness: React.FC = () => {
  const store = useStore();
  return (
    <div>
      <span data-testid="bag-count">{store.bagCount}</span>
      <span data-testid="bag-subtotal">{store.bagSubtotal}</span>
      <span data-testid="bag-items">{store.bag.length}</span>
      <span data-testid="overlay">{store.activeOverlay ?? 'none'}</span>
      <span data-testid="women-wished">{String(store.isWishlisted('women-slot-01'))}</span>
      <span data-testid="men-wished">{String(store.isWishlisted('men-slot-01'))}</span>
      <button onClick={() => store.addToBag('women-slot-01', 'M', 'Cream Ivory', '#EDE8DF')}>
        Add Women
      </button>
      <button onClick={() => store.addToBag('men-slot-01', 'M', 'Midnight Navy', '#041E3A')}>
        Add Men
      </button>
      <button onClick={() => store.bag[0] && store.updateBagQty(store.bag[0].key, 0)}>
        Zero First
      </button>
      <button onClick={() => store.toggleWishlist('women-slot-01')}>Wish Women</button>
      <button onClick={() => store.openOverlay('mobile-menu')}>Open Mobile</button>
      <button onClick={() => store.openOverlay('search')}>Open Search</button>
    </div>
  );
};

describe('StoreContext, SlideDrawer, and ProductSlotCard', () => {
  it('calculates real bagSubtotal, isolates cross-department items, and removes zero-quantity items', async () => {
    const user = userEvent.setup();
    render(
      <StoreProvider>
        <ContextHarness />
      </StoreProvider>
    );

    await user.click(screen.getByText('Add Women')); // $228
    await user.click(screen.getByText('Add Men'));   // $298
    expect(screen.getByTestId('bag-count')).toHaveTextContent('2');
    expect(screen.getByTestId('bag-subtotal')).toHaveTextContent('526');

    await user.click(screen.getByText('Zero First'));
    expect(screen.getByTestId('bag-count')).toHaveTextContent('1');
    expect(screen.getByTestId('bag-subtotal')).toHaveTextContent('228');

    await user.click(screen.getByText('Wish Women'));
    expect(screen.getByTestId('women-wished')).toHaveTextContent('true');
    expect(screen.getByTestId('men-wished')).toHaveTextContent('false');
  });

  it('enforces single-active global overlay exclusivity', async () => {
    const user = userEvent.setup();
    render(
      <StoreProvider>
        <ContextHarness />
      </StoreProvider>
    );

    await user.click(screen.getByText('Open Mobile'));
    expect(screen.getByTestId('overlay')).toHaveTextContent('mobile-menu');

    await user.click(screen.getByText('Open Search'));
    expect(screen.getByTestId('overlay')).toHaveTextContent('search');
  });

  it('closes SlideDrawer when pressing Escape', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(
      <SlideDrawer open={true} onClose={onClose} title="Filter & Sort">
        <div>Drawer body</div>
      </SlideDrawer>
    );

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('renders ProductSlotCard with real Maison Solène image, title, price, and interactive quick shop', async () => {
    const user = userEvent.setup();
    const slot = getSlotById('women-slot-01')!;
    render(
      <MemoryRouter>
        <StoreProvider>
          <ProductSlotCard slot={slot} />
          <ContextHarness />
        </StoreProvider>
      </MemoryRouter>
    );

    expect(screen.getByText('Cable-Knit Wool-Cashmere V-Neck Sweater')).toBeInTheDocument();
    expect(screen.getByText('$228.00')).toBeInTheDocument();
    expect(screen.getByAltText('Cable-Knit Wool-Cashmere V-Neck Sweater')).toHaveAttribute(
      'src',
      '/images/products/women-cashmere-sweater.jpg'
    );
    await user.click(
      screen.getByRole('button', { name: 'Quick shop Cable-Knit Wool-Cashmere V-Neck Sweater' })
    );
    expect(screen.getByTestId('overlay')).toHaveTextContent('quick-shop');
  });
});
