import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { App } from '../App';

describe('StockUPnews dashboard', () => {
  it('renders the latest news and filters by category', () => {
    render(<MemoryRouter><App /></MemoryRouter>);
    expect(screen.getByRole('heading', { name: 'Latest updates' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Regulations' }));
    expect(screen.getByText(/SEBI publishes/)).toBeInTheDocument();
  });

  it('renders source-first original links', () => {
    render(<MemoryRouter><App /></MemoryRouter>);
    expect(screen.getAllByText('Open original').length).toBeGreaterThan(0);
  });
});
