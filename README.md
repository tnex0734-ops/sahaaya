# Sahaaya Emergency Support Prototype (PS-1)

Sahaaya is a mobile-first emergency response demo application complementing India 112. It provides guided bystander first aid, an in-app 112 status notification capsule, and transparent fallback flows when internet or cellular service is unavailable.

> Prototype boundary: All 112 dialing, location sharing, responder assignment, SMS simulation, and wearable triggers are in-app `DEMO` simulations. Never treat simulated events as real dispatch. All first-aid instructions, Hindi/Telugu copy, and 3D miniature illustrations require formal review by an India-based clinician or certified first-aid trainer before public deployment.

## Key Capabilities

- In-app status notification (`EmergencyStatusCapsule`): fixed 48px non-expanding capsule displaying `Calling 112`, `Connected · Demo`, `Location shared · Demo`, `Help assigned · Demo`, and `Help on the way · Demo`, plus honest cellular/offline states.
- Guided bystander flows: structured, progressive steps for **Chest pain / Possible heart attack** (separating responsive care from adult-only cardiac arrest CPR and AED support), **Road accident / Injury** (scene safety, direct pressure, bandage dressing, stacked pads, tourniquet limits, embedded-object rule, spinal caution), and **Not sure** non-diagnostic safety triage.
- Transparent offline recovery (`NetworkFallbackPanel`): separates internet-off with cellular voice/SMS demo fallback from zero-signal local saving (`NOT SENT`) with an in-app **"Please call 112 now."** bystander placard and wearable/IoT channel checks.
- Accessibility and localization: EN / HI / TE switcher, Web Speech voice readout toggle, bundled `Public Sans` WOFF/WOFF2 fonts for offline legibility, sticky thumb-reach bottom actions (`>=48x48` CSS px), `prefers-reduced-motion` support, and desktop phone framing alongside edge-to-edge mobile presentation.

## Tech Stack

- React 19, TypeScript 5.8, Vite 7
- Tailwind CSS v4, Radix UI (`dialog`, `alert-dialog`, `progress`, `tooltip`, `slot`), Motion
- Lucide React icons, bundled `@fontsource/public-sans`
- Vitest, Testing Library, Playwright, `@axe-core/playwright`

## Local Development

```bash
npm install
npm run dev
```

## QA Verification Scripts

```bash
npm run format:check
npm run typecheck
npm run lint
npm test
npm run build
npm run test:e2e
```

## Deployment

Vite builds a self-contained static bundle in `dist/` configured with relative asset paths (`base: './'`):

- **Vercel / Netlify / Cloudflare Pages**: connect the GitHub repository (preconfigured with `vercel.json` and `netlify.toml`, build command `npm run build`, output directory `dist`).
- **GitHub Pages**: publish the built `dist/` folder directly (relative `./assets/...` resolution supports subpaths such as `/sahaaya/`).
- **GitHub Actions CI**: a verified workflow definition is included at [docs/ci-github-actions.yml](docs/ci-github-actions.yml). Move it to `.github/workflows/ci.yml` once pushed with a token that includes the GitHub `workflow` scope (`gh auth refresh -h github.com -s workflow`).
