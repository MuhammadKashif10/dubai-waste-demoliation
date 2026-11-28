'use client';

import { useEffect, useRef, useState } from 'react';

/** Decorative background video with a visible pause control (WCAG 2.2.2). Respects reduced-motion. */
export default function HeroVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      v.pause();
      setPaused(true);
    } else {
      v.play().catch(() => setPaused(true));
    }
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => undefined);
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };

  return (
    <div className="hero-media tf" style={{ gridColumn: '8 / span 5' }}>
      <div className="media-cut">
        <video ref={ref} poster={poster} muted loop playsInline preload="metadata" aria-hidden="true">
          <source src={src} type="video/mp4" />
        </video>
      </div>
      <span className="media-tri" aria-hidden="true" />
      <button className="btn-line vid-btn" type="button" onClick={toggle}>
        {paused ? 'Play video' : 'Pause video'}
      </button>
    </div>
  );
}
