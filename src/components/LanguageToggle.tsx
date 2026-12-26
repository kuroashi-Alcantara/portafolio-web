import { useLanguage } from '../i18n/useLanguage';

const LanguageToggle = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className="fixed top-5 right-5 z-50 flex items-center gap-1 rounded-lg bg-slate-900/90 border border-slate-700 backdrop-blur-sm p-1 font-mono text-xs shadow-lg"
      role="group"
      aria-label="Idioma / Language"
    >
      <button
        type="button"
        onClick={() => setLanguage('es')}
        aria-pressed={language === 'es'}
        className={`px-2.5 py-1 rounded transition-colors ${
          language === 'es'
            ? 'text-cyan-400 bg-cyan-500/10'
            : 'text-slate-400 hover:text-slate-200'
        }`}
      >
        ES
      </button>
      <span className="text-slate-600" aria-hidden="true">|</span>
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={`px-2.5 py-1 rounded transition-colors ${
          language === 'en'
            ? 'text-cyan-400 bg-cyan-500/10'
            : 'text-slate-400 hover:text-slate-200'
        }`}
      >
        EN
      </button>
    </div>
  );
};

export default LanguageToggle;
