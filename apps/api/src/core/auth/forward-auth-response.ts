import type { FastifyReply } from 'fastify'
import { z } from 'zod'
import { toErrorCode } from './to-error-code'

const authErrorSchema = z.looseObject({ code: z.string().optional() })

export async function forwardAuthResponse(
	response: Response,
	reply: FastifyReply,
) {
	reply.status(response.status)
	reply.headers(Object.fromEntries(response.headers))
	reply.removeHeader('content-length')

	const cookies = response.headers.getSetCookie()
	if (cookies.length > 0) {
		reply.removeHeader('set-cookie')
		reply.header('set-cookie', cookies)
	}

	const text = await response.text()

	if (response.status < 400) return reply.send(text || null)

	const error = authErrorSchema.parse(JSON.parse(text || '{}'))

	return reply.type('application/json').send({
		...error,
		errorCode: toErrorCode(response.status, error.code),
	})
}
