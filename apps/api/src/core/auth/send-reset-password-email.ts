import { resolveLocale } from '@app/i18n'
import {
	getResetPasswordEmailText,
	ResetPasswordEmail,
	resetPasswordCopy,
	sendEmail,
} from '@/core/email'

type ResetPasswordEmailParams = {
	to: string
	url: string
	locale: string
}

export async function sendResetPasswordEmail({
	to,
	url,
	locale,
}: ResetPasswordEmailParams) {
	const resolvedLocale = resolveLocale([locale])
	const { subject } = resetPasswordCopy[resolvedLocale]

	await sendEmail({
		to,
		subject,
		react: ResetPasswordEmail({ url, locale: resolvedLocale }),
		text: getResetPasswordEmailText({ url, locale: resolvedLocale }),
	})
}
