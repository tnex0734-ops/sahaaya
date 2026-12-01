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
  // Pathway A: Heart attack / Cardiac emergency
  // ==================================================================
  heart_signs: {
    id: 'heart_signs',
    heading: 'Could this be a heart emergency?',
    instruction: 'Treat suspected signs seriously. Do not try to diagnose.',
    illustrationSrc: publicAsset('assets/illustrations/01b_chest_pain_responsive_hero.png'),
    illustrationAlt:
      'Adult holding chest comfortably seated while companion speaks to 112 on phone',
    bullets: [
      'Chest pain, pressure, or tightness.',
      'Pain or discomfort in the arm, jaw, neck, or back.',
      'Difficulty breathing.',
      'Sweating, nausea, or unusual fatigue.',
      'Dizziness or light-headedness.',
    ],
    nextStep: 'heart_awake_q',
    nextLabel: 'Check awake',
  },
  heart_awake_q: {
    id: 'heart_awake_q',
    heading: 'Are they awake and responding?',
    instruction: 'Speak loudly and tap an adult shoulder gently.',
    illustrationSrc: publicAsset('assets/illustrations/07_stay_with_patient.png'),
    illustrationAlt: 'Companion speaking calmly and observing the person closely',
    options: [
      { label: 'Yes, awake', nextStep: 'heart_rest', tone: 'primary' },
      { label: 'No response', nextStep: 'heart_breathing_q', tone: 'emergency' },
      { label: 'Not sure', nextStep: 'heart_unsure_check', tone: 'teal' },
    ],
  },
  heart_unsure_check: {
    id: 'heart_unsure_check',
    heading: 'Speak loudly and watch their chest.',
    instruction:
      'Tap an adult shoulder firmly and look for normal breathing for up to 10 seconds while listening to the 112 operator.',
    options: [
      { label: 'Yes, awake / breathing normally', nextStep: 'heart_rest', tone: 'primary' },
      {
        label: 'No response / unclear breathing',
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
    illustrationAlt: 'Person resting upright in a supported chair with companion nearby',
    cautionNote:
      "Leave aspirin or any medication decisions to the 112 operator or the person's own emergency prescription.",
    bullets: [
      'Help them sit in a comfortable, supported position.',
      'Stop all physical activity right away.',
      'Do not make them walk or drive.',
    ],
    nextStep: 'heart_comfortable',
    nextLabel: 'Next',
  },
  heart_comfortable: {
    id: 'heart_comfortable',
    progress: { current: 2, total: 3, label: 'Responsive heart care · Step 2 of 3' },
    heading: 'Make them comfortable.',
    instruction: 'Keep the environment calm while emergency responders are on the way.',
    bullets: [
      'Loosen tight collars, belts, or uncomfortable clothing.',
      'Stay beside them and reassure them calmly.',
      'Keep them from getting too cold or overheated.',
    ],
    nextStep: 'heart_keep_watching',
    nextLabel: 'Next',
  },
  heart_keep_watching: {
    id: 'heart_keep_watching',
    progress: { current: 3, total: 3, label: 'Responsive heart care · Step 3 of 3' },
    heading: 'Keep watching.',
    illustrationSrc: publicAsset('assets/illustrations/07_stay_with_patient.png'),
    illustrationAlt: 'Companion staying beside resting adult and watching breathing',
    bullets: [
      'Monitor their breathing and responsiveness continuously.',
      'Keep 112 communication available on speakerphone.',
      "Follow the emergency operator's instructions until responders take over.",
    ],
    options: [
      { label: 'If they stop responding', nextStep: 'heart_breathing_q', tone: 'emergency' },
    ],
  },
  heart_breathing_q: {
    id: 'heart_breathing_q',
    heading: 'Are they breathing normally?',
    instruction: 'Check for no more than 10 seconds. Occasional gasping is not normal breathing.',
    illustrationSrc: publicAsset('assets/illustrations/07_stay_with_patient.png'),
    illustrationAlt: 'Companion observing chest movement closely',
    options: [
      { label: 'Yes', nextStep: 'heart_normal_breathing_wait', tone: 'primary' },
      { label: 'No / Only gasping', nextStep: 'heart_cpr', tone: 'emergency' },
      { label: 'Not sure', nextStep: 'heart_breathing_unsure', tone: 'teal' },
    ],
  },
  heart_normal_breathing_wait: {
    id: 'heart_normal_breathing_wait',
    heading: 'Do not start chest compressions.',
    illustrationSrc: publicAsset('assets/illustrations/07_stay_with_patient.png'),
    illustrationAlt: 'Companion staying beside a breathing adult until help arrives',
    cautionNote:
      'Keep monitoring breathing constantly. Only use a recovery position if advised by 112 and no trauma is suspected.',
    bullets: [
      'Watch their chest and responsiveness without leaving them.',
      "Follow the 112 emergency operator's instructions.",
    ],
    options: [
      { label: 'Breathing stops or gasping starts', nextStep: 'heart_cpr', tone: 'emergency' },
    ],
  },
  heart_breathing_unsure: {
    id: 'heart_breathing_unsure',
    heading: 'Recheck breathing with 112 on speaker.',
    instruction:
      'Spend up to 10 seconds checking chest rise. Begin chest compressions only if not breathing normally or advised by 112.',
    options: [
      { label: 'Not breathing normally / Gasping', nextStep: 'heart_cpr', tone: 'emergency' },
      { label: 'Breathing normally', nextStep: 'heart_normal_breathing_wait', tone: 'secondary' },
    ],
  },
  heart_cpr: {
    id: 'heart_cpr',
    heading: 'Start chest compressions.',
    instruction: 'Place them on their back on a firm surface when safe. Kneel beside the chest.',
    illustrationSrc: publicAsset('assets/illustrations/02_adult_cpr_cardiac_arrest.png'),
    illustrationAlt:
      'Rescuer kneeling beside an unresponsive adult pushing at the centre of the chest with straight arms',
    containIllustration: true,
    cautionNote: 'Adult cardiac-arrest guidance only. Do not use for a child or infant.',
    bullets: [
      'Heel of one hand on the centre of the chest (lower half of breastbone); other hand on top, arms straight.',
      'Push hard and fast: 100-120 compressions per minute, about 5-6 cm depth, allowing full chest recoil.',
      'Ask someone nearby to bring an AED. Follow AED voice prompts and 112 operator until help takes over.',
    ],
    showCompressionCue: true,
    options: [{ label: 'AED arrived: View AED steps', nextStep: 'heart_aed', tone: 'teal' }],
  },
  heart_aed: {
    id: 'heart_aed',
    heading: 'Follow AED voice prompts.',
    instruction: 'Turn the AED on immediately when it arrives and keep interruption minimal.',
    illustrationSrc: publicAsset('assets/illustrations/03_aed_emergency_equipment.png'),
    illustrationAlt: 'Portable red AED emergency case with electrode pads',
    containIllustration: true,
    bullets: [
      'Turn on the AED and attach pads to a bare, dry chest as shown on the pads.',
      'Stay clear and make sure nobody touches the person while analysing or delivering a shock.',
      'Resume chest compressions immediately when prompted until responders take over.',
    ],
    options: [{ label: 'Back to chest compressions', nextStep: 'heart_cpr', tone: 'emergency' }],
  },

  // ==================================================================
  // Pathway B: Road accident / Bleeding injury
  // ==================================================================
  road_safe: {
    id: 'road_safe',
    progress: { current: 1, total: 5, label: 'Road accident · Step 1 of 5' },
    heading: 'Check your surroundings.',
    illustrationSrc: publicAsset('assets/illustrations/05_road_accident_scene_safety.png'),
    illustrationAlt: 'Roadside damaged car marked with warning cone and hazard triangle',
    bullets: [
      'Keep away from moving traffic.',
      'Watch for fire, leaking fuel, broken glass, or downed wires.',
      'Use disposable gloves or a clean barrier if available.',
      'Do not put yourself in danger.',
    ],
    nextStep: 'road_find_bleeding',
    nextLabel: 'Next',
  },
  road_find_bleeding: {
    id: 'road_find_bleeding',
    progress: { current: 2, total: 5, label: 'Road accident · Step 2 of 5' },
    heading: 'Where is the bleeding?',
    instruction:
      'Look for visible external bleeding across clothes or limbs without unnecessarily moving the person.',
    cautionNote:
      'Do not move someone with a possible head, neck, or spinal injury unless there is immediate danger or 112 requires it.',
    options: [
      { label: 'Heavy bleeding visible', nextStep: 'road_direct_pressure', tone: 'emergency' },
      { label: 'Object stuck in wound', nextStep: 'road_embedded_object', tone: 'teal' },
      { label: 'No heavy bleeding / Not sure', nextStep: 'road_spinal_still', tone: 'primary' },
    ],
  },
  road_direct_pressure: {
    id: 'road_direct_pressure',
    progress: { current: 3, total: 5, label: 'Bleeding control · Step 3 of 5' },
    heading: 'Press firmly on the wound.',
    illustrationSrc: publicAsset('assets/illustrations/04_direct_pressure_bleeding.png'),
    illustrationAlt: 'Gloved hand pressing clean folded gauze firmly onto a bleeding wound',
    bullets: [
      'Place sterile gauze or a clean cloth directly over the wound.',
      'Apply firm, continuous pressure.',
      'Support the injured limb on a firm surface where practical.',
      'Maintain pressure until bleeding stops or trained help takes over.',
    ],
    options: [
      { label: 'Object stuck in wound?', nextStep: 'road_embedded_object', tone: 'secondary' },
      {
        label: 'Bleeding soaks through pad',
        nextStep: 'road_bleeding_continues',
        tone: 'emergency',
      },
    ],
    nextStep: 'road_secure_dressing',
    nextLabel: 'Secure pad',
  },
  road_embedded_object: {
    id: 'road_embedded_object',
    heading: 'Never remove an embedded object.',
    illustrationSrc: publicAsset('assets/illustrations/04_direct_pressure_bleeding.png'),
    illustrationAlt: 'Clean gauze pressed carefully without pulling an object out of a wound',
    cautionNote:
      'Do not pull out glass, metal, or any object stuck in the wound. Press around it instead.',
    bullets: [
      'Build clean pads around the sides of the embedded object.',
      'Apply firm direct pressure around the object, never on top of it.',
      'Keep the injured area as still as possible until responders arrive.',
    ],
    nextStep: 'road_monitor',
    nextLabel: 'Stay & monitor',
  },
  road_secure_dressing: {
    id: 'road_secure_dressing',
    progress: { current: 4, total: 5, label: 'Bandage · Step 4 of 5' },
    heading: 'Keep the dressing in place.',
    instruction:
      'Once bleeding slows or stops, wrap a roller or pressure bandage over the original pad.',
    bullets: [
      'Apply enough steady pressure to hold the pad firmly.',
      'Do not remove the original cloth or gauze unnecessarily.',
    ],
    options: [
      {
        label: 'Bleeding starts soaking through',
        nextStep: 'road_bleeding_continues',
        tone: 'emergency',
      },
    ],
    nextStep: 'road_monitor',
    nextLabel: 'Stay & monitor',
  },
  road_bleeding_continues: {
    id: 'road_bleeding_continues',
    heading: 'Keep pressing and stack pads.',
    illustrationSrc: publicAsset('assets/illustrations/04_direct_pressure_bleeding.png'),
    illustrationAlt: 'Continuous direct pressure on gauze dressing over wound',
    cautionNote:
      'For life-threatening limb bleeding that will not stop, tourniquet use must be guided by a trained person or the 112 operator. Wound packing is not an ordinary novice step.',
    bullets: [
      'Maintain firm direct pressure. If blood soaks through, add another pad on top without removing the original.',
      'Never pull out an embedded object. Apply pressure around it.',
    ],
    nextStep: 'road_monitor',
    nextLabel: 'Stay & monitor',
  },
  road_spinal_still: {
    id: 'road_spinal_still',
    heading: 'Keep them still.',
    illustrationSrc: publicAsset('assets/illustrations/07_stay_with_patient.png'),
    illustrationAlt: 'Companion staying beside lying person without moving their head or neck',
    cautionNote:
      'Do not move someone with a suspected head, neck, or spinal injury unless there is immediate danger.',
    bullets: ['Speak calmly and help them stay still until emergency responders assess them.'],
    nextStep: 'road_monitor',
    nextLabel: 'Next',
  },
  road_monitor: {
    id: 'road_monitor',
    progress: { current: 5, total: 5, label: 'Ongoing care · Step 5 of 5' },
    heading: 'Stay and monitor.',
    illustrationSrc: publicAsset('assets/illustrations/07_stay_with_patient.png'),
    illustrationAlt: 'Companion covering and monitoring an injured adult calmly',
    bullets: [
      'Stay beside the injured person and keep them warm. Do not leave them alone.',
      'Monitor breathing and responsiveness; watch for pale, cool skin or dizziness.',
      'Keep updating 112 services if their condition changes.',
    ],
    options: [{ label: 'Stopped breathing normally?', nextStep: 'heart_cpr', tone: 'emergency' }],
  },

  // ==================================================================
  // Pathway C: Not sure — non-diagnostic guided triage
  // ==================================================================
  unsure_safe: {
    id: 'unsure_safe',
    progress: { current: 1, total: 2, label: 'Guided triage · Step 1 of 2' },
    heading: 'Check scene safety first.',
    instruction:
      'You do not need to diagnose the cause. Check the area is safe before stepping closer.',
    bullets: [
      'Look around for traffic, fire, fuel leaks, electrical hazards, or sharp glass.',
      'Stay on speaker with 112 if your call connected.',
      'Next, check whether the person is awake and breathing normally.',
    ],
    nextStep: 'heart_awake_q',
    nextLabel: 'Check awake',
  },
};
