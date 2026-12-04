import { describe, expect, it } from 'vitest'
import { resolveLocale } from './locales'

describe('resolveLocale', () => {
	it.each([
		[['pt-BR'], 'pt-BR'],
		[['pt_BR'], 'pt-BR'],
		[['pt-PT'], 'pt-BR'],
		[['en-US'], 'en'],
		[['es-ES', 'pt-BR'], 'pt-BR'],
		[['fr-FR'], 'en'],
		[['!!', 'pt'], 'pt-BR'],
		[[], 'en'],
	])('resolves %j to %s', (languageTags, expected) => {
		expect(resolveLocale(languageTags)).toBe(expected)
	})
})
