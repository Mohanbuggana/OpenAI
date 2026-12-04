import { describe, expect, it } from 'vitest';
import { categories, sampleVideoUrl, videos } from '../data/content';

describe('demo video catalogue', () => {
  it('covers every requested category with preview metadata and a public sample clip', () => {
    expect(videos).toHaveLength(10);
    expect(categories.slice(1).every((category) => videos.some((video) => video.category === category))).toBe(true);
    expect(videos.every((video) => video.title.trim() && video.description.trim() && video.duration.trim())).toBe(true);
    expect(sampleVideoUrl).toMatch(/^https:\/\/.+\.mp4$/);
  });
});
