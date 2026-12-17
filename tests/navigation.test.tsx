import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { StoreProvider } from '../src/context/StoreContext';
import { Header } from '../src/components/Header';
import { MobileMenuDrawer } from '../src/components/MobileMenuDrawer';
import { SearchOverlay } from '../src/components/SearchOverlay';
import { Footer } from '../src/components/Footer';

const LocationDisplay: React.FC = () => {
  const loc = useLocation();
  return <div data-testid="loc">{`${loc.pathname}${loc.search}`}</div>;
};

describe('Global Shell Navigation, Header Modes, Search & Footer', () => {
  it('renders transparent-light on homepage and solid on category page', () => {
    const { unmount } = render(
      <MemoryRouter initialEntries={['/']}>
        <StoreProvider>
          <Header />
        </StoreProvider>
      </MemoryRouter>
    );
    expect(screen.getByRole('banner')).toHaveAttribute('data-header-mode', 'transparent-light');
    unmount();

    render(
      <MemoryRouter initialEntries={['/category/women']}>
        <StoreProvider>
          <Header />
        </StoreProvider>
      </MemoryRouter>
    );
    expect(screen.getByRole('banner')).toHaveAttribute('data-header-mode', 'solid');
  });

  it('uses transparent-dark header mode on mobile PDP (< 1024px)', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation((query: string) => ({
      matches: query.includes('max-width: 1023px'),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    render(
      <MemoryRouter initialEntries={['/product/women-slot-01']}>
        <StoreProvider>
          <Header />
        </StoreProvider>
      </MemoryRouter>
    );
    expect(screen.getByRole('banner')).toHaveAttribute('data-header-mode', 'transparent-dark');
  });

  it('drills down 3 levels in MobileMenuDrawer and closes upon selecting a link', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/']}>
        <StoreProvider>
          <Header />
          <MobileMenuDrawer />
          <LocationDisplay />
        </StoreProvider>
      </MemoryRouter>
    );

    await user.click(screen.getByRole('button', { name: /open menu/i }));
    await user.click(screen.getByRole('button', { name: /^Women$/i }));
    await user.click(screen.getByRole('button', { name: /^Clothing$/i }));
    await user.click(screen.getByRole('link', { name: /^Sweaters$/i }));

    expect(screen.getByTestId('loc')).toHaveTextContent('/category/women/sweaters');
    expect(screen.queryByRole('dialog', { name: /navigation menu/i })).not.toBeInTheDocument();
  });

  it('searches live in SearchOverlay and navigates to /search?q=sweater', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/']}>
        <StoreProvider>
          <Header />
          <SearchOverlay />
          <Routes>
            <Route path="*" element={<LocationDisplay />} />
          </Routes>
        </StoreProvider>
      </MemoryRouter>
    );

    await user.click(screen.getByRole('button', { name: /open search/i }));
    const input = screen.getByPlaceholderText(/search maison solène/i);
    await user.type(input, 'sweater');
    expect(screen.getByText(/Featured Products/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /view all/i }));
    expect(screen.getByTestId('loc')).toHaveTextContent('/search?q=sweater');
  });

  it('toggles mobile Footer accordions and confirms newsletter subscription', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <StoreProvider>
          <Footer />
        </StoreProvider>
      </MemoryRouter>
    );

    const accBtn = screen.getByRole('button', { name: /customer service/i });
    expect(accBtn).toHaveAttribute('aria-expanded', 'false');
    await user.click(accBtn);
    expect(accBtn).toHaveAttribute('aria-expanded', 'true');

    await user.type(screen.getByPlaceholderText(/enter email address/i), 'guest@maisonsolene.com');
    await user.click(screen.getByRole('button', { name: /^submit$/i }));
    expect(screen.getByText(/thank you for subscribing/i)).toBeInTheDocument();
  });
});
