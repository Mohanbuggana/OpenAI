const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000/api/v1').replace(/\/$/, '');

export type SourceType = 'Official' | 'Exchange' | 'Regulator' | 'Government' | 'Publisher';

export type Story = {
  id: string;
  headline: string;
  summary: string;
  feedDetails: string;
  source: string;
  sourceType: SourceType;
  category: string;
  author: string | null;
  feedCategories: string[];
  published: string;
  fetched: string;
  fetchedAt: string;
  originalUrl: string;
};

export type SourceHealth = {
  code: string;
  name: string;
  health: 'healthy' | 'error' | 'disabled';
  error?: string | null;
  last_success_at?: string | null;
  items_count: number;
};

export type SourceRecord = SourceHealth & {
  source_type: string;
  feed_url?: string | null;
  enabled: boolean;
  poll_interval_minutes: number;
};

type NewsItemResponse = {
  id: string;
  headline: string;
  summary?: string | null;
  feed_details?: string | null;
  source: string;
  source_type: string;
  category: string;
  author?: string | null;
  feed_categories?: string[];
  published_at?: string | null;
  fetched_at: string;
  original_url: string;
};

type NewsResponse = {
  items: NewsItemResponse[];
  fetched_at?: string | null;
  sources: SourceHealth[];
  source_errors: SourceHealth[];
};

export type NewsFeed = {
  items: Story[];
  fetchedAt: string | null;
  sources: SourceHealth[];
};

function formatTime(value: string | null | undefined): string {
  if (!value) return 'Publication time unavailable';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Publication time unavailable';
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

function timeSince(value: string): string {
  const minutes = Math.max(0, Math.floor((Date.now() - new Date(value).getTime()) / 60_000));
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  return hours < 24 ? `${hours} hr ago` : `${Math.floor(hours / 24)} day ago`;
}

function sourceType(value: string): SourceType {
  switch (value) {
    case 'exchange': return 'Exchange';
    case 'regulator': return 'Regulator';
    case 'government': return 'Government';
    case 'publisher': return 'Publisher';
    default: return 'Official';
  }
}

function toStory(item: NewsItemResponse): Story {
  return {
    id: item.id,
    headline: item.headline,
    summary: item.summary ?? '',
    feedDetails: item.feed_details ?? item.summary ?? '',
    source: item.source,
    sourceType: sourceType(item.source_type),
    category: item.category,
    author: item.author ?? null,
    feedCategories: item.feed_categories ?? [],
    published: formatTime(item.published_at),
    fetched: timeSince(item.fetched_at),
    fetchedAt: formatTime(item.fetched_at),
    originalUrl: item.original_url,
  };
}

export async function fetchNews(refresh = false, signal?: AbortSignal): Promise<NewsFeed> {
  const url = new URL(`${API_BASE_URL}/news`);
  if (refresh) url.searchParams.set('refresh', 'true');
  const response = await fetch(url, { signal, headers: { Accept: 'application/json' } });
  if (!response.ok) {
    throw new Error(`News API returned HTTP ${response.status}`);
  }
  const data = await response.json() as NewsResponse;
  return {
    items: data.items.map(toStory),
    fetchedAt: data.fetched_at ?? null,
    sources: data.sources,
  };
}

export async function fetchNewsItem(id: string, signal?: AbortSignal): Promise<Story> {
  const response = await fetch(`${API_BASE_URL}/news/${encodeURIComponent(id)}`, {
    signal,
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) throw new Error(`News API returned HTTP ${response.status}`);
  return toStory(await response.json() as NewsItemResponse);
}

export async function fetchSources(refresh = false): Promise<SourceRecord[]> {
  const url = new URL(`${API_BASE_URL}/sources`);
  if (refresh) url.searchParams.set('refresh', 'true');
  const response = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!response.ok) throw new Error(`News API returned HTTP ${response.status}`);
  return await response.json() as SourceRecord[];
}

export function formatFetchedAt(value: string | null): string {
  if (!value) return 'Waiting for feed data';
  return `Updated ${formatTime(value)} IST`;
}

export function apiErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return 'Could not load live news from the API.';
}
