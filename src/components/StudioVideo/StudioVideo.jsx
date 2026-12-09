import { useEffect, useRef, useState } from 'react';

// Silent loop with its own pause control. Plays only while on screen,
// never on its own under reduced motion.
export default function StudioVideo({ src, poster, label, className = '' }) {
  const ref = useRef(null);
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const pausedRef = useRef(paused);
  useEffect(() => { pausedRef.current = paused; }, [paused]);

  useEffect(() => {
    const video = ref.current;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !pausedRef.current) video.play().catch(() => {});
      else video.pause();
    });
    io.observe(video);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (paused) video.play().catch(() => {});
    else video.pause();
    setPaused(!paused);
  };

  return (
    <div className={`video ${className}`}>
      <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" aria-label={label} />
      <button type="button" className="video-toggle" onClick={toggle} aria-pressed={!paused}>
        {paused ? 'Afspelen' : 'Pauzeren'}
      </button>
    </div>
  );
}
