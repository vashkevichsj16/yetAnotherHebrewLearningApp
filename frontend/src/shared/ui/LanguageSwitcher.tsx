import { useTranslation } from 'react-i18next'
import { SUPPORTED_LANGUAGES } from '../i18n'

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation()
  const current = i18n.resolvedLanguage

  return (
    <div role="group" aria-label={t('common.language')} className="flex rounded-lg bg-slate-200 p-0.5 text-sm">
      {SUPPORTED_LANGUAGES.map(({ code, label }) => (
        <button
          key={code}
          type="button"
          title={label}
          aria-pressed={current === code}
          onClick={() => i18n.changeLanguage(code)}
          className={`rounded-md px-2.5 py-1 font-medium uppercase transition-colors ${
            current === code ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-600'
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  )
}
