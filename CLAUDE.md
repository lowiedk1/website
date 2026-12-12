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
- All copy lives in `src/content.js`. Brand name: StudioMat (the `BRAND` constant; the logo form "StudioMat." with a full stop is `LOGO`, used in the nav wordmark and footer mast; chosen by the user, Dec 2026, replacing Lumat). Trademark and domain not yet checked.
- Launch phase: never invent reviews, testimonials, customer logos, statistics, awards or certifications.
- No percentages or lab results about this machine (e.g. "kills 99.9% of bacteria") until there is a test report. The user allowed general, sourced facts: bacteria and moulds can build up on mats, a small lab test found a "natural" mat spray no better than water (SFU Undergraduate Research Journal; source kept in a comment in content.js, the user asked to drop the visible link), and UV-C light makes bacteria and viruses harmless in general (used in hospitals). Cite a source for any study.
- Use placeholders like `[PRODUCTFOTO]` and `[VIDEO]` where real content is missing.
- Do NOT mention the business model or pricing (free placement, €5/€2/€3, buy/rent) until the user says so. Contactless payment by members at the machine is fine.
- Design (Hallmark redesign, Dec 2026): theme Refract, dials glass/noon. Tokens in `src/tokens.css`, resets in `src/base.css`, page styles in `src/index.css` (starts with the Hallmark stamp; keep it first). Funnel Display headings (one weight, no italic accent words) and Funnel Sans body. Every colour and font through a token. Signature: the canvas window light (`src/components/Light/Light.jsx`) across the studio photo. One reveal only (AnimatedContent). No eyebrows or tracked caps labels, controls 44-52px, :focus-visible and :active on every control. Layout (user's choice, "full-bleed cinema"): full-screen studio photo hero with the head low-left, floating pill nav, pinned machine section on wide screens (count | machine | step, progress rail), a "why" section (`WHY` in content.js: "Je leden wassen hun kleding na elke les. Hun mat bijna nooit.", three facts, then a dark comparison card (struck-through spray answer, brand answer) over `studio-member.webp`, the user's photo of a member at the machine), edge-to-edge video, centred FAQ, full-bleed closing photo with a waiting-list card (`WAITLIST`), mast footer. No white veils over photos: small text sits on crisp cards. The spec section and the five-reasons strip were removed at the user's request. Keep the site short. Check with `node .claude/skills/hallmark/scripts/sloplint.mjs src/index.css --genre atmospheric --render --url http://localhost:5173/` (needs puppeteer-core and a no-sandbox Chrome wrapper in CHROME_PATH).
- Media in `public/media/`: `studio-photo.webp` (hero), `studio.mp4` + poster (insert + pick-up clips), `studio-empty.webp` (last frame: empty studio with the machine, used in the closing section). The user's cutaway video has English text and bacteria icons that break the claim rules, so it is not used.
- Facts to stick to: ~40 s per mat; 2 brush rollers + 4 UV-C lamps; dry process; ca. 85 × 61 × 115 cm; PVC/TPE/rubber mats up to 70 cm wide, 8 mm thick; 230 V; wifi or 4G; €5 per cleaning, €2 to the studio monthly, €3 to us; free placement, we deliver/install/maintain; buy or rent on request.

# Installed design skills (.claude/skills)

Third-party skills the user asked for, copied unchanged with their licences: `ui-ux-pro-max` (+ `banner-design`, `brand`, `design`, `design-system`, `slides`, `ui-styling`) from nextlevelbuilder/ui-ux-pro-max-skill (MIT), `hallmark` from nutlope/hallmark (MIT), `unslop` from heydamir/unslop (CC BY 4.0), `astryx` from meta/astryx (MIT).
- This site keeps its own stack (React + plain CSS). Don't switch to Astryx, shadcn or Tailwind unless the user asks.
- Hallmark and Unslop restyle a whole page: run them on this site only when the user asks for them by name. The content rules above still win over their defaults.
- The `astryx` skill needs its CLI: `npm i -g @astryxdesign/cli` (not installed by default in cloud sessions).

# Product page: the live site (Dec 2026)

- The user decided to go live with the product page only (12 Dec 2026). It is the site root: `index.html` -> `src/product/main.jsx`. The earlier full website is no longer built or deployed: its HTML is in `archief/website.html` and its code (`src/App.jsx`, `src/main.jsx`, `src/index.css`) stays in the repo; it is also kept on the branch `archief/website-v1`. `vercel.json` redirects the old `/product/` address to `/`.
- The product page must not link to the old website.
- Hallmark build, theme Studio (cool proof paper with a dot grid, Hedvig Letters Serif over Geist, one orange for the action and the construction lines). Own `tokens.css`/`base.css` in `src/product/`; don't mix them with the main site's.
- Photos are sharpened copies (EDSR x4 upscale, denoise, unsharp mask): `product-hero.webp` (1152 × 1440, a 4:5 crop of the user's photo of the machine with a turquoise mat in a pilates studio; the user prefers it to the old front view), `product-studio-wide.webp` (2880 × 2311, the lower band of studio-photo.webp, full width with no text), `product-poster.webp`.
- Signature: the hero photo with the machine's real width (ca. 85 cm) as an orange redline. The guide positions (`--m-l/r/t` in product.css) are the machine's edges in that exact file: re-measure them if the photo changes. The machine's foot is out of frame, so height and depth are in the caption.
- Contact e-mail (`CONTACT.email`): studiomat.official@gmail.com (the team address, Dec 2026).
- Waiting-list form (`src/product/WaitlistForm.jsx`, studio name + e-mail required, gsm number optional; the top form shows `PRODUCT.close.text` under the button, the bottom one `WAITLIST_FORM.note`) posts FormData to the user's Formspree form `https://formspree.io/f/xdezeblj` (sign-ups are in the Formspree dashboard; `VITE_WAITLIST_ENDPOINT` overrides it).
- The "Binnenin" section reuses `HowItWorks` (props `id`, `title`, `lead`, `steps`) with `PRODUCT.steps`; step 4 carries the UV-C lamp facts. Its Studio styling is in product.css.
- Footer: the mast (big wordmark, links, `FOOTER_NOTE` with the three founders), as on the old site.
- Check with `node .claude/skills/hallmark/scripts/sloplint.mjs src/product/product.css --genre editorial --render --url http://localhost:5173/`.
