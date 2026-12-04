import { render } from '@react-email/components'
import { describe, expect, it } from 'vitest'
import {
	getResetPasswordEmailText,
	ResetPasswordEmail,
	resetPasswordCopy,
} from './reset-password-email'

const SAMPLE_URL = 'https://shizucode.com/reset-password/token-123'

describe('ResetPasswordEmail', () => {
	it('renders pt-BR html and plain text with the reset url', async () => {
		const copy = resetPasswordCopy['pt-BR']
		const html = await render(
			ResetPasswordEmail({ url: SAMPLE_URL, locale: 'pt-BR' }),
		)
		const text = getResetPasswordEmailText({
			url: SAMPLE_URL,
			locale: 'pt-BR',
		})

		expect(html).toContain(copy.heading)
		expect(html).toContain(copy.cta)
		expect(html).toContain(copy.expiry)
		expect(html).toContain(copy.securityNote)
		expect(html).toContain(SAMPLE_URL)
		expect(html).toContain('ShizuCode')

		expect(text).toContain(copy.heading)
		expect(text).toContain(copy.expiry)
		expect(text).toContain(copy.securityNote)
		expect(text).toContain(SAMPLE_URL)
	})

	it('renders en html and plain text with the reset url', async () => {
		const copy = resetPasswordCopy.en
		const html = await render(
			ResetPasswordEmail({ url: SAMPLE_URL, locale: 'en' }),
		)
		const text = getResetPasswordEmailText({
			url: SAMPLE_URL,
			locale: 'en',
		})

		expect(html).toContain(copy.heading)
		expect(html).toContain(copy.cta)
		expect(html).toContain(copy.expiry)
		expect(html).toContain(copy.securityNote)
		expect(html).toContain(SAMPLE_URL)
		expect(html).toContain('ShizuCode')

		expect(text).toContain(copy.heading)
		expect(text).toContain(copy.expiry)
		expect(text).toContain(copy.securityNote)
		expect(text).toContain(SAMPLE_URL)
	})
})
