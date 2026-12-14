import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { ChatWidget } from '../components/chat/ChatWidget';

afterEach(cleanup);

function renderChat() {
  return render(<MemoryRouter><ChatWidget /></MemoryRouter>);
}

describe('chat widget', () => {
  it('opens from the floating launcher and answers a quick service prompt', () => {
    renderChat();

    fireEvent.click(screen.getByRole('button', { name: 'Chat with us' }));
    expect(screen.getByRole('dialog', { name: 'Chat with the studio' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Explore services/ }));
    expect(screen.getByText(/creative, marketing, communications and product teams/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Browse all services' })).toHaveAttribute('href', '/services');
    expect(screen.getByText(/messages are not sent to the team/i)).toBeInTheDocument();
  });

  it('explains that typed messages are not delivered and provides a contact link', () => {
    renderChat();
    fireEvent.click(screen.getByRole('button', { name: 'Chat with us' }));
    fireEvent.change(screen.getByRole('textbox', { name: 'Write a message' }), { target: { value: 'I need help with a launch video' } });
    fireEvent.click(screen.getByRole('button', { name: 'Send message' }));

    expect(screen.getByText(/this preview chat cannot send messages to the team yet/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Open the enquiry form' })).toHaveAttribute('href', '/contact');

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog', { name: 'Chat with the studio' })).not.toBeInTheDocument();
  });
});
