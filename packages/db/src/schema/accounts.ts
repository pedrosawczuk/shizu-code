import { index, pgTable, text } from 'drizzle-orm/pg-core'
import { createdAt, timestampWithTimezone, updatedAt } from '../columns'
import { usersTable } from './users'

export const accountsTable = pgTable(
	'account',
	{
		id: text('id').primaryKey(),
		userId: text('user_id')
			.notNull()
			.references(() => usersTable.id, { onDelete: 'cascade' }),
		accountId: text('account_id').notNull(),
		providerId: text('provider_id').notNull(),
		accessToken: text('access_token'),
		refreshToken: text('refresh_token'),
		idToken: text('id_token'),
		accessTokenExpiresAt: timestampWithTimezone('access_token_expires_at'),
		refreshTokenExpiresAt: timestampWithTimezone('refresh_token_expires_at'),
		scope: text('scope'),
		password: text('password'),
		createdAt: createdAt(),
		updatedAt: updatedAt(),
	},
	(table) => [index('account_user_id_idx').on(table.userId)],
)
