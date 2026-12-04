import { db, eq, usersTable } from '@app/db'
import type { FastifyRequest } from 'fastify'
import { z } from 'zod'
import { requireAuth } from '@/core/auth/require-auth'
import { ConflictError, NotFoundError } from '@/core/errors'
import type { CompleteOnboardingSchema } from './complete-onboarding-schema'
import { toMeResponse } from './to-me-response'

const uniqueViolationSchema = z.object({
	cause: z.object({ code: z.literal('23505') }),
})

function throwUsernameTaken(): never {
	throw new ConflictError('Username already taken', 'USERNAME_TAKEN')
}

export async function completeOnboardingModule(
	request: FastifyRequest<{ Body: CompleteOnboardingSchema }>,
) {
	const session = await requireAuth(request)

	if (session.user.termsAcceptedAt && session.user.username) {
		return toMeResponse(session.user)
	}

	const { username, locale } = request.body
	const normalizedUsername = username.toLowerCase()

	const [owner] = await db
		.select({ id: usersTable.id })
		.from(usersTable)
		.where(eq(usersTable.username, normalizedUsername))

	if (owner && owner.id !== session.user.id) throwUsernameTaken()

	const [user] = await db
		.update(usersTable)
		.set({
			username: normalizedUsername,
			displayUsername: username,
			termsAcceptedAt: session.user.termsAcceptedAt ?? new Date(),
			locale,
		})
		.where(eq(usersTable.id, session.user.id))
		.returning()
		.catch((error: Error) => {
			if (uniqueViolationSchema.safeParse(error).success) throwUsernameTaken()

			throw error
		})

	if (!user) throw new NotFoundError()

	return toMeResponse(user)
}
