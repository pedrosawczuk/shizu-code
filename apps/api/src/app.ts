import fastify from 'fastify'
import {
	serializerCompiler,
	validatorCompiler,
	type ZodTypeProvider,
} from 'fastify-type-provider-zod'
import { errorHandler, NotFoundError } from '@/core/errors'

export const app = fastify({
	logger: true,
	keepAliveTimeout: 130_000,
}).withTypeProvider<ZodTypeProvider>()

app.setValidatorCompiler(validatorCompiler)
app.setSerializerCompiler(serializerCompiler)

app.setErrorHandler(errorHandler)
app.setNotFoundHandler(() => {
	throw new NotFoundError()
})

app.get('/health', () => ({ status: 'ok' }))
