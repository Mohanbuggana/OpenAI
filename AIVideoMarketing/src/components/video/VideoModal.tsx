import { useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { sampleVideoUrl, type DemoVideo } from '../../data/content';

type VideoModalProps = { video: DemoVideo | null; onClose: () => void };

export function VideoModal({ video, onClose }: VideoModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (!video) return;
    const handleKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [video, onClose]);
  if (!video) return null;
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="video-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button className="modal-close" onClick={onClose} aria-label="Close video preview"><X size={19} /></button>
        <div className="modal-video-wrap">
          <video ref={videoRef} controls autoPlay playsInline poster={video.image}><source src={sampleVideoUrl} type="video/mp4" />Your browser does not support video playback.</video>
          <span className="demo-footnote">CC0 SAMPLE FOOTAGE · CREATIVE CONCEPT, NOT A CLIENT PROJECT</span>
        </div>
        <div className="modal-copy"><span className="eyebrow">{video.category}</span><h2 id="modal-title">{video.title}</h2><p>{video.description} The preview uses public-domain sample footage to demonstrate the player.</p><a href={sampleVideoUrl} target="_blank" rel="noreferrer">Open sample source <ArrowUpRight size={14} /></a></div>
      </section>
    </div>
  );
}
