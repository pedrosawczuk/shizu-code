import { db, eq, usersTable } from '@app/db'
import type { FastifyReply, FastifyRequest } from 'fastify'
import { requireAuth } from '@/core/auth/require-auth'

export async function deleteMeModule(
	request: FastifyRequest,
	reply: FastifyReply,
) {
	const session = await requireAuth(request)

	await db.delete(usersTable).where(eq(usersTable.id, session.user.id))

	return reply.status(204).send()
}
