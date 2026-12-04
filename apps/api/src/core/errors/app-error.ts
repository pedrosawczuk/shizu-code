import type { ErrorCode } from '@app/i18n'

export abstract class AppError extends Error {
	public readonly statusCode: number
	public readonly errorCode: ErrorCode

	constructor(message: string, statusCode: number, errorCode: ErrorCode) {
		super(message)
		this.statusCode = statusCode
		this.errorCode = errorCode
		Object.setPrototypeOf(this, new.target.prototype)
	}
}
