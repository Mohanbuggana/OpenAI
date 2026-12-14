import { useMemo, useState } from 'react';
import { Link, NavLink, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import {
  Bookmark, BookmarkCheck, ChevronDown, CircleAlert, Clock3, ExternalLink,
  LayoutDashboard, Menu, Newspaper, RefreshCw, Search, Settings, ShieldCheck,
  SlidersHorizontal, Star, Sun, UserRound, X,
} from 'lucide-react';

type SourceType = 'Official' | 'Exchange' | 'Regulator' | 'Government' | 'Publisher';
type Story = {
  id: string; headline: string; summary: string; source: string; sourceType: SourceType;
  category: string; published: string; fetched: string; originalUrl: string;
};

const stories: Story[] = [
  { id: '1', headline: 'NSE announces updates to the market holiday calendar', summary: 'The exchange has published a revised trading calendar in its official corporate notices archive.', source: 'National Stock Exchange', sourceType: 'Exchange', category: 'Markets', published: '11 Dec 2026, 11:48 AM', fetched: '12 min ago', originalUrl: 'https://www.nseindia.com/companies-listing/corporate-filings-announcements' },
  { id: '2', headline: 'SEBI publishes a circular on market intermediary disclosures', summary: 'SEBI has released a circular available through its official publication archive.', source: 'SEBI', sourceType: 'Regulator', category: 'Regulations', published: '11 Dec 2026, 10:22 AM', fetched: '1 hr ago', originalUrl: 'https://www.sebi.gov.in/sebirss.xml' },
  { id: '3', headline: 'RBI press release: central bank publishes latest official notice', summary: 'The latest RBI notice is available in the central bank press release archive.', source: 'Reserve Bank of India', sourceType: 'Regulator', category: 'Monetary policy', published: '11 Dec 2026, 9:40 AM', fetched: '2 hrs ago', originalUrl: 'https://rbi.org.in/pressreleases_rss.xml' },
  { id: '4', headline: 'PIB shares a government economic release', summary: 'The Press Information Bureau has made an economic release available through its official feed.', source: 'Press Information Bureau', sourceType: 'Government', category: 'Economy', published: '11 Dec 2026, 8:55 AM', fetched: '3 hrs ago', originalUrl: 'https://www.pib.gov.in/RssMain.aspx' },
  { id: '5', headline: 'BSE corporate announcements archive is available for review', summary: 'Corporate disclosures and exchange notices can be reviewed on the official BSE archive.', source: 'Bombay Stock Exchange', sourceType: 'Exchange', category: 'Corporate', published: '10 Dec 2026, 6:15 PM', fetched: '18 hrs ago', originalUrl: 'https://www.bseindia.com/corporates/ann.html' },
];

const sources = [
  { code: 'NSE', name: 'National Stock Exchange', type: 'Exchange', enabled: true, interval: 30, health: 'Unconfigured', success: '—' },
  { code: 'SEBI', name: 'SEBI', type: 'Regulator', enabled: true, interval: 30, health: 'Healthy', success: '11 Dec, 11:42 AM' },
  { code: 'RBI', name: 'Reserve Bank of India', type: 'Regulator', enabled: true, interval: 30, health: 'Healthy', success: '11 Dec, 11:40 AM' },
  { code: 'PIB', name: 'Press Information Bureau', type: 'Government', enabled: true, interval: 60, health: 'Healthy', success: '11 Dec, 11:30 AM' },
  { code: 'BSE', name: 'Bombay Stock Exchange', type: 'Exchange', enabled: false, interval: 30, health: 'Paused', success: '—' },
];

function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const nav = [
    ['Overview', '/', LayoutDashboard],
    ['Latest news', '/latest', Newspaper],
    ['My watchlist', '/watchlist', Star],
    ['Companies', '/companies', UserRound],
    ['Categories', '/categories', SlidersHorizontal],
    ['Bookmarks', '/bookmarks', BookmarkCheck],
  ] as const;
  return (
    <div className="app-shell">
      <aside className={`sidebar${menuOpen ? ' open' : ''}`}>
        <Link className="brand" to="/" onClick={() => setMenuOpen(false)}>
          <span className="brand-icon">S</span><span><strong>StockUP</strong><small>news</small></span>
        </Link>
        <button className="sidebar-close" onClick={() => setMenuOpen(false)} aria-label="Close navigation"><X size={18} /></button>
        <nav className="side-nav" aria-label="Primary navigation">
          <span className="nav-label">Workspace</span>
          {nav.map(([label, to, Icon]) => <NavLink key={to} to={to} end={to === '/'} onClick={() => setMenuOpen(false)}><Icon size={17} /><span>{label}</span></NavLink>)}
          <span className="nav-label nav-label-spaced">Account</span>
          <NavLink to="/settings" onClick={() => setMenuOpen(false)}><Settings size={17} /><span>Settings</span></NavLink>
          {signedIn && <NavLink to="/admin" onClick={() => setMenuOpen(false)}><ShieldCheck size={17} /><span>Admin</span></NavLink>}
        </nav>
        <div className="sidebar-account">
          {signedIn ? <><div className="avatar">AM</div><div><strong>Arjun Mehta</strong><small>Administrator</small></div><ChevronDown size={15} /></>
            : <Link className="signin-link" to="/login" onClick={() => setMenuOpen(false)}><UserRound size={16} /> Continue with Google</Link>}
        </div>
      </aside>
      <div className="main-column">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMenuOpen(true)} aria-label="Open navigation"><Menu size={20} /></button>
          <Link className="mobile-brand" to="/">StockUP<span>news</span></Link>
          <label className="global-search"><Search size={16} /><input aria-label="Search news" placeholder="Search companies, topics or sources" /><kbd>⌘ K</kbd></label>
          <div className="topbar-actions">
            <span className="market-context"><i /> Indian markets</span>
            <button className="icon-button" aria-label="Theme"><Sun size={17} /></button>
            <button className="icon-button" aria-label="User" onClick={() => setSignedIn(true)}><UserRound size={17} /></button>
          </div>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<Dashboard signedIn={signedIn} />} />
            <Route path="/latest" element={<NewsPage title="Latest news" />} />
            <Route path="/watchlist" element={<NewsPage title="My watchlist" watchlist />} />
            <Route path="/companies" element={<CompaniesPage />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/bookmarks" element={<NewsPage title="Bookmarks" bookmarks />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/login" element={<LoginPage onSignIn={() => setSignedIn(true)} />} />
            <Route path="/news/:id" element={<StoryPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function Dashboard({ signedIn }: { signedIn: boolean }) {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const filtered = useMemo(() => stories.filter((story) =>
    (category === 'All' || story.category === category) &&
    `${story.headline} ${story.source} ${story.category}`.toLowerCase().includes(query.toLowerCase()),
  ), [category, query]);
  return (
    <div className="content-grid">
      <section className="feed-column">
        <div className="page-heading">
          <div><span className="eyebrow">Market intelligence</span><h1>Latest updates</h1></div>
          <div className="heading-actions"><span className="updated">Updated 11 Dec, 11:54 AM IST</span><button className="refresh-button"><RefreshCw size={15} /> Refresh</button></div>
        </div>
        <div className="summary-strip">
          <article><strong>5</strong><span>Stories in view</span></article>
          <article><strong>3</strong><span>Official updates</span></article>
          <article><strong>4</strong><span>Sources enabled</span></article>
        </div>
        <div className="feed-toolbar">
          <label className="feed-search"><Search size={15} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search latest news" /></label>
          <div className="category-pills">
            {['All', 'Markets', 'Regulations', 'Monetary policy', 'Economy', 'Corporate'].map((item) => <button key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
        </div>
        <div className="story-list">
          {filtered.map((story) => <StoryCard key={story.id} story={story} bookmarked={bookmarks.includes(story.id)} onBookmark={() => setBookmarks((items) => items.includes(story.id) ? items.filter((id) => id !== story.id) : [...items, story.id])} />)}
          {!filtered.length && <div className="empty-state"><Search size={22} /><h2>No matching updates</h2><p>Try another search or category.</p></div>}
        </div>
        {signedIn && <div className="pagination"><button disabled>Previous</button><span>Page 1 of 1</span><button disabled>Next</button></div>}
      </section>
      <aside className="right-rail">
        <section className="rail-card watchlist-card"><div className="rail-heading"><h2>My watchlist</h2><Link to="/watchlist">Manage</Link></div>{['Reliance Industries', 'HDFC Bank', 'Tata Motors'].map((name, index) => <div className="watchlist-row" key={name}><span className="company-mark">{name.slice(0, 1)}</span><div><strong>{name}</strong><small>{['RIL', 'HDFCBANK', 'TATAMOTORS'][index]}</small></div><span className="watchlist-count">{[2, 4, 1][index]}</span></div>)}</section>
        <section className="rail-card"><div className="rail-heading"><h2>Top categories</h2></div>{[['Markets', 12], ['Corporate', 9], ['Economy', 7], ['Regulations', 5]].map(([name, count]) => <div className="category-row" key={name}><span>{name}</span><strong>{count}</strong></div>)}</section>
        <section className="rail-card source-health"><div className="rail-heading"><h2>Source health</h2><Link to="/admin">View all</Link></div><div className="health-row"><span><i className="healthy" />3 sources healthy</span><Clock3 size={14} /></div><div className="health-row"><span><i className="paused" />1 source paused</span></div><div className="health-row"><span><i className="unconfigured" />1 source unconfigured</span></div><small>Next scheduled sync: 12:00 PM IST</small></section>
      </aside>
    </div>
  );
}

function StoryCard({ story, bookmarked, onBookmark }: { story: Story; bookmarked: boolean; onBookmark: () => void }) {
  return (
    <article className="story-card">
      <div className="source-avatar">{story.source.slice(0, 2).toUpperCase()}</div>
      <div className="story-body">
        <div className="story-meta"><span className={`source-badge ${story.sourceType.toLowerCase()}`}>{story.sourceType}</span><span>{story.source}</span><span>•</span><time>{story.published}</time></div>
        <Link className="story-title" to={`/news/${story.id}`}>{story.headline}</Link>
        <p>{story.summary}</p>
        <div className="story-footer"><span className="category-chip">{story.category}</span><span className="fetched"><Clock3 size={12} />Fetched {story.fetched}</span><a href={story.originalUrl} target="_blank" rel="noreferrer" aria-label={`Open original article from ${story.source}`}>Open original <ExternalLink size={13} /></a></div>
      </div>
      <button className={`bookmark-button${bookmarked ? ' active' : ''}`} onClick={onBookmark} aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark story'}>{bookmarked ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}</button>
    </article>
  );
}

function NewsPage({ title, watchlist = false, bookmarks = false }: { title: string; watchlist?: boolean; bookmarks?: boolean }) {
  const [bookmarked] = useState<string[]>([]);
  return <div className="standalone-page"><div className="page-heading"><div><span className="eyebrow">{watchlist ? 'Personal feed' : bookmarks ? 'Saved items' : 'Newsroom'}</span><h1>{title}</h1></div></div>{watchlist && <div className="status-note"><Star size={16} /> Add companies to personalize this feed.</div>}<div className="story-list">{stories.slice(bookmarks ? 0 : 0, bookmarks ? 2 : 5).map((story) => <StoryCard key={story.id} story={story} bookmarked={bookmarked.includes(story.id)} onBookmark={() => undefined} />)}</div></div>;
}

function CompaniesPage() {
  return <div className="standalone-page"><div className="page-heading"><div><span className="eyebrow">Company directory</span><h1>Companies</h1></div></div><div className="company-grid">{['Reliance Industries', 'HDFC Bank', 'Tata Motors', 'Infosys', 'Bharti Airtel', 'State Bank of India'].map((name) => <button className="company-card" key={name}><span className="company-mark">{name[0]}</span><div><strong>{name}</strong><small>NSE · Follow</small></div><Star size={16} /></button>)}</div></div>;
}

function CategoriesPage() {
  return <div className="standalone-page"><div className="page-heading"><div><span className="eyebrow">Browse by topic</span><h1>Categories</h1></div></div><div className="category-grid">{['Markets', 'Corporate', 'Economy', 'Regulations', 'Monetary policy', 'Infrastructure'].map((name, index) => <article key={name}><span>0{index + 1}</span><h2>{name}</h2><p>{[12, 9, 7, 5, 4, 3][index]} recent updates</p></article>)}</div></div>;
}

function SettingsPage() {
  const [interval, setInterval] = useState(30);
  return <div className="standalone-page"><div className="page-heading"><div><span className="eyebrow">Preferences</span><h1>Settings</h1></div></div><section className="settings-panel"><h2>Refresh settings</h2><label>Global refresh interval<select value={interval} onChange={(event) => setInterval(Number(event.target.value))}><option value={5}>Every 5 minutes</option><option value={30}>Every 30 minutes</option><option value={60}>Every 60 minutes</option></select></label><small>Current setting: {interval} minutes</small></section></div>;
}

function AdminPage() {
  const [rows, setRows] = useState(sources);
  return <div className="standalone-page admin-page"><div className="page-heading"><div><span className="eyebrow">Administration</span><h1>Source management</h1></div><button className="refresh-button"><RefreshCw size={15} /> Sync now</button></div><section className="admin-summary"><div><span>Global interval</span><strong>30 minutes</strong></div><div><span>Enabled sources</span><strong>{rows.filter((row) => row.enabled).length}</strong></div><div><span>Next sync</span><strong>12:00 PM IST</strong></div></section><div className="source-table-wrap"><table><thead><tr><th>Source</th><th>Type</th><th>Status</th><th>Interval</th><th>Last success</th><th>Health</th><th /></tr></thead><tbody>{rows.map((row) => <tr key={row.code}><td><strong>{row.name}</strong><small>{row.code}</small></td><td>{row.type}</td><td><button className={`toggle${row.enabled ? ' on' : ''}`} aria-label={`Toggle ${row.name}`} onClick={() => setRows((items) => items.map((item) => item.code === row.code ? { ...item, enabled: !item.enabled } : item))}><span /></button></td><td>{row.interval} min</td><td>{row.success}</td><td><span className={`health-pill ${row.health.toLowerCase()}`}>{row.health}</span></td><td><button className="text-action">Sync</button></td></tr>)}</tbody></table></div></div>;
}

function LoginPage({ onSignIn }: { onSignIn: () => void }) {
  const navigate = useNavigate();
  return <div className="login-page"><section><span className="login-mark">S</span><h1>Welcome to StockUPnews</h1><p>Sign in to save bookmarks, follow companies and personalise your market news feed.</p><button className="google-button" onClick={() => { onSignIn(); navigate('/'); }}><span>G</span> Continue with Google</button><small>By continuing, you agree to use this account responsibly. We do not access your Gmail or other Google services.</small></section></div>;
}

function StoryPage() {
  const navigate = useNavigate();
  const story = stories[0];
  return <div className="standalone-page story-detail"><button className="back-button" onClick={() => navigate(-1)}>← Back to news</button><article><span className={`source-badge ${story.sourceType.toLowerCase()}`}>{story.sourceType}</span><h1>{story.headline}</h1><div className="detail-byline">{story.source} · {story.published}</div><p>{story.summary}</p><div className="detail-disclosure"><CircleAlert size={17} /><span>StockUPnews shows source metadata and permitted feed summaries. Read the original publication for complete and current information.</span></div><a className="refresh-button" href={story.originalUrl} target="_blank" rel="noreferrer">Open original source <ExternalLink size={15} /></a></article></div>;
}

export function App() {
  return <Layout />;
}
