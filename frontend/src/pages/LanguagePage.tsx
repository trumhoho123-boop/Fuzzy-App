import { getStoredLanguage, languageOptions, type LanguageCode, setStoredLanguage } from '../lib/languageStore'

export default function LanguagePage() {
  const selectedLanguage = getStoredLanguage()

  const handleLanguageChange = (language: LanguageCode) => {
    setStoredLanguage(language)
  }

  return (
    <>
    <header className="section-t-space">
      <div className="custom-container">
        <div className="header-panel">
          <a href="profile.html">
            <i className="iconsax back-btn" data-icon="arrow-left"></i>
          </a>
          <h3>
            Languages
          </h3>
        </div>
      </div>
    </header>
    <section className="section-b-space">
      <div className="custom-container">
        <ul className="language-list">
          {languageOptions.map((language) => {
            const inputId = `language-${language.code}`

            return (
              <li className="w-100" key={language.code}>
                <div className="form-check form-check-reverse">
                  <label className="form-check-label" htmlFor={inputId}>
                    {language.label}
                    {language.nativeLabel !== language.label ? <span className="language-native-label">{language.nativeLabel}</span> : null}
                  </label>
                  <input
                    className="form-check-input"
                    type="radio"
                    name="language"
                    id={inputId}
                    value={language.code}
                    defaultChecked={selectedLanguage === language.code}
                    onChange={() => handleLanguageChange(language.code)}
                  />
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
    </>
  )
}
