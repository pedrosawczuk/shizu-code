import {
	accountsTable,
	db,
	rateLimitTable,
	sessionsTable,
	usersTable,
	verificationsTable,
} from '@app/db'
import { env } from '@app/env'
import { FALLBACK_LOCALE, SUPPORTED_LOCALES } from '@app/i18n'
import { expo } from '@better-auth/expo'
import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { APIError } from 'better-auth/api'
import { username } from 'better-auth/plugins'
import { z } from 'zod'
import { sendResetPasswordEmail } from './send-reset-password-email'
import { USERNAME_PATTERN } from './username-rules'

export const CLIENT_IP_HEADER = 'x-client-ip'

const AUTH_RATE_LIMIT = { window: 60, max: 5 }

const signUpSchema = z.object({
	termsAccepted: z.literal(true),
	username: z.string().regex(USERNAME_PATTERN),
})

const localeSchema = z.object({ locale: z.string().catch(FALLBACK_LOCALE) })

const google =
	env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET
		? {
				clientId: env.GOOGLE_CLIENT_ID,
				clientSecret: env.GOOGLE_CLIENT_SECRET,
			}
		: undefined

function assertSignUpRequirements(body: object) {
	const result = signUpSchema.safeParse(body)

	if (result.success) return

	const missingTerms = result.error.issues.some(
		(issue) => issue.path[0] === 'termsAccepted',
	)

	throw new APIError('BAD_REQUEST', {
		code: missingTerms ? 'TERMS_NOT_ACCEPTED' : 'INVALID_USERNAME',
		message: missingTerms ? 'Terms not accepted' : 'Invalid username',
	})
}

export const auth = betterAuth({
	secret: env.BETTER_AUTH_SECRET,
	baseURL: env.BETTER_AUTH_URL,
	database: drizzleAdapter(db, {
		provider: 'pg',
		schema: {
			user: usersTable,
			session: sessionsTable,
			account: accountsTable,
			verification: verificationsTable,
			rateLimit: rateLimitTable,
		},
	}),
	plugins: [
		expo(),
		username({
			minUsernameLength: 3,
			maxUsernameLength: 20,
			usernameValidator: (value) => USERNAME_PATTERN.test(value),
		}),
	],
	emailAndPassword: {
		enabled: true,
		revokeSessionsOnPasswordReset: true,
		sendResetPassword: async ({ user, url }) => {
			await sendResetPasswordEmail({
				to: user.email,
				url,
				locale: localeSchema.parse(user).locale,
			})
		},
	},
	socialProviders: google ? { google } : {},
	user: {
		additionalFields: {
			termsAcceptedAt: { type: 'date', required: false, input: false },
			locale: {
				type: 'string',
				required: false,
				defaultValue: FALLBACK_LOCALE,
				validator: { input: z.enum(SUPPORTED_LOCALES) },
			},
			role: {
				type: 'string',
				required: false,
				defaultValue: 'student',
				input: false,
			},
		},
	},
	databaseHooks: {
		user: {
			create: {
				before: async (user, context) => {
					if (context?.path !== '/sign-up/email') return

					assertSignUpRequirements(context.body)

					return { data: { ...user, termsAcceptedAt: new Date() } }
				},
			},
		},
	},
	rateLimit: {
		enabled: true,
		storage: 'database',
		customRules: {
			'/sign-in/*': AUTH_RATE_LIMIT,
			'/sign-up/*': AUTH_RATE_LIMIT,
			'/request-password-reset': AUTH_RATE_LIMIT,
			'/reset-password': AUTH_RATE_LIMIT,
		},
	},
	advanced: {
		ipAddress: { ipAddressHeaders: [CLIENT_IP_HEADER] },
	},
	trustedOrigins: ['shizucode://'],
})
