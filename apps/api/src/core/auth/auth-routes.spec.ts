import { db, usersTable } from '@app/db'
import { env } from '@app/env'
import { describe, expect, it, vi } from 'vitest'
import { app } from '@/app'
import {
	cookieFrom,
	credentials,
	getMe,
	post,
	signUp,
} from '@/test/auth-requests'

const { sendEmail } = vi.hoisted(() => ({
	sendEmail: vi.fn(async (_email: { text: string }) => ({ error: null })),
}))

vi.mock('resend', () => ({
	Resend: class {
		emails = { send: sendEmail }
	},
}))

const signIn = (password = credentials.password) =>
	post('/api/auth/sign-in/email', { ...credentials, password })

describe('sign up', () => {
	it('creates a student', async () => {
		const response = await signUp({ role: 'admin' })

		expect(response.statusCode).toBe(200)

		const [user] = await db.select().from(usersTable)
		expect(user).toMatchObject({
			role: 'student',
			username: 'ana_dev',
			locale: 'en',
		})
		expect(user?.termsAcceptedAt).toBeInstanceOf(Date)
	})

	it.each([undefined, false])('rejects termsAccepted = %s', async (value) => {
		const response = await signUp({ termsAccepted: value })

		expect(response.statusCode).toBe(400)
		expect(response.json().errorCode).toBe('TERMS_NOT_ACCEPTED')
		expect(await db.select().from(usersTable)).toHaveLength(0)
	})

	it.each([undefined, 'ab', 'ana.dev'])('rejects username %s', async (name) => {
		const response = await signUp({ username: name })

		expect(response.statusCode).toBe(400)
		expect(await db.select().from(usersTable)).toHaveLength(0)
	})

	it('rejects a duplicate username regardless of case', async () => {
		await signUp()

		const response = await signUp({
			email: 'bia@example.com',
			username: 'ANA_DEV',
		})

		expect(response.json().errorCode).toBe('USERNAME_TAKEN')
		expect(await db.select().from(usersTable)).toHaveLength(1)
	})
})

describe('sign in', () => {
	it('opens a session with valid credentials', async () => {
		await signUp()

		const response = await signIn()

		expect(response.statusCode).toBe(200)
		expect((await getMe(cookieFrom(response))).statusCode).toBe(200)
	})

	it('blocks the sixth attempt within a minute', async () => {
		for (let attempt = 0; attempt < 5; attempt++) {
			const response = await signIn('senha-errada-123')
			expect(response.json().errorCode).toBe('INVALID_CREDENTIALS')
		}

		const response = await signIn('senha-errada-123')

		expect(response.statusCode).toBe(429)
		expect(response.json().errorCode).toBe('TOO_MANY_REQUESTS')
	})
})

describe('sign out', () => {
	it('ends the session on a request without body', async () => {
		const cookie = cookieFrom(await signUp())

		const response = await app.inject({
			method: 'POST',
			url: '/api/auth/sign-out',
			headers: { cookie, origin: env.BETTER_AUTH_URL },
		})

		expect(response.statusCode).toBe(200)
		expect((await getMe(cookie)).statusCode).toBe(401)
	})
})

describe('password reset', () => {
	it('resets with the emailed token and revokes sessions', async () => {
		const cookie = cookieFrom(await signUp())

		const request = await post('/api/auth/request-password-reset', {
			email: credentials.email,
		})
		expect(request.statusCode).toBe(200)

		const text = sendEmail.mock.lastCall?.[0].text
		const token = text?.match(/reset-password\/([^?\s]+)/)?.[1]
		expect(token).toBeDefined()

		const reset = await post('/api/auth/reset-password', {
			token,
			newPassword: 'outra-senha-456',
		})

		expect(reset.statusCode).toBe(200)
		expect((await getMe(cookie)).statusCode).toBe(401)
		expect((await signIn()).statusCode).toBe(401)
		expect((await signIn('outra-senha-456')).statusCode).toBe(200)
	})
})
