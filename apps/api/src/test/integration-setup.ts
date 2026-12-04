import { db, sql } from '@app/db'
import { env } from '@app/env'
import { afterAll, beforeEach } from 'vitest'

beforeEach(async () => {
	if (!new URL(env.DATABASE_URL).pathname.endsWith('_test')) {
		throw new Error('Refusing to truncate a database without the _test suffix')
	}

	const { rows } = await db.execute<{ tablename: string }>(
		sql`SELECT tablename FROM pg_tables WHERE schemaname = 'public'`,
	)
	const tables = sql.join(
		rows.map(({ tablename }) => sql.identifier(tablename)),
		sql`, `,
	)

	await db.execute(sql`TRUNCATE ${tables} RESTART IDENTITY CASCADE`)
})

afterAll(async () => {
	await db.$client.end()
})
