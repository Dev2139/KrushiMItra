import { Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className="flex items-center rounded-xl border border-primary/20 bg-cream p-1"
      role="group"
      aria-label="Language switcher"
    >
      <Globe className="h-4 w-4 text-primary ml-1.5 mr-1 hidden sm:block" />
      <button
        type="button"
        onClick={() => setLang('gu')}
        className={`rounded-lg px-2.5 py-1 text-xs sm:text-sm font-bold transition ${
          lang === 'gu' ? 'bg-primary text-white shadow-sm' : 'text-primary hover:bg-light-green'
        }`}
      >
        ગુજરાતી
      </button>
      <button
        type="button"
        onClick={() => setLang('en')}
        className={`rounded-lg px-2.5 py-1 text-xs sm:text-sm font-bold transition ${
          lang === 'en' ? 'bg-primary text-white shadow-sm' : 'text-primary hover:bg-light-green'
        }`}
      >
        English
      </button>
    </div>
  );
}
