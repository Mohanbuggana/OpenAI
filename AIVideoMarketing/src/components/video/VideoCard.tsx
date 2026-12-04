import { ArrowUpRight, Play } from 'lucide-react';
import type { DemoVideo } from '../../data/content';

export function VideoCard({ video, onPlay, featured = false }: { video: DemoVideo; onPlay: (video: DemoVideo) => void; featured?: boolean }) {
  return (
    <button className={`video-card${featured ? ' video-card-featured' : ''}`} onClick={() => onPlay(video)} aria-label={`Play preview: ${video.title}`}>
      <span className="video-card-image" style={{ backgroundImage: `url("${video.image}")` }}>
        <span className="video-duration">IDEA · {video.duration}</span>
        <span className="video-play"><Play size={16} fill="currentColor" /></span>
        <span className="video-card-overlay" />
      </span>
      <span className="video-card-meta"><span className="video-category">{video.category}</span><ArrowUpRight size={15} /></span>
      <span className="video-card-title">{video.title}</span>
      <span className="video-card-description">{video.description}</span>
    </button>
  );
}
