import { useRef } from 'react';
import AnimatedContent from './components/AnimatedContent/AnimatedContent.jsx';
import Faq from './components/Faq/Faq.jsx';
import HowItWorks from './components/Machine/HowItWorks.jsx';
import StudioVideo from './components/StudioVideo/StudioVideo.jsx';
import Light from './components/Light/Light.jsx';
import StickyBar from './components/StickyBar/StickyBar.jsx';
import { BRAND, CONTACT, STEPS, WHY, FAQ, WAITLIST } from './content.js';

const waitlistHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`${WAITLIST.subject} ${BRAND}`)}`;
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

  return (
    <>
      <header className="nav">
        <div className="nav-pill">
          <a href="#top" className="wordmark">{BRAND}</a>
          <nav aria-label="Hoofdmenu" className="nav-links">
            <a href="#werking">Hoe het werkt</a>
            <a href="#vragen">Vragen</a>
            <a href="#contact" className="btn btn--small">Plan een demo</a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* HERO · Poster: the studio photo edge to edge, the head low and left */}
        <section className="hero" ref={heroStage} aria-labelledby="hero-title">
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
          <div className="container hero-plate">
            <h1 id="hero-title">Een schone mat in 40 seconden.</h1>
            <div className="card hero-card">
              <p className="lead">Je leden reinigen hun mat zelf: droog, zonder chemicaliën.</p>
              <div className="actions">
                <a href={demoHref} className="btn">Plan een gratis demo</a>
                <a href="#werking" className="btn btn--clear">Zo werkt het</a>
              </div>
            </div>
          </div>
        </section>

        {/* PINNED · the machine in the middle, the steps sliding past */}
        <HowItWorks steps={STEPS} />

        {/* WHY · what lives on a mat, and why a spray is not enough */}
        <section className="why" aria-labelledby="why-title">
          <div className="container">
            <div className="why-head">
              <h2 id="why-title">{WHY.title}</h2>
              <p className="lead">{WHY.text}</p>
            </div>
            <Reveal className="facts" stagger={0.08}>
              {WHY.facts.map((f) => (
                <div key={f.title} className="fact">
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                  {f.source && (
                    <p className="fact-source">
                      <a href={f.source.href} target="_blank" rel="noopener noreferrer">{f.source.label}</a>
                    </p>
                  )}
                </div>
              ))}
            </Reveal>
            <h3 className="compare-title">Spray en doek naast {BRAND}</h3>
            <Reveal>
              <table className="compare">
                <caption className="visually-hidden">Spray en doek naast {BRAND}</caption>
                <thead>
                  <tr>
                    <td />
                    <th scope="col">{WHY.spray}</th>
                    <th scope="col" className="is-ours">{BRAND}</th>
                  </tr>
                </thead>
                <tbody>
                  {WHY.rows.map(([label, spray, ours]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      <td data-label={WHY.spray}>{spray}</td>
                      <td data-label={BRAND} className="is-ours">{ours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
          </div>
        </section>

        {/* SHOWCASE · the video edge to edge */}
        <section className="showcase" aria-labelledby="showcase-title">
          <div className="container showcase-plate">
            <h2 id="showcase-title">Hoe ziet het eruit in je studio?</h2>
            <p className="lead">Inschuiven na de les, opgerold weer meenemen.</p>
          </div>
          <StudioVideo
            className="showcase-video"
            src="/media/studio.mp4"
            poster="/media/studio-poster.jpg"
            label="Een studiolid schuift haar mat in de machine en neemt hem daarna opgerold mee uit de bak."
          />
        </section>

        {/* CONVERSATIONAL FAQ · one centred column */}
        <section id="vragen" className="questions" aria-labelledby="faq-title">
          <div className="container questions-col">
            <h2 id="faq-title">Nog vragen?</h2>
            <Faq items={FAQ} />
          </div>
        </section>

        {/* CLOSE · the waiting list over one last photograph */}
        <section id="contact" className="close" aria-labelledby="close-title">
          <figure className="close-photo">
            <img src="/media/studio-empty.webp" width="1280" height="720" loading="lazy" alt="De machine in een lege, zonnige yogastudio, de opvangbak leeg." />
          </figure>
          <div className="container close-plate">
            <div className="card close-card">
              <h2 id="close-title">{WAITLIST.title}</h2>
              <p className="lead">{WAITLIST.text}</p>
              <div className="actions">
                <a href={waitlistHref} className="btn">{WAITLIST.action}</a>
              </div>
              <ul className="contact-list">
                <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
                <li><a href={`tel:${CONTACT.phoneHref}`}>{CONTACT.phone}</a></li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER · mast: the wordmark large over the links */}
      <footer className="footer">
        <div className="container">
          <p className="footer-mast" aria-hidden="true">{BRAND}</p>
          <div className="footer-row">
            <ul className="footer-links">
              <li><a href="#werking">Hoe het werkt</a></li>
              <li><a href="#vragen">Vragen</a></li>
              <li><a href="#contact">Demo</a></li>
            </ul>
            <p className="footer-note">
              {BRAND} is een selfservice-matreiniger voor yoga- en pilatesstudio&apos;s, ontwikkeld door {CONTACT.name} in {CONTACT.city}.
              We zitten in de lanceringsfase. © 2026 {BRAND}.
            </p>
          </div>
        </div>
      </footer>

      <StickyBar href={demoHref} after=".hero" before="#contact" action="Plan een demo">
        Gratis demo in je eigen studio
      </StickyBar>
    </>
  );
}
