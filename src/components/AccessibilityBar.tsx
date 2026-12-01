import { Eye, Languages, Sparkles, Type, Volume2 } from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';
import { SUPPORTED_LANGUAGES } from '../utils/i18n';

export function AccessibilityBar() {
  const { language, setLanguage, preferences, togglePreference } = useAccessibility();

  return (
    <div
      className="glass-panel rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3"
      role="region"
      aria-label="Language and Accessibility Settings"
    >
      <div className="flex items-center gap-2">
        <Languages className="w-4 h-4 text-cyan-400" />
        <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Language</span>
        <div className="flex rounded-xl bg-navy-950/80 p-1 border border-slate-800">
          {SUPPORTED_LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              type="button"
              onClick={() => setLanguage(lang.code)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition ${
                language === lang.code
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
              aria-pressed={language === lang.code}
            >
              {lang.nativeLabel}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => togglePreference('largeFont')}
          aria-pressed={preferences.largeFont}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition ${
            preferences.largeFont
              ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
              : 'bg-navy-950/60 border-slate-800 text-slate-300 hover:border-slate-600'
          }`}
        >
          <Type className="w-3.5 h-3.5" />
          Large Font
        </button>

        <button
          type="button"
          onClick={() => togglePreference('highContrast')}
          aria-pressed={preferences.highContrast}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition ${
            preferences.highContrast
              ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
              : 'bg-navy-950/60 border-slate-800 text-slate-300 hover:border-slate-600'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          High Contrast
        </button>

        <button
          type="button"
          onClick={() => togglePreference('simplifiedMode')}
          aria-pressed={preferences.simplifiedMode}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition ${
            preferences.simplifiedMode
              ? 'bg-teal-500/20 border-teal-400 text-teal-200'
              : 'bg-navy-950/60 border-slate-800 text-slate-300 hover:border-slate-600'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          Simplified Text
        </button>

        <button
          type="button"
          onClick={() => togglePreference('voiceEnabled')}
          aria-pressed={preferences.voiceEnabled}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition ${
            preferences.voiceEnabled
              ? 'bg-blue-500/20 border-blue-400 text-blue-200'
              : 'bg-navy-950/60 border-slate-800 text-slate-300 hover:border-slate-600'
          }`}
        >
          <Volume2 className="w-3.5 h-3.5" />
          Voice TTS
        </button>
      </div>
    </div>
  );
}
