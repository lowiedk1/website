import SplitText from './components/SplitText/SplitText.jsx';
import AnimatedContent from './components/AnimatedContent/AnimatedContent.jsx';
import CountUp from './components/CountUp/CountUp.jsx';
import Faq from './components/Faq/Faq.jsx';
import HowItWorks from './components/Machine/HowItWorks.jsx';
import { BRAND, CONTACT, STEPS, FEATURES, BENEFITS, SPECS, FAQ } from './content.js';

const demoHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Gratis demo ${BRAND}`)}`;

function Logo() {
  return (
    <a href="#top" className="logo">
      <span className="logo-mark"><span /></span>
      {BRAND}
    </a>
  );
}

function HeroVisual() {
  return (
    <div className="hero-visual">
      <div className="hv-card">
        <span className="placeholder-tag">[PRODUCTFOTO]</span>
        <div className="hv-machine">
          <div className="hv-mat" />
          <div className="hv-body">
            <div className="hv-slot" />
            <div className="hv-row">
              <div className="hv-uv" />
              <div className="hv-ui">
                <div className="hv-screen"><span /></div>
                <div className="hv-terminal" />
              </div>
            </div>
            <div className="hv-tray"><div className="hv-roll" /></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Logo />
          <nav aria-label="Hoofdmenu" className="nav">
            <a href="#werking">Hoe het werkt</a>
            <a href="#studios">Voor studio's</a>
            <a href="#specs">Specificaties</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a href="#contact" className="btn btn-dark btn-sm">Plan een demo</a>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section id="top" className="hero container">
          <div className="hero-text">
            <AnimatedContent trigger="load" distance={20} duration={0.6}>
              <span className="pill">Selfservice matreiniging voor studio's</span>
            </AnimatedContent>
            <h1 className="hero-title">
              <SplitText text="Een schone mat." tag="span" className="hero-line" textAlign="left" delay={35} duration={0.9} />
              <SplitText text="In 40 seconden." tag="span" className="hero-line hero-line-accent" textAlign="left" delay={35} duration={0.9} />
            </h1>
            <AnimatedContent trigger="load" delay={0.6} distance={30}>
              <p className="hero-sub">
                Je leden betalen contactloos, schuiven hun mat erin en nemen hem schoon, droog en netjes opgerold weer mee.
                Zonder dat je team iets hoeft te doen.
              </p>
            </AnimatedContent>
            <AnimatedContent trigger="load" delay={0.8} distance={30} className="hero-ctas">
              <a href={demoHref} className="btn btn-accent">Vraag een gratis demo aan</a>
              <a href="#werking" className="btn btn-ghost">Bekijk hoe het werkt</a>
            </AnimatedContent>
          </div>
          <AnimatedContent trigger="load" delay={0.3} distance={60} scale={0.96} className="hero-visual-wrap">
            <HeroVisual />
          </AnimatedContent>
        </section>

        {/* KEY NUMBERS */}
        <section className="stats" aria-label="Kerncijfers">
          <div className="container stats-grid">
            <div><p className="stat"><span className="tilde">±</span> <CountUp to={40} suffix=" s" /></p><p>per mat, van inschuiven tot opgerold</p></div>
            <div><p className="stat"><CountUp to={2} /> kanten</p><p>tegelijk gereinigd</p></div>
            <div><p className="stat">0 water</p><p>droog proces, geen chemicaliën, niets bij te vullen</p></div>
            <div><p className="stat">Contactloos</p><p>bankkaart, Apple Pay of Google Pay</p></div>
          </div>
        </section>

        {/* PROBLEM */}
        <section className="problem container">
          <AnimatedContent distance={50} className="problem-inner">
            <p className="eyebrow">Het probleem</p>
            <h2>Een sprayfles en een doek. Of helemaal niets.</h2>
            <p className="lead">
              In de meeste studio's worden matten met de hand gereinigd, of niet. Dat kost je team tijd, gebeurt niet altijd
              even grondig en laat matten vochtig achter. Je leden vragen zich af hoe schoon een gedeelde mat, of zelfs hun
              eigen mat, echt is. Hygiëne vinden ze belangrijk, maar ze zien er zelden iets van.
            </p>
          </AnimatedContent>
        </section>

        {/* HOW IT WORKS (pinned scroll animation) */}
        <HowItWorks steps={STEPS} />

        <section className="container video-section">
          <AnimatedContent distance={50}>
            <div className="video-placeholder">
              <span className="play" aria-hidden="true" />
              <span className="placeholder-tag">[VIDEO]</span>
              <p>Zo werkt het in een echte studio</p>
            </div>
          </AnimatedContent>
        </section>

        {/* FEATURES */}
        <section className="features container">
          <AnimatedContent distance={40}>
            <p className="eyebrow">Wat de machine doet</p>
            <h2 className="section-title">Alles in één beurt.</h2>
          </AnimatedContent>
          <AnimatedContent distance={60} stagger={0.08} className="feature-grid">
            {FEATURES.map((f) => (
              <article key={f.title} className="feature">
                <span className="feature-dot" aria-hidden="true" />
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </AnimatedContent>
        </section>

        {/* FOR STUDIOS */}
        <section id="studios" className="studios">
          <div className="container studios-grid">
            <AnimatedContent distance={50} className="studios-intro">
              <p className="eyebrow">Voor studio's</p>
              <h2>Gratis voor je studio. Elke beurt levert je iets op.</h2>
              <p className="lead">
                De machine blijft van ons. Wij leveren, installeren, onderhouden en ondersteunen haar. Jij hoeft enkel wat
                vloerruimte en een stopcontact te voorzien.
              </p>
              <p className="small">Liever kopen of huren? Vraag een offerte op maat.</p>
            </AnimatedContent>
            <AnimatedContent distance={60} stagger={0.12} className="money">
              <div className="money-row">
                <p className="money-num">€0</p>
                <div><h3>Geen aankoop, geen installatiekost</h3><p>Levering, installatie en onderhoud zijn voor onze rekening.</p></div>
              </div>
              <div className="money-row">
                <p className="money-num">€<CountUp to={5} /></p>
                <div><h3>Per reiniging voor je leden</h3><p>Je leden betalen zelf, contactloos aan de machine.</p></div>
              </div>
              <div className="money-row money-row-accent">
                <p className="money-num">€<CountUp to={2} /></p>
                <div><h3>Per reiniging voor jouw studio</h3><p>Van elke beurt gaat €2 naar jou, elke maand uitbetaald. Wij houden €3.</p></div>
              </div>
            </AnimatedContent>
          </div>
          <div className="container">
            <AnimatedContent distance={60} stagger={0.1} className="benefit-grid">
              {BENEFITS.map((b) => (
                <article key={b.title} className="benefit">
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                </article>
              ))}
            </AnimatedContent>
          </div>
        </section>

        {/* SPECS */}
        <section id="specs" className="specs container">
          <AnimatedContent distance={40} className="specs-intro">
            <p className="eyebrow">Specificaties</p>
            <h2>Compact genoeg voor elke inkomhal.</h2>
            <p className="lead">We zitten in de lanceringsfase. Specificaties kunnen nog wijzigen.</p>
          </AnimatedContent>
          <AnimatedContent distance={40} stagger={0.06} className="spec-list">
            {SPECS.map(([k, v]) => (
              <div key={k} className="spec-row"><span>{k}</span><span>{v}</span></div>
            ))}
          </AnimatedContent>
        </section>

        {/* FAQ */}
        <section id="faq" className="faq-section">
          <div className="container faq-container">
            <AnimatedContent distance={40}>
              <h2 className="section-title">Veelgestelde vragen</h2>
            </AnimatedContent>
            <AnimatedContent distance={40}>
              <Faq items={FAQ} />
            </AnimatedContent>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="container contact-section">
          <AnimatedContent distance={60} scale={0.97}>
            <div className="contact-card">
              <div className="contact-text">
                <h2>Zie het in jouw studio.</h2>
                <p>
                  We komen langs met een gratis demo en bekijken samen waar de machine het best staat. Vrijblijvend.
                </p>
              </div>
              <div className="contact-actions">
                <a href={demoHref} className="btn btn-light">Vraag een gratis demo aan</a>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                <a href={`tel:${CONTACT.phoneHref}`}>{CONTACT.phone}</a>
                <p>{CONTACT.name} · {CONTACT.city}</p>
              </div>
            </div>
          </AnimatedContent>
        </section>
      </main>

      <footer className="container site-footer">
        <p>© 2026 {BRAND} · {CONTACT.name} · {CONTACT.city}</p>
        <p>In lanceringsfase. Specificaties onder voorbehoud.</p>
      </footer>
    </>
  );
}
