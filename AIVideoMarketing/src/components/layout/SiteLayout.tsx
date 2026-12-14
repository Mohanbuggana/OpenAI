import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import { ChatWidget } from '../chat/ChatWidget';

const navigation = [
  { label: 'Home', to: '/' },
  { label: 'Demo Videos', to: '/demo-videos' },
  { label: 'AI Services', to: '/services' },
  { label: 'AI Agents', to: '/agents' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <div className="topline"><span className="pulse-dot" /> INDEPENDENT CREATIVE STUDIO <span className="topline-right">IDEAS IN MOTION, EVERYWHERE <span>↗</span></span></div>
      <header className="site-header">
        <Link className="wordmark" to="/" onClick={() => setMenuOpen(false)} aria-label="AIVideoMarketing home">
          <span className="brand-mark">A<span>✳</span></span><span className="brand-name">motion<span> / AI STUDIO</span></span>
        </Link>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`primary-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          {navigation.map((item) => <NavLink key={item.to} to={item.to} end={item.to === '/'} onClick={() => setMenuOpen(false)}>{item.label}</NavLink>)}
          <Link className="nav-mobile-cta" to="/studio" onClick={() => setMenuOpen(false)}>Explore AI Studio <ArrowUpRight size={14} /></Link>
        </nav>
        <Link className="header-cta" to="/contact">Start Your Project <ArrowUpRight size={15} /></Link>
      </header>
      <main id="main-content"><Outlet /></main>
      <footer className="site-footer">
        <div className="footer-top">
          <div className="footer-invite"><span className="eyebrow">GOT A GOOD IDEA?</span><h2>Let's make<br /><span>it move.</span></h2><Link className="button button-light" to="/contact">Start a conversation <ArrowUpRight size={16} /></Link></div>
          <div className="footer-aside"><div className="footer-brand"><span className="brand-mark">A<span>✳</span></span><span className="brand-name">motion<span> / AI STUDIO</span></span></div><p>We bring ambitious ideas to life through intelligent video and marketing.</p><div className="footer-links"><Link to="/demo-videos">Work & demos</Link><Link to="/services">What we do</Link><Link to="/studio">AI Studio demo</Link><Link to="/contact">Get in touch</Link></div><a className="email-link" href="mailto:hello@aivideomarketing.example">hello@aivideomarketing.example <ArrowUpRight size={13} /></a></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} AIVideoMarketing Studio</span><span>Independent by nature. Intelligent by design.</span><a href="#main-content">Back to top ↑</a></div>
      </footer>
      <ChatWidget />
    </>
  );
}
