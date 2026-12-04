import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

process.env.NODE_ENV = 'test'
process.env.RESEND_API_KEY = 're_test_key'
if (process.env.TEST_DATABASE_URL) {
	process.env.DATABASE_URL = process.env.TEST_DATABASE_URL
}

const alias = { '@': fileURLToPath(new URL('./src', import.meta.url)) }

export default defineConfig({
	test: {
		passWithNoTests: true,
		projects: [
			{
				resolve: { alias },
				test: { name: 'unit', include: ['src/**/*.test.ts'] },
			},
			{
				resolve: { alias },
				test: {
					name: 'integration',
					include: ['src/**/*.spec.ts'],
					globalSetup: ['src/test/integration-global-setup.ts'],
					setupFiles: ['src/test/integration-setup.ts'],
					fileParallelism: false,
				},
			},
		],
	},
})
