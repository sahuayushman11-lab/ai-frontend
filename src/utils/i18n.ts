import { SupportedLanguage } from '../types';

export const SUPPORTED_LANGUAGES: Array<{ code: SupportedLanguage; label: string; nativeLabel: string }> = [
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी' },
  { code: 'hinglish', label: 'Hinglish', nativeLabel: 'Hinglish' },
];

type TranslationDictionary = {
  nav: {
    home: string;
    dashboard: string;
    assistant: string;
    resources: string;
    approvals: string;
    login: string;
    logout: string;
  };
  hero: {
    badge: string;
    heading: string;
    subtitle: string;
    startJourney: string;
    exploreServices: string;
  };
  modules: {
    title: string;
    subtitle: string;
    educationTitle: string;
    educationDesc: string;
    civicTitle: string;
    civicDesc: string;
    farmingTitle: string;
    farmingDesc: string;
    healthTitle: string;
    healthDesc: string;
    accessTitle: string;
    accessDesc: string;
    disasterTitle: string;
    disasterDesc: string;
    mvpReady: string;
    extensible: string;
  };
  dashboard: {
    welcome: string;
    searchPlaceholder: string;
    launchAgent: string;
    recentSessions: string;
    savedResources: string;
    impactTitle: string;
    measuredLabel: string;
    pilotLabel: string;
    accessibilityTitle: string;
  };
  chat: {
    placeholder: string;
    send: string;
    voiceStart: string;
    voiceStop: string;
    speakResponse: string;
    timelineTitle: string;
    actionPlanTitle: string;
    officialSourcesTitle: string;
    warningsTitle: string;
    approvalTitle: string;
    approveBtn: string;
    rejectBtn: string;
  };
};

const dictionaries: Record<SupportedLanguage, TranslationDictionary> = {
  en: {
    nav: {
      home: 'Home',
      dashboard: 'Dashboard',
      assistant: 'AI Agent',
      resources: 'Resources',
      approvals: 'Approvals',
      login: 'Sign In',
      logout: 'Sign Out',
    },
    hero: {
      badge: 'Madhya Pradesh Civic & Student AI Agent',
      heading: 'Intelligence That Makes Help Accessible.',
      subtitle:
        'A genuine multi-step agentic AI platform transforming complex government schemes, scholarships, and public services into clear, verified, multilingual guidance.',
      startJourney: 'Start Your Journey',
      exploreServices: 'Explore Services',
    },
    modules: {
      title: 'Six Community Assistance Modules',
      subtitle:
        'Education and Civic Services are fully live for Madhya Pradesh & India, with extensible modules ready for rural resilience.',
      educationTitle: 'Education Assistant',
      educationDesc: 'MP & National scholarships, eligibility matching, free SWAYAM study portals, and document checklists.',
      civicTitle: 'Civic Services Assistant',
      civicDesc: 'myScheme, MP e-District, Samagra ID, UMANG, DigiLocker, and CM Helpline 181 guidance.',
      farmingTitle: 'Farming Assistant',
      farmingDesc: 'Live Open-Meteo weather, PM-KISAN & MP Krishi advisories, and seasonal crop planning.',
      healthTitle: 'Healthcare Access Assistant',
      healthDesc: 'Ayushman Bharat discovery and nearby public clinic/hospital lookup via OpenStreetMap.',
      accessTitle: 'Accessibility Assistant',
      accessDesc: 'Voice input, text-to-speech, large font mode, high contrast, keyboard focus, and simplified text.',
      disasterTitle: 'Disaster Response Assistant',
      disasterDesc: 'Weather alerts, emergency contacts (112), and verified NDMA Sachet portal references.',
      mvpReady: 'MVP Full',
      extensible: 'Extensible',
    },
    dashboard: {
      welcome: 'Welcome back',
      searchPlaceholder: 'Ask JANSAHAYAK AI (e.g., B.Tech scholarship in Bhopal, MP)...',
      launchAgent: 'Run Agent',
      recentSessions: 'Recent Agent Sessions',
      savedResources: 'Saved Official Resources',
      impactTitle: 'Measured Impact vs. Pilot Targets',
      measuredLabel: 'Measured Telemetry',
      pilotLabel: 'MP Pilot Targets (Separate)',
      accessibilityTitle: 'Accessibility & Language Controls',
    },
    chat: {
      placeholder: 'Describe your goal in English, Hindi, or Hinglish...',
      send: 'Execute Goal',
      voiceStart: 'Voice Input',
      voiceStop: 'Stop Listening',
      speakResponse: 'Read Aloud',
      timelineTitle: 'Real-Time Agent Execution Trace (SSE)',
      actionPlanTitle: 'Personalized Action Plan',
      officialSourcesTitle: 'Official Government Links & Checklists',
      warningsTitle: 'Uncertainty & Verification Notes',
      approvalTitle: 'Human Approval Required (High-Risk Gate)',
      approveBtn: 'Approve Action',
      rejectBtn: 'Reject Action',
    },
  },
  hi: {
    nav: {
      home: 'होम',
      dashboard: 'डैशबोर्ड',
      assistant: 'AI एजेंट',
      resources: 'संसाधन',
      approvals: 'स्वीकृतियाँ',
      login: 'लॉगिन',
      logout: 'लॉगआउट',
    },
    hero: {
      badge: 'मध्य प्रदेश नागरिक एवं छात्र AI एजेंट',
      heading: 'Intelligence That Makes Help Accessible.',
      subtitle:
        'एक वास्तविक बहु-चरणीय एजेंटिक AI मंच जो जटिल सरकारी योजनाओं, छात्रवृत्तियों और जन-सेवाओं को सरल, सत्यापित और बहुभाषी मार्गदर्शन में बदलता है।',
      startJourney: 'यात्रा शुरू करें',
      exploreServices: 'सेवाएं देखें',
    },
    modules: {
      title: 'छह सामुदायिक सहायता मॉड्यूल',
      subtitle: 'शिक्षा और नागरिक सेवाएं पूरी तरह सक्रिय हैं; अन्य मॉड्यूल विस्तार योग्य हैं।',
      educationTitle: 'शिक्षा सहायक',
      educationDesc: 'MP व राष्ट्रीय छात्रवृत्ति खोज, पात्रता मार्गदर्शन, मुफ्त अध्ययन संसाधन और दस्तावेज़ सूची।',
      civicTitle: 'नागरिक सेवा सहायक',
      civicDesc: 'myScheme, MP e-District, समग्र ID, UMANG, DigiLocker और CM हेल्पलाइन 181 मार्गदर्शन।',
      farmingTitle: 'कृषि सहायक',
      farmingDesc: 'ताज़ा मौसम जानकारी, PM-KISAN, फसल सलाह और मौसमी योजना।',
      healthTitle: 'स्वास्थ्य सेवा सहायक',
      healthDesc: 'आयुष्मान भारत जानकारी और निकटतम सरकारी अस्पताल व क्लिनिक खोज।',
      accessTitle: 'सुगम्यता सहायक',
      accessDesc: 'आवाज़ से इनपुट, टेक्स्ट-टू-स्पीच, बड़ा फ़ॉन्ट, हाई कंट्रास्ट और सरल भाषा मोड।',
      disasterTitle: 'आपदा प्रतिक्रिया सहायक',
      disasterDesc: 'आधिकारिक मौसम चेतावनी, आपातकालीन नंबर (112) और NDMA Sachet लिंक।',
      mvpReady: 'पूर्ण MVP',
      extensible: 'विस्तार योग्य',
    },
    dashboard: {
      welcome: 'स्वागत है',
      searchPlaceholder: 'जनसहायक AI से पूछें (जैसे: भोपाल में छात्रवृत्ति कैसे मिलेगी?)...',
      launchAgent: 'एजेंट चलाएं',
      recentSessions: 'हाल के एजेंट सत्र',
      savedResources: 'सहेजे गए आधिकारिक संसाधन',
      impactTitle: 'वास्तविक मापित प्रभाव बनाम पायलट लक्ष्य',
      measuredLabel: 'मापित आँकड़े',
      pilotLabel: 'MP पायलट लक्ष्य (पृथक)',
      accessibilityTitle: 'सुगम्यता एवं भाषा नियंत्रण',
    },
    chat: {
      placeholder: 'अपना प्रश्न हिंदी, English या Hinglish में लिखें...',
      send: 'योजना बनाएं',
      voiceStart: 'बोलकर लिखें',
      voiceStop: 'सुनना बंद करें',
      speakResponse: 'सुनें',
      timelineTitle: 'रियल-टाइम एजेंट निष्पादन ट्रेस (SSE)',
      actionPlanTitle: 'व्यक्तिगत कार्य योजना',
      officialSourcesTitle: 'आधिकारिक सरकारी लिंक एवं दस्तावेज़',
      warningsTitle: 'सत्यापन एवं सावधानी सूचना',
      approvalTitle: 'मानव स्वीकृति आवश्यक (उच्च जोखिम)',
      approveBtn: 'स्वीकृत करें',
      rejectBtn: 'अस्वीकार करें',
    },
  },
  hinglish: {
    nav: {
      home: 'Home',
      dashboard: 'Dashboard',
      assistant: 'AI Agent',
      resources: 'Resources',
      approvals: 'Approvals',
      login: 'Sign In',
      logout: 'Sign Out',
    },
    hero: {
      badge: 'Madhya Pradesh Citizen & Student AI Agent',
      heading: 'Intelligence That Makes Help Accessible.',
      subtitle:
        'Ek genuine multi-step agentic AI platform jo government schemes, scholarships aur civic services ko simple, verified aur actionable guidance mein badalta hai.',
      startJourney: 'Journey Start Karein',
      exploreServices: 'Services Dekhein',
    },
    modules: {
      title: '6 Community Assistance Modules',
      subtitle: 'Education aur Civic Services MP ke liye fully active hain, aur baaki modules extensible hain.',
      educationTitle: 'Education Assistant',
      educationDesc: 'MP & National scholarships, eligibility matching, free SWAYAM courses aur document checklist.',
      civicTitle: 'Civic Services Assistant',
      civicDesc: 'myScheme, MP e-District, Samagra ID, UMANG, DigiLocker aur CM Helpline 181 guidance.',
      farmingTitle: 'Farming Assistant',
      farmingDesc: 'Live Open-Meteo weather, PM-KISAN & MP Krishi info, aur seasonal planning.',
      healthTitle: 'Healthcare Access Assistant',
      healthDesc: 'Ayushman Bharat info aur OpenStreetMap se nearby public hospitals/clinics.',
      accessTitle: 'Accessibility Assistant',
      accessDesc: 'Voice input, text-to-speech, large font, high contrast aur simple explanation mode.',
      disasterTitle: 'Disaster Response Assistant',
      disasterDesc: 'Weather alerts, emergency helpline 112 aur NDMA Sachet official links.',
      mvpReady: 'MVP Full',
      extensible: 'Extensible',
    },
    dashboard: {
      welcome: 'Wapas swagat hai',
      searchPlaceholder: 'JanSahayak AI se poochein (jaise: Bhopal mein scholarship kaise milegi?)...',
      launchAgent: 'Agent Run Karein',
      recentSessions: 'Recent Agent Sessions',
      savedResources: 'Saved Official Resources',
      impactTitle: 'Measured Impact vs. Pilot Targets',
      measuredLabel: 'Live Measured Data',
      pilotLabel: 'MP Pilot Targets (Alag)',
      accessibilityTitle: 'Accessibility & Language Settings',
    },
    chat: {
      placeholder: 'Apna sawal English, Hindi ya Hinglish mein likhein...',
      send: 'Goal Execute Karein',
      voiceStart: 'Voice Input',
      voiceStop: 'Stop Mic',
      speakResponse: 'Read Aloud',
      timelineTitle: 'Real-Time Agent Execution Trace (SSE)',
      actionPlanTitle: 'Personalized Action Plan',
      officialSourcesTitle: 'Official Links & Document Checklists',
      warningsTitle: 'Verification & Uncertainty Notes',
      approvalTitle: 'Human Approval Zaroori Hai (High Risk)',
      approveBtn: 'Approve Karein',
      rejectBtn: 'Reject Karein',
    },
  },
};

export function getTranslations(lang: SupportedLanguage): TranslationDictionary {
  return dictionaries[lang] ?? dictionaries.en;
}
