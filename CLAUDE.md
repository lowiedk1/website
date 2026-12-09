# Project notes

- Stack: React 19 + Vite (JavaScript, plain CSS, no Tailwind), GSAP + @gsap/react, Lenis.
- The user writes in Dutch; site copy is Dutch.
- Lenis is set up once in `src/components/SmoothScroll/SmoothScroll.jsx` (root mode, driven by `gsap.ticker`, synced to ScrollTrigger via `useLenis`). Don't create a second Lenis instance.
- In components use `useGSAP` from `@gsap/react` (not raw `useEffect`) so animations clean up.
- React Bits components: fetch the JS-CSS variant from `https://reactbits.dev/r/<Name>-JS-CSS.json` and write each `files[].content` to `src/components/<path>`; install any listed `dependencies` with npm.
- Check changes with `npm run build` and `npx oxlint`.
