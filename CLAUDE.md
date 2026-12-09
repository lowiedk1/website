# Project notes

- Stack: React 19 + Vite (JavaScript, plain CSS, no Tailwind), GSAP + @gsap/react, Lenis.
- The user writes in Dutch; site copy is Dutch.
- Lenis is set up once in `src/components/SmoothScroll/SmoothScroll.jsx` (root mode, driven by `gsap.ticker`, synced to ScrollTrigger via `useLenis`). Don't create a second Lenis instance.
- In components use `useGSAP` from `@gsap/react` (not raw `useEffect`) so animations clean up.
- React Bits components: fetch the JS-CSS variant from `https://reactbits.dev/r/<Name>-JS-CSS.json` and write each `files[].content` to `src/components/<path>`; install any listed `dependencies` with npm.
- Check changes with `npm run build` and `npx oxlint`.

# Content rules (from the product briefing)

- The site sells a self-service UV-C yoga mat cleaning machine to studio owners (Flanders first). Goal: get them to request a free, no-obligation demo.
- All copy in Dutch (Flemish), addressing the owner as "je". Tone: calm, clear, confident, premium; never pushy or overly technical.
- All copy lives in `src/content.js`. Brand name is the placeholder `[MERKNAAM]` (the `BRAND` constant) until the user chooses one.
- Launch phase: never invent reviews, testimonials, customer logos, statistics, awards or certifications.
- No medical or lab claims (e.g. "kills 99.9% of bacteria"). Call UV-C a hygienic treatment, no percentages.
- Use placeholders like `[PRODUCTFOTO]` and `[VIDEO]` where real content is missing.
- Do NOT mention the business model or pricing (free placement, €5/€2/€3, buy/rent) until the user says so. Contactless payment by members at the machine is fine.
- Design: calm "zen pilates" look. Warm linen/oak/sage palette (CSS vars in `src/index.css`), Instrument Serif headings with italic oak accents, Inter 300 body, lots of whitespace, slow soft animations. Keep the site short.
- Media in `public/media/`: `studio-photo.webp` (hero), `studio.mp4` + poster (insert + pick-up clips). The user's cutaway video has English text and bacteria icons that break the claim rules, so it is not used.
- Facts to stick to: ~40 s per mat; 2 brush rollers + 4 UV-C lamps; dry process; ca. 85 × 61 × 115 cm; PVC/TPE/rubber mats up to 70 cm wide, 8 mm thick; 230 V; wifi or 4G; €5 per cleaning, €2 to the studio monthly, €3 to us; free placement, we deliver/install/maintain; buy or rent on request.

# Installed design skills (.claude/skills)

Third-party skills the user asked for, copied unchanged with their licences: `ui-ux-pro-max` (+ `banner-design`, `brand`, `design`, `design-system`, `slides`, `ui-styling`) from nextlevelbuilder/ui-ux-pro-max-skill (MIT), `hallmark` from nutlope/hallmark (MIT), `unslop` from heydamir/unslop (CC BY 4.0), `astryx` from meta/astryx (MIT).
- This site keeps its own stack (React + plain CSS). Don't switch to Astryx, shadcn or Tailwind unless the user asks.
- Hallmark and Unslop restyle a whole page: run them on this site only when the user asks for them by name. The content rules above still win over their defaults.
- The `astryx` skill needs its CLI: `npm i -g @astryxdesign/cli` (not installed by default in cloud sessions).
