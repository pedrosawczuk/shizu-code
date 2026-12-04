import { fromNodeHeaders } from 'better-auth/node'
import type { FastifyRequest } from 'fastify'
import { UnauthorizedError } from '@/core/errors'
import { auth } from '.'

export async function requireAuth(request: FastifyRequest) {
	const session = await auth.api.getSession({
		headers: fromNodeHeaders(request.headers),
	})

	if (!session) throw new UnauthorizedError()

	return session
}
