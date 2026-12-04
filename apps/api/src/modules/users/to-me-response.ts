import type { usersTable } from '@app/db'

type Row = typeof usersTable.$inferSelect

type OptionalField =
	| 'image'
	| 'username'
	| 'displayUsername'
	| 'role'
	| 'locale'
	| 'termsAcceptedAt'

type User = Pick<Row, 'id' | 'name' | 'email' | 'emailVerified'> & {
	[Field in OptionalField]?: Row[Field] | null
}

export function toMeResponse(user: User) {
	return {
		id: user.id,
		name: user.name,
		email: user.email,
		emailVerified: user.emailVerified,
		image: user.image ?? null,
		username: user.username ?? null,
		displayUsername: user.displayUsername ?? null,
		role: user.role ?? null,
		locale: user.locale ?? null,
		termsAcceptedAt: user.termsAcceptedAt ?? null,
		onboardingCompleted: Boolean(user.termsAcceptedAt && user.username),
	}
}
