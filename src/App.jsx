import { useRef } from 'react';
import AnimatedContent from './components/AnimatedContent/AnimatedContent.jsx';
import Faq from './components/Faq/Faq.jsx';
import HowItWorks from './components/Machine/HowItWorks.jsx';
import StudioVideo from './components/StudioVideo/StudioVideo.jsx';
import Light from './components/Light/Light.jsx';
import StickyBar from './components/StickyBar/StickyBar.jsx';
import { BRAND, CONTACT, STEPS, REASONS, SPECS, FAQ } from './content.js';

const demoHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Gratis demo ${BRAND}`)}`;

// The page's one reveal: a short rise as a section's body enters.
function Reveal({ children, className, stagger = 0 }) {
  return (
    <AnimatedContent distance={24} duration={0.9} ease="power3.out" stagger={stagger} className={className}>
      {children}
    </AnimatedContent>
  );
}

export default function App() {
  const heroStage = useRef(null);
  const sunStage = useRef(null);

  return (
    <>
      <header className="nav">
        <div className="container nav-inner">
          <a href="#top" className="wordmark">{BRAND}</a>
          <nav aria-label="Hoofdmenu" className="nav-links">
            <a href="#werking">Hoe het werkt</a>
            <a href="#vragen">Vragen</a>
            <a href="#contact" className="btn btn--small">Plan een demo</a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* HERO · Settled: the head on plain paper, the studio photo in the window light */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero-grid">
            <div className="hero-text">
              <h1 id="hero-title">Een schone mat in 40 seconden.</h1>
              <p className="lead">Je leden reinigen hun mat zelf: droog, zonder chemicaliën.</p>
              <div className="actions">
                <a href={demoHref} className="btn">Plan een gratis demo</a>
                <a href="#werking" className="btn btn--clear">Zo werkt het</a>
              </div>
            </div>
            <div className="hero-stage" ref={heroStage}>
              <Light reference={heroStage} mode="ground" className="light--hero" />
              <figure className="hero-photo">
                <img
                  src="/media/studio-photo.webp"
                  width="1200"
                  height="1603"
                  alt="De matreiniger naast de balie van een lichte pilatesstudio, met reformers bij het raam."
                  fetchPriority="high"
                />
                <Light reference={heroStage} mode="over" />
              </figure>
            </div>
          </div>
        </section>

        {/* PINNED · the machine, step by step */}
        <HowItWorks steps={STEPS} />

        {/* SHOWCASE · the machine in a studio */}
        <section className="showcase" aria-labelledby="showcase-title">
          <div className="container">
            <div className="head-split">
              <h2 id="showcase-title">Hoe ziet het eruit in je studio?</h2>
              <p className="lead">Inschuiven na de les, opgerold weer meenemen.</p>
            </div>
            <Reveal>
              <StudioVideo
                className="showcase-video"
                src="/media/studio.mp4"
                poster="/media/studio-poster.jpg"
                label="Een studiolid schuift haar mat in de machine en neemt hem daarna opgerold mee uit de bak."
              />
            </Reveal>
          </div>
        </section>

        {/* ROWS · why */}
        <section className="reasons" aria-labelledby="reasons-title">
          <div className="container rows-grid">
            <h2 id="reasons-title">Waarom geen sprayfles meer?</h2>
            <Reveal className="rows" stagger={0.08}>
              {REASONS.map((r) => (
                <div key={r.title} className="row">
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* A FIGURE IN SUN + TABLE · does it fit */}
        <section className="fit" aria-labelledby="fit-title">
          <div className="container fit-grid">
            <div className="sun" ref={sunStage}>
              <Light reference={sunStage} mode="ground" className="light--sun" />
              <p className="figure"><span className="num">40</span><span className="unit">s</span></p>
              <p className="figure-note">per mat, van inschuiven tot opgerold</p>
            </div>
            <div className="fit-body">
              <h2 id="fit-title">Past het in mijn studio?</h2>
              <table className="specs">
                <caption className="visually-hidden">Specificaties</caption>
                <tbody>
                  {SPECS.map(([k, v]) => (
                    <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>
                  ))}
                </tbody>
              </table>
              <p className="fine">We zitten in de lanceringsfase. Specificaties kunnen nog wijzigen.</p>
            </div>
          </div>
        </section>

        {/* CONVERSATIONAL FAQ */}
        <section id="vragen" className="questions" aria-labelledby="faq-title">
          <div className="container rows-grid">
            <h2 id="faq-title">Nog vragen?</h2>
            <Faq items={FAQ} />
          </div>
        </section>

        {/* CLOSE · the booking beside one last photograph */}
        <section id="contact" className="close" aria-labelledby="close-title">
          <div className="container close-grid">
            <figure className="close-photo">
              <img src="/media/studio-empty.webp" width="1280" height="720" loading="lazy" alt="De machine in een lege, zonnige yogastudio, de opvangbak leeg." />
            </figure>
            <div className="close-text">
              <h2 id="close-title">Zie het in je eigen studio.</h2>
              <p className="lead">We komen langs met een gratis demo. Vrijblijvend.</p>
              <div className="actions">
                <a href={demoHref} className="btn">Plan een gratis demo</a>
              </div>
              <ul className="contact-list">
                <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
                <li><a href={`tel:${CONTACT.phoneHref}`}>{CONTACT.phone}</a></li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER · colophon block */}
      <footer className="footer">
        <div className="container">
          <p>
            {BRAND} is een selfservice-matreiniger voor yoga- en pilatesstudio&apos;s, ontwikkeld door {CONTACT.name} in {CONTACT.city}.
            We zitten in de lanceringsfase en plaatsen de eerste machines. © 2026 {BRAND}.
          </p>
        </div>
      </footer>

      <StickyBar href={demoHref} after=".hero" before="#contact" action="Plan een demo">
        Gratis demo in je eigen studio
      </StickyBar>
    </>
  );
}
