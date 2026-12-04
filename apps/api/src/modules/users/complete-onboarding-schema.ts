import { SUPPORTED_LOCALES } from '@app/i18n'
import { z } from 'zod'
import { USERNAME_PATTERN } from '@/core/auth/username-rules'

export const completeOnboardingSchema = z.object({
	username: z.string().regex(USERNAME_PATTERN),
	termsAccepted: z.literal(true),
	locale: z.enum(SUPPORTED_LOCALES).optional(),
})

export type CompleteOnboardingSchema = z.infer<typeof completeOnboardingSchema>
