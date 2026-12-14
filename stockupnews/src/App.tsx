import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, NavLink, Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import {
  Bookmark, BookmarkCheck, ChevronDown, CircleAlert, Clock3, ExternalLink,
  LayoutDashboard, Menu, Newspaper, RefreshCw, Search, Settings, ShieldCheck,
  SlidersHorizontal, Star, Sun, UserRound, X,
} from 'lucide-react';
import {
  apiErrorMessage, fetchNews, fetchNewsItem, fetchSources, formatFetchedAt,
  type NewsFeed, type SourceHealth, type SourceRecord, type Story,
} from './services/news';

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

function useLiveNews() {
  const [feed, setFeed] = useState<NewsFeed | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const reload = useCallback(async (refresh = false, signal?: AbortSignal) => {
    setLoading(true);
    setError(null);
    try {
      setFeed(await fetchNews(refresh, signal));
    } catch (reason) {
      if (!(reason instanceof DOMException && reason.name === 'AbortError')) setError(apiErrorMessage(reason));
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);
  useEffect(() => {
    const controller = new AbortController();
    void reload(false, controller.signal);
    const timer = window.setInterval(() => void reload(false), 30 * 60 * 1000);
    return () => {
      controller.abort();
      window.clearInterval(timer);
    };
  }, [reload]);
  return { feed, loading, error, reload };
}

function Dashboard({ signedIn }: { signedIn: boolean }) {
  const { feed, loading, error, reload } = useLiveNews();
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const stories = feed?.items ?? [];
  const categories = [...new Set(stories.map((story) => story.category))];
  const sourceErrors = feed?.sources.filter((source) => source.health === 'error') ?? [];
  const topCategories = categories.slice(0, 4).map((name) => [name, stories.filter((story) => story.category === name).length] as const);
  const filtered = useMemo(() => stories.filter((story) =>
    (category === 'All' || story.category === category) &&
    `${story.headline} ${story.source} ${story.category}`.toLowerCase().includes(query.toLowerCase()),
  ), [stories, category, query]);
  return (
    <div className="content-grid">
      <section className="feed-column">
        <div className="page-heading">
          <div><span className="eyebrow">Market intelligence · Official feeds</span><h1>Latest updates</h1></div>
          <div className="heading-actions"><span className="updated">{formatFetchedAt(feed?.fetchedAt ?? null)}</span><button className="refresh-button" onClick={() => void reload(true)} disabled={loading}><RefreshCw size={15} className={loading ? 'spinning' : ''} /> Refresh</button></div>
        </div>
        {error && <div className="feed-alert error" role="alert"><CircleAlert size={16} /><span>Live news API unavailable: {error}</span><button onClick={() => void reload(true)}>Retry</button></div>}
        {!error && sourceErrors.length > 0 && <div className="feed-alert warning" role="status"><CircleAlert size={16} /><span>Some feeds are unavailable: {sourceErrors.map((source) => source.name).join(', ')}</span></div>}
        <div className="summary-strip">
          <article><strong>{stories.length}</strong><span>Live stories</span></article>
          <article><strong>{stories.filter((story) => story.sourceType !== 'Publisher').length}</strong><span>Official updates</span></article>
          <article><strong>{feed?.sources.filter((source) => source.health === 'healthy').length ?? 0}</strong><span>Feeds responding</span></article>
        </div>
        <div className="feed-toolbar">
          <label className="feed-search"><Search size={15} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search live news" /></label>
          <div className="category-pills">
            {['All', ...categories].map((item) => <button key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
        </div>
        <div className="story-list">
          {loading && !feed && <div className="empty-state" role="status"><RefreshCw size={20} className="spinning" /><h2>Loading live market updates</h2><p>Fetching official feeds from SEBI and RBI…</p></div>}
          {filtered.map((story) => <StoryCard key={story.id} story={story} bookmarked={bookmarks.includes(story.id)} onBookmark={() => setBookmarks((items) => items.includes(story.id) ? items.filter((id) => id !== story.id) : [...items, story.id])} />)}
          {!loading && !error && !filtered.length && <div className="empty-state"><Search size={22} /><h2>{stories.length ? 'No matching updates' : 'No live updates available'}</h2><p>{stories.length ? 'Try another search or category.' : 'The configured official feeds returned no items. Refresh to check again.'}</p></div>}
        </div>
        {signedIn && <div className="pagination"><button disabled>Previous</button><span>Page 1 of 1</span><button disabled>Next</button></div>}
      </section>
      <aside className="right-rail">
        <section className="rail-card watchlist-card"><div className="rail-heading"><h2>My watchlist</h2><Link to="/watchlist">Manage</Link></div>{['Reliance Industries', 'HDFC Bank', 'Tata Motors'].map((name, index) => <div className="watchlist-row" key={name}><span className="company-mark">{name.slice(0, 1)}</span><div><strong>{name}</strong><small>{['RIL', 'HDFCBANK', 'TATAMOTORS'][index]}</small></div></div>)}</section>
        <section className="rail-card"><div className="rail-heading"><h2>Top categories</h2></div>{topCategories.map(([name, count]) => <div className="category-row" key={name}><span>{name}</span><strong>{count}</strong></div>)}{!topCategories.length && <p className="rail-empty">Categories appear when live stories load.</p>}</section>
        <section className="rail-card source-health"><div className="rail-heading"><h2>Source health</h2><Link to="/admin">View all</Link></div><SourceHealthSummary sources={feed?.sources ?? []} /></section>
      </aside>
    </div>
  );
}

function SourceHealthSummary({ sources }: { sources: SourceHealth[] }) {
  if (!sources.length) return <p className="rail-empty">Feed health loads with live news.</p>;
  const healthy = sources.filter((source) => source.health === 'healthy').length;
  const failed = sources.filter((source) => source.health === 'error').length;
  const disabled = sources.filter((source) => source.health === 'disabled').length;
  return <>
    <div className="health-row"><span><i className="healthy" />{healthy} feeds responding</span></div>
    {failed > 0 && <div className="health-row"><span><i className="unconfigured" />{failed} feeds unavailable</span></div>}
    {disabled > 0 && <div className="health-row"><span><i className="paused" />{disabled} feeds disabled</span></div>}
    <small>Feed refresh interval: 30 minutes</small>
  </>;
}

function StoryCard({ story, bookmarked, onBookmark }: { story: Story; bookmarked: boolean; onBookmark: () => void }) {
  return (
    <article className="story-card">
      <div className="source-avatar">{story.source.slice(0, 2).toUpperCase()}</div>
      <div className="story-body">
        <div className="story-meta"><span className={`source-badge ${story.sourceType.toLowerCase()}`}>{story.sourceType}</span><span>{story.source}</span><span>•</span><time>{story.published}</time></div>
        <Link className="story-title" to={`/news/${story.id}`}>{story.headline}</Link>
        {story.summary && <p>{story.summary}</p>}
        <div className="story-footer"><span className="category-chip">{story.category}</span><span className="fetched"><Clock3 size={12} />Fetched {story.fetched}</span><a href={story.originalUrl} target="_blank" rel="noreferrer" aria-label={`Open original article from ${story.source}`}>Open original <ExternalLink size={13} /></a></div>
      </div>
      <button className={`bookmark-button${bookmarked ? ' active' : ''}`} onClick={onBookmark} aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark story'}>{bookmarked ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}</button>
    </article>
  );
}

function NewsPage({ title, watchlist = false, bookmarks = false }: { title: string; watchlist?: boolean; bookmarks?: boolean }) {
  const { feed, loading, error, reload } = useLiveNews();
  const stories = feed?.items ?? [];
  return <div className="standalone-page">
    <div className="page-heading"><div><span className="eyebrow">{watchlist ? 'Personal feed' : bookmarks ? 'Saved items' : 'Newsroom'}</span><h1>{title}</h1></div><button className="refresh-button" onClick={() => void reload(true)} disabled={loading}><RefreshCw size={15} /> Refresh live feed</button></div>
    {watchlist && <div className="status-note"><Star size={16} /> Followed-company filtering requires a signed-in account. Showing the latest official feed items for now.</div>}
    {error && <div className="feed-alert error" role="alert">Live news API unavailable: {error}<button onClick={() => void reload(true)}>Retry</button></div>}
    {bookmarks ? <div className="empty-state"><Bookmark size={22} /><h2>No saved stories here yet</h2><p>Bookmarks in this demo are temporary and do not persist across pages.</p></div> :
      <div className="story-list">
        {loading && !feed && <div className="empty-state" role="status"><RefreshCw size={20} className="spinning" /><h2>Loading live updates</h2></div>}
        {stories.map((story) => <StoryCard key={story.id} story={story} bookmarked={false} onBookmark={() => undefined} />)}
        {!loading && !error && !stories.length && <div className="empty-state"><Newspaper size={22} /><h2>No live updates available</h2><p>Check back after the next source refresh.</p></div>}
      </div>}
  </div>;
}

function CompaniesPage() {
  return <div className="standalone-page"><div className="page-heading"><div><span className="eyebrow">Company directory</span><h1>Companies</h1></div></div><div className="company-grid">{['Reliance Industries', 'HDFC Bank', 'Tata Motors', 'Infosys', 'Bharti Airtel', 'State Bank of India'].map((name) => <button className="company-card" key={name}><span className="company-mark">{name[0]}</span><div><strong>{name}</strong><small>NSE · Follow</small></div><Star size={16} /></button>)}</div></div>;
}

function CategoriesPage() {
  const { feed, loading, error, reload } = useLiveNews();
  const counts = (feed?.items ?? []).reduce<Record<string, number>>((acc, story) => {
    acc[story.category] = (acc[story.category] ?? 0) + 1;
    return acc;
  }, {});
  return <div className="standalone-page"><div className="page-heading"><div><span className="eyebrow">Browse official feed topics</span><h1>Categories</h1></div><button className="refresh-button" onClick={() => void reload(true)} disabled={loading}><RefreshCw size={15} /> Refresh</button></div>{error && <div className="feed-alert error" role="alert">Live news API unavailable: {error}</div>}<div className="category-grid">{Object.entries(counts).map(([name, count], index) => <article key={name}><span>{String(index + 1).padStart(2, '0')}</span><h2>{name}</h2><p>{count} live feed {count === 1 ? 'item' : 'items'}</p></article>)}{!loading && !Object.keys(counts).length && <div className="empty-state"><Newspaper size={22} /><h2>No feed categories available</h2></div>}</div></div>;
}

function SettingsPage() {
  const [interval, setInterval] = useState(30);
  return <div className="standalone-page"><div className="page-heading"><div><span className="eyebrow">Preferences</span><h1>Settings</h1></div></div><section className="settings-panel"><h2>Refresh settings</h2><label>Global refresh interval<select value={interval} onChange={(event) => setInterval(Number(event.target.value))}><option value={5}>Every 5 minutes</option><option value={30}>Every 30 minutes</option><option value={60}>Every 60 minutes</option></select></label><small>Feed API cache is currently set to 30 minutes.</small></section></div>;
}

function AdminPage() {
  const [sources, setSources] = useState<SourceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const reload = useCallback(async (refresh = false) => {
    setLoading(true);
    setError(null);
    try {
      setSources(await fetchSources(refresh));
    } catch (reason) {
      setError(apiErrorMessage(reason));
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => { void reload(); }, [reload]);
  const healthy = sources.filter((source) => source.health === 'healthy').length;
  return <div className="standalone-page admin-page">
    <div className="page-heading"><div><span className="eyebrow">Administration · Live feed status</span><h1>Source management</h1></div><button className="refresh-button" onClick={() => void reload(true)} disabled={loading}><RefreshCw size={15} className={loading ? 'spinning' : ''} /> Check feeds now</button></div>
    {error && <div className="feed-alert error" role="alert">Could not load source health: {error}</div>}
    <section className="admin-summary"><div><span>Global interval</span><strong>30 minutes</strong></div><div><span>Feeds responding</span><strong>{healthy}</strong></div><div><span>Enabled sources</span><strong>{sources.filter((source) => source.enabled).length}</strong></div></section>
    <div className="source-table-wrap"><table><thead><tr><th>Source</th><th>Type</th><th>Status</th><th>Interval</th><th>Last success</th><th>Health</th></tr></thead><tbody>
      {sources.map((source) => <tr key={source.code}><td><strong>{source.name}</strong><small>{source.code}</small></td><td>{source.source_type}</td><td>{source.enabled ? 'Enabled' : 'Disabled'}</td><td>{source.poll_interval_minutes} min</td><td>{source.last_success_at ? formatTimestamp(source.last_success_at) : '—'}</td><td><span className={`health-pill ${source.health}`}>{source.health}</span>{source.error && <small className="source-error">{source.error}</small>}</td></tr>)}
      {!sources.length && !error && <tr><td colSpan={6}>{loading ? 'Checking configured official feeds…' : 'No feed sources returned.'}</td></tr>}
    </tbody></table></div>
  </div>;
}

function formatTimestamp(value: string) {
  return new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value));
}

function LoginPage({ onSignIn }: { onSignIn: () => void }) {
  const navigate = useNavigate();
  return <div className="login-page"><section><span className="login-mark">S</span><h1>Welcome to StockUPnews</h1><p>Sign in to save bookmarks, follow companies and personalise your market news feed.</p><button className="google-button" onClick={() => { onSignIn(); navigate('/'); }}><span>G</span> Continue with Google</button><small>By continuing, you agree to use this account responsibly. We do not access your Gmail or other Google services.</small></section></div>;
}

function StoryPage() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const [story, setStory] = useState<Story | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    setStory(null);
    void fetchNewsItem(id, controller.signal).then(setStory).catch((reason: unknown) => {
      if (!(reason instanceof DOMException && reason.name === 'AbortError')) setError(apiErrorMessage(reason));
    }).finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [id]);
  if (loading) return <div className="standalone-page"><div className="empty-state" role="status"><RefreshCw size={20} className="spinning" /><h2>Loading article metadata</h2></div></div>;
  if (error || !story) return <div className="standalone-page"><button className="back-button" onClick={() => navigate(-1)}>← Back to news</button><div className="empty-state" role="alert"><CircleAlert size={22} /><h2>Story unavailable</h2><p>{error ?? 'This story is not available in the configured live feeds.'}</p></div></div>;
  return (
    <div className="standalone-page story-detail">
      <button className="back-button" onClick={() => navigate(-1)}>← Back to news</button>
      <article>
        <div className="detail-kicker">
          <span className={`source-badge ${story.sourceType.toLowerCase()}`}>{story.sourceType}</span>
          <span>{story.category}</span>
        </div>
        <h1>{story.headline}</h1>
        <div className="detail-metadata">
          <div><dt>Source</dt><dd>{story.source}</dd></div>
          {story.author && <div><dt>Author</dt><dd>{story.author}</dd></div>}
          <div><dt>Published</dt><dd>{story.published}</dd></div>
          <div><dt>Fetched by StockUPnews</dt><dd>{story.fetchedAt}</dd></div>
          {story.feedCategories.length > 0 && <div><dt>Source tags</dt><dd>{story.feedCategories.join(', ')}</dd></div>}
        </div>
        <section className="detail-excerpt" aria-labelledby="feed-excerpt-title">
          <h2 id="feed-excerpt-title">From the source feed</h2>
          {story.feedDetails
            ? story.feedDetails.split(/\n+/).map((paragraph, index) => <p key={`${index}-${paragraph}`}>{paragraph}</p>)
            : <p>The source feed did not provide an excerpt for this item.</p>}
        </section>
        <div className="detail-disclosure"><CircleAlert size={17} /><span>Full article text stays on the publisher’s site. StockUPnews displays the source-provided excerpt and metadata only.</span></div>
        <a className="source-article-link" href={story.originalUrl} target="_blank" rel="noopener noreferrer">
          <span><strong>Read the full story at {story.source}</strong><small>Opens the original article on the source’s website</small></span>
          <ExternalLink size={18} />
        </a>
      </article>
    </div>
  );
}

export function App() {
  return <Layout />;
}
