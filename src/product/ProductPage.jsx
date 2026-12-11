import Faq from '../components/Faq/Faq.jsx';
import MachineSvg from '../components/Machine/MachineSvg.jsx';
import StudioVideo from '../components/StudioVideo/StudioVideo.jsx';
import { BRAND, LOGO, CONTACT, STEPS, FAQ, PRODUCT as P, WAITLIST_FORM } from '../content.js';
import WaitlistForm from './WaitlistForm.jsx';

// The front view with its real outer dimensions drawn as orange redlines.
// The guide positions are the machine's edges in product-front.webp (1152 x 1440, upscaled 2x from the video frame).
function FrontView() {
  return (
    <figure className="front">
      <div className="front-sheet crop crop--sheet">
        <img
          className="front-photo"
          src="/media/product-front.webp"
          width="1152"
          height="1440"
          alt={P.front.alt}
          fetchPriority="high"
        />
        <div className="guides" aria-hidden="true">
          <span className="ext ext--v ext--l" />
          <span className="ext ext--v ext--r" />
          <span className="dim dim--w"><span className="readout">{P.front.width}</span></span>
          <span className="ext ext--h ext--t" />
          <span className="ext ext--h ext--b" />
          <span className="dim dim--h"><span className="readout">{P.front.height}</span></span>
        </div>
      </div>
      <figcaption className="caption">
        <span className="visually-hidden">Buitenmaten: breedte {P.front.width}, hoogte {P.front.height}. </span>
        {P.front.caption}
      </figcaption>
    </figure>
  );
}

export default function ProductPage() {
  return (
    <>
      <a className="skip" href="#wachtlijst">Naar de wachtlijst</a>
      <header className="slab proof">
        <div className="container slab-row">
          <a href="#top" className="wordmark">{LOGO}</a>
          <nav aria-label="Productpagina" className="slab-links">
            <a href="#gebruik">Gebruik</a>
            <a href="#binnenin">Binnenin</a>
            <a href="#afmetingen">Afmetingen</a>
            <a href="#vragen">Vragen</a>
          </nav>
          <a href="#wachtlijst" className="btn btn--small">Wachtlijst</a>
        </div>
      </header>

      <main id="top">
        {/* HERO · Counter: the head and the waiting list beside the measured machine */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero-grid">
            <div className="hero-text">
              <h1 id="hero-title">{P.title}</h1>
              <p className="lead">{P.lead}</p>
              <div className="sheet crop hero-form">
                <h2 className="visually-hidden">{WAITLIST_FORM.title}</h2>
                <WaitlistForm source="productpagina, bovenaan" />
              </div>
            </div>
            <FrontView />
          </div>
        </section>

        {/* IN USE · the lead row, the video takes the larger share */}
        <section id="gebruik" className="row row--lead" aria-labelledby="use-title">
          <div className="container row-grid">
            <div className="row-text">
              <h2 id="use-title">{P.use.title}</h2>
              <p>{P.use.text}</p>
              <ol className="steps">
                {STEPS.map((s) => (
                  <li key={s.title}><span className="step-title">{s.title}</span></li>
                ))}
              </ol>
            </div>
            <div className="row-proof crop crop--sheet">
              <StudioVideo
                className="use-video"
                src="/media/studio.mp4"
                poster="/media/product-poster.webp"
                label="Een studiolid schuift haar mat in de machine en neemt hem daarna opgerold mee uit de bak."
              />
            </div>
          </div>
        </section>

        {/* INSIDE · the cutaway, drawn on a sheet */}
        <section id="binnenin" className="row" aria-labelledby="inside-title">
          <div className="container row-grid">
            <div className="row-text">
              <h2 id="inside-title">{P.inside.title}</h2>
              <p>{P.inside.text}</p>
            </div>
            <div className="row-proof sheet crop crop--sheet drawing">
              <MachineSvg />
            </div>
          </div>
        </section>

        {/* FIT · the specification beside the machine in a real studio */}
        <section id="afmetingen" className="row" aria-labelledby="fit-title">
          <div className="container row-grid">
            <div className="row-text">
              <h2 id="fit-title">{P.fit.title}</h2>
              <p>{P.fit.text}</p>
              <dl className="specs set">
                {P.specs.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd className="num">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <figure className="row-proof fit-photo crop crop--sheet">
              <img src="/media/product-studio.webp" width="1200" height="1603" loading="lazy" alt={P.fit.alt} />
            </figure>
          </div>
        </section>

        {/* QUESTIONS · as rows under an ink rule */}
        <section id="vragen" className="row" aria-labelledby="faq-title">
          <div className="container row-grid">
            <div className="row-text">
              <h2 id="faq-title">{P.questions}</h2>
              <p>
                Iets anders? Mail <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> of bel{' '}
                <a href={`tel:${CONTACT.phoneHref}`}>{CONTACT.phone}</a>.
              </p>
            </div>
            <div className="row-proof set">
              <Faq items={FAQ} />
            </div>
          </div>
        </section>

        {/* CLOSE · the waiting list again, with every field */}
        <section id="wachtlijst" className="row row--close" aria-labelledby="close-title">
          <div className="container row-grid">
            <div className="row-text">
              <h2 id="close-title">{P.close.title}</h2>
              <p>{P.close.text}</p>
            </div>
            <div className="row-proof sheet crop crop--sheet">
              <WaitlistForm full source="productpagina, onderaan" />
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER · index columns on the proof ground */}
      <footer className="footer proof">
        <div className="container footer-grid">
          <div className="footer-brand">
            <p className="wordmark">{LOGO}</p>
            <p className="footer-note">
              {BRAND} is een selfservice-matreiniger voor yoga- en pilatesstudio&apos;s, ontwikkeld in Gent. We zitten in de lanceringsfase.
            </p>
          </div>
          <div>
            <h2 className="footer-head">Deze pagina</h2>
            <ul className="footer-list">
              <li><a href="#gebruik">Gebruik</a></li>
              <li><a href="#binnenin">Binnenin</a></li>
              <li><a href="#afmetingen">Afmetingen</a></li>
              <li><a href="#vragen">Vragen</a></li>
            </ul>
          </div>
          <div>
            <h2 className="footer-head">Contact</h2>
            <ul className="footer-list">
              <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li><a href={`tel:${CONTACT.phoneHref}`}>{CONTACT.phone}</a></li>
              <li>{CONTACT.city}</li>
            </ul>
          </div>
          <div>
            <h2 className="footer-head">Meer</h2>
            <ul className="footer-list">
              <li><a href="/">De volledige website</a></li>
              <li>© 2026 {BRAND}</li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}
