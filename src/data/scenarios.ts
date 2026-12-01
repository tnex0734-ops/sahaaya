import { publicAsset } from '@/lib/assets';
import type { GuidanceStepId } from '@/types/sahaaya';

export interface GuidanceOption {
  label: string;
  nextStep: GuidanceStepId;
  tone?: 'primary' | 'secondary' | 'teal' | 'emergency';
}

export interface GuidanceStepSpec {
  id: GuidanceStepId;
  progress?: {
    current: number;
    total: number;
    label: string;
  };
  heading: string;
  instruction?: string;
  bullets?: string[];
  cautionNote?: string;
  illustrationSrc?: string;
  illustrationAlt?: string;
  containIllustration?: boolean;
  showCompressionCue?: boolean;
  options?: GuidanceOption[];
  nextStep?: GuidanceStepId;
  nextLabel?: string;
}

export const GUIDANCE_STEPS: Record<GuidanceStepId, GuidanceStepSpec> = {
  // ==================================================================
  // Section 09A: Chest pain / Possible heart attack
  // ==================================================================
  heart_signs: {
    id: 'heart_signs',
    heading: 'Could this be a heart emergency?',
    instruction: 'Treat suspected signs as urgent. This app does not diagnose.',
    illustrationSrc: publicAsset('assets/illustrations/01b_chest_pain_responsive_hero.png'),
    illustrationAlt:
      'Adult holding chest comfortably seated while companion speaks on speakerphone',
    bullets: [
      'Chest pressure or discomfort.',
      'Pain in the arm, jaw, neck, or back.',
      'Breathlessness or difficulty breathing.',
      'Sweating or nausea.',
      'Dizziness or unusual fatigue.',
    ],
    nextStep: 'heart_call_reminder',
    nextLabel: 'Next',
  },
  heart_call_reminder: {
    id: 'heart_call_reminder',
    heading: 'Keep 112 on speaker.',
    instruction: 'Share your location and prepare help nearby in case their condition worsens.',
    illustrationSrc: publicAsset('assets/illustrations/06_call_112_phone.png'),
    illustrationAlt: 'Smartphone showing active 112 demo call screen',
    bullets: [
      'Put the 112 call on speakerphone so both hands stay free.',
      'Share the nearest landmark or street address.',
      'Ask someone nearby to bring an AED in case the person collapses.',
    ],
    nextStep: 'heart_awake_q',
    nextLabel: 'Check awake',
  },
  heart_awake_q: {
    id: 'heart_awake_q',
    heading: 'Are they awake and responding?',
    instruction: 'Speak loudly and gently tap an adult shoulder.',
    illustrationSrc: publicAsset('assets/illustrations/07_stay_with_patient.png'),
    illustrationAlt: 'Companion speaking clearly and observing the person closely',
    options: [
      { label: 'Yes', nextStep: 'heart_rest', tone: 'primary' },
      { label: 'No', nextStep: 'heart_breathing_q', tone: 'emergency' },
      { label: 'Not sure', nextStep: 'heart_unsure_check', tone: 'teal' },
    ],
  },
  heart_unsure_check: {
    id: 'heart_unsure_check',
    heading: 'Speak loudly and check breathing.',
    instruction:
      'Tap their shoulder gently and watch chest movement for up to 10 seconds with 112 on speaker.',
    illustrationSrc: publicAsset('assets/illustrations/07_stay_with_patient.png'),
    illustrationAlt: 'Helper watching chest movement and breathing closely',
    options: [
      { label: 'Awake / breathing normally', nextStep: 'heart_rest', tone: 'primary' },
      {
        label: 'Unresponsive or not breathing normally',
        nextStep: 'heart_breathing_q',
        tone: 'emergency',
      },
    ],
  },
  heart_rest: {
    id: 'heart_rest',
    progress: { current: 1, total: 3, label: 'Responsive heart care · Step 1 of 3' },
    heading: 'Help them rest.',
    illustrationSrc: publicAsset('assets/illustrations/01b_chest_pain_responsive_hero.png'),
    illustrationAlt: 'Seated responsive adult resting calmly upright with support',
    cautionNote:
      "Do not force them to lie flat automatically. Leave aspirin or any medication decisions to 112 or the person's own prescription.",
    bullets: [
      'Help them rest in a comfortable, supported seated position.',
      'Stop all physical activity immediately.',
      'Help them avoid walking, stairs, or driving.',
    ],
    nextStep: 'heart_comfortable',
    nextLabel: 'Next',
  },
  heart_comfortable: {
    id: 'heart_comfortable',
    progress: { current: 2, total: 3, label: 'Responsive heart care · Step 2 of 3' },
    heading: 'Make them comfortable.',
    instruction: 'Reassure them calmly and loosen tight clothing around the neck or waist.',
    illustrationSrc: publicAsset('assets/illustrations/07_stay_with_patient.png'),
    illustrationAlt: 'Companion reassuring a resting adult beside them',
    bullets: [
      'Loosen tight collars or restrictive clothing.',
      'Speak calmly and reassure them that help is on the way.',
      'Prevent getting too cold or overheated.',
    ],
    nextStep: 'heart_keep_watching',
    nextLabel: 'Next',
  },
  heart_keep_watching: {
    id: 'heart_keep_watching',
    progress: { current: 3, total: 3, label: 'Responsive heart care · Step 3 of 3' },
    heading: 'Stay with them and monitor.',
    illustrationSrc: publicAsset('assets/illustrations/07_stay_with_patient.png'),
    illustrationAlt: 'Companion staying beside adult monitoring breathing continuously',
    bullets: [
      'Stay beside them and monitor breathing and responsiveness.',
      'Keep communicating with the 112 emergency operator.',
      'Do not perform chest compressions while they remain awake and breathing.',
    ],
    options: [
      { label: 'If they stop responding', nextStep: 'heart_breathing_q', tone: 'emergency' },
    ],
  },
  heart_breathing_q: {
    id: 'heart_breathing_q',
    heading: 'Are they breathing normally?',
    instruction:
      'Look at the chest for no more than 10 seconds. Occasional gasping is not normal breathing.',
    illustrationSrc: publicAsset('assets/illustrations/07_stay_with_patient.png'),
    illustrationAlt: 'Companion checking closely for normal chest movement',
    options: [
      { label: 'Yes', nextStep: 'heart_normal_breathing_wait', tone: 'primary' },
      { label: 'No / Only gasping', nextStep: 'heart_cpr_setup', tone: 'emergency' },
      { label: 'Not sure', nextStep: 'heart_breathing_unsure', tone: 'teal' },
    ],
  },
  heart_normal_breathing_wait: {
    id: 'heart_normal_breathing_wait',
    heading: 'Do not start chest compressions.',
    illustrationSrc: publicAsset('assets/illustrations/07_stay_with_patient.png'),
    illustrationAlt: 'Helper watching an unresponsive person who is breathing normally',
    cautionNote:
      'Consider possible trauma before moving them into a recovery position. Follow 112 operator guidance.',
    bullets: [
      'Monitor breathing and responsiveness without leaving them alone.',
      "Follow the emergency operator's instructions.",
    ],
    options: [
      {
        label: 'Breathing stops or gasping starts',
        nextStep: 'heart_cpr_setup',
        tone: 'emergency',
      },
    ],
  },
  heart_breathing_unsure: {
    id: 'heart_breathing_unsure',
    heading: 'Check closely with 112 on speaker.',
    instruction:
      'Watch chest rise for up to 10 seconds. Start chest compressions only if not breathing normally or advised by 112.',
    illustrationSrc: publicAsset('assets/illustrations/07_stay_with_patient.png'),
    illustrationAlt: 'Helper observing adult chest for normal breathing',
    options: [
      { label: 'No / Only gasping', nextStep: 'heart_cpr_setup', tone: 'emergency' },
      { label: 'Breathing normally', nextStep: 'heart_normal_breathing_wait', tone: 'secondary' },
    ],
  },
  heart_cpr_setup: {
    id: 'heart_cpr_setup',
    progress: { current: 1, total: 2, label: 'Adult cardiac arrest · Prepare' },
    heading: 'Prepare for adult CPR.',
    instruction: 'Follow steps 1 to 4 before starting compressions.',
    illustrationSrc: publicAsset('assets/illustrations/03_aed_emergency_equipment.png'),
    illustrationAlt: 'Portable red AED unit with electrode pads',
    containIllustration: true,
    cautionNote: 'Adult cardiac-arrest guidance only. Do not use for children or infants.',
    bullets: [
      'Keep 112 on speakerphone.',
      'Ask someone nearby to get an AED.',
      'Place the adult on their back on a firm surface when safe.',
      'Kneel beside the chest.',
    ],
    nextStep: 'heart_cpr_compress',
    nextLabel: 'Start CPR',
  },
  heart_cpr_compress: {
    id: 'heart_cpr_compress',
    progress: { current: 2, total: 2, label: 'Adult cardiac arrest · Compressions' },
    heading: 'Start chest compressions.',
    illustrationSrc: publicAsset('assets/illustrations/02_adult_cpr_cardiac_arrest.png'),
    illustrationAlt:
      'Rescuer kneeling beside an unresponsive adult pushing hard and fast at the centre of the chest with straight elbows',
    containIllustration: true,
    cautionNote: 'Adult cardiac-arrest guidance only. Follow the AED and 112 operator.',
    bullets: [
      'Place the heel of one hand at the centre of the chest (lower half of the breastbone).',
      'Put your other hand on top and keep elbows straight.',
      'Push hard and fast: 100-120 compressions per minute, about 5-6 cm depth.',
      'Allow complete chest recoil after each compression.',
    ],
    showCompressionCue: true,
    options: [{ label: 'AED arrived: View AED steps', nextStep: 'heart_aed', tone: 'teal' }],
  },
  heart_aed: {
    id: 'heart_aed',
    heading: 'Follow AED voice instructions.',
    instruction: 'Switch the AED on right away and follow its voice prompts.',
    illustrationSrc: publicAsset('assets/illustrations/03_aed_emergency_equipment.png'),
    illustrationAlt: 'Automated external defibrillator (AED) case and pads',
    containIllustration: true,
    bullets: [
      'Attach pads to bare dry skin as pictured on the pads.',
      'Stand clear while the AED analyses rhythm or advises a shock.',
      'Resume chest compressions immediately when prompted until responders take over.',
    ],
    options: [
      { label: 'Back to chest compressions', nextStep: 'heart_cpr_compress', tone: 'emergency' },
    ],
  },

  // ==================================================================
  // Section 09B: Road accident / Bleeding
  // ==================================================================
  road_safe: {
    id: 'road_safe',
    progress: { current: 1, total: 5, label: 'Road accident · Step 1 of 5' },
    heading: 'Make the surroundings safe.',
    illustrationSrc: publicAsset('assets/illustrations/05_road_accident_scene_safety.png'),
    illustrationAlt: 'Roadside accident car marked safely with traffic cone and warning triangle',
    bullets: [
      'Keep clear of moving traffic, fire, fuel leaks, and sharp glass.',
      'Share exact accident location and number of injured on 112.',
      'Ask someone nearby to bring a first-aid kit and gloves if available.',
    ],
    nextStep: 'road_find_bleeding',
    nextLabel: 'Next',
  },
  road_find_bleeding: {
    id: 'road_find_bleeding',
    progress: { current: 2, total: 5, label: 'Road accident · Step 2 of 5' },
    heading: 'Identify visible bleeding.',
    instruction: 'Look for heavy external bleeding without moving the person unnecessarily.',
    illustrationSrc: publicAsset('assets/illustrations/05_road_accident_scene_safety.png'),
    illustrationAlt: 'Safe roadside accident area kept clear while assessing injuries',
    cautionNote:
      'Avoid unnecessary movement when a head, neck, or spinal injury is suspected unless there is immediate danger.',
    options: [
      { label: 'Heavy bleeding visible', nextStep: 'road_direct_pressure', tone: 'emergency' },
      { label: 'Object stuck in wound', nextStep: 'road_embedded_object', tone: 'teal' },
      { label: 'No heavy bleeding / Not sure', nextStep: 'road_spinal_still', tone: 'primary' },
    ],
  },
  road_direct_pressure: {
    id: 'road_direct_pressure',
    progress: { current: 3, total: 5, label: 'Bleeding control · Step 3 of 5' },
    heading: 'Apply firm direct pressure.',
    illustrationSrc: publicAsset('assets/illustrations/04_direct_pressure_bleeding.png'),
    illustrationAlt: 'Gloved hand applying continuous firm direct pressure with clean gauze',
    bullets: [
      'Place clean gauze or cloth directly over the wound.',
      'Apply firm, continuous pressure.',
      'Keep pressing until bleeding stops or responders take over.',
    ],
    options: [
      { label: 'Object stuck in wound?', nextStep: 'road_embedded_object', tone: 'secondary' },
      { label: 'Blood soaks through pad', nextStep: 'road_bleeding_continues', tone: 'emergency' },
    ],
    nextStep: 'road_secure_dressing',
    nextLabel: 'Secure pad',
  },
  road_embedded_object: {
    id: 'road_embedded_object',
    heading: 'Do not remove embedded objects.',
    illustrationSrc: publicAsset('assets/illustrations/04_direct_pressure_bleeding.png'),
    illustrationAlt: 'Clean gauze positioned carefully without removing a stuck object',
    cautionNote:
      'Never pull out embedded glass, metal, or debris. Apply firm pressure around the edges instead.',
    bullets: [
      'Pad cleanly around the sides of the embedded object.',
      'Press gently around the object, never directly onto it.',
      'Keep the person still until 112 responders take over.',
    ],
    nextStep: 'road_monitor',
    nextLabel: 'Stay & monitor',
  },
  road_secure_dressing: {
    id: 'road_secure_dressing',
    progress: { current: 4, total: 5, label: 'Bandage · Step 4 of 5' },
    heading: 'Secure the dressing.',
    instruction:
      'Once bleeding is controlled, wrap a roller or pressure bandage over the original pad.',
    illustrationSrc: publicAsset('assets/illustrations/04_direct_pressure_bleeding.png'),
    illustrationAlt: 'Clean gauze dressing held firmly in position',
    bullets: [
      'Hold the original pad in place with snug pressure.',
      'Do not remove the original gauze unnecessarily.',
    ],
    options: [
      {
        label: 'Blood soaks through dressing',
        nextStep: 'road_bleeding_continues',
        tone: 'emergency',
      },
    ],
    nextStep: 'road_monitor',
    nextLabel: 'Next',
  },
  road_bleeding_continues: {
    id: 'road_bleeding_continues',
    heading: 'Add another pad on top.',
    illustrationSrc: publicAsset('assets/illustrations/04_direct_pressure_bleeding.png'),
    illustrationAlt: 'Continuous firm pressure held on layered clean gauze pads',
    cautionNote:
      'Tourniquet use or wound packing requires trained personnel or 112 emergency-operator guidance and is not a routine beginner action.',
    bullets: [
      'Maintain continuous pressure. Add a fresh pad on top without removing the soaked original.',
      'Never remove an embedded object. Apply pressure around it.',
    ],
    nextStep: 'road_monitor',
    nextLabel: 'Stay & monitor',
  },
  road_spinal_still: {
    id: 'road_spinal_still',
    heading: 'Avoid unnecessary movement.',
    illustrationSrc: publicAsset('assets/illustrations/07_stay_with_patient.png'),
    illustrationAlt: 'Helper staying beside injured person without moving head or spine',
    cautionNote:
      'Keep head, neck, and back still when a spinal injury is possible unless there is immediate danger.',
    bullets: [
      'Reassure them calmly without changing their position.',
      'Wait for 112 responders to examine them.',
    ],
    nextStep: 'road_monitor',
    nextLabel: 'Next',
  },
  road_monitor: {
    id: 'road_monitor',
    progress: { current: 5, total: 5, label: 'Ongoing care · Step 5 of 5' },
    heading: 'Keep warm and monitor.',
    illustrationSrc: publicAsset('assets/illustrations/07_stay_with_patient.png'),
    illustrationAlt: 'Companion covering and monitoring injured adult calmly',
    bullets: [
      'Keep the injured person warm and stay beside them.',
      'Monitor responsiveness and breathing continuously.',
      'Update 112 on speaker if anything changes.',
    ],
    options: [
      { label: 'Stopped breathing normally?', nextStep: 'heart_cpr_setup', tone: 'emergency' },
    ],
  },

  // ==================================================================
  // Section 09C: Not sure flow (Non-diagnostic safety triage)
  // ==================================================================
  unsure_safe: {
    id: 'unsure_safe',
    progress: { current: 1, total: 2, label: 'Guided safety triage · Step 1 of 2' },
    heading: 'Ensure scene safety first.',
    instruction:
      'You do not need to diagnose a medical cause. Check surroundings before stepping closer.',
    illustrationSrc: publicAsset('assets/illustrations/05_road_accident_scene_safety.png'),
    illustrationAlt: 'Hazard scene checked for traffic or dangers before approaching',
    bullets: [
      'Watch for traffic, fire, leaking fuel, electrical hazards, or glass.',
      'Follow the 112 emergency operator on speakerphone.',
      'Next, check responsiveness and normal breathing.',
    ],
    nextStep: 'heart_awake_q',
    nextLabel: 'Check responsiveness',
  },
};
