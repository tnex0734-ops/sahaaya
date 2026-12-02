import { publicAsset } from '@/lib/assets';
import type { GuidanceStepId, Language } from '@/types/sahaaya';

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
  metrics?: string[];
  cautionNote?: string;
  illustrationSrc: string;
  illustrationAlt: string;
  showCompressionCue?: boolean;
  options?: GuidanceOption[];
  nextStep?: GuidanceStepId;
  nextLabel?: string;
}

export const GUIDANCE_STEPS: Record<GuidanceStepId, GuidanceStepSpec> = {
  // ==================================================================
  // Heart emergency — responsive & unresponsive/CPR/AED branches
  // ==================================================================
  heart_signs: {
    id: 'heart_signs',
    heading: 'Could this be a heart emergency?',
    instruction:
      'Chest discomfort, arm or jaw pain, breathlessness, or sweating? Treat it seriously. Not a diagnosis.',
    illustrationSrc: publicAsset('assets/illustrations/01_chest_pain_symptoms.webp'),
    illustrationAlt: 'Adult experiencing chest discomfort, breathlessness, or upper-body pain',
    nextStep: 'heart_call_reminder',
    nextLabel: 'Next',
  },
  heart_call_reminder: {
    id: 'heart_call_reminder',
    heading: 'Keep 112 on speaker.',
    instruction: 'Share your nearest landmark and ask someone nearby to bring an AED.',
    illustrationSrc: publicAsset('assets/illustrations/03_call_112.webp'),
    illustrationAlt: 'Person speaking with 112 emergency operator on mobile phone',
    nextStep: 'heart_awake_q',
    nextLabel: 'Check response',
  },
  heart_awake_q: {
    id: 'heart_awake_q',
    heading: 'Are they responding?',
    instruction: 'Speak loudly and gently tap their shoulder.',
    illustrationSrc: publicAsset('assets/illustrations/02_check_responsiveness.webp'),
    illustrationAlt:
      'Helper speaking clearly and tapping an adult shoulder to check responsiveness',
    options: [
      { label: 'Yes', nextStep: 'heart_rest', tone: 'primary' },
      { label: 'No', nextStep: 'heart_breathing_q', tone: 'emergency' },
      { label: 'Not sure', nextStep: 'heart_unsure_check', tone: 'teal' },
    ],
  },
  heart_unsure_check: {
    id: 'heart_unsure_check',
    heading: 'Check response and breathing.',
    instruction:
      'Tap their shoulder gently and watch chest rise for up to 10 seconds with 112 on speaker.',
    illustrationSrc: publicAsset('assets/illustrations/06_check_breathing.webp'),
    illustrationAlt: 'Helper leaning close to watch chest rise and check normal breathing',
    options: [
      { label: 'Responding / breathing normally', nextStep: 'heart_rest', tone: 'primary' },
      {
        label: 'Unresponsive or not breathing normally',
        nextStep: 'heart_breathing_q',
        tone: 'emergency',
      },
    ],
  },
  heart_rest: {
    id: 'heart_rest',
    progress: { current: 1, total: 3, label: 'Responsive care · Step 1 of 3' },
    heading: 'Help them rest.',
    instruction: 'Help them sit comfortably and stop all physical activity.',
    illustrationSrc: publicAsset('assets/illustrations/04_help_them_rest.webp'),
    illustrationAlt: 'Seated responsive adult resting calmly upright with companion support',
    cautionNote:
      'Do not force them flat. Leave aspirin or any medication decisions to 112 or their own prescription.',
    nextStep: 'heart_comfortable',
    nextLabel: 'Next',
  },
  heart_comfortable: {
    id: 'heart_comfortable',
    progress: { current: 2, total: 3, label: 'Responsive care · Step 2 of 3' },
    heading: 'Make them comfortable.',
    instruction: 'Loosen tight clothing around the neck or waist and reassure them calmly.',
    illustrationSrc: publicAsset('assets/illustrations/04_help_them_rest.webp'),
    illustrationAlt: 'Companion reassuring a resting adult seated comfortably',
    nextStep: 'heart_keep_watching',
    nextLabel: 'Next',
  },
  heart_keep_watching: {
    id: 'heart_keep_watching',
    progress: { current: 3, total: 3, label: 'Responsive care · Step 3 of 3' },
    heading: 'Stay with them.',
    instruction:
      'Watch their breathing and response continuously. Do not perform chest compressions while awake and breathing.',
    illustrationSrc: publicAsset('assets/illustrations/05_stay_with_person.webp'),
    illustrationAlt: 'Companion staying beside resting adult and watching breathing closely',
    options: [
      { label: 'If they stop responding', nextStep: 'heart_breathing_q', tone: 'emergency' },
    ],
  },
  heart_breathing_q: {
    id: 'heart_breathing_q',
    heading: 'Check their breathing.',
    instruction: 'Look for normal breathing for no more than 10 seconds. Gasping is not normal.',
    illustrationSrc: publicAsset('assets/illustrations/06_check_breathing.webp'),
    illustrationAlt: 'Helper checking closely for normal chest movement for 10 seconds',
    options: [
      { label: 'Yes', nextStep: 'heart_normal_breathing_wait', tone: 'primary' },
      { label: 'No / Only gasping', nextStep: 'heart_cpr_setup', tone: 'emergency' },
      { label: 'Not sure', nextStep: 'heart_breathing_unsure', tone: 'teal' },
    ],
  },
  heart_normal_breathing_wait: {
    id: 'heart_normal_breathing_wait',
    heading: 'Do not start chest compressions.',
    instruction: 'Stay beside them, watch breathing closely, and follow 112 operator guidance.',
    illustrationSrc: publicAsset('assets/illustrations/05_stay_with_person.webp'),
    illustrationAlt: 'Helper staying beside an unresponsive adult who is breathing normally',
    cautionNote: 'Consider possible trauma before moving them.',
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
    heading: 'Check closely with 112.',
    instruction:
      'Watch chest rise for up to 10 seconds. Start compressions only if not breathing normally.',
    illustrationSrc: publicAsset('assets/illustrations/06_check_breathing.webp'),
    illustrationAlt: 'Helper observing adult chest closely for normal breathing',
    options: [
      { label: 'No / Only gasping', nextStep: 'heart_cpr_setup', tone: 'emergency' },
      { label: 'Breathing normally', nextStep: 'heart_normal_breathing_wait', tone: 'secondary' },
    ],
  },
  heart_cpr_setup: {
    id: 'heart_cpr_setup',
    progress: { current: 1, total: 2, label: 'Adult CPR · Step 1 of 2' },
    heading: 'Place your hands.',
    instruction:
      'Place the heel of one hand at the centre of the adult chest, other hand on top, elbows straight.',
    illustrationSrc: publicAsset('assets/illustrations/07_cpr_hand_placement.webp'),
    illustrationAlt: 'Correct hand placement on the centre of an adult chest',
    cautionNote: 'Adult cardiac-arrest guidance only. Do not use for children or infants.',
    nextStep: 'heart_cpr_compress',
    nextLabel: 'Start CPR',
  },
  heart_cpr_compress: {
    id: 'heart_cpr_compress',
    progress: { current: 2, total: 2, label: 'Adult CPR · Step 2 of 2' },
    heading: 'Push hard and fast.',
    instruction: 'Keep a steady rhythm with complete chest recoil after each push.',
    illustrationSrc: publicAsset('assets/illustrations/08_adult_chest_compressions.webp'),
    illustrationAlt:
      'Rescuer performing adult chest compressions with straight arms at the centre of the chest',
    metrics: ['100–120 / min', '5–6 cm depth', 'Full chest recoil'],
    cautionNote: 'Adult CPR only. Follow the AED and 112 operator.',
    showCompressionCue: true,
    options: [{ label: 'AED arrived: View AED steps', nextStep: 'heart_aed', tone: 'teal' }],
  },
  heart_aed: {
    id: 'heart_aed',
    heading: 'Use an AED if available.',
    instruction: 'Turn it on, attach pads to bare dry skin, and follow its voice prompts.',
    illustrationSrc: publicAsset('assets/illustrations/09_use_aed.webp'),
    illustrationAlt: 'Helper opening an AED and placing electrode pads on bare chest',
    options: [
      { label: 'Back to chest compressions', nextStep: 'heart_cpr_compress', tone: 'emergency' },
    ],
  },

  // ==================================================================
  // Road accident / bleeding control
  // ==================================================================
  road_safe: {
    id: 'road_safe',
    progress: { current: 1, total: 5, label: 'Road accident · Step 1 of 5' },
    heading: 'Stay safe first.',
    instruction: 'Stay clear of traffic, fuel leaks, fire, and broken glass.',
    illustrationSrc: publicAsset('assets/illustrations/10_scene_safety.webp'),
    illustrationAlt: 'Bystander in safety vest halting oncoming traffic beside hazard warning sign',
    nextStep: 'road_find_bleeding',
    nextLabel: 'Next',
  },
  road_find_bleeding: {
    id: 'road_find_bleeding',
    progress: { current: 2, total: 5, label: 'Road accident · Step 2 of 5' },
    heading: 'Find the bleeding.',
    instruction: 'Check where the blood is coming from without moving them unnecessarily.',
    illustrationSrc: publicAsset('assets/illustrations/11_check_bleeding.webp'),
    illustrationAlt: 'Helper inspecting an injured limb carefully for visible external bleeding',
    cautionNote: 'Avoid moving the head, neck, or spine if injury is suspected.',
    options: [
      { label: 'Heavy bleeding visible', nextStep: 'road_direct_pressure', tone: 'emergency' },
      { label: 'Object stuck in wound', nextStep: 'road_embedded_object', tone: 'teal' },
      { label: 'No heavy bleeding / Not sure', nextStep: 'road_spinal_still', tone: 'primary' },
    ],
  },
  road_direct_pressure: {
    id: 'road_direct_pressure',
    progress: { current: 3, total: 5, label: 'Bleeding · Step 3 of 5' },
    heading: 'Press firmly.',
    instruction: 'Use clean gauze or cloth directly over the wound until bleeding stops.',
    illustrationSrc: publicAsset('assets/illustrations/12_apply_direct_pressure.webp'),
    illustrationAlt: 'Gloved hands applying firm continuous direct pressure with clean gauze',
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
    instruction: 'Do not remove it. Pad cleanly and press firmly around the sides.',
    illustrationSrc: publicAsset('assets/illustrations/12_apply_direct_pressure.webp'),
    illustrationAlt: 'Gloved hands pressing carefully around a wound without pulling objects out',
    nextStep: 'road_monitor',
    nextLabel: 'Stay & monitor',
  },
  road_secure_dressing: {
    id: 'road_secure_dressing',
    progress: { current: 4, total: 5, label: 'Bandage · Step 4 of 5' },
    heading: 'Secure the dressing.',
    instruction: 'Keep pressure and wrap a bandage once bleeding is controlled.',
    illustrationSrc: publicAsset('assets/illustrations/13_secure_dressing.webp'),
    illustrationAlt: 'Clean bandage wrapped securely around an injured arm',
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
    instruction: 'Keep pressing; add another pad without removing the first.',
    illustrationSrc: publicAsset('assets/illustrations/12_apply_direct_pressure.webp'),
    illustrationAlt: 'Gloved hands maintaining firm continuous pressure over layered gauze pads',
    cautionNote:
      'Tourniquet or wound packing requires trained-person or 112 operator guidance and is not a beginner default.',
    nextStep: 'road_monitor',
    nextLabel: 'Stay & monitor',
  },
  road_spinal_still: {
    id: 'road_spinal_still',
    heading: 'Avoid unnecessary movement.',
    instruction: 'Keep their head, neck, and back still while waiting for 112.',
    illustrationSrc: publicAsset('assets/illustrations/14_monitor_injured_person.webp'),
    illustrationAlt: 'Helper watching an injured person kept still until responders arrive',
    nextStep: 'road_monitor',
    nextLabel: 'Next',
  },
  road_monitor: {
    id: 'road_monitor',
    progress: { current: 5, total: 5, label: 'Ongoing care · Step 5 of 5' },
    heading: 'Stay with them.',
    instruction: 'Keep them warm and watch their breathing continuously.',
    illustrationSrc: publicAsset('assets/illustrations/14_monitor_injured_person.webp'),
    illustrationAlt: 'Helper monitoring an injured adult calmly until 112 arrives',
    options: [
      { label: 'Stopped breathing normally?', nextStep: 'heart_cpr_setup', tone: 'emergency' },
    ],
  },

  // ==================================================================
  // Not sure flow (Non-diagnostic safety triage)
  // ==================================================================
  unsure_safe: {
    id: 'unsure_safe',
    progress: { current: 1, total: 2, label: 'Safety triage · Step 1 of 2' },
    heading: 'Not sure what happened?',
    instruction: "That's okay. Stay clear of hazards and let's check response with 112 on speaker.",
    illustrationSrc: publicAsset('assets/illustrations/15_not_sure.webp'),
    illustrationAlt: 'Bystander pausing calmly to orient and follow 112 safety triage',
    nextStep: 'heart_awake_q',
    nextLabel: 'Check response',
  },
};

type LocalizedStepText = {
  heading?: string;
  instruction?: string;
  cautionNote?: string;
  nextLabel?: string;
  progressLabel?: string;
  metrics?: string[];
  optionLabels?: string[];
};

const LOCALIZED_STEPS: Partial<
  Record<Language, Partial<Record<GuidanceStepId, LocalizedStepText>>>
> = {
  hi: {
    heart_signs: {
      heading: 'क्या यह हृदय आपातकाल हो सकता है?',
      instruction: 'सीने में दबाव, सांस फूलना या पसीना आए तो इसे गंभीर मानें। यह निदान नहीं है।',
      nextLabel: 'आगे',
    },
    heart_call_reminder: {
      heading: '112 को स्पीकर पर रखें।',
      instruction: 'अपना नज़दीकी स्थान बताएँ और पास किसी से AED लाने को कहें।',
      nextLabel: 'प्रतिक्रिया जाँचें',
    },
    heart_awake_q: {
      heading: 'क्या वे प्रतिक्रिया दे रहे हैं?',
      instruction: 'तेज़ आवाज़ में पूछें और धीरे से कंधा थपथपाएँ।',
      optionLabels: ['हाँ', 'नहीं', 'पक्का नहीं'],
    },
    heart_rest: {
      progressLabel: 'सचेत देखभाल · चरण 1 / 3',
      heading: 'उन्हें आराम से बैठाएँ।',
      instruction: 'सहारा देकर आराम से बैठाएँ और सारी शारीरिक गतिविधि रोक दें।',
      cautionNote: 'सीधा लिटाने का दबाव न डालें। दवा का निर्णय 112 या उनके डॉक्टर के अनुसार ही लें।',
      nextLabel: 'आगे',
    },
    heart_comfortable: {
      progressLabel: 'सचेत देखभाल · चरण 2 / 3',
      heading: 'कपड़े ढीले करें।',
      instruction: 'गले या कमर के कसे कपड़े ढीले करें और शांत रहकर दिलासा दें।',
      nextLabel: 'आगे',
    },
    heart_keep_watching: {
      progressLabel: 'सचेत देखभाल · चरण 3 / 3',
      heading: 'उनके पास रहें।',
      instruction: 'सांस और होश लगातार देखते रहें। सचेत व सांस लेते व्यक्ति को CPR न दें।',
      optionLabels: ['यदि प्रतिक्रिया बंद हो जाए'],
    },
    heart_breathing_q: {
      heading: 'सांस जाँचें।',
      instruction: 'अधिकतम 10 सेकंड सामान्य सांस देखें। हाँफना सामान्य सांस नहीं है।',
      optionLabels: ['हाँ', 'नहीं / केवल हाँफ रहे हैं', 'पक्का नहीं'],
    },
    heart_cpr_setup: {
      progressLabel: 'वयस्क CPR · चरण 1 / 2',
      heading: 'हाथ सही जगह रखें।',
      instruction: 'वयस्क की छाती के बीच में हथेली रखें, दूसरा हाथ ऊपर रखें, कोहनियाँ सीधी रखें।',
      cautionNote: 'केवल वयस्कों के लिए। बच्चों या शिशुओं पर उपयोग न करें।',
      nextLabel: 'CPR शुरू करें',
    },
    heart_cpr_compress: {
      progressLabel: 'वयस्क CPR · चरण 2 / 2',
      heading: 'तेज़ और गहरा दबाव दें।',
      instruction: 'हर दबाव के बाद छाती को पूरा ऊपर आने दें।',
      metrics: ['100–120 / मिनट', '5–6 सेमी गहराई', 'पूरा रीकॉइल'],
      cautionNote: 'केवल वयस्क CPR। AED व 112 निर्देश का पालन करें।',
      optionLabels: ['AED आ गया: चरण देखें'],
    },
    heart_aed: {
      heading: 'AED उपलब्ध हो तो उपयोग करें।',
      instruction: 'इसे चालू करें, सूखी त्वचा पर पैड लगाएँ और आवाज़ निर्देश सुनें।',
      optionLabels: ['छाती दबाव पर लौटें'],
    },
    road_safe: {
      progressLabel: 'सड़क दुर्घटना · चरण 1 / 5',
      heading: 'पहले सुरक्षित रहें।',
      instruction: 'चलते ट्रैफ़िक, ईंधन रिसाव, आग और काँच से दूर रहें।',
      nextLabel: 'आगे',
    },
    road_find_bleeding: {
      progressLabel: 'सड़क दुर्घटना · चरण 2 / 5',
      heading: 'रक्तस्राव पहचानें।',
      instruction: 'व्यक्ति को बिना हिलाए देखें कि खून कहाँ से बह रहा है।',
      cautionNote: 'चोट की आशंका हो तो सिर, गर्दन या रीढ़ न हिलाएँ।',
      optionLabels: ['तेज़ रक्तस्राव दिख रहा है', 'घाव में कोई चीज़ धँसी है', 'तेज़ रक्तस्राव नहीं / पता नहीं'],
    },
    road_direct_pressure: {
      progressLabel: 'रक्तस्राव · चरण 3 / 5',
      heading: 'मज़बूती से दबाएँ।',
      instruction: 'साफ़ कपड़े या गॉज़ से घाव पर लगातार सीधा दबाव डालें।',
      optionLabels: ['घाव में कोई वस्तु धँसी है?', 'पट्टी से खून रिस रहा है'],
      nextLabel: 'पट्टी बाँधें',
    },
    road_secure_dressing: {
      progressLabel: 'पट्टी · चरण 4 / 5',
      heading: 'पट्टी सुरक्षित बाँधें।',
      instruction: 'खून रुकने पर मूल गॉज़ के ऊपर पट्टी लपेटें।',
      optionLabels: ['पट्टी से खून बहता रहे'],
      nextLabel: 'आगे',
    },
    road_monitor: {
      progressLabel: 'देखभाल · चरण 5 / 5',
      heading: 'उनके पास रहें।',
      instruction: 'घायल व्यक्ति को गर्म रखें और सांस लगातार देखते रहें।',
      optionLabels: ['सांस लेना बंद हो गया?'],
    },
    unsure_safe: {
      progressLabel: 'सुरक्षा जाँच · चरण 1 / 2',
      heading: 'पक्का नहीं पता क्या हुआ?',
      instruction: 'कोई बात नहीं। खतरों से दूर रहें और 112 के साथ प्रतिक्रिया जाँचें।',
      nextLabel: 'प्रतिक्रिया जाँचें',
    },
  },
  te: {
    heart_signs: {
      heading: 'ఇది గుండె అత్యవసర పరిస్థితి కావచ్చా?',
      instruction: 'ఛాతీ నొప్పి, శ్వాస ఆడకపోవడం లేదా చెమటలు ఉంటే తీవ్రంగా పరిగణించండి. ఇది నిర్ధారణ కాదు.',
      nextLabel: 'తర్వాత',
    },
    heart_call_reminder: {
      heading: '112 ను స్పీకర్‌పై ఉంచండి.',
      instruction: 'దగ్గరి ల్యాండ్‌మార్క్ చెప్పి, ఎవరైనా AED తెచ్చేలా సహాయం కోరండి.',
      nextLabel: 'స్పందన చూడండి',
    },
    heart_awake_q: {
      heading: 'వారు స్పందిస్తున్నారా?',
      instruction: 'గట్టిగా మాట్లాడి, మెల్లగా భుజం తట్టండి.',
      optionLabels: ['అవును', 'లేదు', 'తెలియదు'],
    },
    heart_rest: {
      progressLabel: 'జాగ్రత్త · దశ 1 / 3',
      heading: 'వారిని విశ్రాంతిగా కూర్చోబెట్టండి.',
      instruction: 'సౌకర్యవంతంగా కూర్చోబెట్టి అన్ని పనులు ఆపివేయండి.',
      cautionNote: 'బలవంతంగా పడుకోబెట్టవద్దు. మందుల నిర్ణయాలు 112 లేదా వారి ప్రిస్క్రిప్షన్‌కు వదిలేయండి.',
      nextLabel: 'తర్వాత',
    },
    heart_comfortable: {
      progressLabel: 'జాగ్రత్త · దశ 2 / 3',
      heading: 'సౌకర్యంగా ఉంచండి.',
      instruction: 'మెడ, నడుము దగ్గర బిగుతు దుస్తులు వదులు చేసి ధైర్యం చెప్పండి.',
      nextLabel: 'తర్వాత',
    },
    heart_keep_watching: {
      progressLabel: 'జాగ్రత్త · దశ 3 / 3',
      heading: 'వారి దగ్గరే ఉండండి.',
      instruction: 'శ్వాస మరియు స్పందనను గమనిస్తూ ఉండండి. స్పందిస్తున్న వారికి CPR చేయవద్దు.',
      optionLabels: ['స్పందన ఆగిపోతే'],
    },
    heart_breathing_q: {
      heading: 'శ్వాస గమనించండి.',
      instruction: 'గరిష్టంగా 10 సెకన్లు సాధారణ శ్వాస చూడండి. ఎగశ్వాస సాధారణం కాదు.',
      optionLabels: ['అవును', 'లేదు / ఎగశ్వాస మాత్రమే', 'తెలియదు'],
    },
    heart_cpr_setup: {
      progressLabel: 'పెద్దవారి CPR · దశ 1 / 2',
      heading: 'చేతులు సరిగ్గా ఉంచండి.',
      instruction: 'ఛాతీ మధ్యలో ఒక అరచేయి మడమ ఉంచి, రెండో చేయి పైన పెట్టి మోచేతులు నిటారుగా ఉంచండి.',
      cautionNote: 'పెద్దవారికి మాత్రమే. పిల్లలు లేదా శిశువులకు వాడవద్దు.',
      nextLabel: 'CPR ప్రారంభించండి',
    },
    heart_cpr_compress: {
      progressLabel: 'పెద్దవారి CPR · దశ 2 / 2',
      heading: 'గట్టిగా, వేగంగా నొక్కండి.',
      instruction: 'ప్రతిసారి ఛాతీ పూర్తిగా పైకి వచ్చేలా స్థిరమైన లయతో నొక్కండి.',
      metrics: ['100–120 / నిమిషం', '5–6 సెం.మీ లోతు', 'పూర్తి రీకాయిల్'],
      cautionNote: 'పెద్దవారి CPR మాత్రమే. AED మరియు 112 సూచనలు పాటించండి.',
      optionLabels: ['AED వచ్చింది: దశలు చూడండి'],
    },
    heart_aed: {
      heading: 'AED అందుబాటులో ఉంటే వాడండి.',
      instruction: 'ఆన్ చేసి, పొడి చర్మంపై ప్యాడ్‌లు అతికించి వాయిస్ సూచనలు పాటించండి.',
      optionLabels: ['ఛాతీ ఒత్తిళ్లకు తిరిగి వెళ్ళండి'],
    },
    road_safe: {
      progressLabel: 'రోడ్డు ప్రమాదం · దశ 1 / 5',
      heading: 'ముందు సురక్షితంగా ఉండండి.',
      instruction: 'ట్రాఫిక్, ఇంధన లీకేజీ, మంటలు మరియు గాజు ముక్కలకు దూరంగా ఉండండి.',
      nextLabel: 'తర్వాత',
    },
    road_find_bleeding: {
      progressLabel: 'రోడ్డు ప్రమాదం · దశ 2 / 5',
      heading: 'రక్తస్రావాన్ని గుర్తించండి.',
      instruction: 'వారిని అనవసరంగా కదపకుండా రక్తం ఎక్కడి నుండి వస్తుందో చూడండి.',
      cautionNote: 'తల, మెడ లేదా వెన్నెముక గాయం అనుమానం ఉంటే కదపవద్దు.',
      optionLabels: ['తీవ్రమైన రక్తస్రావం ఉంది', 'గాయంలో వస్తువు ఇరుక్కుంది', 'తీవ్ర రక్తస్రావం లేదు / తెలియదు'],
    },
    road_direct_pressure: {
      progressLabel: 'రక్తస్రావం · దశ 3 / 5',
      heading: 'గట్టిగా నొక్కండి.',
      instruction: 'రక్తం ఆగే వరకు శుభ్రమైన గాజు లేదా గుడ్డతో గాయంపై నిరంతర ఒత్తిడి ఉంచండి.',
      optionLabels: ['గాయంలో వస్తువు ఉందా?', 'ప్యాడ్‌లో రక్తం తడిసిపోతోంది'],
      nextLabel: 'ప్యాడ్ కట్టండి',
    },
    road_secure_dressing: {
      progressLabel: 'కట్టు · దశ 4 / 5',
      heading: 'కట్టును భద్రపరచండి.',
      instruction: 'రక్తస్రావం తగ్గిన తర్వాత ఒత్తిడి కొనసాగిస్తూ బ్యాండేజ్ చుట్టండి.',
      optionLabels: ['కట్టు ద్వారా రక్తం కారుతుంటే'],
      nextLabel: 'తర్వాత',
    },
    road_monitor: {
      progressLabel: 'పర్యవేక్షణ · దశ 5 / 5',
      heading: 'వారి దగ్గరే ఉండండి.',
      instruction: 'గాయపడిన వారిని వెచ్చగా ఉంచి శ్వాసను నిరంతరం గమనించండి.',
      optionLabels: ['శ్వాస ఆగిపోయిందా?'],
    },
    unsure_safe: {
      progressLabel: 'సురక్షిత తనిఖీ · దశ 1 / 2',
      heading: 'ఏం జరిగిందో స్పష్టంగా తెలియదా?',
      instruction: 'పర్వాలేదు. ప్రమాదాలకు దూరంగా ఉండి 112 తో స్పందన తనిఖీ చేద్దాం.',
      nextLabel: 'స్పందన చూడండి',
    },
  },
};

export function getGuidanceStep(stepId: GuidanceStepId, language: Language): GuidanceStepSpec {
  const base = GUIDANCE_STEPS[stepId];
  if (language === 'en') return base;
  const tr = LOCALIZED_STEPS[language]?.[stepId];
  if (!tr) return base;

  return {
    ...base,
    progress:
      base.progress && tr.progressLabel
        ? { ...base.progress, label: tr.progressLabel }
        : base.progress,
    heading: tr.heading ?? base.heading,
    instruction: tr.instruction ?? base.instruction,
    metrics: tr.metrics ?? base.metrics,
    cautionNote: tr.cautionNote ?? base.cautionNote,
    nextLabel: tr.nextLabel ?? base.nextLabel,
    options: base.options
      ? base.options.map((opt, idx) => ({
          ...opt,
          label: tr.optionLabels?.[idx] ?? opt.label,
        }))
      : undefined,
  };
}
