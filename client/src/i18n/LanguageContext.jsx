import { useEffect, useState } from 'react'
import { LanguageContext } from './language'
import { languages, STORAGE_KEY } from './languages'
import ar from './locales/ar'
import en from './locales/en'
import tr from './locales/tr'

const dictionaries = { ar, en, tr }

const initialLanguage = () => {
  const saved = localStorage.getItem(STORAGE_KEY)
  return languages.some((l) => l.code === saved) ? saved : 'ar'
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLanguage)
  const current = languages.find((l) => l.code === lang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = current.dir
    localStorage.setItem(STORAGE_KEY, lang)
  }, [lang, current])

  return <LanguageContext.Provider value={{ lang, dir: current.dir, setLang, t: dictionaries[lang] }}>{children}</LanguageContext.Provider>
}
