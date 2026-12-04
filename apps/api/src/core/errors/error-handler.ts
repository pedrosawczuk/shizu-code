import type { ErrorCode } from '@app/i18n'
import type { FastifyError, FastifyReply, FastifyRequest } from 'fastify'
import { hasZodFastifySchemaValidationErrors } from 'fastify-type-provider-zod'
import { AppError } from './app-error'

type ErrorBody = {
	errorCode: ErrorCode
	message: string
	issues?: { field: string; code: string; message: string }[]
}

function sendError(reply: FastifyReply, statusCode: number, body: ErrorBody) {
	return reply.status(statusCode).send(body)
}

export function errorHandler(
	error: FastifyError,
	request: FastifyRequest,
	reply: FastifyReply,
) {
	if (error instanceof AppError) {
		return sendError(reply, error.statusCode, {
			errorCode: error.errorCode,
			message: error.message,
		})
	}

	if (hasZodFastifySchemaValidationErrors(error)) {
		return sendError(reply, 400, {
			errorCode: 'VALIDATION_ERROR',
			message: 'Invalid request data',
			issues: error.validation.map((issue) => ({
				field: issue.instancePath.slice(1).replaceAll('/', '.'),
				code: issue.keyword,
				message: issue.message ?? '',
			})),
		})
	}

	if (error.statusCode && error.statusCode < 500) {
		return sendError(reply, error.statusCode, {
			errorCode: 'BAD_REQUEST',
			message: error.message,
		})
	}

	request.log.error(error)

	return sendError(reply, 500, {
		errorCode: 'INTERNAL_SERVER_ERROR',
		message: 'Internal server error',
	})
}
