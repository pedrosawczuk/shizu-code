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
	},
}
