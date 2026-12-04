import { db, eq, usersTable } from '@app/db'
import { describe, expect, it } from 'vitest'
import { cookieFrom, getMe, post, signUp } from '@/test/auth-requests'

describe('POST /me/onboarding', () => {
	it('completes the onboarding of a user without username', async () => {
		const cookie = cookieFrom(await signUp())
		await db.update(usersTable).set({ username: null, termsAcceptedAt: null })
		expect((await getMe(cookie)).json().onboardingCompleted).toBe(false)

		const response = await post(
			'/me/onboarding',
			{ username: 'Nova_Ana', termsAccepted: true, locale: 'pt-BR' },
			cookie,
		)

		expect(response.statusCode).toBe(200)
		const [user] = await db.select().from(usersTable)
		expect(user).toMatchObject({ username: 'nova_ana', locale: 'pt-BR' })
		expect(user?.termsAcceptedAt).toBeInstanceOf(Date)
	})

	it('keeps the username once the onboarding is completed', async () => {
		const cookie = cookieFrom(await signUp())
		const [before] = await db.select().from(usersTable)

		const response = await post(
			'/me/onboarding',
			{ username: 'outro_nome', termsAccepted: true, locale: 'pt-BR' },
			cookie,
		)

		expect(response.statusCode).toBe(200)
		expect(response.json()).toEqual((await getMe(cookie)).json())
		expect(await db.select().from(usersTable)).toEqual([before])
	})

	it('rejects a username owned by someone else', async () => {
		await signUp()
		const cookie = cookieFrom(
			await signUp({ email: 'bia@example.com', username: 'bia' }),
		)
		await db
			.update(usersTable)
			.set({ username: null, termsAcceptedAt: null })
			.where(eq(usersTable.username, 'bia'))

		const response = await post(
			'/me/onboarding',
			{ username: 'ANA_DEV', termsAccepted: true },
			cookie,
		)

		expect(response.statusCode).toBe(409)
		expect(response.json().errorCode).toBe('USERNAME_TAKEN')
	})
})
