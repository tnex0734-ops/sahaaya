# Motion and Interaction Guidelines

The product must feel calm, clear and dependable. Motion communicates state; it is not decoration.

- Typical transitions: 140–220 ms, standard ease-out.
- Use subtle fade / short slide for screen-to-screen progression, expand/collapse for the persistent emergency status, and gentle confirmation state changes.
- The Dynamic-Island-inspired pattern is an in-app component on all devices, not an iPhone-only dependency. It must keep a visible label and remain expandable. A temporary confirmation can collapse after about 4–5 seconds, but the ongoing emergency status must remain visible until resolved.
- Avoid flashing, continuous pulsing, bouncing, shaking, large parallax, fast map movement, animated backgrounds and looping decoration.
- Respect `prefers-reduced-motion`; transitions should become instant or near-instant when requested.
- Haptics are optional; use only for meaningful user-confirmed events (SOS pressed, verified state transition), never on every tap and never as sole feedback.
- Provide visual confirmation and text for every important state. Spoken feedback is optional and can be repeated or stopped.
