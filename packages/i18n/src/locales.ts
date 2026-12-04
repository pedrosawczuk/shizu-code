export const SUPPORTED_LOCALES = ['pt-BR', 'en'] as const

export type Locale = (typeof SUPPORTED_LOCALES)[number]

export const FALLBACK_LOCALE: Locale = 'en'

function getLanguage(languageTag: string) {
	try {
		return new Intl.Locale(languageTag).language
	} catch {
		return undefined
	}
}

function matchLocale(languageTag: string) {
	const normalizedTag = languageTag.replaceAll('_', '-')
	const exactMatch = SUPPORTED_LOCALES.find(
		(locale) => locale.toLowerCase() === normalizedTag.toLowerCase(),
	)

	if (exactMatch) return exactMatch

	const language = getLanguage(normalizedTag)

	if (!language) return undefined

	return SUPPORTED_LOCALES.find((locale) => getLanguage(locale) === language)
}

export function resolveLocale(languageTags: string[]): Locale {
	for (const languageTag of languageTags) {
		const locale = matchLocale(languageTag)

		if (locale) return locale
	}

	return FALLBACK_LOCALE
}
