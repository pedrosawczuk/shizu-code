# Code patterns: backend (Fastify and Drizzle ORM)

Patterns used in the backend in `apps/api` and in the database packages (`packages/db`).

## 1. Backend stack

| Item | Standard |
|---|---|
| Runtime / Framework | Fastify |
| ORM | Drizzle ORM (`drizzle-orm/node-postgres`) in `packages/db` |
| Database | PostgreSQL (connection via `pg.Pool`) and Redis |
| Authentication | `better-auth` integrated with Drizzle |
| Input validation | Zod with `fastify-type-provider-zod` |
| Tests | Vitest with factories and a real database |

## 2. Folder structure (Vertical Slice Architecture)

```
apps/api/src/
  core/
    errors/
      app-error.ts                  # Abstract base class
      conflict-error.ts             # Specific errors
      not-found-error.ts
      unauthorized-error.ts
      index.ts                      # Required barrel export
  modules/
    <module>/
      <action>-<resource>.ts           # 1 file = 1 use case (e.g. create-exam.ts)
      <action>-<resource>.spec.ts      # Unit/integration test beside the file
      <action>-<resource>-schema.ts    # Zod schema validating body/params/query
      <module>-routes.ts            # The module's route registration and map
  app.ts                            # Plugin, route and error handler setup
  server.ts                         # HTTP server startup
```

We do not use a controller, service and repository split. Each use case is a self-contained file in `modules/<module>/`, with validation, business rule and database calls via Drizzle ORM.

### 2.1 Drizzle schemas (`packages/db/src/schema/`)

- **1 file = 1 table/schema** in `packages/db/src/schema/`, in plural `kebab-case` (e.g. `users.ts`, `sessions.ts`, `accounts.ts`, `verifications.ts`, `rate-limits.ts`).
- Shared column helpers (e.g. `createdAt`, `updatedAt`, `timestampWithTimezone`) stay outside `schema/`, in `packages/db/src/columns.ts`.
- All tables are re-exported by the barrel `packages/db/src/schema/index.ts`, which is the entry point configured in `packages/db/drizzle.config.ts` and re-exported by `@app/db`.

## 3. Use case pattern (1 file = 1 action)

- File name: `<verb>-<resource>.ts` (`kebab-case`).
- Function name: `camelCase` with the `Module` suffix (e.g. `createExamModule`).
- Input validation via a Zod schema.
- Database access through the client imported from `@app/db`.
- Drizzle tables take the `Table` suffix (e.g. `examsTable`, `classesTable`).
- Every `app.register(<module>Routes, { prefix: '/...' })` in `app.ts` must declare `prefix` explicitly, keeping paths relative inside `<module>-routes.ts`.

```typescript
// apps/api/src/modules/exams/create-exam.ts
import { db, eq, examsTable } from '@app/db'
import type { FastifyReply, FastifyRequest } from 'fastify'
import { ConflictError } from '@/core/errors'
import type { CreateExamSchema } from './create-exam-schema'

export async function createExamModule(
	request: FastifyRequest<{ Body: CreateExamSchema }>,
	reply: FastifyReply,
) {
	const { title, classId, prompt } = request.body

	const [existing] = await db
		.select()
		.from(examsTable)
		.where(eq(examsTable.title, title))

	if (existing) throw new ConflictError('Já existe uma prova com este título')

	const [exam] = await db
		.insert(examsTable)
		.values({ title, classId, prompt })
		.returning()

	return reply.status(201).send(exam)
}
```

```typescript
// apps/api/src/modules/exams/exam-routes.ts : route map only
import type { FastifyInstance } from 'fastify'
import { createExamModule } from './create-exam'
import { createExamSchema } from './create-exam-schema'

export function examRoutes(app: FastifyInstance) {
	app.post('/', { schema: { body: createExamSchema } }, createExamModule)
}
```

## 4. Database transactions

- When several tables need to be written together, use `db.transaction(async (tx) => { ... })`.
- Inside the transaction, every operation uses the `tx` instance.
- Queries that only validate permissions stay outside and before the transaction.
- Rollback happens when an exception is thrown (`throw`).

```typescript
await db.transaction(async (tx) => {
	const [newExam] = await tx.insert(examsTable).values(examData).returning()
	await tx
		.insert(questionsTable)
		.values(questions.map((q) => ({ examId: newExam.id, ...q })))
})
```

## 5. Error handling and barrel exports

- All errors extend `AppError` and define `statusCode` and `errorCode`.
- Errors are raised with `throw` and handled in the global `app.setErrorHandler`.
- Every error is re-exported in `src/core/errors/index.ts` and imported only through the barrel `@/core/errors`.

```typescript
// core/errors/app-error.ts
export abstract class AppError extends Error {
	public readonly statusCode: number
	public readonly errorCode: string

	constructor(message: string, statusCode: number, errorCode: string) {
		super(message)
		this.statusCode = statusCode
		this.errorCode = errorCode
		Object.setPrototypeOf(this, AppError.prototype)
	}
}
```

## 6. Tests (unit with mocks and integration with a real database)

`apps/api/vitest.config.ts` declares two Vitest projects (`test.projects`):

| Project | Files | Database | Command |
|---|---|---|---|
| `unit` | `src/**/*.test.ts` | `@app/db` mocked | `pnpm --filter @app/api test:unit` |
| `integration` | `src/**/*.spec.ts` | Real PostgreSQL (`TEST_DATABASE_URL`) | `pnpm --filter @app/api test:integration` |

`pnpm --filter @app/api test` runs both.

### 6.1 Unit tests (`*.test.ts`)

- `apps/api/src/test/setup.ts` does a global `vi.mock('@app/db')` and imports `apps/api/src/test/mock-external-services.ts` (auth, email, Redis).
- Queries are simulated with `createDbChain` (`apps/api/src/test/create-db-chain.ts`).
- In-memory data comes from the `make-<resource>.ts` factories in `apps/api/src/test/factories/`, without writing to the database.
- Use for pure logic and flows that do not depend on the database.

### 6.2 Integration tests (`*.spec.ts`)

- With `NODE_ENV=test`, `@app/env` swaps `DATABASE_URL` for `TEST_DATABASE_URL`. The process aborts if the variable is absent, equals `DATABASE_URL`, or the database name does not end in `_test`.
- `apps/api/src/test/integration-global-setup.ts` creates the database (in the same Postgres from `docker-compose.dev.yml`) if it does not exist and applies the migrations in `packages/db/drizzle` before the suite.
- `apps/api/src/test/integration-setup.ts` does not mock `@app/db`, only the external services (`mock-external-services.ts`). Before each test it runs `truncateDatabase()` (`TRUNCATE ... RESTART IDENTITY CASCADE` on all `public` tables, after revalidating the `_test` suffix).
- Since the truncate also erases the migrations' seed data, each test creates what it needs.
- Data is written by the `insert-<resource>.ts` factories in `apps/api/src/test/db-factories/` (function `insert<Resource>(overrides)`, which returns the inserted row).
- The result is checked in the database with `db.select`.

```typescript
// apps/api/src/modules/admin/create-admin-subject.spec.ts
it('returns 409 and does not duplicate when a subject with the same name exists', async () => {
	await db.insert(subjectsTable).values({ name: 'História' })

	const response = await app.inject({
		method: 'POST',
		url: '/admin/subjects',
		payload: { name: 'História' },
	})

	expect(response.statusCode).toBe(409)

	const rows = await db
		.select()
		.from(subjectsTable)
		.where(eq(subjectsTable.name, 'História'))

	expect(rows).toHaveLength(1)
})
```

## 7. What this project does not do in the backend

- Does not split controller, service and repository.
- Does not do manual `try/catch` in each use case.
- Does not throw a generic `Error` without `statusCode` and `errorCode`.
- Does not import errors directly from individual files outside `core/errors`: always through the barrel.
- Does not use Prisma-style syntax (`db.resource.findFirst()`): only Drizzle queries.
- Does not mock the database in integration tests (`*.spec.ts`): they use `insert-*` factories with a real database.
- Does not make related writes outside a `db.transaction`.

## 8. Zero-downtime deploy

The API deploy (`.github/workflows/deploy.yml` → `pedrosawczuk/infra`) runs the migration with the new image and then swaps the container with `docker rollout`: the new version comes up beside the old one, passes the healthcheck and only then does the old one receive `SIGTERM`. The front end (Vercel) publishes atomically, but is live a few minutes before the new API.

- **Migrations compatible with the previous version.** The migration runs while the old version is still serving. Use expand/contract: adding a column (nullable or with a default), table or index can go in a single deploy; removing or renaming a column requires two deploys (first the code stops using it, then the migration removes it).
- **New endpoints before the front end.** A new route or a new response field needs to exist in the API before the front end depends on it. Never remove or change the shape of a route the published front end still uses.
- **Graceful shutdown.** On `SIGTERM`, `server.ts` marks the server as shutting down (`/health` starts answering 503), waits 5s serving normally so the proxy can take the container out of rotation, and only then calls `app.close()`, which finishes in-flight requests.
- **Keep-alive longer than the proxy's.** Fastify's `keepAliveTimeout` (130s) is above Caddy's keep-alive (2min), so the proxy never reuses a connection the API has just closed.
- **State outside the process.** Sessions, rate limit and cache live in Redis, and files in Garage, so that two containers serve together during the swap without losing sign-ins.
