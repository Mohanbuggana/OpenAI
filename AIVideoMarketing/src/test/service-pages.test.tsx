import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { referenceServices } from '../data/referenceServices';
import { ServiceDetailPage } from '../features/services/ServiceDetailPage';

afterEach(cleanup);

describe('reference service pages', () => {
  it.each(referenceServices)('renders the $title service detail and enquiry link', (service) => {
    render(
      <MemoryRouter initialEntries={[`/services/${service.slug}`]}>
        <Routes>
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: service.title })).toBeInTheDocument();
    expect(screen.getByText(service.includes[0].title)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Talk about this service/i })).toHaveAttribute(
      'href',
      `/contact?service=${encodeURIComponent(service.title)}`,
    );
    expect(screen.getByText(service.process[0].title)).toBeInTheDocument();
  });

  it('shows a useful recovery link for unknown service slugs', () => {
    render(
      <MemoryRouter initialEntries={['/services/not-a-real-service']}>
        <Routes>
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: "That service isn't here." })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /View all services/i })).toHaveAttribute('href', '/services');
  });
});
