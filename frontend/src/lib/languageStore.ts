export type LanguageCode = 'en' | 'es' | 'fr' | 'pt' | 'ru' | 'zh' | 'vi'

export type LanguageOption = {
  code: LanguageCode
  label: string
  nativeLabel: string
  htmlLang: string
}

export const languageOptions: LanguageOption[] = [
  { code: 'en', label: 'English', nativeLabel: 'English', htmlLang: 'en' },
  { code: 'es', label: 'Spanish', nativeLabel: 'Español', htmlLang: 'es' },
  { code: 'fr', label: 'French', nativeLabel: 'Français', htmlLang: 'fr' },
  { code: 'pt', label: 'Portuguese', nativeLabel: 'Português', htmlLang: 'pt' },
  { code: 'ru', label: 'Russian', nativeLabel: 'Русский', htmlLang: 'ru' },
  { code: 'zh', label: 'Chinese', nativeLabel: '中文', htmlLang: 'zh-CN' },
  { code: 'vi', label: 'Vietnamese', nativeLabel: 'Tiếng Việt', htmlLang: 'vi' },
]

const languageStorageKey = 'fuzzy-language'

export function isLanguageCode(value: string | null): value is LanguageCode {
  return languageOptions.some((language) => language.code === value)
}

export function getStoredLanguage(): LanguageCode {
  const storedLanguage = window.localStorage.getItem(languageStorageKey)
  return isLanguageCode(storedLanguage) ? storedLanguage : 'en'
}

export function setStoredLanguage(language: LanguageCode) {
  window.localStorage.setItem(languageStorageKey, language)
  window.dispatchEvent(new CustomEvent('fuzzy-language-change', { detail: { language } }))
}

export function getLanguageOption(language: LanguageCode) {
  return languageOptions.find((option) => option.code === language) ?? languageOptions[0]
}
