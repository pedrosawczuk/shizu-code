import { env } from '@app/env'
import { fromNodeHeaders } from 'better-auth/node'
import type { FastifyReply, FastifyRequest } from 'fastify'
import { auth, CLIENT_IP_HEADER } from '.'
import { forwardAuthResponse } from './forward-auth-response'

export async function authHandler(
	request: FastifyRequest,
	reply: FastifyReply,
) {
	const headers = fromNodeHeaders(request.headers)
	headers.set(CLIENT_IP_HEADER, request.ip)
	headers.delete('content-length')

	const response = await auth.handler(
		new Request(new URL(request.url, env.BETTER_AUTH_URL), {
			method: request.method,
			headers,
			body: request.body ? JSON.stringify(request.body) : undefined,
		}),
	)

	return forwardAuthResponse(response, reply)
}
