import type { Language } from '@/types/sahaaya';

export interface UiCopy {
  brandName: string;
  nav: {
    back: string;
    next: string;
    home: string;
    setup: string;
    listen: string;
    stopAudio: string;
  };
  home: {
    heading: string;
    subtitle: string;
    sendSos: string;
    helpSomeone: string;
    demoNote: string;
  };
  selfSos: {
    heading: string;
    instruction: string;
    dialActive: string;
    dialAgain: string;
  };
  bystander: {
    selectHeading: string;
    heartOption: string;
    roadOption: string;
    unsureOption: string;
    callHeading: string;
    callInstructionHeart: string;
    callInstructionRoad: string;
    callInstructionUnsure: string;
    dialButton: string;
    dialStarted: string;
  };
  profile: {
    heading: string;
    nameLabel: string;
    namePlaceholder: string;
    contactsTitle: string;
    contactName: string;
    contactPhone: string;
    addContact: string;
    remove: string;
    healthLabel: string;
    healthPlaceholder: string;
  };
  demoControls: {
    title: string;
    subtitle: string;
    networkTitle: string;
    netOnline: string;
    netCellularOnly: string;
    netNoSignal: string;
    wearableButton: string;
    restartSimulation: string;
    confirmRestartTitle: string;
    confirmRestartBody: string;
    keepActive: string;
    confirmRestartAction: string;
    openProfile: string;
    close: string;
  };
}

export const UI_COPY: Record<Language, UiCopy> = {
  en: {
    brandName: 'Sahaaya',
    nav: {
      back: 'Back',
      next: 'Next',
      home: 'Home',
      setup: 'Demo setup and profile',
      listen: 'Listen',
      stopAudio: 'Stop',
    },
    home: {
      heading: 'Emergency help',
      subtitle: 'In-app 112 response demo and guided first aid.',
      sendSos: 'Send SOS',
      helpSomeone: 'Help someone else',
      demoNote: 'Simulated prototype complementing India 112 · First aid available offline.',
    },
    selfSos: {
      heading: 'Emergency SOS active (Demo)',
      instruction: 'Stay where you are safe. Follow the status bar at the top.',
      dialActive: '112 demo call active',
      dialAgain: 'Dial 112',
    },
    bystander: {
      selectHeading: 'What happened?',
      heartOption: 'Chest pain / Possible heart attack',
      roadOption: 'Road accident / Injury',
      unsureOption: 'Not sure',
      callHeading: 'Call for emergency help',
      callInstructionHeart:
        'Call 112 now, put it on speakerphone, and ask someone nearby to get an AED if available.',
      callInstructionRoad:
        'Call 112 on speaker, share your location and number of injured people, and ask someone to bring a first-aid kit.',
      callInstructionUnsure:
        'Call 112 first without waiting to diagnose. Use speakerphone so your hands remain free.',
      dialButton: 'Dial 112',
      dialStarted: '112 demo call active',
    },
    profile: {
      heading: 'Profile & contacts',
      nameLabel: 'Your name (optional)',
      namePlaceholder: 'e.g. Ramesh',
      contactsTitle: 'Emergency contacts (local only)',
      contactName: 'Contact name',
      contactPhone: 'Phone number',
      addContact: 'Add contact',
      remove: 'Remove',
      healthLabel: 'Optional medical note',
      healthPlaceholder: 'e.g. Insulin user, hard of hearing',
    },
    demoControls: {
      title: 'Setup & Demo Controls',
      subtitle: 'Manage local profile, wearable tests, or network failure states.',
      networkTitle: 'Network condition (Demo)',
      netOnline: 'Normal network (Data + Cellular)',
      netCellularOnly: 'Internet unavailable (Cellular only)',
      netNoSignal: 'No connection (Phone cannot connect)',
      wearableButton: 'Wearable / IoT emergency demo',
      restartSimulation: 'Restart demo simulation',
      confirmRestartTitle: 'End active emergency demo?',
      confirmRestartBody:
        'This resets the active 112 demo simulation and returns to the Home screen.',
      keepActive: 'Keep active',
      confirmRestartAction: 'Restart demo',
      openProfile: 'Emergency contacts & medical note',
      close: 'Close',
    },
  },
  hi: {
    brandName: 'सहाया',
    nav: {
      back: 'वापस',
      next: 'आगे',
      home: 'होम',
      setup: 'डेमो सेटअप',
      listen: 'सुनें',
      stopAudio: 'रोकें',
    },
    home: {
      heading: 'आपातकालीन मदद',
      subtitle: 'इन-ऐप 112 डेमो और प्राथमिक उपचार मार्गदर्शन।',
      sendSos: 'SOS भेजें',
      helpSomeone: 'किसी और की मदद करें',
      demoNote: 'भारत 112 के साथ डेमो प्रोटोटाइप · प्राथमिक उपचार ऑफ़लाइन उपलब्ध है।',
    },
    selfSos: {
      heading: 'SOS सक्रिय है (डेमो)',
      instruction: 'जहाँ सुरक्षित हों वहीं रहें। ऊपर स्थिति पट्टी देखें।',
      dialActive: '112 डेमो कॉल सक्रिय',
      dialAgain: '112 डायल करें',
    },
    bystander: {
      selectHeading: 'क्या हुआ है?',
      heartOption: 'सीने में दर्द / संभावित हार्ट अटैक',
      roadOption: 'सड़क दुर्घटना / चोट',
      unsureOption: 'पक्का नहीं पता',
      callHeading: 'मदद के लिए 112 कॉल करें',
      callInstructionHeart: 'अभी 112 कॉल करें, स्पीकर पर रखें और पास किसी से AED लाने को कहें।',
      callInstructionRoad: 'स्पीकर पर 112 कॉल करें, स्थान और घायलों की संख्या बताएँ, और फ़र्स्ट-एड किट मँगाएँ।',
      callInstructionUnsure: 'रोग पहचानने का इंतज़ार किए बिना पहले 112 कॉल करें। स्पीकर चालू रखें।',
      dialButton: '112 डायल करें',
      dialStarted: '112 डेमो कॉल सक्रिय',
    },
    profile: {
      heading: 'प्रोफ़ाइल और संपर्क',
      nameLabel: 'आपका नाम (वैकल्पिक)',
      namePlaceholder: 'उदा. रमेश',
      contactsTitle: 'आपातकालीन संपर्क (केवल स्थानीय)',
      contactName: 'नाम',
      contactPhone: 'फ़ोन नंबर',
      addContact: 'संपर्क जोड़ें',
      remove: 'हटाएँ',
      healthLabel: 'वैकल्पिक स्वास्थ्य नोट',
      healthPlaceholder: 'उदा. इंसुलिन, सुनने में कठिनाई',
    },
    demoControls: {
      title: 'सेटअप व डेमो नियंत्रण',
      subtitle: 'स्थानीय प्रोफ़ाइल, वियरेबल परीक्षण या ऑफ़लाइन स्थिति चुनें।',
      networkTitle: 'नेटवर्क स्थिति (डेमो)',
      netOnline: 'सामान्य नेटवर्क (डेटा + सेल्युलर)',
      netCellularOnly: 'इंटरनेट उपलब्ध नहीं (केवल सेल्युलर)',
      netNoSignal: 'कोई सिग्नल नहीं (कनेक्ट नहीं हो पा रहा)',
      wearableButton: 'वियरेबल / IoT आपातकालीन डेमो',
      restartSimulation: 'डेमो सिमुलेशन रीस्टार्ट करें',
      confirmRestartTitle: 'सक्रिय डेमो समाप्त करें?',
      confirmRestartBody: 'यह सक्रिय 112 डेमो सिमुलेशन को रीसेट करके होम स्क्रीन पर ले जाएगा।',
      keepActive: 'जारी रखें',
      confirmRestartAction: 'रीस्टार्ट करें',
      openProfile: 'संपर्क व स्वास्थ्य नोट',
      close: 'बंद करें',
    },
  },
  te: {
    brandName: 'సహాయ',
    nav: {
      back: 'వెనుకకు',
      next: 'తర్వాత',
      home: 'హోమ్',
      setup: 'డెమో సెటప్',
      listen: 'వినండి',
      stopAudio: 'ఆపండి',
    },
    home: {
      heading: 'అత్యవసర సహాయం',
      subtitle: 'ఇన్-యాప్ 112 డెమో మరియు ప్రథమ చికిత్స మార్గదర్శిని.',
      sendSos: 'SOS పంపండి',
      helpSomeone: 'మరొకరికి సహాయం చేయండి',
      demoNote: 'భారతదేశ 112 డెమో ప్రోటోటైప్ · ప్రథమ చికిత్స ఆఫ్‌లైన్‌లో కూడా పనిచేస్తుంది.',
    },
    selfSos: {
      heading: 'SOS సక్రియంగా ఉంది (డెమో)',
      instruction: 'సురక్షితమైన చోట ఉండండి. పై స్టేటస్ బార్ చూడండి.',
      dialActive: '112 డెమో కాల్ సక్రియం',
      dialAgain: '112 డయల్ చేయండి',
    },
    bystander: {
      selectHeading: 'ఏం జరిగింది?',
      heartOption: 'ఛాతీ నొప్పి / హార్ట్ ఎటాక్ అనుమానం',
      roadOption: 'రోడ్డు ప్రమాదం / గాయం',
      unsureOption: 'ఖచ్చితంగా తెలియదు',
      callHeading: 'సహాయం కోసం 112 కాల్ చేయండి',
      callInstructionHeart: 'వెంటనే 112 కాల్ చేసి స్పీకర్‌ఫోన్ ఆన్ చేయండి, దగ్గరలో AED ఉంటే తెప్పించండి.',
      callInstructionRoad: 'స్పీకర్‌పై 112 కాల్ చేసి, లొకేషన్ మరియు గాయపడిన వారి సంఖ్య చెప్పండి, ఫస్ట్-ఎయిడ్ కిట్ తెప్పించండి.',
      callInstructionUnsure: 'నిర్ధారణ కోసం ఆగకుండా ముందుగా 112 కాల్ చేయండి. చేతులు ఖాళీగా ఉండేలా స్పీకర్ ఆన్ చేయండి.',
      dialButton: '112 డయల్ చేయండి',
      dialStarted: '112 డెమో కాల్ సక్రియం',
    },
    profile: {
      heading: 'ప్రొఫైల్ & కాంటాక్టులు',
      nameLabel: 'మీ పేరు (ఐచ్ఛికం)',
      namePlaceholder: 'ఉదా. రమేష్',
      contactsTitle: 'అత్యవసర కాంటాక్టులు (స్థానికం మాత్రమే)',
      contactName: 'పేరు',
      contactPhone: 'ఫోన్ నంబర్',
      addContact: 'కాంటాక్ట్ చేర్చు',
      remove: 'తొలగించు',
      healthLabel: 'ఐచ్ఛిక వైద్య గమనిక',
      healthPlaceholder: 'ఉదా. ఇన్సులిన్, వినికిడి ఇబ్బంది',
    },
    demoControls: {
      title: 'సెటప్ & డెమో నియంత్రణలు',
      subtitle: 'స్థానిక ప్రొఫైల్, వేరబుల్ లేదా ఆఫ్‌లైన్ పరీక్షలు.',
      networkTitle: 'నెట్‌వర్క్ స్థితి (డెమో)',
      netOnline: 'సాధారణ నెట్‌వర్క్ (డేటా + సెల్యులార్)',
      netCellularOnly: 'ఇంటర్నెట్ లేదు (సెల్యులార్ మాత్రమే)',
      netNoSignal: 'సిగ్నల్ లేదు (ఫోన్ కనెక్ట్ కాలేదు)',
      wearableButton: 'వేరబుల్ / IoT అత్యవసర డెమో',
      restartSimulation: 'డెమో సిమ్యులేషన్ రీస్టార్ట్ చేయండి',
      confirmRestartTitle: 'యాక్టివ్ డెమోను ఆపాలా?',
      confirmRestartBody: 'ఇది ప్రస్తుతం జరుగుతున్న 112 డెమోను రీసెట్ చేసి హోమ్ స్క్రీన్‌కు తీసుకువెళ్తుంది.',
      keepActive: 'కొనసాగించు',
      confirmRestartAction: 'రీస్టార్ట్ చేయి',
      openProfile: 'కాంటాక్టులు & వైద్య గమనిక',
      close: 'మూసివేయండి',
    },
  },
};
