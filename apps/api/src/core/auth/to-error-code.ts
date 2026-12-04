import type { ErrorCode } from '@app/i18n'

const ERROR_CODE_BY_AUTH_CODE: Partial<Record<string, ErrorCode>> = {
	TERMS_NOT_ACCEPTED: 'TERMS_NOT_ACCEPTED',
	USERNAME_IS_ALREADY_TAKEN: 'USERNAME_TAKEN',
	USER_ALREADY_EXISTS: 'CONFLICT',
	USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: 'CONFLICT',
	INVALID_EMAIL_OR_PASSWORD: 'INVALID_CREDENTIALS',
	INVALID_USERNAME_OR_PASSWORD: 'INVALID_CREDENTIALS',
	INVALID_TOKEN: 'INVALID_TOKEN',
}

const ERROR_CODE_BY_STATUS: Partial<Record<number, ErrorCode>> = {
	401: 'UNAUTHORIZED',
	404: 'NOT_FOUND',
	429: 'TOO_MANY_REQUESTS',
}

export function toErrorCode(
	statusCode: number,
	authCode: string | undefined,
): ErrorCode {
	const knownCode =
		ERROR_CODE_BY_AUTH_CODE[authCode ?? ''] ?? ERROR_CODE_BY_STATUS[statusCode]

	if (knownCode) return knownCode

	return statusCode < 500 ? 'VALIDATION_ERROR' : 'INTERNAL_SERVER_ERROR'
}
