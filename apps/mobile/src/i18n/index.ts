import '@formatjs/intl-getcanonicallocales/polyfill.js'
import '@formatjs/intl-locale/polyfill.js'
import { FALLBACK_LOCALE, type Locale, resolveLocale } from '@app/i18n'
import { getLocales } from 'expo-localization'
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { en } from './locales/en'
import { ptBr } from './locales/pt-br'

const resources: Record<Locale, { translation: typeof en }> = {
	en: { translation: en },
	'pt-BR': { translation: ptBr },
}

i18n.use(initReactI18next).init({
	resources,
	lng: resolveLocale(getLocales().map((locale) => locale.languageTag)),
	fallbackLng: FALLBACK_LOCALE,
	initAsync: false,
	interpolation: { escapeValue: false },
})
