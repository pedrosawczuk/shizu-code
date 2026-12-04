import { env } from '@app/env'
import type { ReactElement } from 'react'
import { Resend } from 'resend'

if (env.NODE_ENV === 'prod' && !env.RESEND_API_KEY) {
	throw new Error('RESEND_API_KEY is required when NODE_ENV is prod')
}

const resend = env.RESEND_API_KEY ? new Resend(env.RESEND_API_KEY) : null

export type SendEmailInput = {
	to: string
	subject: string
	react: ReactElement
	text: string
}

export async function sendEmail({ to, subject, react, text }: SendEmailInput) {
	if (!resend) {
		if (env.NODE_ENV === 'dev') {
			console.info('[email:dev]', { to, subject, text })
		}

		return
	}

	const { error } = await resend.emails.send({
		from: env.EMAIL_FROM,
		to,
		subject,
		react,
		text,
	})

	if (error) {
		console.error('Email delivery failed', { subject, error })
	}
}
