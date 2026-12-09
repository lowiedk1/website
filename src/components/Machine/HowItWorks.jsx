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

export default function HowItWorks({ steps }) {
  const root = useRef(null);
  const [step, setStep] = useState(-1);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    // Wide screens: the diagram stays put while the five steps scroll past it;
    // each step plays its part of the machine.
    mm.add('(min-width: 60rem) and (prefers-reduced-motion: no-preference)', () => {
      const tl = buildTimeline(root.current);
      root.current.querySelectorAll('.step').forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 62%',
          end: 'bottom 62%',
          onToggle: (self) => {
            if (!self.isActive) return;
            setStep(i);
            tl.tweenTo(i + 1, { duration: 1.4, ease: 'power2.inOut' });
          },
        });
      });
    });
    // Narrow screens: no pinning; the diagram plays its loop while it is on screen.
    mm.add('(max-width: 59.99rem) and (prefers-reduced-motion: no-preference)', () => {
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
  }, { scope: root });

  return (
    <section id="werking" className="how" ref={root} aria-labelledby="how-title">
      <div className="container how-grid">
        <div className="how-text">
          <h2 id="how-title">Hoe werkt het?</h2>
          <p className="lead">Vijf stappen, ongeveer 40 seconden. Je team komt er niet aan te pas.</p>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title} className={`step${i === step ? ' is-active' : ''}`}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <figure className="machine">
          <MachineSvg />
        </figure>
      </div>
    </section>
  );
}
