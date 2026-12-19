import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { App } from '../src/App';

describe('Maison Solène Admin Portal (/admin) & AI Customer Care Concierge', () => {
  it('renders /admin standalone console with Overview KPIs, AI Business Copilot, AI Inbox, 156 Products, Orders, CRM, and Audit Log', async () => {
    const user = userEvent.setup();
    window.localStorage.clear();

    render(
      <MemoryRouter initialEntries={['/admin']}>
        <App />
      </MemoryRouter>
    );

    // Overview tab
    expect(screen.getByRole('heading', { name: /Overview/i })).toBeInTheDocument();
    expect(screen.getByText(/NET REVENUE/i)).toBeInTheDocument();
    expect(screen.getByText(/AI AUTO-RESOLUTION/i)).toBeInTheDocument();

    // Switch to AI Analytics & BI -> ask AI Business Copilot (open mobile drawer in jsdom first)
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

    // Switch to Products & Stock (156) -> verify 156 SKUs & filter
    await user.click(screen.getByRole('button', { name: /Open admin navigation/i }));
    await user.click(screen.getByRole('button', { name: /Products & Stock \(156\)/i }));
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
  }, 15000);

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

    // Size advice
    await user.click(screen.getByRole('button', { name: /172cm 68kg — what size fits me\?/i }));
    expect(screen.getByText(/recommends size \*\*M\*\*/i)).toBeInTheDocument();

    // Product recommendations under $200
    await user.click(screen.getByRole('button', { name: /Find men polo shirts under \$200/i }));
    expect(screen.getByText(/recommends these 3 curated Studio pieces/i)).toBeInTheDocument();

    // Order tracking lookup
    await user.click(screen.getByRole('button', { name: /Track order #MS-2026-1042/i }));
    expect(screen.getByText(/is currently "shipping"/i)).toBeInTheDocument();
  });
});
