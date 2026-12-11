import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import MachineSvg, { MAT } from './MachineSvg.jsx';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// One timeline, five units: one per step. Colour changes are opacity on overlays,
// so every colour stays a token in the stylesheet.
function buildTimeline(root) {
  const q = gsap.utils.selector(root);
  const tl = gsap.timeline({ defaults: { ease: 'none' }, paused: true });

  tl.fromTo(q('.m-pay path'), { opacity: 0, x: -6 }, { opacity: 1, x: 0, stagger: 0.12, duration: 0.3, ease: 'power2.out' }, 0.1)
    .to(q('.m-terminal-on'), { opacity: 1, duration: 0.2 }, 0.45)
    .to(q('.m-screen-on'), { opacity: 1, duration: 0.2 }, 0.5)
    .to(q('.m-pay path'), { opacity: 0, duration: 0.2 }, 0.8);

  tl.fromTo(q('.m-mat'), { attr: { y: MAT.startY } }, { attr: { y: MAT.endY }, duration: 4 }, 1);
  q('.m-roller').forEach((r) => {
    const svgOrigin = `${r.dataset.cx} ${r.dataset.cy}`;
    const dir = Number(r.dataset.cx) < 210 ? 1 : -1;
    tl.fromTo(r, { rotation: 0, svgOrigin }, { rotation: 1440 * dir, svgOrigin, duration: 4 }, 1);
  });
  q('.m-brush').forEach((b) => {
    const svgOrigin = `${b.dataset.cx} ${b.dataset.cy}`;
    const dir = Number(b.dataset.cx) < 210 ? 1 : -1;
    tl.fromTo(b, { rotation: 0, svgOrigin }, { rotation: 900 * dir, svgOrigin, duration: 2.6 }, 1.4);
  });

  tl.to(q('.m-uv-fill'), { opacity: 0.3, duration: 0.3 }, 3)
    .to(q('.m-uv-glow'), { opacity: 1, duration: 0.3 }, 3)
    .to(q('.m-lamp-on'), { opacity: 1, duration: 0.3 }, 3)
    .to([q('.m-uv-fill'), q('.m-uv-glow'), q('.m-lamp-on')], { opacity: 0, duration: 0.3 }, 4.3);

  const rollStart = 1 + ((MAT.endY - MAT.h - MAT.startY) / (MAT.endY - MAT.startY)) * 4;
  tl.fromTo(q('.m-roll'), { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, transformOrigin: '50% 50%', duration: 5 - rollStart, ease: 'power1.out' }, rollStart);
  tl.to([q('.m-terminal-on'), q('.m-screen-on')], { opacity: 0, duration: 0.2 }, 4.6);
  return tl;
}

const pad = (n) => String(n).padStart(2, '0');

export default function HowItWorks({ steps, id = 'werking', title = 'Hoe werkt het?', lead = 'Vijf stappen, ongeveer 40 seconden.' }) {
  const root = useRef(null);
  const [step, setStep] = useState(0);
  const [pinned, setPinned] = useState(false);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    // Wide screens: the section holds still on one screen, the machine in the
    // middle; scrolling plays it through, and each step slides in beside it.
    mm.add('(min-width: 60rem) and (min-height: 40rem) and (prefers-reduced-motion: no-preference)', () => {
      setPinned(true);
      const tl = buildTimeline(root.current);
      const fill = root.current.querySelector('.rail-fill');
      let current = 0;
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top top',
        end: () => `+=${window.innerHeight * 3.5}`,
        pin: true,
        scrub: 0.8,
        animation: tl,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          gsap.set(fill, { scaleX: self.progress });
          const i = Math.min(steps.length - 1, Math.floor(self.progress * steps.length));
          if (i !== current) { current = i; setStep(i); }
        },
      });
      return () => setPinned(false);
    });
    // Everywhere else: no pinning; the machine plays its loop while it is on screen.
    mm.add('(max-width: 59.99rem) and (prefers-reduced-motion: no-preference), (max-height: 39.99rem) and (prefers-reduced-motion: no-preference)', () => {
      const tl = buildTimeline(root.current);
      tl.duration(9).repeat(-1).repeatDelay(1.2);
      ScrollTrigger.create({
        trigger: root.current.querySelector('.machine'),
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => (self.isActive ? tl.play() : tl.pause()),
      });
    });
    return () => mm.revert();
  }, { scope: root, dependencies: [steps.length] });

  return (
    <section id={id} className={`how${pinned ? ' how--pinned' : ''}`} ref={root} aria-labelledby="how-title">
      <div className="container how-stage">
        <div className="how-head">
          <h2 id="how-title">{title}</h2>
          <p className="lead">{lead}</p>
        </div>

        <p className="how-count" aria-hidden="true">
          <span className="how-count-now">{pad(step + 1)}</span>
          <span className="how-count-of">/ {pad(steps.length)}</span>
        </p>

        <figure className="machine">
          <MachineSvg />
        </figure>

        <ol className="steps">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className={`step${i === step ? ' is-active' : ''}${i < step ? ' is-past' : ''}`}
              aria-current={pinned && i === step ? 'step' : undefined}
            >
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="rail" aria-hidden="true">
          <div className="rail-track"><div className="rail-fill" /></div>
          <ol className="rail-labels">
            {steps.map((s, i) => (
              <li key={s.title} className={i <= step ? 'is-on' : undefined}>{s.title}</li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
