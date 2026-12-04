import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { VideosPage } from '../features/pages/MarketingPages';

describe('demo videos page', () => {
  it('filters by category and reports an empty search clearly', () => {
    render(<VideosPage />);

    fireEvent.click(screen.getByRole('button', { name: 'AI Agent Demonstrations' }));
    expect(screen.getByText('The always-on brand assistant')).toBeInTheDocument();
    expect(screen.queryByText('A brighter kind of launch')).not.toBeInTheDocument();

    fireEvent.change(screen.getByRole('searchbox', { name: 'Search demo videos' }), { target: { value: 'no matching idea' } });
    expect(screen.getByText('No matching concepts.')).toBeInTheDocument();
  });
});
