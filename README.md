# Mijn website

Gebouwd met **React + Vite**, **GSAP** (animaties), **Lenis** (smooth scroll) en **React Bits** (geanimeerde componenten).

## Lokaal draaien

```bash
npm install
npm run dev
```

Open daarna de link die verschijnt (meestal http://localhost:5173).

## Structuur

- `src/App.jsx`: de pagina
- `src/index.css`: de stijl
- `src/components/SmoothScroll/`: Lenis + GSAP ScrollTrigger gekoppeld
- `src/components/SplitText/`, `src/components/AnimatedContent/`: React Bits-componenten

## Productpagina

Naast de volledige website staat een aparte productpagina op `/product/` (lokaal: http://localhost:5173/product/).

- `product/index.html`: de HTML van die pagina
- `src/product/`: de pagina, het wachtlijstformulier en de eigen stijl (thema Studio)
- De teksten staan in `src/content.js` onder `PRODUCT` en `WAITLIST_FORM`

Het wachtlijstformulier stuurt naar de URL in `VITE_WAITLIST_ENDPOINT` (zie `.env.example`). Zolang die leeg is, opent het formulier een ingevulde e-mail.
