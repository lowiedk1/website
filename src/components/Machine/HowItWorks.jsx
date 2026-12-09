import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import MachineSvg, { MAT } from './MachineSvg.jsx';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// One timeline, 5 units long: one unit per step.
function buildTimeline(root, setStep) {
  const q = gsap.utils.selector(root);
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    onUpdate() {
      setStep(Math.min(4, Math.floor(tl.time())));
    },
  });

  // 1. pay
  tl.fromTo(q('.m-pay path'), { opacity: 0, x: -6 }, { opacity: 1, x: 0, stagger: 0.12, duration: 0.3, ease: 'power2.out' }, 0.1)
    .to(q('.m-terminal'), { fill: '#7B3CFF', duration: 0.2 }, 0.45)
    .to(q('.m-screen'), { fill: '#9B7BFF', duration: 0.2 }, 0.5)
    .to(q('.m-pay path'), { opacity: 0, duration: 0.2 }, 0.8);

  // 2-5. the mat travels through the machine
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

  // 4. UV-C on, then off
  tl.to(q('.m-uv-fill'), { opacity: 0.32, duration: 0.3 }, 3)
    .to(q('.m-uv-glow'), { opacity: 1, duration: 0.3 }, 3)
    .to(q('.m-lamp'), { fill: '#EDE5FF', duration: 0.3 }, 3)
    .to([q('.m-uv-fill'), q('.m-uv-glow')], { opacity: 0, duration: 0.3 }, 4.3)
    .to(q('.m-lamp'), { fill: '#D9C8FF', duration: 0.3 }, 4.3);

  // 5. roll grows in the tray, from the moment the mat reaches the bottom
  const rollStart = 1 + ((MAT.endY - MAT.h - MAT.startY) / (MAT.endY - MAT.startY)) * 4;
  tl.fromTo(q('.m-roll'), { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, transformOrigin: '50% 50%', duration: 5 - rollStart, ease: 'power1.out' }, rollStart);
  tl.to(q('.m-terminal'), { fill: '#2A2C31', duration: 0.2 }, 4.6).to(q('.m-screen'), { fill: '#16171A', duration: 0.2 }, 4.6);

  return tl;
}

export default function HowItWorks({ steps }) {
  const root = useRef(null);
  const [step, setStep] = useState(0);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    // Desktop: pin the section and drive the animation with scrolling
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const tl = buildTimeline(root.current, setStep);
      ScrollTrigger.create({
        animation: tl,
        trigger: root.current,
        start: 'top top',
        end: '+=2600',
        pin: true,
        scrub: 0.8,
      });
    });
    // Smaller screens: play on a loop while the section is visible
    mm.add('(max-width: 899px) and (prefers-reduced-motion: no-preference)', () => {
      const tl = buildTimeline(root.current, setStep);
      tl.duration(9).repeat(-1).repeatDelay(1.2).pause();
      ScrollTrigger.create({
        trigger: root.current.querySelector('.machine-wrap'),
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => (self.isActive ? tl.play() : tl.pause()),
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section id="werking" className="how" ref={root}>
      <div className="container how-grid">
        <div className="how-text">
          <p className="eyebrow">Hoe het werkt</p>
          <h2>Inschuiven, wachten, meenemen.</h2>
          <p className="lead">Ongeveer 40 seconden per mat. Je leden doen het zelf, na de les.</p>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title} className={i === step ? 'is-active' : i < step ? 'is-done' : ''}>
                <span className="step-n">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="machine-wrap">
          <MachineSvg />
          <p className="machine-note">Schematische doorsnede</p>
        </div>
      </div>
    </section>
  );
}
