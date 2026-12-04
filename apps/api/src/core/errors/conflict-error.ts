import type { ErrorCode } from '@app/i18n'
import { AppError } from './app-error'

export class ConflictError extends AppError {
	constructor(
		message = 'Resource conflict',
		errorCode: ErrorCode = 'CONFLICT',
	) {
		super(message, 409, errorCode)
	}
}
