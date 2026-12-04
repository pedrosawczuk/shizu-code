import type { ErrorCode } from '@app/i18n'
import type { FastifyError, FastifyReply, FastifyRequest } from 'fastify'
import { hasZodFastifySchemaValidationErrors } from 'fastify-type-provider-zod'
import { AppError } from './app-error'

export function errorHandler(
	error: FastifyError,
	request: FastifyRequest,
	reply: FastifyReply,
) {
	if (error instanceof AppError) {
		return reply
			.status(error.statusCode)
			.send({ errorCode: error.errorCode, message: error.message })
	}

	if (hasZodFastifySchemaValidationErrors(error)) {
		return reply.status(400).send({
			errorCode: 'VALIDATION_ERROR' satisfies ErrorCode,
			message: 'Invalid request data',
			issues: error.validation.map((issue) => ({
				field: issue.instancePath.slice(1).replaceAll('/', '.'),
				code: issue.keyword,
				message: issue.message ?? '',
			})),
		})
	}

	if (error.statusCode && error.statusCode < 500) {
		return reply.status(error.statusCode).send({
			errorCode: 'BAD_REQUEST' satisfies ErrorCode,
			message: error.message,
		})
	}

	request.log.error(error)

	return reply.status(500).send({
		errorCode: 'INTERNAL_SERVER_ERROR' satisfies ErrorCode,
		message: 'Internal server error',
	})
}
