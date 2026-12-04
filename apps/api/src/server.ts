import { env } from '@app/env'
import { app } from './app'

app.listen({ port: env.PORT, host: '0.0.0.0' })
