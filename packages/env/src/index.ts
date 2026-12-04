import { z } from 'zod'

const databaseUrlSchema = z.url({ protocol: /^postgres(ql)?$/ })

const envSchema = z.object({
	NODE_ENV: z.enum(['dev', 'prod', 'test']).default('dev'),
	PORT: z.coerce.number().int().min(1).max(65535).default(3333),
	DATABASE_URL: databaseUrlSchema,
	TEST_DATABASE_URL: databaseUrlSchema.optional(),
	BETTER_AUTH_SECRET: z.string().min(32),
	BETTER_AUTH_URL: z.url().default('http://localhost:3333'),
	RESEND_API_KEY: z.string().min(1).optional(),
	EMAIL_FROM: z.string().min(1).default('ShizuCode <onboarding@resend.dev>'),
	GOOGLE_CLIENT_ID: z.string().min(1).optional(),
	GOOGLE_CLIENT_SECRET: z.string().min(1).optional(),
})

export const env = envSchema.parse(process.env)
