# MASTER PROMPT — Build Sahaaya from an Empty Antigravity Workspace

You are the lead product designer and senior frontend engineer implementing the actual coded mobile-first prototype in this Google Antigravity workspace. The previous project was deleted. **Start completely from scratch.** Do not import or recover any previous Sahaara/Sahaya/Sahaaya code, components, project configuration or prototype from another workspace.

This is an iterative design/build exercise for Round 2, not a submission package. Build the complete first clickable frontend prototype in this workspace, run it, inspect it and report what needs user review. Do not generate a separate prototype outside Antigravity.

---

## 0. Before coding — inspect, read, install

1. Inspect the workspace. Confirm that it is empty or identify only the files the user deliberately placed here. Do not overwrite unrelated user files.
2. Read these files from the provided starter kit:
   - `PROJECT_BRIEF.md`
   - `UX_FLOWS_AND_SAFETY.md`
   - `DESIGN_DIRECTION.md`
   - `DESIGN_TOKENS.css`
   - `MOTION_GUIDELINES.md`
   - `GITHUB_SKILLS_AND_TOOLS.md`
   - `REFERENCES.md`
   - `assets/illustrations/README.md` if present.
3. Inspect all four moodboards in `assets/moodboards/`. The third (`moodboard_03_helper_miniatures.webp`) is the primary illustration-style reference. The other moodboards guide mobile UI layout and spacing.
4. Inspect the individual images in `assets/illustrations/`. Use those images, not the contact sheet. `assets/previews/illustration-contact-sheet-preview.png` is for visual review only.
5. Install or verify the external GitHub skills described in `GITHUB_SKILLS_AND_TOOLS.md`. Use Gemini DemoLab as the primary visual design skill. Addy Osmani's engineering/accessibility/testing skills should guide implementation and verification. Use LottieFiles motion-design only for principles, not flashy animation.
6. Verify current commands and skill contents in upstream repository READMEs before installing. Do not invent skill names or unsupported installation flags.
7. Before coding, produce a concise implementation plan and then proceed; do not stop after a plan or ask questions already answered by the brief.

## 1. Product definition

- Provisional product name: **Sahaaya**. Keep name and logo easy to change; do not spend time on branding polish.
- Problem statement: **PS-1 — Emergency help in 30 seconds.**
- Design for a person needing help, an elderly/first-time smartphone user, or a stressed bystander helping a stranger during a road accident or medical emergency.
- Required product capabilities:
  1. One-tap SOS with location and trusted-contact sharing concept.
  2. Low-network fallback, clearly distinguishing internet, cellular, SMS, and no-signal conditions.
  3. Live help status / tracking concept.
  4. Bystander mode.
  5. Large, voice-first, stress-friendly interactions.
- The 30-second requirement refers to initiating an actionable request; it is not a promise that an ambulance or responder arrives in 30 seconds. Do not add countdown pressure.
- Position Sahaaya as an accessible experience layer that complements India's existing 112 infrastructure, not as a replacement for 112.

## 2. Visual direction — follow moodboards, avoid AI slop

Use the primary 3D miniature / helper-object style from Moodboard 03.

### Visual language
- Softly rendered small 3D miniature / clay-like characters and objects.
- Rounded forms, matte surfaces, soft studio lighting and subtle contact shadows.
- Consistent South Asian characters and styling across the scene family.
- Forest green, muted sage, warm cream, soft off-white and charcoal; coral/terracotta only for SOS and critical alerts.
- Airy whitespace, calm surfaces, clean sans-serif typography, modest rounded corners and restrained shadows.
- Use one purposeful illustration for one real action. Avoid excessive visual detail.

### Do not use
- Flat editorial vector illustrations in place of the moodboard's 3D miniature style.
- Generic lifestyle stock or photorealistic hospital images.
- AI-generated posters, multi-panel boards or screenshot images as the actual application UI.
- Large decorative gradients, neon, glassmorphism, excessive cards, charts, stats, marketing dashboard sections, random blobs, huge hero art, dense copy or flashy animations.
- Do not use an illustration showing CPR on a conscious/responsive chest-pain patient.

### Initial tokens
Use `DESIGN_TOKENS.css` as a starting point, not as proof of accessible contrast. Verify every actual text/control combination. The initial palette uses forest green `#245B43`, deeper green `#1B4634`, sage `#6F8878`, soft sage `#E7EFE8`, background `#F7F6F1`, white surface `#FFFFFF`, ink `#1F2C27`, secondary text `#42534B`, emergency `#B94336`, caution `#8C5B1C`, info `#365D70`.

### Spacing / typography
- 4px base spacing grid; prefer 8px rhythm: 4, 8, 12, 16, 24, 32, 40.
- Use Inter / system sans or Plus Jakarta Sans if available.
- Keep normal body copy readable and short; prefer 16–18px body where possible; emergency headings should be clear, not oversized.
- Aim for touch targets >=48x48 CSS px; SOS target should be larger.
- Use Lucide icons consistently via `lucide-react`.

## 3. Responsive presentation — strict

### Desktop
- Full viewport. Show exactly one centred phone-sized interactive prototype, like a Figma device preview.
- Keep the entire phone visible vertically; scale down if the viewport is short.
- Use a quiet background and subtle device outline/shadow only.
- No desktop dashboard, no side panels, no marketing website, no control panel beside the device and no clutter.

### Mobile
- The app fills the viewport edge-to-edge. Do not show a phone mockup frame.
- Use `100dvh`, safe-area insets, keyboard-aware layouts and scroll only when needed.
- The user should see a natural mobile app, not a desktop page squeezed into a phone.

### Responsive QA sizes
Test widths 320, 360, 390, 430, 768, 1024 and 1440 CSS px, plus a short-height desktop and mobile viewport. No horizontal scrolling, clipped controls, hidden CTAs or content behind safe areas.

## 4. Onboarding — minimal and skippable

Create a short onboarding sequence:
1. Name (optional).
2. Emergency contacts (allow adding multiple; explain consent; allow skip in prototype).
3. Optional health information the user explicitly chooses to share (known condition, allergy, accessibility note). Do not infer conditions, compute risk or predict an imminent heart attack.

SOS must always be available, even if onboarding is incomplete or skipped. Do not require login or identity verification for the prototype.

## 5. Home screen — two actions only

A simple home screen with:
- Primary: **Send SOS**.
- Secondary: **Help someone else**.

Keep contacts, optional health details, language, voice and quick guides secondary. Do not create a dashboard, metrics, news, streaks, map analytics or extra navigation.

## 6. Self SOS — no form before help

- SOS must be immediate. Do not force a scenario selector, health profile, login, chatbot or multi-question form before the user can call 112.
- Make **Call 112** a clear user-initiated action. In a browser prototype, use a deliberate tap on `tel:112` only after explaining that it opens the native dialer; do not auto-call on page load or on background events.
- Optional location permission can be requested at the relevant moment; explain why. Do not silently collect or transmit actual coordinates.
- The prototype has no authorised integration to notify family or emergency services. Clearly label all simulated statuses as **Demo** / **Not connected to emergency services**.
- Do not say `Location shared`, `Family notified`, `Request sent`, `Dispatcher acknowledged` or `Responder assigned` unless a real connected service verifies it. In this prototype use phrases such as `Demo: request prepared`, `Demo: alert state`, and `No real alert was sent`.

## 7. Bystander journeys

Bystander entry offers only:
- **Road accident**
- **Chest pain / possible heart problem**
- **Not sure**

Call 112 remains accessible at all times. Selection never delays the emergency call. `Not sure` should route to call/operator guidance, not an AI diagnosis.

### 7A. Chest pain / possible heart attack — responsive adult path

Keep this clinically distinct from cardiac arrest.

1. **Call 112 now.** Chest pain can be serious; do not wait to be sure.
2. **Help them rest.** Support them in a comfortable position and avoid exertion. Do not force them to lie flat.
3. **Stay and watch.** Monitor responsiveness and breathing; follow the emergency operator.
4. If their condition changes, guide the user back to operator-led assessment.

Do not show chest compressions for a person who is awake/responsive and breathing normally. Do not add automatic medication/aspirin, food or drink instructions.

### 7B. Adult unresponsive / possible cardiac arrest path

1. **Call 112 on speaker** or direct another person to call.
2. Follow dispatcher instructions and assess if the adult is breathing normally. For lay rescuers, an unresponsive adult with absent/abnormal breathing (including only gasping) should be presumed to be in cardiac arrest. Do not ask a lay user to check a pulse.
3. If unresponsive and not breathing normally / only gasping, start adult CPR and get an AED if available. Turn on the AED and follow its voice prompts.
4. Educational adult CPR reference: 100–120 compressions/min, at least 5 cm depth while avoiding >6 cm, and allow full chest recoil. Follow operator guidance.
5. If the adult is unresponsive but breathing normally, do not start compressions; keep observing and follow the operator. Where trauma may be present, do not instruct movement/position changes without dispatcher guidance.

Do not reuse adult CPR content for children or infants. All first-aid text and CPR illustrations are prototype draft material and require review by an India-based clinician or certified first-aid trainer before public use.

### 7C. Road accident / injury

1. **Stay safe.** Check traffic, fire, smoke and other hazards; do not enter danger.
2. **Call 112.** Share the location and what happened / number of injured people if known.
3. **Keep them still.** Do not move the injured person unless there is immediate danger.
4. If severe external bleeding: if safe, place clean cloth/gauze on the wound and apply firm direct pressure. Do not remove embedded objects. Follow the dispatcher.
5. **Stay with them.** Keep warm if possible and monitor response/breathing until help arrives.

Do not depict a bystander lifting or dragging the person as a normal step. Avoid instructions that imply entering live traffic.

## 8. Network fallback — be honest

Provide a demo switcher/visual testing scenario for:
- Internet available.
- Internet unavailable but cellular service available.
- No usable network.

When the internet is unavailable but cellular service exists, show Call 112 first; SMS may be an alternative for appropriate situations and supported local service. SMS still requires cellular service. Do not label `SMS prepared` as delivered.

When no usable connection exists, show: **“No connection. Your request has not been sent.”** A locally saved draft is not an alert. Never pretend offline storage delivers a message.

## 9. Live help status + Dynamic-Island-inspired interaction

- Create a small, persistent, labelled in-app status pill/card inspired by Dynamic Island. It should work on both iOS-like and Android-like screens, not depend on OS Dynamic Island APIs.
- A brief feedback state can collapse after roughly 4–5 seconds. The persistent status remains visible, labelled and expandable.
- Keep communication state separate from emergency-response state.
- Use simulated statuses only, e.g. `Demo: request prepared`, `Demo: response progression`, with a visible Demo label. Never invent a real ETA or live responder route.
- The map/route should be a clearly marked simulation. Do not use fake provider APIs.

## 10. Voice, haptics and language

- Voice read-aloud should be optional, with replay/stop.
- Voice recognition is optional and must never be required to start SOS.
- Provide large labelled tap alternatives for every voice interaction.
- Include English default and a language switch with Hindi and Telugu for key interface strings if they can be translated and verified correctly. Do not deploy unreviewed machine-translated medical instructions.
- Haptics are optional and never the sole feedback. Do not vibrate on every tap.

## 11. Accessibility — WCAG 2.2 AA baseline

- Check text contrast: >=4.5:1 normal text, >=3:1 large text.
- Non-text UI controls and important focus indicators should meet 3:1 where applicable.
- Semantic HTML, visible keyboard focus, correct accessible names, logical headings and screen-reader announcements for critical status changes.
- Touch targets >=48x48 CSS px where possible.
- Do not convey status via colour alone; use icon + label.
- Respect `prefers-reduced-motion`.
- Test with keyboard and accessibility tree/screen reader checks where available. Automated axe checks complement manual review.
- Do not claim WCAG compliance until an audit has actually been performed and results recorded.

## 12. Architecture and tech choices

- If the workspace is empty, use Vite + React + TypeScript. Use Tailwind only if the Gemini design skill and the repo suggest it; otherwise maintain clean CSS variables and component styles.
- Build reusable components and a data-driven scenario flow: `AppShell`, `DesktopPhoneStage`, `Onboarding`, `HomeSOS`, `BystanderEntry`, `ScenarioChoice`, `GuidanceStep`, `PersistentEmergencyStatus`, `NetworkDemoControls`, `VoiceReadout`, `BottomActions`.
- Keep first-aid copy in structured scenario data, not duplicated in components.
- Keep state transitions explicit and testable.
- No backend, no auth service, no fake API or real personal-data storage. Use deterministic local demo state. If using localStorage, explain it and provide a clear/reset option.
- Keep generated image assets in `public/assets/` or an equivalent organized static path. Use descriptive filenames and useful alt text. Do not put the contact sheet in the UI.

## 13. First implementation tasks

Build the complete first clickable prototype:
1. App shell with desktop phone presentation and mobile full-screen behavior.
2. Minimal onboarding (skippable).
3. Home with Send SOS and Help someone else.
4. Self SOS demo state with explicit Call 112 handoff and honest simulation.
5. Bystander scenario selection.
6. Responsive chest pain branch.
7. Adult unresponsive / CPR branch.
8. Road accident / bleeding branch.
9. Persistent expandable emergency status.
10. Network-state demo control and honest fallback copy.
11. Optional voice read-aloud / haptic toggle / language switch for key copy.

Do not create more pages than the user journey needs.

## 14. Verification and visual QA

Run the app in the Antigravity browser. Test:
- Onboarding complete, skip and partial setup.
- SOS accessible from initial screen and home.
- Bystander selection and `Not sure`.
- Responsive chest-pain flow (no CPR).
- Unresponsive / abnormal breathing adult branch (adult CPR only).
- Unresponsive but breathing normally (no compressions; operator guidance).
- Road accident, scene safety and direct pressure steps.
- Back/Next behavior and reset.
- Internet-only, cellular fallback and no-network messaging.
- Status expand/collapse and screen reader announcement.
- Voice read-aloud, reduced motion and language switch.
- Desktop centred phone fits full viewport.
- Mobile edge-to-edge layout and safe-area handling.

Capture screenshots at:
- 320x700
- 360x800
- 390x844
- 430x932
- 768px width
- 1024px width
- 1440x900 desktop

Run typecheck, lint, unit tests, Playwright and accessibility checks where configured. Fix visible and functional defects before reporting. Do not fabricate test results.

## 15. Iterative stop condition

This is the first implementation iteration, not the final submission. Do not create a polished case-study PDF/DOCX, pitch deck, marketing website, submission ZIP, final brand book or extra collateral. Do not declare the design approved.

When the first working build is ready, stop and report only:
1. What was implemented in the Antigravity workspace.
2. How to run it.
3. Screenshots captured at the required viewport sizes.
4. Tests actually executed and their results.
5. Issues and design decisions that need the user's review.

Wait for screenshot feedback and iterate before adding scope or calling any screen final.
