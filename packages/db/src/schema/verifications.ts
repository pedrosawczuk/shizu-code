import { index, pgTable, text } from 'drizzle-orm/pg-core'
import { createdAt, timestampWithTimezone, updatedAt } from '../columns'

export const verificationsTable = pgTable(
	'verification',
	{
		id: text('id').primaryKey(),
		identifier: text('identifier').notNull(),
		value: text('value').notNull(),
		expiresAt: timestampWithTimezone('expires_at').notNull(),
		createdAt: createdAt(),
		updatedAt: updatedAt(),
	},
	(table) => [index('verification_identifier_idx').on(table.identifier)],
)
