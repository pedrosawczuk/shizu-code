import { index, pgTable, text } from 'drizzle-orm/pg-core'
import { createdAt, timestampWithTimezone, updatedAt } from '../columns'
import { usersTable } from './users'

export const sessionsTable = pgTable(
	'session',
	{
		id: text('id').primaryKey(),
		userId: text('user_id')
			.notNull()
			.references(() => usersTable.id, { onDelete: 'cascade' }),
		token: text('token').notNull().unique(),
		expiresAt: timestampWithTimezone('expires_at').notNull(),
		ipAddress: text('ip_address'),
		userAgent: text('user_agent'),
		createdAt: createdAt(),
		updatedAt: updatedAt(),
	},
	(table) => [index('session_user_id_idx').on(table.userId)],
)
