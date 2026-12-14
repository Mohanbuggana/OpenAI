import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, MessageCircle, Send, Sparkles, X } from 'lucide-react';
import { Link } from 'react-router-dom';

type ChatMessage = {
  id: number;
  role: 'visitor' | 'studio';
  text: string;
  action?: { label: string; to: string };
};

const welcomeMessage: ChatMessage = {
  id: 0,
  role: 'studio',
  text: 'Hi there. What are you hoping to bring to life?',
};

const quickReplies = [
  { label: 'Explore services', message: 'Tell me about your services', reply: 'We bring creative, marketing, communications and product teams together around your next brief.', action: { label: 'Browse all services', to: '/services' } },
  { label: 'Try the AI Studio', message: 'I want to explore the AI Studio', reply: 'The AI Studio is an interactive demo. You can shape a prompt there; video generation is not connected yet.', action: { label: 'Open AI Studio', to: '/studio' } },
  { label: 'Talk to the team', message: 'I would like to talk to the team', reply: 'Share a little about your project through the enquiry form. This preview chat does not deliver messages to the team.', action: { label: 'Start an enquiry', to: '/contact' } },
];

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([welcomeMessage]);
  const nextId = useRef(1);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (open && messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  function addVisitorMessage(text: string, reply: Omit<ChatMessage, 'id' | 'role'>) {
    const visitorId = nextId.current++;
    const studioId = nextId.current++;
    setMessages((current) => [
      ...current,
      { id: visitorId, role: 'visitor', text },
      { id: studioId, role: 'studio', ...reply },
    ]);
  }

  function handleQuickReply(option: (typeof quickReplies)[number]) {
    addVisitorMessage(option.message, { text: option.reply, action: option.action });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = draft.trim();
    if (!message) return;
    addVisitorMessage(message, {
      text: 'Thanks for sharing. This preview chat cannot send messages to the team yet. Use the project enquiry form to get in touch.',
      action: { label: 'Open the enquiry form', to: '/contact' },
    });
    setDraft('');
  }

  return (
    <div className="chat-widget">
      {open && (
        <section className="chat-panel" id="chat-panel" role="dialog" aria-modal="false" aria-labelledby="chat-title">
          <header className="chat-header">
            <span className="chat-avatar" aria-hidden="true"><Sparkles size={17} /></span>
            <span className="chat-header-copy"><strong id="chat-title">Chat with the studio</strong><small><span className="chat-status-dot" /> Here to help you get started</small></span>
            <button className="chat-close" type="button" onClick={() => setOpen(false)} aria-label="Close chat"><X size={18} /></button>
          </header>
          <p className="chat-demo-notice">Preview chat · messages are not sent to the team.</p>
          <div className="chat-messages" ref={messagesRef} role="log" aria-live="polite" aria-relevant="additions">
            {messages.map((message) => (
              <article className={`chat-message ${message.role}`} key={message.id}>
                <p>{message.text}</p>
                {message.action && <Link className="chat-action-link" to={message.action.to}>{message.action.label}<ArrowUpRight size={13} /></Link>}
              </article>
            ))}
          </div>
          {messages.length === 1 && <div className="chat-quick-replies" aria-label="Quick questions">{quickReplies.map((option) => <button key={option.label} type="button" onClick={() => handleQuickReply(option)}>{option.label}<ArrowUpRight size={12} /></button>)}</div>}
          <form className="chat-compose" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="chat-message">Write a message</label>
            <input id="chat-message" ref={inputRef} value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Write a message…" maxLength={500} />
            <button type="submit" disabled={!draft.trim()} aria-label="Send message"><Send size={16} /></button>
          </form>
        </section>
      )}
      <button
        ref={launcherRef}
        className={`chat-launcher${open ? ' is-open' : ''}`}
        type="button"
        aria-label={open ? 'Close chat' : 'Chat with us'}
        aria-expanded={open}
        aria-controls="chat-panel"
        onClick={() => setOpen((current) => !current)}
      >
        {open ? <X size={19} /> : <MessageCircle size={19} />}
        <span>{open ? 'Close' : 'Chat with us'}</span>
      </button>
    </div>
  );
}
