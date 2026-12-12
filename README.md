# Mijn website

Gebouwd met **React + Vite**, **GSAP** (animaties), **Lenis** (smooth scroll) en **React Bits** (geanimeerde componenten).

## Lokaal draaien

```bash
npm install
npm run dev
```

Open daarna de link die verschijnt (meestal http://localhost:5173): dat is de productpagina.

## Structuur

- `src/App.jsx`: de vroegere volledige website (niet meer gebouwd)
- `src/index.css`: de stijl
- `src/components/SmoothScroll/`: Lenis + GSAP ScrollTrigger gekoppeld
- `src/components/SplitText/`, `src/components/AnimatedContent/`: React Bits-componenten

## Productpagina

De site is nu alleen de productpagina (op `/`).

- `index.html`: de HTML van de pagina
- `src/product/`: de pagina, het wachtlijstformulier en de stijl (thema Studio)
- De teksten staan in `src/content.js` onder `PRODUCT`, `WAITLIST_FORM` en `FOOTER_NOTE`
- De vroegere volledige website wordt niet meer gebouwd: zie `archief/website.html` en de branch `archief/website-v1`

Het wachtlijstformulier stuurt naar Formspree (`https://formspree.io/f/xdezeblj`); inschrijvingen staan op formspree.io onder Submissions. `VITE_WAITLIST_ENDPOINT` (zie `.env.example`) overschrijft die URL.
