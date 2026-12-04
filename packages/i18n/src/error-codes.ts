export const ERROR_CODES = [
	'BAD_REQUEST',
	'VALIDATION_ERROR',
	'UNAUTHORIZED',
	'NOT_FOUND',
	'CONFLICT',
	'INTERNAL_SERVER_ERROR',
] as const

export type ErrorCode = (typeof ERROR_CODES)[number]
