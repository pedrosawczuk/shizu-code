import { fileURLToPath } from 'node:url'
import { env } from '@app/env'
import { drizzle } from 'drizzle-orm/node-postgres'
import { migrate } from 'drizzle-orm/node-postgres/migrator'
import { Client } from 'pg'

const migrationsFolder = fileURLToPath(
	new URL('../../../../packages/db/drizzle', import.meta.url),
)

async function createDatabaseIfMissing() {
	const url = new URL(env.DATABASE_URL)
	const databaseName = url.pathname.slice(1)
	url.pathname = '/postgres'

	const client = new Client({ connectionString: url.toString() })
	await client.connect()

	const { rowCount } = await client.query(
		'SELECT 1 FROM pg_database WHERE datname = $1',
		[databaseName],
	)

	if (!rowCount) {
		await client.query(
			`CREATE DATABASE ${client.escapeIdentifier(databaseName)}`,
		)
	}

	await client.end()
}

export async function setup() {
	if (!new URL(env.DATABASE_URL).pathname.endsWith('_test')) {
		throw new Error(
			'Refusing to run integration setup on a database without the _test suffix',
		)
	}

	await createDatabaseIfMissing()

	const client = new Client({ connectionString: env.DATABASE_URL })
	await client.connect()
	await migrate(drizzle({ client }), { migrationsFolder })
	await client.end()
}
