import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import SplitText from './components/SplitText/SplitText.jsx';
import AnimatedContent from './components/AnimatedContent/AnimatedContent.jsx';
import Faq from './components/Faq/Faq.jsx';
import HowItWorks from './components/Machine/HowItWorks.jsx';
import StudioVideo from './components/StudioVideo/StudioVideo.jsx';
import { BRAND, CONTACT, STEPS, FEATURES, SPECS, FAQ } from './content.js';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const demoHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Gratis demo ${BRAND}`)}`;

export default function App() {
  const page = useRef(null);

  // Slow, gentle parallax on the photo and video
  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.hero-photo img', { scale: 1.12 }, { scale: 1, duration: 2.4, ease: 'power2.out' });
      gsap.utils.toArray('[data-parallax]').forEach((el) => {
        gsap.fromTo(el, { yPercent: -6 }, {
          yPercent: 6, ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
    });
  }, { scope: page });

  return (
    <div ref={page}>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="logo"><span className="logo-mark" />{BRAND}</a>
          <nav aria-label="Hoofdmenu" className="nav">
            <a href="#werking">Hoe het werkt</a>
            <a href="#voordelen">Voordelen</a>
            <a href="#faq">Vragen</a>
          </nav>
          <a href="#contact" className="btn btn-dark btn-sm">Plan een demo</a>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section id="top" className="hero container">
          <div className="hero-text">
            <AnimatedContent trigger="load" distance={16} duration={1.2} blur={6}>
              <p className="eyebrow">Selfservice matreiniging voor studio's</p>
            </AnimatedContent>
            <h1 className="hero-title">
              <SplitText text="Een schone mat." tag="span" className="hero-line" textAlign="left" splitType="words" effect="blur" delay={140} duration={1.4} />
              <SplitText text="In 40 seconden." tag="span" className="hero-line hero-line-soft" textAlign="left" splitType="words" effect="blur" delay={140} duration={1.4} />
            </h1>
            <AnimatedContent trigger="load" delay={0.7} distance={20} duration={1.2} blur={6}>
              <p className="hero-sub">
                Je leden schuiven hun mat erin en nemen hem schoon, droog en opgerold weer mee. Zonder dat je team iets hoeft te doen.
              </p>
            </AnimatedContent>
            <AnimatedContent trigger="load" delay={0.9} distance={20} duration={1.2} className="hero-ctas">
              <a href={demoHref} className="btn btn-dark">Vraag een gratis demo aan</a>
              <a href="#werking" className="link-arrow">Hoe het werkt <span aria-hidden="true">→</span></a>
            </AnimatedContent>
            <AnimatedContent trigger="load" delay={1.1} distance={10} duration={1.2}>
              <ul className="hero-facts">
                <li>± 40 seconden</li>
                <li>Volledig droog</li>
                <li>Geen chemicaliën</li>
              </ul>
            </AnimatedContent>
          </div>
          <div className="hero-photo">
            <img
              src="/media/studio-photo.webp"
              width="1200"
              height="1603"
              alt="De matreiniger aan de balie van een lichte pilatesstudio met reformers op de achtergrond."
              fetchPriority="high"
            />
          </div>
        </section>

        {/* AFTER CLASS: problem + video */}
        <section className="after container">
          <AnimatedContent distance={40} duration={1.2} blur={6} className="after-text">
            <p className="eyebrow">Na de les</p>
            <h2>Geen sprayfles en doek meer.</h2>
            <p className="lead">
              Matten met de hand reinigen kost tijd, gebeurt niet altijd even grondig en laat ze vochtig achter.
              Met {BRAND} doen je leden het zelf, en zien ze de hygiëne die ze verdienen.
            </p>
          </AnimatedContent>
          <div className="after-media">
            <div data-parallax className="parallax-inner">
              <StudioVideo
                className="after-video"
                src="/media/studio.mp4"
                poster="/media/studio-poster.jpg"
                label="Een studiolid schuift haar mat in de machine en neemt hem daarna opgerold mee uit de bak."
              />
            </div>
          </div>
        </section>

        {/* HOW IT WORKS (pinned scroll animation) */}
        <HowItWorks steps={STEPS} />

        {/* FEATURES */}
        <section id="voordelen" className="features container">
          <AnimatedContent distance={40} duration={1.2} blur={6}>
            <p className="eyebrow">Voordelen</p>
            <h2 className="section-title">Rust voor je team.<br /><em>Vertrouwen voor je leden.</em></h2>
          </AnimatedContent>
          <AnimatedContent distance={40} duration={1.1} stagger={0.1} className="feature-grid">
            {FEATURES.map((f, i) => (
              <article key={f.title} className="feature">
                <span className="feature-n">{String(i + 1).padStart(2, '0')}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </AnimatedContent>
          <AnimatedContent distance={30} duration={1.1} className="specs">
            {SPECS.map(([k, v]) => (
              <div key={k} className="spec"><span>{k}</span><span>{v}</span></div>
            ))}
          </AnimatedContent>
          <p className="fine">Lanceringsfase: specificaties kunnen nog wijzigen.</p>
        </section>

        {/* FAQ */}
        <section id="faq" className="faq-section">
          <div className="container faq-container">
            <AnimatedContent distance={40} duration={1.2} blur={6}>
              <h2 className="section-title">Vragen</h2>
            </AnimatedContent>
            <AnimatedContent distance={30} duration={1.1}>
              <Faq items={FAQ} />
            </AnimatedContent>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="contact container">
          <AnimatedContent distance={40} duration={1.2} blur={6}>
            <h2>Ervaar het in<br /><em>je eigen studio.</em></h2>
            <p className="lead">We komen langs met een gratis demo en kijken samen waar de machine het mooist staat. Vrijblijvend.</p>
            <div className="contact-actions">
              <a href={demoHref} className="btn btn-dark">Vraag een gratis demo aan</a>
              <a href={`mailto:${CONTACT.email}`} className="link">{CONTACT.email}</a>
              <a href={`tel:${CONTACT.phoneHref}`} className="link">{CONTACT.phone}</a>
            </div>
          </AnimatedContent>
        </section>
      </main>

      <footer className="container site-footer">
        <p>© 2026 {BRAND} · {CONTACT.name} · {CONTACT.city}</p>
        <p>In lanceringsfase</p>
      </footer>
    </div>
  );
}
