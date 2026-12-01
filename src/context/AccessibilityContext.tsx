import React, { createContext, useContext, useEffect, useState } from 'react';
import { authApi } from '../services/api';
import { AccessibilityPreferences, SupportedLanguage } from '../types';
import { getTranslations } from '../utils/i18n';
import { useAuth } from './AuthContext';

interface AccessibilityContextValue {
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  preferences: AccessibilityPreferences;
  togglePreference: (key: keyof AccessibilityPreferences) => void;
  speakText: (text: string) => void;
  stopSpeaking: () => void;
  isSpeaking: boolean;
  t: ReturnType<typeof getTranslations>;
}

const DEFAULT_PREFS: AccessibilityPreferences = {
  largeFont: false,
  highContrast: false,
  simplifiedMode: false,
  voiceEnabled: true,
  screenReaderHints: true,
};

const AccessibilityContext = createContext<AccessibilityContextValue | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [language, setLanguageState] = useState<SupportedLanguage>(
    () => (localStorage.getItem('jansahayak_lang') as SupportedLanguage) || 'en'
  );
  const [preferences, setPreferences] = useState<AccessibilityPreferences>(() => {
    try {
      const saved = localStorage.getItem('jansahayak_a11y');
      return saved ? { ...DEFAULT_PREFS, ...JSON.parse(saved) } : DEFAULT_PREFS;
    } catch {
      return DEFAULT_PREFS;
    }
  });
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    if (user) {
      setLanguageState(user.preferredLanguage);
      setPreferences({ ...DEFAULT_PREFS, ...user.accessibilityPreferences });
    }
  }, [user]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('a11y-large-font', preferences.largeFont);
    root.classList.toggle('a11y-high-contrast', preferences.highContrast);
    localStorage.setItem('jansahayak_a11y', JSON.stringify(preferences));
  }, [preferences]);

  const setLanguage = (lang: SupportedLanguage) => {
    setLanguageState(lang);
    localStorage.setItem('jansahayak_lang', lang);
    if (user) {
      void authApi.updatePreferences({ preferredLanguage: lang }).catch(() => undefined);
    }
  };

  const togglePreference = (key: keyof AccessibilityPreferences) => {
    setPreferences((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      if (user) {
        void authApi.updatePreferences({ accessibilityPreferences: next }).catch(() => undefined);
      }
      return next;
    });
  };

  const speakText = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !preferences.voiceEnabled) {
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
    utterance.rate = preferences.simplifiedMode ? 0.9 : 1.0;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const t = getTranslations(language);

  return (
    <AccessibilityContext.Provider
      value={{
        language,
        setLanguage,
        preferences,
        togglePreference,
        speakText,
        stopSpeaking,
        isSpeaking,
        t,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) throw new Error('useAccessibility must be used within AccessibilityProvider');
  return ctx;
}
