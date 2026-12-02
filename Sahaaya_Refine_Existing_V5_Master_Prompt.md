# SAHAAYA — VISUAL-FIRST REFINEMENT PROMPT (EXISTING PROJECT ONLY)

You are working inside the **existing Sahaaya V5 project**. This is a focused refinement task, NOT a rebuild. The current experience and flows are already good. Preserve the product architecture and improve the guidance screens, illustration relevance, copy density and visual consistency.

## Critical guardrail: do not disrupt the existing experience
Before editing, inspect the project, routes, components, state model, design tokens and current V5 screenshots in `reference/current-v5-screens/`. Write a short internal change plan. Then make small, reviewable changes.

Do NOT:
- Rebuild the app or create a new project.
- Change routing, screen order, onboarding, home structure, navigation or feature scope.
- Remove SOS, bystander mode, Chest Pain / Possible Heart Attack, Road Accident / Injury, Not Sure, CPR/AED, bleeding, offline recovery, contact notifications, wearable simulator, fall-detection demo, haptic setting, language controls or voice support.
- Change the fixed-size top call capsule: it must keep its dimensions and update only its own icon/text. No expansion, dropdown or layout shift.
- Change the right-side circular contact indicator: retain its placement, state model and contact-status sheet.
- Replace the shared emergency state model or break phone/watch synchronization.
- Change the current colour palette, type family or general visual identity wholesale. Refine spacing and hierarchy within the existing system.
- Add new dependencies unless a concrete need is demonstrated.

The target is: **same experience, clearer instruction screens**.

## 1. Read the included refinement material
Read these files before editing:
- `README_START_HERE.md`
- `ASSET_MAP.md`
- `UX_COPY_REFINEMENT.md`
- `GITHUB_SKILLS.md`

Use the supplied assets from `assets/illustrations/`. Baseline screenshots are in `reference/current-v5-screens/`.

## 2. Follow relevant skills
Use Google Gemini DemoLab's `gemini-frontend-design` as the main design skill. Use `unslop` and the rendered UI audit to remove generic patterns and inspect the browser output. Use Addy Osmani's frontend engineering and accessibility skills. Use LottieFiles Motion Design principles only for restrained, functional movement. Review GitHub links/instructions in `GITHUB_SKILLS.md`; verify installation before copying or installing anything.

## 3. Approved instructional-screen pattern
For the existing guidance steps, use this hierarchy:
1. Small, quiet step label/progress indicator (where the current screen already supports it).
2. One strong, short heading.
3. One large, directly relevant action illustration.
4. One short action sentence.
5. Existing bottom Back / Next controls, in their current location and order.

Keep one primary action per screen. Make the illustration explain the physical action, not merely repeat the topic. Do not add random decorative images. Do not place multiple unrelated illustrations on one screen.

Use the existing screen dimensions and responsive behavior. Avoid extra content that forces scrolling. Keep type and control sizes accessible.

### Important exception: essential medical detail
Do not remove safety-critical information to achieve minimalism. Divide essential details across short sequential screens, or show compact metrics alongside the main instruction. CPR must still communicate hand placement, adult compression rate, depth, complete recoil, AED and emergency-operator guidance. Bleeding flow must still communicate sustained direct pressure and relevant exceptions.

## 4. Map illustrations to the right screens
Use `ASSET_MAP.md` as the source of truth. Core mapping:
- Chest pain / symptom recognition → `01_chest_pain_symptoms`
- Check response → `02_check_responsiveness`
- Responsive person resting → `04_help_them_rest`
- Monitor person → `05_stay_with_person` or `14_monitor_injured_person`
- Check breathing → `06_check_breathing`
- Adult CPR hand placement → `07_cpr_hand_placement`
- Adult chest compressions → `08_adult_chest_compressions`
- AED → `09_use_aed`
- Roadside safety → `10_scene_safety`
- Identify visible bleeding → `11_check_bleeding`
- Direct pressure → `12_apply_direct_pressure`
- Secure dressing → `13_secure_dressing`
- Not sure → `15_not_sure`
- No-network ask-someone-for-help → `16_get_nearby_help` and `17_offline_state`

Do not use `18_wearable_sos` or `19_fall_detection` to replace the existing watch simulator UI; use them only if a supporting illustration is genuinely needed.

## 5. Apply concise UX writing
Use `UX_COPY_REFINEMENT.md` for proposed copy. Shorten repeated explanations, duplicate helper text and long paragraphs. Keep medical facts and safety conditions intact.

Rules:
- Plain language; short verbs; no jargon.
- One instruction sentence on a standard guidance screen.
- No more than one secondary detail unless medically essential.
- Keep the existing Hindi/Telugu localization architecture and update translations alongside English.
- Do not hardcode English strings into components that currently use localization keys.
- Keep the Not Sure branch non-diagnostic.

## 6. Specific medical pathway constraints
### Responsive possible heart attack
Call 112. If the adult is awake and responsive, help them rest comfortably, stop exertion and monitor breathing/response. Do not show chest compressions for a conscious person breathing normally. Do not automatically recommend medication.

### Unresponsive adult
Ask about normal breathing; gasping is not normal. If unresponsive and not breathing normally, show the adult CPR/AED path. If breathing normally, do not show CPR automatically; follow emergency-operator guidance. Adult CPR instructions must not be reused for children or infants.

### Road accident / bleeding
Scene safety first. Call 112. Avoid unnecessary movement if trauma is suspected. For severe external bleeding, show firm continuous direct pressure with clean cloth/gauze. Once controlled, secure the dressing. If blood soaks through, add another pad without removing the original. Do not remove embedded objects; apply pressure around them. Keep tourniquets and wound packing out of routine novice instructions unless directed by a trained person/operator.

This remains demo guidance and requires qualified clinical review before real-world release.

## 7. Preserve status and contact components
- Keep `EmergencyStatusCapsule` fixed-size; its internal text/icon may change, never its outer dimensions.
- Keep the separate right-edge contact indicator; maintain sent/delivered/acknowledged distinction.
- Keep all demo labels visible.
- Do not show contacts notified or location sent if the current state is failed/NOT SENT.
- Preserve all call, contact and responder simulation states.

## 8. Motion and component rules
- Keep current component libraries and established primitives. Do not migrate to another design system.
- Use existing buttons/progress/chips; do not wrap every item in a new card.
- Keep Back and Next adjacent/stable in their existing bottom action area.
- Aim for 48×48px touch targets where practical; preserve spacing and safe areas.
- Use only subtle 150–220ms transitions for step changes and status updates.
- No pulsing illustrations, bounce loops, glowing borders, animated gradients or distracting movement.
- Respect reduced-motion preferences.

## 9. Visual refinement targets
- Reduce long body copy on CPR and bleeding screens.
- Replace random/repeated topic illustrations with the mapped action-specific asset.
- Keep the heading, illustration, instruction and bottom controls aligned consistently.
- Maintain the current palette and type choices; refine whitespace and sizing rather than redesigning the brand.
- Ensure images do not dominate so much that the action or controls are pushed below the fold.
- Ensure no image is stretched, awkwardly cropped or placed on the wrong branch.

## 10. Validation — prove that the existing experience still works
Run the existing test suite before and after changes. Add/update targeted tests only where needed. Test:
- Home → Send SOS.
- Home → Help Someone Else → Chest Pain.
- Responsive chest-pain path.
- Unresponsive / abnormal breathing → adult CPR/AED path.
- Road Accident → direct pressure → dressing follow-up.
- Not Sure path.
- Offline / no-signal state and ask-someone-to-call fallback.
- Call capsule state progression and fixed dimensions.
- Right-side contact indicator and contact-status sheet.
- Phone/watch shared state and wearable SOS/fall-detection demo.
- Hindi/Telugu language switching.
- Voice and haptic preferences.

Check responsive screenshots at 320, 360, 390 and 430px plus the existing desktop phone/watch presentation. Check text scaling, keyboard, screen reader labels, reduced motion and contrast. Run the available Unslop source/render audit and axe checks. Inspect actual screenshots, not just the DOM.

## 11. Deliverables from Antigravity
Make the changes directly in the existing project. Do not create a second app or a documentation-heavy handoff. Report only:
- Files/components changed.
- Which screens were refined.
- Tests run and pass/fail.
- Screenshots captured.
- Any remaining issues requiring review.

## Final instruction
**Preserve the existing Sahaaya experience. Refine the guidance screens to be visual-first, action-specific and easier to scan. No flow rebuild, no feature removal, no unnecessary redesign.**
