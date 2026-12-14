import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ContactPage } from '../features/contact/ContactPage';

afterEach(cleanup);

function renderContact(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('contact service prefill', () => {
  it('preselects a service passed from its detail page', () => {
    renderContact('/contact?service=SaaS%20Applications');

    expect(screen.getByLabelText('What can we help with? *')).toHaveValue('SaaS Applications');
  });

  it('ignores unknown service values', () => {
    renderContact('/contact?service=not-a-service');

    expect(screen.getByLabelText('What can we help with? *')).toHaveValue('');
  });
});
