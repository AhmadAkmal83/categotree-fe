import { createI18n } from 'vue-i18n'
import { ar as vuetifyAr, de as vuetifyDe, en as vuetifyEn } from 'vuetify/locale'
import ar from '../i18n/ar/index.js'
import de from '../i18n/de/index.js'
import en from '../i18n/en/index.js'

export const supportedLocales = [
  { code: 'ar', name: 'العربية', dir: 'rtl' },
  { code: 'de', name: 'Deutsch', dir: 'ltr' },
  { code: 'en', name: 'English', dir: 'ltr' },
]

const messages = {
  ar: {
    $vuetify: vuetifyAr,
    ...ar,
  },
  de: {
    $vuetify: vuetifyDe,
    ...de,
  },
  en: {
    $vuetify: vuetifyEn,
    ...en,
  },
}

export const i18n = createI18n({
  legacy: false,
  locale: 'en',
  fallbackLocale: 'en',
  messages,
})

export default i18n
