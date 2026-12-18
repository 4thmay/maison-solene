import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { App } from '../src/App';
import { StoreProvider } from '../src/context/StoreContext';
import { ALL_EMPTY_SLOTS } from '../src/data/slots';
import { translateProductTitle } from '../src/i18n/translations';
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
      expect(content, `Legacy AI human model image found in ${file}`).not.toMatch(
        /\/images\/products\/(women-|men-|kids-|editorial-couple)/
      );
    }
  });

  it('opens DISCOVER Mega-Menu on hover, completes interactive 3-step Gift Quiz, and renders polished Film Reel', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    // DISCOVER Mega-Menu opens on hover
    await user.hover(screen.getByRole('link', { name: /^DISCOVER$/i }));
    expect(screen.getByText(/THE WORLD OF MAISON SOLÈNE/i)).toBeInTheDocument();

    // Homepage Slot 4 Gift Cards & Gift Quiz interactive 3-step flow
    expect(screen.getByRole('heading', { name: /^Gift Cards$/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /GIFT QUIZ/i }));
    expect(screen.getByText(/Who are you shopping for\?/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /For Her/i }));
    expect(screen.getByText(/Which style best reflects them\?/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Quiet Luxury/i }));
    expect(screen.getByText(/Select your preferred price range/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Signature Classics/i }));
    expect(screen.getByText(/Selected For Your List/i)).toBeInTheDocument();
    await user.keyboard('{Escape}');

    // Campaign Film Reel shows real chapters with zero placeholder copy
    await user.click(screen.getByRole('button', { name: /WATCH THE FILM/i }));
    expect(screen.getByRole('heading', { name: /The Parisian Atelier/i })).toBeInTheDocument();
    expect(screen.queryByText(/16:9 VIDEO READY/i)).not.toBeInTheDocument();
  });

  it('renders PLP brand-line section dividers, paginates with LOAD MORE, and removes placeholder copy on Wishlist', async () => {
    const user = userEvent.setup();
    const { unmount } = render(
      <MemoryRouter initialEntries={['/category/women']}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getAllByText(/Showing 24 of 148 items/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole('heading', { name: /^Solène Atelier$/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /LOAD MORE/i }));
    expect(screen.getAllByText(/Showing 48 of 148 items/i).length).toBeGreaterThanOrEqual(1);
    unmount();

    render(
      <MemoryRouter initialEntries={['/wishlist']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.queryByText(/empty product slots/i)).not.toBeInTheDocument();
    expect(screen.getByText(/Recommended For You/i)).toBeInTheDocument();
  });

  it('keeps the same product image on hover, updates product image when switching color swatches on PLP & PDP, and keeps all PDP gallery frames cohesive', async () => {
    const user = userEvent.setup();
    const { unmount } = render(
      <MemoryRouter initialEntries={['/category/men/polo-shirts']}>
        <StoreProvider>
          <Routes>
            <Route path="/category/:slug/:sub" element={<CategoryPage />} />
          </Routes>
        </StoreProvider>
      </MemoryRouter>
    );

    const firstCardImg = screen.getAllByRole('img')[0];
    const initialSrc = firstCardImg.getAttribute('src');
    expect(initialSrc).toBe('/images/catalog/men-polo-38010898.jpg');

    // Hovering MUST NOT swap to an unrelated garment
    await user.hover(firstCardImg);
    expect(firstCardImg.getAttribute('src')).toBe(initialSrc);

    // Clicking the second color swatch MUST switch to a real different color image
    const ivoryBtn = screen.getAllByRole('button', { name: /Select color Cream Ivory/i })[0];
    await user.click(ivoryBtn);
    expect(firstCardImg.getAttribute('src')).toBe('/images/catalog/men-polo-8058966.jpg');
    unmount();

    // On PDP, all 4 gallery frames belong to the selected color & update when switching swatch
    render(
      <MemoryRouter initialEntries={['/product/men-slot-03']}>
        <StoreProvider>
          <Routes>
            <Route path="/product/:slotId" element={<ProductDetailPage />} />
          </Routes>
        </StoreProvider>
      </MemoryRouter>
    );

    const pdpFramesBefore = screen.getAllByAltText(/Custom Slim Fit Stretch Mesh Polo Shirt —/i);
    expect(pdpFramesBefore.length).toBeGreaterThanOrEqual(4);
    expect(pdpFramesBefore.every((img) => img.getAttribute('src') === '/images/catalog/men-polo-38010898.jpg')).toBe(true);

    await user.click(screen.getByRole('button', { name: /^Color Cream Ivory$/i }));
    const pdpFramesAfter = screen.getAllByAltText(/Custom Slim Fit Stretch Mesh Polo Shirt —/i);
    expect(pdpFramesAfter.every((img) => img.getAttribute('src') === '/images/catalog/men-polo-8058966.jpg')).toBe(true);
  });

  it('switches the entire storefront between English and Vietnamese (Header, Home, PLP, PDP, Cart, Footer) and persists preference', async () => {
    const user = userEvent.setup();
    window.localStorage.removeItem('ms_lang_v1');

    const { unmount } = render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    // Default English
    const primaryNav = screen.getByRole('navigation', { name: /Primary navigation/i });
    expect(within(primaryNav).getByRole('link', { name: /^MEN$/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Signature Gifting/i })).toBeInTheDocument();

    // Switch to Vietnamese via top promo bar switcher
    await user.click(screen.getByRole('button', { name: /^VI$/ }));

    expect(document.documentElement.lang).toBe('vi');
    expect(window.localStorage.getItem('ms_lang_v1')).toBe('vi');
    expect(within(primaryNav).getByRole('link', { name: /^NAM$/i })).toBeInTheDocument();
    expect(within(primaryNav).getByRole('link', { name: /^NỮ$/i })).toBeInTheDocument();
    expect(within(primaryNav).getByRole('link', { name: /^TRẺ EM & BÉ$/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Quà Tặng Biểu Tượng/i })).toBeInTheDocument();
    expect(screen.getByText(/ĐĂNG KÝ NHẬN BẢN TIN/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /CHĂM SÓC KHÁCH HÀNG/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /VỀ MAISON SOLÈNE/i })).toBeInTheDocument();

    // Ensure zero duplicated Vietnamese noun prefixes across all 521 translated titles
    for (const slot of ALL_EMPTY_SLOTS) {
      const viTitle = translateProductTitle(slot.title, 'vi');
      expect(viTitle, `Duplicated VI noun in ${slot.id}: ${viTitle}`).not.toMatch(
        /(Áo Áo|Quần Quần|Túi Túi|Áo Khoác .*Áo Khoác|Đầm .*Đầm)/i
      );
    }
    unmount();

    // Persistence on PLP (/category/women)
    const plp = render(
      <MemoryRouter initialEntries={['/category/women']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: /Thời Trang Nữ Maison Solène/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /LỌC & SẮP XẾP/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /XEM THÊM SẢN PHẨM/i })).toBeInTheDocument();
    plp.unmount();

    // Persistence on PDP (/product/men-slot-03)
    const pdp = render(
      <MemoryRouter initialEntries={['/product/men-slot-03']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getAllByRole('button', { name: /THÊM VÀO GIỎ HÀNG/i }).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/Chi Tiết Sản Phẩm/i)).toBeInTheDocument();
    pdp.unmount();

    // Persistence on Cart (/cart) + switching back to English
    const cart = render(
      <MemoryRouter initialEntries={['/cart']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: /Giỏ Hàng Của Bạn Đang Trống/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /^EN$/ }));
    expect(document.documentElement.lang).toBe('en');
    expect(window.localStorage.getItem('ms_lang_v1')).toBe('en');
    expect(screen.getByRole('heading', { name: /Your Shopping Bag Is Empty/i })).toBeInTheDocument();
    cart.unmount();
  });
});
