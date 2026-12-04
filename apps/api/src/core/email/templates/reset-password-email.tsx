import type { Locale } from '@app/i18n'
import { Button, Heading, Link, Section, Text } from '@react-email/components'
import { EmailLayout } from './email-layout'

type ResetPasswordCopy = {
	subject: string
	preview: string
	heading: string
	intro: string
	cta: string
	expiry: string
	fallbackLabel: string
	securityNote: string
}

export const resetPasswordCopy: Record<Locale, ResetPasswordCopy> = {
	en: {
		subject: 'Reset your ShizuCode password',
		preview: 'Use this link to set a new password for your ShizuCode account.',
		heading: 'Reset your password',
		intro:
			'We received a request to reset the password for your ShizuCode account.',
		cta: 'Reset password',
		expiry: 'This link expires in 1 hour.',
		fallbackLabel:
			'If the button does not work, copy and paste this link into your browser:',
		securityNote:
			'If you did not request a password reset, you can ignore this email. Your password will remain unchanged.',
	},
	'pt-BR': {
		subject: 'Crie uma nova senha no ShizuCode',
		preview:
			'Use este link para definir uma nova senha na sua conta ShizuCode.',
		heading: 'Redefinir senha',
		intro:
			'Recebemos um pedido para redefinir a senha da sua conta no ShizuCode.',
		cta: 'Criar nova senha',
		expiry: 'Este link vale por 1 hora.',
		fallbackLabel:
			'Se o botão não funcionar, copie e cole este link no navegador:',
		securityNote:
			'Se não foi você que pediu, ignore este e-mail. Sua senha continuará a mesma.',
	},
}

type ResetPasswordEmailProps = {
	url: string
	locale: Locale
}

export function getResetPasswordEmailText({
	url,
	locale,
}: ResetPasswordEmailProps): string {
	const copy = resetPasswordCopy[locale]

	return [
		copy.heading,
		'',
		copy.intro,
		'',
		`${copy.cta}: ${url}`,
		'',
		copy.expiry,
		copy.securityNote,
	].join('\n')
}

export function ResetPasswordEmail({ url, locale }: ResetPasswordEmailProps) {
	const copy = resetPasswordCopy[locale]

	return (
		<EmailLayout preview={copy.preview}>
			<Section>
				<Heading className="m-0 mb-3 text-xl font-semibold tracking-tight text-[#09090b]">
					{copy.heading}
				</Heading>
				<Text className="m-0 mb-6 text-sm leading-6 text-[#52525b]">
					{copy.intro}
				</Text>
			</Section>

			<Section className="mb-6">
				<Button
					href={url}
					className="inline-block rounded-md bg-[#09090b] px-5 py-3 text-center text-sm font-medium text-[#ffffff] no-underline"
				>
					{copy.cta}
				</Button>
			</Section>

			<Section>
				<Text className="m-0 mb-4 text-xs leading-5 text-[#71717a]">
					{copy.expiry}
				</Text>
				<Text className="m-0 mb-1 text-xs leading-5 text-[#71717a]">
					{copy.fallbackLabel}
				</Text>
				<Text className="m-0 mb-5 break-all text-xs leading-5 text-[#52525b]">
					<Link href={url} className="text-[#09090b] underline">
						{url}
					</Link>
				</Text>
				<Text className="m-0 text-xs leading-5 text-[#71717a]">
					{copy.securityNote}
				</Text>
			</Section>
		</EmailLayout>
	)
}
