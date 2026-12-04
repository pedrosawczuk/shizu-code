import { accountsTable, db, sessionsTable, usersTable } from '@app/db'
import { describe, expect, it } from 'vitest'
import { app } from '@/app'
import { cookieFrom, getMe, signUp } from '@/test/auth-requests'

describe('DELETE /me', () => {
	it('deletes the user, sessions and accounts', async () => {
		const cookie = cookieFrom(await signUp())

		const response = await app.inject({
			method: 'DELETE',
			url: '/me',
			headers: { cookie },
		})

		expect(response.statusCode).toBe(204)
		expect((await getMe(cookie)).statusCode).toBe(401)
		expect(await db.select().from(usersTable)).toHaveLength(0)
		expect(await db.select().from(sessionsTable)).toHaveLength(0)
		expect(await db.select().from(accountsTable)).toHaveLength(0)
	})
})
