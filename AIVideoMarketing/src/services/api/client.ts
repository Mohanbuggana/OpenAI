import { apiBaseUrl, isApiConfigured } from '../../core/config';

export async function postJson<T>(path: string, payload: unknown): Promise<T> {
  if (!isApiConfigured) {
    throw new Error('The API is not configured. This experience is currently in demo mode.');
  }
  const response = await fetch(`${apiBaseUrl}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    throw new Error(`Request failed (${response.status}). Please try again.`);
  }
  return response.json() as Promise<T>;
}
