import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import SplitText from './components/SplitText/SplitText.jsx';
import AnimatedContent from './components/AnimatedContent/AnimatedContent.jsx';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const features = [
  { title: 'GSAP', text: 'Animaties voor alles wat JavaScript kan aanraken.' },
  { title: 'Lenis', text: 'Zachte, vloeiende scroll op elke pagina.' },
  { title: 'React Bits', text: 'Kant-en-klare geanimeerde componenten.' },
];

export default function App() {
  const scrubRef = useRef(null);

  // Our own GSAP animation: a bar that grows as you scroll through the section
  useGSAP(
    () => {
      gsap.fromTo(
        '.scrub-bar',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: scrubRef.current, start: 'top 80%', end: 'bottom 40%', scrub: true },
        },
      );
    },
    { scope: scrubRef },
  );

  return (
    <main>
      <section className="hero">
        <SplitText
          text="Mijn website"
          tag="h1"
          className="hero-title"
          delay={60}
          duration={1}
          splitType="chars"
        />
        <AnimatedContent trigger="load" delay={0.8} distance={40}>
          <p className="hero-sub">Gebouwd met GSAP, Lenis en React Bits</p>
        </AnimatedContent>
        <span className="scroll-hint">scroll ↓</span>
      </section>

      <section className="features">
        <AnimatedContent stagger={0.15} distance={80} className="feature-grid">
          {features.map((f) => (
            <article key={f.title} className="card">
              <h2>{f.title}</h2>
              <p>{f.text}</p>
            </article>
          ))}
        </AnimatedContent>
      </section>

      <section className="scrub" ref={scrubRef}>
        <h2>Scroll-gestuurde animatie</h2>
        <div className="scrub-track">
          <div className="scrub-bar" />
        </div>
      </section>

      <footer>
        <AnimatedContent distance={40}>
          <p>Klaar om verder te bouwen.</p>
        </AnimatedContent>
      </footer>
    </main>
  );
}
