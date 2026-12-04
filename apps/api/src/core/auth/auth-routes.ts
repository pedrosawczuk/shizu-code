import type { FastifyInstance } from 'fastify'
import { authHandler } from './auth-handler'

export async function authRoutes(app: FastifyInstance) {
	app.route({
		method: ['GET', 'POST'],
		url: '/*',
		handler: authHandler,
	})
}
