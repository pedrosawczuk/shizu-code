import { db, eq, usersTable } from '@app/db'
import type { FastifyRequest } from 'fastify'
import { requireAuth } from '@/core/auth/require-auth'
import { NotFoundError } from '@/core/errors'
import { toMeResponse } from './to-me-response'

export async function getMeModule(request: FastifyRequest) {
	const session = await requireAuth(request)

	const [user] = await db
		.select()
		.from(usersTable)
		.where(eq(usersTable.id, session.user.id))

	if (!user) throw new NotFoundError()

	return toMeResponse(user)
}
