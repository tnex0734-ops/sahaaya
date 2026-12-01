# UX Flows and Safety Rules — First Build

Keep every emergency screen extremely short: one heading, one simple instruction, one relevant illustration, one primary action. Back and Next stay in consistent positions. Show the emergency-call action clearly. Avoid long paragraphs, diagnosis questions and mandatory questionnaires.

## Onboarding

A small, skippable setup:
1. **What should we call you?** Name field; optional / skip allowed.
2. **Who should we contact?** Add one or more trusted emergency contacts; include consent explanation; allow skip in prototype.
3. **Anything responders should know?** Optional, user-entered health note: known condition, allergy or accessibility note. Do not infer or predict a medical condition. Never block SOS if onboarding is incomplete.

## Home

Only two dominant actions:
- **Send SOS** — primary.
- **Help someone else** — secondary.

Contacts, health info, language and first-aid reference content stay secondary and quiet. No dashboard, stats, news, health score or decorative analytics.

## Self SOS

- Activating SOS must not require login, profile completion, AI, a questionnaire or scenario selection.
- A user-initiated **Call 112** action may open the device dialer (`tel:112`) after a clear tap. Do not place a call automatically.
- Prototype may show simulated state progression, but every simulation must be labelled `Demo` / `Not connected to emergency services`.
- Use a persistent, labelled emergency-status pill/card inspired by Dynamic Island. It may collapse after a brief confirmation, but it must remain discoverable and expandable until resolution.

## Bystander mode

Present only:
- **Road accident**
- **Chest pain / possible heart problem**
- **Not sure**

Do not make scenario selection delay access to calling 112. “Not sure” routes immediately to call/operator guidance.

## Chest pain / possible heart attack — adults only in this demo

Important distinction: heart attack and cardiac arrest are not interchangeable. **Never show chest compressions for a conscious, responsive person who is breathing normally.**

### Path A — person is responsive and breathing normally

1. **Call 112 now.** Chest pain can be serious; do not wait to be sure.
2. **Help them rest.** Support them in a comfortable position; avoid exertion. Do not force them to lie flat.
3. **Stay and watch.** Monitor response and breathing; follow the 112 operator.
4. If their condition changes, return to the operator-led assessment. Do not provide medication, food or drink instructions as an automatic app recommendation.

### Path B — adult is unresponsive

1. Call 112 on speaker / get another person to call.
2. Follow operator prompts and assess whether the adult is breathing normally. For a lay rescuer, unresponsive with absent or abnormal breathing (including only gasping) means assume cardiac arrest. Do not ask the lay user to check a pulse.
3. If unresponsive and not breathing normally / only gasping, begin adult CPR and get an AED if available. Turn on the AED and follow its voice prompts.
4. Adult CPR reference for the prototype: compressions at 100–120/min, depth at least 5 cm while avoiding >6 cm, allow full chest recoil. Follow emergency operator guidance.
5. If unresponsive but breathing normally, do not start compressions; keep them under observation and follow the emergency operator. Where trauma is possible, do not direct movement or recovery positioning without dispatcher guidance.

Do not use the adult CPR flow for children or infants. Clinical content and hand-position illustrations require review by an India-based clinician / certified first-aid trainer before any real-world release.

## Road accident / injury

1. **Stay safe.** Check traffic, fire, smoke and other hazards. Do not put yourself at risk.
2. **Call 112.** Share the location and what happened / number of injured people if known.
3. **Keep them still.** Do not move the injured person unless there is immediate danger.
4. **Heavy external bleeding?** If safe, use a clean cloth or gauze and apply firm direct pressure. Do not remove embedded objects. Follow operator instructions.
5. **Stay with them.** Keep them warm if possible; monitor breathing and responsiveness until help arrives.

Do not show an injured person being casually lifted, dragged or repositioned. The accident scene illustration should not imply that bystanders must enter live traffic.

## Low-network states — honest wording

- Internet unavailable but cellular service present: show `Call 112` as the first fallback; SMS may be offered where supported and suitable. In Telangana, official guidance says calling is fastest for life-threatening emergencies; SMS is an additional route when the user cannot speak.
- SMS requires cellular service. `SMS prepared` or `SMS queued` is not `SMS delivered`.
- No usable connectivity: say **“No connection. Your request has not been sent.”** A locally saved draft is not an alert.
- Do not claim location was shared unless a real connected service confirms it.

## Help tracking / status

A live-status concept may show steps such as request created, emergency centre acknowledged, responder assigned and on the way, but all statuses and the route must be visibly labelled **Demo / Simulated**. Never invent real responder data, real ETA or dispatch confirmation. Keep communication state separate from emergency-response state.

## Voice, haptics and language

- Voice read-aloud is optional; the user can always tap.
- Voice recognition is optional and must never be required for SOS.
- Support English first, with Hindi and Telugu UI strings for key actions if they can be translated and checked correctly. Do not ship machine-translated first-aid wording without review.
- Haptics are optional and never the only confirmation.
