import { describe, expect, it } from 'vitest'
import { cookieFrom, credentials, getMe, signUp } from '@/test/auth-requests'

describe('GET /me', () => {
	it('returns 401 without a session', async () => {
		const response = await getMe()

		expect(response.statusCode).toBe(401)
		expect(response.json().errorCode).toBe('UNAUTHORIZED')
	})

	it('reports a completed onboarding', async () => {
		const response = await getMe(cookieFrom(await signUp()))

		expect(response.json()).toMatchObject({
			email: credentials.email,
			onboardingCompleted: true,
		})
	})
})
