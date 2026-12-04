import type { ErrorCode } from '@app/i18n'
import type { en } from './en'

export const ptBr: typeof en & { errors: Record<ErrorCode, string> } = {
	app: {
		name: 'ShizuCode',
	},
	errors: {
		BAD_REQUEST: 'Não deu para concluir. Tente de novo.',
		VALIDATION_ERROR: 'Confira os dados e tente de novo.',
		UNAUTHORIZED: 'Entre na sua conta para continuar.',
		NOT_FOUND: 'Não encontramos o que você procurava.',
		CONFLICT: 'Isso já existe.',
		INTERNAL_SERVER_ERROR:
			'Algo deu errado do nosso lado. Tente de novo daqui a pouco.',
		TERMS_NOT_ACCEPTED: 'Aceite os termos para criar sua conta.',
		USERNAME_TAKEN: 'Esse nome de usuário já está em uso. Escolha outro.',
		ONBOARDING_REQUIRED: 'Termine de configurar sua conta para continuar.',
		TOO_MANY_REQUESTS: 'Muitas tentativas. Espere um minuto e tente de novo.',
		INVALID_CREDENTIALS: 'E-mail ou senha incorretos.',
		INVALID_TOKEN: 'Esse link não vale mais. Peça um novo.',
	},
}
