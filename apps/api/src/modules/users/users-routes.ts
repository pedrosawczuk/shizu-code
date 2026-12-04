import type { FastifyInstance } from 'fastify'
import { completeOnboardingModule } from './complete-onboarding'
import { completeOnboardingSchema } from './complete-onboarding-schema'
import { deleteMeModule } from './delete-me'
import { getMeModule } from './get-me'

export async function usersRoutes(app: FastifyInstance) {
	app.get('/', getMeModule)
	app.post(
		'/onboarding',
		{ schema: { body: completeOnboardingSchema } },
		completeOnboardingModule,
	)
	app.delete('/', deleteMeModule)
}
