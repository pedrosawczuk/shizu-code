# Padrões de código: backend (Fastify e Drizzle ORM)

Padrões usados no backend em `apps/api` e nos pacotes de banco (`packages/db`).

## 1. Stack do backend

| Item                 | Padrão                                                     |
| -------------------- | ---------------------------------------------------------- |
| Runtime / Framework  | Fastify                                                    |
| ORM                  | Drizzle ORM (`drizzle-orm/node-postgres`) em `packages/db` |
| Banco de dados       | PostgreSQL (conexão via `pg.Pool`) e Redis                 |
| Autenticação         | `better-auth` integrado ao Drizzle                         |
| Validação de entrada | Zod com `fastify-type-provider-zod`                        |
| Testes               | Vitest com factories e banco de dados real                 |

## 2. Estrutura de pastas (Vertical Slice Architecture)

```
apps/api/src/
  core/
    errors/
      app-error.ts                  # Classe abstrata base
      conflict-error.ts             # Erros específicos
      not-found-error.ts
      unauthorized-error.ts
      index.ts                      # Barrel export obrigatório
  modules/
    <modulo>/
      <acao>-<recurso>.ts           # 1 arquivo = 1 caso de uso (ex: create-exam.ts)
      <acao>-<recurso>.spec.ts      # Teste unitário/integração ao lado do arquivo
      <acao>-<recurso>-schema.ts    # Schema Zod de validação de body/params/query
      <modulo>-routes.ts            # Registro e mapa de rotas do módulo
  app.ts                            # Setup de plugins, rotas e error handler
  server.ts                         # Inicialização do servidor HTTP
```

Não usamos separação de controller, service e repository. Cada caso de uso é um arquivo autocontido em `modules/<modulo>/`, com validação, regra de negócio e chamadas ao banco via Drizzle ORM.

### 2.1 Schemas do Drizzle (`packages/db/src/schema/`)

- **1 arquivo = 1 tabela/schema** em `packages/db/src/schema/` no formato `kebab-case` no plural (ex.: `users.ts`, `sessions.ts`, `accounts.ts`, `verifications.ts`, `rate-limits.ts`).
- Helpers de coluna compartilhados (ex.: `createdAt`, `updatedAt`, `timestampWithTimezone`) ficam fora de `schema/`, em `packages/db/src/columns.ts`.
- Todas as tabelas são reexportadas pelo barrel `packages/db/src/schema/index.ts`, que é o entry point configurado em `packages/db/drizzle.config.ts` e reexportado por `@app/db`.

## 3. Padrão de caso de uso (1 arquivo = 1 ação)

- Nome do arquivo: `<verbo>-<recurso>.ts` (`kebab-case`).
- Nome da função: `camelCase` com sufixo `Module` (ex: `createExamModule`).
- Validação de entrada via schema Zod.
- Acesso ao banco pelo client importado de `@app/db`.
- Tabelas do Drizzle levam o sufixo `Table` (ex: `examsTable`, `classesTable`).
- Todo `app.register(<modulo>Routes, { prefix: '/...' })` em `app.ts` deve declarar `prefix` explicitamente, mantendo os paths relativos dentro de `<modulo>-routes.ts`.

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
// apps/api/src/modules/exams/exam-routes.ts — apenas mapa de rotas
import type { FastifyInstance } from 'fastify'
import { createExamModule } from './create-exam'
import { createExamSchema } from './create-exam-schema'

export function examRoutes(app: FastifyInstance) {
	app.post('/', { schema: { body: createExamSchema } }, createExamModule)
}
```

## 4. Transações no banco de dados

- Quando várias tabelas precisam ser escritas juntas, use `db.transaction(async (tx) => { ... })`.
- Dentro da transação, toda operação usa a instância `tx`.
- Consultas que só validam permissões ficam fora e antes da transação.
- O rollback acontece ao lançar uma exceção (`throw`).

```typescript
await db.transaction(async (tx) => {
	const [newExam] = await tx.insert(examsTable).values(examData).returning()
	await tx
		.insert(questionsTable)
		.values(questions.map((q) => ({ examId: newExam.id, ...q })))
})
```

## 5. Tratamento de erros e barrel exports

- Todos os erros estendem `AppError` e definem `statusCode` e `errorCode`.
- Erros são lançados com `throw` e tratados no `app.setErrorHandler` global.
- Todo erro é reexportado em `src/core/errors/index.ts` e importado apenas pelo barrel `@/core/errors`.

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

## 6. Testes (unitários com mocks e integração com banco real)

O `apps/api/vitest.config.ts` declara dois projetos Vitest (`test.projects`):

| Projeto       | Arquivos           | Banco                                 | Comando                                   |
| ------------- | ------------------ | ------------------------------------- | ----------------------------------------- |
| `unit`        | `src/**/*.test.ts` | `@app/db` mockado                     | `pnpm --filter @app/api test:unit`        |
| `integration` | `src/**/*.spec.ts` | PostgreSQL real (`TEST_DATABASE_URL`) | `pnpm --filter @app/api test:integration` |

`pnpm --filter @app/api test` roda os dois.

### 6.1 Testes unitários (`*.test.ts`)

- `apps/api/src/test/setup.ts` faz `vi.mock('@app/db')` global e importa `apps/api/src/test/mock-external-services.ts` (auth, e-mail, Redis).
- Queries são simuladas com `createDbChain` (`apps/api/src/test/create-db-chain.ts`).
- Dados em memória vêm das factories `make-<recurso>.ts` em `apps/api/src/test/factories/`, sem gravar no banco.
- Use para lógica pura e fluxos que não dependem do banco.

### 6.2 Testes de integração (`*.spec.ts`)

- Com `NODE_ENV=test`, `@app/env` troca `DATABASE_URL` por `TEST_DATABASE_URL`. O processo aborta se a variável estiver ausente, for igual a `DATABASE_URL` ou se o nome do banco não terminar em `_test`.
- `apps/api/src/test/integration-global-setup.ts` cria o banco (no mesmo Postgres do `docker-compose.dev.yml`) se ele não existir e aplica as migrations de `packages/db/drizzle` antes da suíte.
- `apps/api/src/test/integration-setup.ts` não mocka `@app/db`, só os serviços externos (`mock-external-services.ts`). Antes de cada teste roda `truncateDatabase()` (`TRUNCATE ... RESTART IDENTITY CASCADE` em todas as tabelas de `public`, após revalidar o sufixo `_test`).
- Como o truncate apaga também os dados de seed das migrations, cada teste cria o que precisa.
- Dados são gravados pelas factories `insert-<recurso>.ts` em `apps/api/src/test/db-factories/` (função `insert<Recurso>(overrides)`, que retorna a linha inserida).
- O resultado é conferido no banco com `db.select`.

```typescript
// apps/api/src/modules/admin/create-admin-subject.spec.ts
it('retorna 409 e não duplica quando já existe disciplina com o mesmo nome', async () => {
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

## 7. O que este projeto não faz no backend

- Não separa controller, service e repository.
- Não faz `try/catch` manual em cada caso de uso.
- Não lança `Error` genérico sem `statusCode` e `errorCode`.
- Não importa erros diretamente de arquivos individuais fora de `core/errors`: sempre pelo barrel.
- Não usa sintaxe estilo Prisma (`db.recurso.findFirst()`): apenas queries Drizzle.
- Não mocka o banco de dados nos testes de integração (`*.spec.ts`): eles usam factories `insert-*` com banco real.
- Não faz escritas relacionadas fora de uma transação `db.transaction`.

## 8. Deploy sem downtime

O deploy da API (`.github/workflows/deploy.yml` → `pedrosawczuk/infra`) roda a migration com a imagem nova e depois troca o container com `docker rollout`: a versão nova sobe ao lado da antiga, passa no healthcheck e só então a antiga recebe `SIGTERM`. O front (Vercel) publica de forma atômica, mas fica no ar alguns minutos antes da API nova.

- **Migrations compatíveis com a versão anterior.** A migration roda enquanto a versão antiga ainda atende. Use expand/contract: adicionar coluna (nula ou com default), tabela ou índice pode ir num deploy só; remover ou renomear coluna exige dois deploys (primeiro o código para de usar, depois a migration remove).
- **Endpoints novos antes do front.** Uma rota nova ou um campo novo na resposta precisa existir na API antes de o front depender dele. Nunca remova nem mude o formato de uma rota que o front publicado ainda usa.
- **Desligamento gracioso.** No `SIGTERM`, `server.ts` marca o servidor como encerrando (o `/health` passa a responder 503), espera 5s atendendo normalmente para o proxy tirar o container da rotação e só então chama `app.close()`, que termina as requisições em andamento.
- **Keep-alive maior que o do proxy.** `keepAliveTimeout` do Fastify (130s) fica acima do keep-alive do Caddy (2min), para o proxy nunca reaproveitar uma conexão que a API acabou de fechar.
- **Estado fora do processo.** Sessões, rate limit e cache ficam no Redis, e arquivos no Garage, para que dois containers atendam juntos durante a troca sem perder login.
