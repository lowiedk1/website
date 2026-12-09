import { useEffect, useRef } from 'react';

// Silent looping video. Plays only while visible, and not at all with reduced motion.
export default function StudioVideo({ src, poster, label, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
    />
  );
}
