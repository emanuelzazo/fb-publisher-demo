import { useLanguage } from '@/context/LanguageContext'

const FB_BLUE = '#1877F2'

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage()

  return (
    <div
      className="fixed top-[76px] right-4 z-[60] flex items-center gap-0.5 rounded-full bg-slate-900/90 backdrop-blur-md ring-1 ring-slate-700/70 p-1 shadow-lg shadow-black/30"
      role="group"
      aria-label="Language switch / Cambiar idioma"
    >
      <button
        type="button"
        onClick={() => setLanguage('es')}
        aria-pressed={language === 'es'}
        className={`font-inter text-xs font-semibold px-3 py-1.5 rounded-full transition-all duration-300 ${
          language === 'es' ? 'text-white' : 'text-slate-400 hover:text-slate-200'
        }`}
        style={language === 'es' ? { backgroundColor: FB_BLUE } : undefined}
      >
        ES
      </button>
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={`font-inter text-xs font-semibold px-3 py-1.5 rounded-full transition-all duration-300 ${
          language === 'en' ? 'text-white' : 'text-slate-400 hover:text-slate-200'
        }`}
        style={language === 'en' ? { backgroundColor: FB_BLUE } : undefined}
      >
        EN
      </button>
    </div>
  )
}
