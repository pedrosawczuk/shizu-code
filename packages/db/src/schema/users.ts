import { boolean, pgTable, text } from 'drizzle-orm/pg-core'
import { createdAt, timestampWithTimezone, updatedAt } from '../columns'

export const usersTable = pgTable('user', {
	id: text('id').primaryKey(),
	name: text('name').notNull(),
	email: text('email').notNull().unique(),
	emailVerified: boolean('email_verified').notNull().default(false),
	image: text('image'),
	username: text('username').unique(),
	displayUsername: text('display_username'),
	termsAcceptedAt: timestampWithTimezone('terms_accepted_at'),
	role: text('role').notNull().default('student'),
	locale: text('locale').notNull().default('en'),
	createdAt: createdAt(),
	updatedAt: updatedAt(),
})
