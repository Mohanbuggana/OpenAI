import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';

const payload = {
  items: [
    { id: 'sebi-1', headline: 'SEBI publishes a circular', summary: 'Official regulator update.', source: 'SEBI', source_type: 'regulator', category: 'Regulations', published_at: '2026-12-14T12:00:00Z', fetched_at: '2026-12-14T12:01:00Z', original_url: 'https://www.sebi.gov.in/item' },
    { id: 'rbi-1', headline: 'RBI publishes an economic notice', summary: 'Official central bank update.', source: 'Reserve Bank of India', source_type: 'regulator', category: 'Economy', published_at: '2026-12-14T11:00:00Z', fetched_at: '2026-12-14T12:01:00Z', original_url: 'https://rbi.org.in/item' },
  ],
  fetched_at: '2026-12-14T12:01:00Z',
  sources: [{ code: 'SEBI', name: 'SEBI', health: 'healthy', items_count: 1 }],
  source_errors: [],
};

function mockNewsApi() {
  vi.stubGlobal('fetch', vi.fn(async () => ({
    ok: true,
    json: async () => payload,
  })));
}

afterEach(() => vi.unstubAllGlobals());

describe('StockUPnews live news API integration', () => {
  it('renders API results and filters them by category', async () => {
    mockNewsApi();
    render(<MemoryRouter><App /></MemoryRouter>);
    expect(await screen.findByText('SEBI publishes a circular')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Regulations' }));
    expect(screen.getByText('SEBI publishes a circular')).toBeInTheDocument();
    expect(screen.queryByText('RBI publishes an economic notice')).not.toBeInTheDocument();
  });

  it('shows a clear error instead of falling back to fabricated stories', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => { throw new Error('API offline'); }));
    render(<MemoryRouter><App /></MemoryRouter>);
    expect(await screen.findByRole('alert')).toHaveTextContent('Live news API unavailable: API offline');
    expect(screen.queryByText(/NSE announces updates/)).not.toBeInTheDocument();
  });

  it('uses the API original URL for source links', async () => {
    mockNewsApi();
    render(<MemoryRouter><App /></MemoryRouter>);
    await waitFor(() => expect(screen.getByText('SEBI publishes a circular')).toBeInTheDocument());
    expect(screen.getAllByRole('link', { name: 'Open original article from SEBI' })[0]).toHaveAttribute('href', 'https://www.sebi.gov.in/item');
  });

  it('shows full available feed metadata and a direct link to the original story', async () => {
    const detail = {
      ...payload.items[0],
      feed_details: 'Expanded source feed details.\nAdditional source-provided context.',
      author: 'SEBI',
      feed_categories: ['Orders', 'Enforcement'],
    };
    vi.stubGlobal('fetch', vi.fn(async () => ({
      ok: true,
      json: async () => detail,
    })));
    render(<MemoryRouter initialEntries={['/news/sebi-1']}><App /></MemoryRouter>);

    expect(await screen.findByRole('heading', { name: 'SEBI publishes a circular' })).toBeInTheDocument();
    expect(screen.getByText('Author')).toBeInTheDocument();
    expect(screen.getByText('Orders, Enforcement')).toBeInTheDocument();
    expect(screen.getByText('Fetched by StockUPnews')).toBeInTheDocument();
    expect(screen.getByText('Expanded source feed details.')).toBeInTheDocument();
    expect(screen.getByText('Additional source-provided context.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Read the full story at SEBI/ })).toHaveAttribute('href', 'https://www.sebi.gov.in/item');
  });
});
