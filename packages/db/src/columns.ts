import { timestamp } from 'drizzle-orm/pg-core'

export const timestampWithTimezone = (name: string) =>
	timestamp(name, { withTimezone: true })

export const createdAt = () =>
	timestampWithTimezone('created_at').notNull().defaultNow()

export const updatedAt = () =>
	timestampWithTimezone('updated_at')
		.notNull()
		.defaultNow()
		.$onUpdate(() => new Date())
