import { env } from '@app/env'
import { app } from '@/app'

export const credentials = {
	email: 'ana@example.com',
	password: 'senha-segura-123',
}

export function post(url: string, payload: object, cookie = '') {
	return app.inject({
		method: 'POST',
		url,
		payload,
		headers: { cookie, origin: env.BETTER_AUTH_URL },
	})
}

export function signUp(overrides: object = {}) {
	return post('/api/auth/sign-up/email', {
		...credentials,
		name: 'Ana',
		username: 'Ana_Dev',
		termsAccepted: true,
		...overrides,
	})
}

export function cookieFrom(response: Awaited<ReturnType<typeof post>>) {
	return response.cookies
		.map(({ name, value }) => `${name}=${value}`)
		.join('; ')
}

export function getMe(cookie = '') {
	return app.inject({ method: 'GET', url: '/me', headers: { cookie } })
}
