import { z } from 'zod'

const envSchema = z.object({
	NODE_ENV: z.enum(['dev', 'prod', 'test']).default('dev'),
	PORT: z.coerce.number().int().min(1).max(65535).default(3333),
	DATABASE_URL: z.url({ protocol: /^postgres(ql)?$/ }),
})

export const env = envSchema.parse(process.env)
