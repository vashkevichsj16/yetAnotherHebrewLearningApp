import { useTranslation } from 'react-i18next'
import type { LanguageCode } from '../i18n'

/** Current UI language, narrowed to the supported ones. */
export function useLang(): LanguageCode {
  const { i18n } = useTranslation()
  return i18n.resolvedLanguage === 'ru' ? 'ru' : 'en'
}
