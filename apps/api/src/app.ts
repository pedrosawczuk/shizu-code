import { env } from '@app/env'
import fastify from 'fastify'
import {
	serializerCompiler,
	validatorCompiler,
	type ZodTypeProvider,
} from 'fastify-type-provider-zod'
import { authRoutes } from '@/core/auth/auth-routes'
import { errorHandler, NotFoundError } from '@/core/errors'
import { usersRoutes } from '@/modules/users/users-routes'

export const app = fastify({
	logger: env.NODE_ENV !== 'test',
	trustProxy: env.NODE_ENV === 'prod' ? 'loopback, uniquelocal' : false,
	keepAliveTimeout: 130_000,
}).withTypeProvider<ZodTypeProvider>()

app.setValidatorCompiler(validatorCompiler)
app.setSerializerCompiler(serializerCompiler)

app.setErrorHandler(errorHandler)
app.setNotFoundHandler(() => {
	throw new NotFoundError()
})

app.register(authRoutes, { prefix: '/api/auth' })
app.register(usersRoutes, { prefix: '/me' })

app.get('/health', () => ({ status: 'ok' }))
