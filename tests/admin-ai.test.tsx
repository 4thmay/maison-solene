import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { App } from '../src/App';

describe('Maison Solène Admin Portal (/admin) & AI Customer Care Concierge', () => {
  it('enforces JWT Admin login gate, allows Super Admin access to all 7 tabs, and supports Sign Out', async () => {
    const user = userEvent.setup();
    window.localStorage.clear();

    render(
      <MemoryRouter initialEntries={['/admin']}>
        <App />
      </MemoryRouter>
    );

    // Must show Admin Login Gate first
    expect(screen.getByRole('heading', { name: /Admin Sign In/i })).toBeInTheDocument();

    // Reject customer role account
    const emailInput = screen.getByLabelText(/^Email$/i);
    const passInput = screen.getByLabelText(/Password/i);
    await user.type(emailInput, 'guest@maisonsolene.com');
    await user.type(passInput, 'Client@2026');
    await user.click(screen.getByRole('button', { name: /^SIGN IN$/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(/do not have permission/i);

    // Sign in as Super Admin
    await user.clear(emailInput);
    await user.clear(passInput);
    await user.type(emailInput, 'admin@maisonsolene.com');
    await user.type(passInput, 'Admin@2026');
    await user.click(screen.getByRole('button', { name: /^SIGN IN$/i }));

    // Overview tab
    expect(screen.getByRole('heading', { name: /Overview/i })).toBeInTheDocument();
    expect(screen.getByText(/NET REVENUE/i)).toBeInTheDocument();
    expect(screen.getByText(/AI AUTO-RESOLUTION/i)).toBeInTheDocument();

    // Switch to AI Analytics & BI -> ask AI Business Copilot
    await user.click(screen.getByRole('button', { name: /Open admin navigation/i }));
    await user.click(screen.getByRole('button', { name: /AI Analytics & BI/i }));
    expect(screen.getByRole('heading', { name: /AI Business Copilot/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Compare VietQR, E-Wallets, and COD payments/i }));
    expect(screen.getByText(/Payment mix across/i)).toBeInTheDocument();

    // Abandoned Cart recovery button
    const recoverBtns = screen.getAllByRole('button', { name: /SEND SOLENE10 RECOVERY EMAIL/i });
    await user.click(recoverBtns[0]);
    expect(screen.getAllByText(/SOLENE10 reminder sent/i).length).toBeGreaterThanOrEqual(2);

    // Switch to AI Care & Inbox -> send human agent handoff reply
    await user.click(screen.getByRole('button', { name: /Open admin navigation/i }));
    await user.click(screen.getByRole('button', { name: /AI Care & Inbox/i }));
    expect(screen.getByText(/AI Knowledge Base/i)).toBeInTheDocument();
    await user.type(screen.getByPlaceholderText(/Type a human advisor reply/i), 'We can arrange custom monogramming today.');
    await user.click(screen.getByRole('button', { name: /^REPLY$/i }));
    expect(screen.getAllByText(/We can arrange custom monogramming today\./i).length).toBeGreaterThanOrEqual(1);

    // Switch to Products & Stock (156) -> verify 156 SKUs
    await user.click(screen.getByRole('button', { name: /Open admin navigation/i }));
    await user.click(screen.getByRole('button', { name: /^Products$/i }));
    expect(screen.getByText(/156 \/ 156 SKUs/i)).toBeInTheDocument();

    // Switch to Orders -> update order status
    await user.click(screen.getByRole('button', { name: /Open admin navigation/i }));
    await user.click(screen.getByRole('button', { name: /Orders & Payments/i }));
    const statusSelect = screen.getByLabelText(/Order status #MS-2026-1042/i);
    await user.selectOptions(statusSelect, 'completed');
    expect(statusSelect).toHaveValue('completed');

    // Switch to Promos & Audit -> verify Audit Log recorded actions
    await user.click(screen.getByRole('button', { name: /Open admin navigation/i }));
    await user.click(screen.getByRole('button', { name: /Promos & Audit/i }));
    expect(screen.getByText(/System Activity Audit Log/i)).toBeInTheDocument();
    expect(screen.getByText(/#MS-2026-1042/)).toBeInTheDocument();

    // Sign out returns to Admin Login Gate
    await user.click(screen.getByRole('button', { name: /Open admin navigation/i }));
    await user.click(screen.getByRole('button', { name: /Sign Out/i }));
    expect(screen.getByRole('heading', { name: /Admin Sign In/i })).toBeInTheDocument();
  }, 15000);

  it('enforces RBAC for CSKH Staff role (shows 4 operational tabs and hides Promos & Audit)', async () => {
    const user = userEvent.setup();
    window.localStorage.clear();

    render(
      <MemoryRouter initialEntries={['/admin']}>
        <App />
      </MemoryRouter>
    );

    await user.type(screen.getByLabelText(/^Email$/i), 'cskh@maisonsolene.com');
    await user.type(screen.getByLabelText(/Password/i), 'Staff@2026');
    await user.click(screen.getByRole('button', { name: /^SIGN IN$/i }));

    await user.click(screen.getByRole('button', { name: /Open admin navigation/i }));
    expect(screen.getByRole('button', { name: /AI Care & Inbox/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Orders & Payments/i })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Promos & Audit/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /^Products$/i })).not.toBeInTheDocument();
  });

  it('answers height/weight sizing, recommends real Studio products, and tracks orders in customer AI Live Chat', async () => {
    const user = userEvent.setup();
    window.localStorage.clear();

    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    await user.click(screen.getByRole('button', { name: /Open Live Chat concierge/i }));
    expect(screen.getByRole('heading', { name: /Maison Solène AI Concierge/i })).toBeInTheDocument();

    // Size advice (RichAiText renders **M** as clean <strong>M</strong> without raw asterisks)
    await user.click(screen.getByRole('button', { name: /172cm 68kg — what size fits me\?/i }));
    expect(screen.getByText(/recommends size/i)).toBeInTheDocument();
    expect(screen.queryByText(/\*\*M\*\*/)).not.toBeInTheDocument();

    // Product recommendations under $200
    await user.click(screen.getByRole('button', { name: /Find men polo shirts under \$200/i }));
    expect(screen.getByText(/recommends these 3 curated Studio pieces/i)).toBeInTheDocument();

    // Order tracking lookup
    await user.click(screen.getByRole('button', { name: /Track order #MS-2026-1042/i }));
    expect(screen.getByText(/is currently "shipping"/i)).toBeInTheDocument();
  });

  it('supports Admin Product Create & Delete, live Account order history, and Boutique Appointment booking', async () => {
    const user = userEvent.setup();
    window.localStorage.clear();

    // 1. Account page displays live orders from StoreContext
    const { unmount } = render(
      <MemoryRouter initialEntries={['/account']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByText(/#MS-2026-1042/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Orders\/Returns/i }));
    expect(screen.getByText(/Orders & Returns \(7\)/i)).toBeInTheDocument();
    unmount();

    // 2. Stores page books a private appointment
    const storesView = render(
      <MemoryRouter initialEntries={['/stores']}>
        <App />
      </MemoryRouter>
    );
    await user.type(screen.getByLabelText(/Appointment customer name/i), 'Trần Gia Bảo');
    await user.click(screen.getByRole('button', { name: /CONFIRM APPOINTMENT/i }));
    expect(screen.getByText(/Appointment booked at/i)).toBeInTheDocument();
    storesView.unmount();

    // 3. Admin adds a new product -> SKU count rises to 157 -> deletes it -> returns to 156
    render(
      <MemoryRouter initialEntries={['/admin']}>
        <App />
      </MemoryRouter>
    );
    await user.type(screen.getByLabelText(/^Email$/i), 'admin@maisonsolene.com');
    await user.type(screen.getByLabelText(/Password/i), 'Admin@2026');
    await user.click(screen.getByRole('button', { name: /^SIGN IN$/i }));
    await user.click(screen.getByRole('button', { name: /Open admin navigation/i }));
    await user.click(screen.getByRole('button', { name: /^Products$/i }));
    await user.click(screen.getByRole('button', { name: /ADD NEW PRODUCT/i }));
    await user.type(screen.getByLabelText(/New product title/i), 'Maison Silk Evening Cape');
    await user.click(screen.getByRole('button', { name: /SAVE PRODUCT/i }));
    expect(screen.getByText(/157 \/ 157 SKUs/i)).toBeInTheDocument();
    expect(screen.getByText(/Maison Silk Evening Cape/i)).toBeInTheDocument();

    // Inline delete confirmation guard: first click asks confirmation, second click deletes
    await user.click(screen.getByRole('button', { name: /Delete Maison Silk Evening Cape/i }));
    expect(screen.getByText(/157 \/ 157 SKUs/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Confirm delete Maison Silk Evening Cape/i }));
    expect(screen.getByText(/156 \/ 156 SKUs/i)).toBeInTheDocument();
  }, 15000);

  it('shows PDP product context in AI chatbox and opens QuickShop directly from AI suggestion cards', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/product/women-slot-01']}>
        <App />
      </MemoryRouter>
    );

    const chatBtn = screen.getByRole('button', { name: /Open Live Chat concierge/i });
    expect(chatBtn).toHaveTextContent(/AI Stylist/i);
    await user.click(chatBtn);

    expect(screen.getByText(/CURRENTLY VIEWING/i)).toBeInTheDocument();

    // Ask AI to style a look and verify Quick Shop button works directly inside chatbox
    const input = screen.getByPlaceholderText(/Ask sizing, product styling/i);
    await user.type(input, 'Complete the look with a navy polo{enter}');

    const quickShopBtns = await screen.findAllByRole('button', { name: /Quick Shop/i });
    expect(quickShopBtns.length).toBeGreaterThan(0);
    await user.click(quickShopBtns[0]);
    expect(screen.getAllByText(/ADD TO BAG/i).length).toBeGreaterThanOrEqual(2);
  });
});
