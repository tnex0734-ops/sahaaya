# GitHub Skills and Tools for Antigravity

Use upstream sources. Review their README, exact skill contents, license and Antigravity compatibility before installing. Do not blindly clone a repository into the app source tree.

## 1. Primary design skill — Google Gemini DemoLab

Repository: https://github.com/google-gemini/demolab  
Skill: `gemini-frontend-design`  
Purpose: brief-specific frontend design; layout, typography, color, imagery, copy and motion.

Antigravity native plugin install:

```bash
agy plugin install https://github.com/google-gemini/demolab
```

Alternative Skills CLI install:

```bash
npx skills add google-gemini/demolab --skill gemini-frontend-design
```

## 2. Engineering / accessibility / testing skills — Addy Osmani Agent Skills

Repository: https://github.com/addyosmani/agent-skills

Recommended skills:
- `frontend-ui-engineering` — component architecture, design systems, responsive UI, state and accessibility.
- `accessibility-engineering` — WCAG 2.2 AA audit and remediation.
- `incremental-implementation` — build in thin, verified slices.
- `test-driven-development` — red/green/refactor for logic and behavior.
- `browser-testing-with-devtools` — browser runtime inspection and debugging.
- `debugging-and-error-recovery` — reproduce, localize, fix and guard regressions.
- `performance-optimization` — profile before optimizing.
- `planning-and-task-breakdown` — turn the brief into implementable tasks.

Install selected skills with the Skills CLI (run in Antigravity terminal; follow CLI prompts for agent selection):

```bash
npx skills add addyosmani/agent-skills --skill frontend-ui-engineering
npx skills add addyosmani/agent-skills --skill accessibility-engineering
npx skills add addyosmani/agent-skills --skill incremental-implementation
npx skills add addyosmani/agent-skills --skill test-driven-development
npx skills add addyosmani/agent-skills --skill browser-testing-with-devtools
npx skills add addyosmani/agent-skills --skill debugging-and-error-recovery
npx skills add addyosmani/agent-skills --skill performance-optimization
npx skills add addyosmani/agent-skills --skill planning-and-task-breakdown
```

The repository notes that installing one skill does not copy repo-level shared references; if Antigravity needs those checklists, inspect the repository and install/clone the full skill pack in a separate skills location rather than the application source directory.

## 3. Motion skill — LottieFiles Motion Design Skill

Repository: https://github.com/LottieFiles/motion-design-skill  
Skill: `motion-design`  
Purpose: motion intent, duration, easing, choreography and UI feedback.

```bash
npx skills add LottieFiles/motion-design-skill
```

Use its principles selectively; the app's motion must remain restrained and reduced-motion friendly.

## 4. UI icon library — Lucide

Repository: https://github.com/lucide-icons/lucide  
React package: `lucide-react`

```bash
npm install lucide-react
```

Use one consistent stroke style. Do not mix emoji, random icon packs and inconsistent line weights.

## 5. Browser automation — Playwright

Repository: https://github.com/microsoft/playwright  
Purpose: end-to-end testing at desktop and mobile viewport sizes.

```bash
npm install -D @playwright/test
npx playwright install
```

## 6. Automated accessibility checks — axe-core

Repository: https://github.com/dequelabs/axe-core  
Use with Playwright where practical; automated checks complement, but do not replace, keyboard and screen-reader testing.

## 7. App stack references

- Vite: https://github.com/vitejs/vite
- React: https://github.com/facebook/react
- TypeScript: https://github.com/microsoft/TypeScript
- Tailwind CSS (optional): https://github.com/tailwindlabs/tailwindcss

Choose a simple stack appropriate for a mobile-first clickable prototype. Do not add a backend unless genuinely needed.

## Skill usage order

1. Gemini frontend-design before creating the visual direction / first screens.
2. planning-and-task-breakdown to define thin implementation slices.
3. frontend-ui-engineering during component implementation.
4. accessibility-engineering during and after UI implementation.
5. motion-design when implementing micro-interactions.
6. test-driven-development and browser-testing-with-devtools for state and flow verification.
7. debugging-and-error-recovery for failures; performance-optimization only after measuring.

Repository contents and install options can change; verify upstream README before running commands.
