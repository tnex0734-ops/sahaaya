# Design Direction — Sahaaya (provisional)

## Reference hierarchy

- Moodboard 03 (`assets/moodboards/moodboard_03_helper_miniatures.webp`) is the primary reference for illustration style: small softly rendered 3D miniature/helper characters and objects, rounded volumes, matte/clay-like materials and soft contact shadows.
- Moodboards 01, 02 and 04 inform app UI: airy spacing, simple rounded mobile surfaces, minimal information density and clean healthcare/product UI.
- Use individual image files from `assets/illustrations/` in the app. `assets/previews/illustration-contact-sheet-preview.png` is only for asset review; never use it as an in-app graphic.

## Illustration art direction

- Use one scene per image and one action per scene.
- Keep characters and props consistent: South Asian adults/elderly people, forest-green/sage/cream/charcoal wardrobe, gentle rounded 3D miniature forms.
- Soft studio lighting, diffuse shadow, natural posture, uncluttered pale neutral background.
- Avoid flat editorial vectors, generic smiling lifestyle stock, dramatic hospital scenes, gore, decorative abstract blobs, multi-panel posters, embedded text, and medical postures that teach the wrong action.
- Chest-pain-responsive scene: adult seated comfortably/upright and responsive, supported by a bystander; no CPR.
- CPR scene: adult unresponsive and lying supine on firm surface; rescuer kneels beside torso, hands stacked at centre of chest. Asset requires clinical review.
- Bleeding scene: close view of clean gauze with direct pressure; avoid excessive blood / gore.

## Initial palette

These are starting tokens only; check actual text and component contrast before accepting the UI.

- Primary forest: `#245B43`
- Primary hover/deeper: `#1B4634`
- Secondary sage: `#6F8878`
- Soft sage surface: `#E7EFE8`
- Background: `#F7F6F1`
- Surface / card: `#FFFFFF`
- Main text: `#1F2C27`
- Secondary text: `#42534B`
- SOS / critical: `#B94336`
- Caution: `#8C5B1C`
- Information: `#365D70`

Use coral only for SOS / urgent danger. Do not tint the entire app red. Use text + icon + colour for status, never colour alone.

## Spacing and components

- 4px base spacing scale; favour 8px rhythm: 4, 8, 12, 16, 24, 32, 40.
- Buttons and controls: aim for >=48x48 CSS px target size; larger for SOS.
- Rounded corners are moderate and consistent; avoid every element being a pill.
- Strong readable headings, short sentences and generous line-height.
- Prefer a few purposeful components over stacks of cards.
- Use Inter / system sans or Plus Jakarta Sans if available; do not spend time embedding font files.

## Desktop and mobile presentation

- Desktop: use the full viewport and place one interactive phone-sized prototype in the centre, visually similar to a Figma device preview. No fake admin dashboard, side-by-side desktop website, analytics panel or marketing shell. Keep the complete phone visible; scale appropriately on short desktop viewports.
- Mobile: app fills the viewport edge-to-edge; no phone mockup frame. Respect `100dvh`, safe-area insets and virtual keyboard behavior.
- Test 320, 360, 390, 430, 768, 1024 and 1440 CSS px widths, plus short heights.

## Density

One primary action per screen. Short UX writing. Progressive disclosure. No large blocks of explanatory content inside emergency steps. Do not add onboarding, health questionnaires or profile requirements that delay SOS.
