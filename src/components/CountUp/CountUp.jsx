import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Counts from 0 up to `to` when it scrolls into view.
export default function CountUp({ to, prefix = '', suffix = '', duration = 1.6 }) {
  const ref = useRef(null);

  useGSAP(() => {
    const el = ref.current;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const state = { v: 0 };
    gsap.to(state, {
      v: to,
      duration,
      ease: 'power2.out',
      onUpdate: () => (el.textContent = prefix + Math.round(state.v) + suffix),
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
    el.textContent = prefix + '0' + suffix;
  }, { scope: ref });

  return <span ref={ref}>{prefix + to + suffix}</span>;
}
