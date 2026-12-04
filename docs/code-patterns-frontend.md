# Padrões de código: frontend (Vite, React e Tailwind CSS)

Padrões do `apps/web`: SPA pura com Vite + React 19, TanStack Router, cliente `better-auth/react` e componentes compartilhados de `packages/ui` (`@app/ui`).

## 1. Stack do frontend

| Item                         | Padrão                                                                 |
| ---------------------------- | ---------------------------------------------------------------------- |
| Build tool / bundler         | Vite (`@vitejs/plugin-react`)                                          |
| Biblioteca de UI             | React 19                                                               |
| Estilização                  | Tailwind CSS v4 (`@tailwindcss/vite`)                                  |
| Roteamento                   | TanStack Router (`@tanstack/react-router` + `@tanstack/router-plugin`) |
| Linguagem                    | TypeScript (Strict mode)                                               |
| Componentes de UI            | `@app/ui` (`packages/ui`, primitivos shadcn/ui + Radix)                |
| Autenticação                 | `better-auth/react` (`src/lib/auth-client.ts`)                         |
| Variáveis de ambiente        | `import.meta.env.VITE_*` validadas com Zod em `src/env.ts`             |
| Formulários e validação      | React Hook Form + `@hookform/resolvers/zod`                            |
| Data fetching / server state | TanStack Query (`@tanstack/react-query`)                               |
| URL state / search params    | `nuqs` (adapter `nuqs/adapters/tanstack-router`), chaves em PT-BR      |
| Estado global client         | `zustand`                                                              |
| Feedback visual / toasts     | `sonner`                                                               |
| Ícones                       | `@app/icons` (`packages/icons`)                                        |
| Tour de onboarding           | `driver.js`                                                            |

## 2. Estilização (Tailwind CSS) e componentes de UI

- Tokens de tema e base do Tailwind CSS v4 vivem em `packages/ui` (`@app/ui/styles.css`). O `apps/web/src/styles.css` só importa e aponta o `@source` para o pacote:

```css
@import "@app/ui/styles.css";
@source "../../../packages/ui/src";
```

- Primitivos (botão, input, dialog, form, sidebar etc.) e o `cn()` vêm **sempre** do barrel `@app/ui`. Não existe `apps/web/src/components/ui/`.
- Primitivo novo ou ajuste em um existente é feito em `packages/ui/src/components/` (com `.stories.tsx` e `.test.tsx`) e exportado em `packages/ui/src/index.ts`. Regras visuais em [`design-system.md`](design-system.md).
- Componentes de domínio (com regra de negócio de uma tela ou fluxo) ficam em `apps/web/src/components/<dominio>/` e compõem os primitivos de `@app/ui`.

```typescript
import { Button, Card, CardContent, cn } from '@app/ui'
```

## 3. Arquitetura SPA e code splitting

- O frontend é uma SPA pura em React com Vite. Não existem Server Components nem diretivas como `'use client'` ou `'use server'`.
- `QueryClientProvider` e `RouterProvider` ficam em `src/main.tsx`; o router recebe `context: { queryClient }` para os loaders. O layout global e o `<Toaster />` ficam em `src/routes/__root.tsx`.
- Para rotas ou módulos pesados (gráficos, editores), use `lazyRouteComponent` / arquivos `.lazy.tsx` do TanStack Router ou `React.lazy` com `<Suspense>`.

## 4. Formulários e validação

- Todo formulário usa React Hook Form com Zod via `@hookform/resolvers/zod`.
- Os schemas de validação ficam em arquivos `*-schema.ts` ou vêm dos pacotes de tipos da aplicação.
- Não controle formulários com vários `useState` manuais para cada campo.

```typescript
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Button, Form, FormField, FormItem, FormLabel, FormMessage, Input } from '@app/ui'
import { useCreateExamMutation } from './use-create-exam-mutation'

const createExamSchema = z.object({
  title: z.string().min(3, 'O título deve ter no mínimo 3 caracteres'),
  topic: z.string().min(1, 'Informe o tema da prova'),
  questionsCount: z.coerce.number().min(1).max(50),
})

type CreateExamInput = z.infer<typeof createExamSchema>

export function CreateExamForm() {
  const createExam = useCreateExamMutation()
  const form = useForm<CreateExamInput>({
    resolver: zodResolver(createExamSchema),
    defaultValues: {
      title: '',
      topic: '',
      questionsCount: 10,
    },
  })

  function onSubmit(data: CreateExamInput) {
    createExam.mutate(data)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <Button type="submit">Gerar Prova</Button>
      </form>
    </Form>
  )
}
```

## 5. Variáveis de ambiente (`src/env.ts`)

- Só variáveis com prefixo `VITE_` chegam ao bundle. Todas passam por um schema Zod em `src/env.ts`; nenhum outro arquivo lê `import.meta.env` diretamente.
- O tipo vem de `z.infer` via o objeto `env`; não declare `ImportMetaEnv` à mão.

```typescript
// src/env.ts
import { z } from 'zod'

const envSchema = z.object({
	VITE_API_URL: z.url(),
})

export const env = envSchema.parse(import.meta.env)
```

## 6. Autenticação (`better-auth/react`) e rotas (TanStack Router)

### 6.1 Cliente de auth

- Um único cliente em `src/lib/auth-client.ts`, apontando para a API (que monta o `better-auth` em `/api/auth/*`) e enviando os cookies HttpOnly com `credentials: 'include'`.
- Componentes usam `authClient.useSession()`; o `beforeLoad` usa `authClient.getSession()`.

```typescript
// src/lib/auth-client.ts
import { createAuthClient } from 'better-auth/react'
import { env } from '@/env'

export const authClient = createAuthClient({
	baseURL: env.VITE_API_URL,
	fetchOptions: { credentials: 'include' },
})
```

```typescript
await authClient.signIn.email({ email, password })
await authClient.requestPasswordReset({
	email,
	redirectTo: `${window.location.origin}/redefinir-senha`,
})
await authClient.resetPassword({ newPassword, token })
await authClient.signOut()
```

### 6.2 Grupos de rota e guard de sessão

- Roteamento por arquivos em `src/routes/`; o `@tanstack/router-plugin` gera `src/routeTree.gen.ts` (nunca editado à mão).
- Segmentos de URL visíveis ao usuário ficam em PT-BR (`/entrar`, `/esqueci-a-senha`, `/redefinir-senha`, `/turmas`).
- Grupos sem segmento na URL usam underscore:
  - `src/routes/_public.tsx` + `src/routes/_public/`: `/entrar`, `/admin/entrar`, `/esqueci-a-senha`, `/redefinir-senha`, `/accept-invite`. Usuário logado é redirecionado para `/dashboard` (ou `/admin`, se for admin).
  - `src/routes/_private.tsx`: só o guard de sessão. Sem sessão, redireciona para `/entrar` (ou `/admin/entrar` nas rotas `/admin`).
  - `src/routes/_private/_app.tsx` + `src/routes/_private/_app/`: layout do planejador, com `AppSidebar` e header.
  - `src/routes/_private/admin.tsx` + `src/routes/_private/admin/`: área administrativa, com guard de papel e `AdminSidebar` própria.
- O guard fica **só** no `beforeLoad` da rota de layout, com `throw redirect(...)`. Nada de checar sessão em `useEffect` ou dentro de páginas.
- Rotas filhas de `_private` leem a sessão com `Route.useRouteContext()`, sem nova requisição.

```typescript
// src/routes/_private.tsx
import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import { authClient } from '@/lib/auth-client'

export const Route = createFileRoute('/_private')({
	beforeLoad: async ({ location }) => {
		const { data: session } = await authClient.getSession()

		if (!session) {
			throw redirect({
				to: location.pathname.startsWith('/admin') ? '/admin/entrar' : '/entrar',
			})
		}

		return { session }
	},
	component: PrivateLayout,
})

function PrivateLayout() {
	return (
		<div className="flex min-h-screen bg-background">
			<main className="flex-1 p-6">
				<Outlet />
			</main>
		</div>
	)
}
```

```typescript
// src/routes/_public.tsx
import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import { authClient } from '@/lib/auth-client'

export const Route = createFileRoute('/_public')({
	beforeLoad: async () => {
		const { data: session } = await authClient.getSession()

		if (session) throw redirect({ to: '/dashboard' })
	},
	component: Outlet,
})
```

## 7. Client HTTP (`api-client.ts`)

- Chamadas às rotas de negócio da API passam por `src/lib/api-client.ts`; rotas de auth passam pelo `authClient`.
- O client usa `env.VITE_API_URL`, envia `credentials: 'include'`, valida a resposta com o schema Zod do endpoint e converte o erro padrão da API (`{ errorCode, message }`) em exceção com a `message` em PT-BR, exibida via toast.

## 8. Data fetching, URL state e estado global

- Consultas assíncronas e mutações usam `@tanstack/react-query`. Não faça `fetch` solto dentro de `useEffect`.
- Filtros de busca, paginação, ordenações e abas ficam na URL e são lidos e escritos com `nuqs` (`useQueryStates`). O `<NuqsAdapter>` fica no `__root.tsx`.
- As chaves e os valores dos parâmetros ficam em PT-BR (`?ano=2027&mes=1&periodo=bimestre-2`, `?pagina=2&acao=auth.login`).
- Os parsers de cada rota ficam num arquivo irmão `<rota>-search-params.ts`. Parsers reaproveitáveis (`parseAsYear`, `parseAsMonth`, `parseAsPage`, `parseAsNonEmptyString`) vivem em `src/lib/search-params.ts`.
- A rota declara `validateSearch: createSearchValidator(params)` (de `src/lib/search-params.ts`) com os mesmos parsers. Isso tipa o `search` dos `<Link>` e descarta valores inválidos da URL sem quebrar a página; o componente lê os valores com `useQueryStates(params)`.
- O router usa `parseSearch`/`stringifySearch` que mantêm os valores como string, porque quem converte é o `nuqs`.
- Estado em memória compartilhado entre componentes (como fila de ações ou estado de UI global) fica em stores focadas de `zustand`.

```typescript
// src/routes/_private/_app/itens-search-params.ts
import { parseAsNonEmptyString, parseAsPage } from '@/lib/search-params'

export const itensSearchParams = {
	pagina: parseAsPage.withDefault(1),
	busca: parseAsNonEmptyString,
}
```

```typescript
// src/routes/_private/_app/itens.tsx
import { createFileRoute } from '@tanstack/react-router'
import { useQueryStates } from 'nuqs'
import { createSearchValidator } from '@/lib/search-params'
import { itensSearchParams } from './itens-search-params'

export const Route = createFileRoute('/_private/_app/itens')({
	validateSearch: createSearchValidator(itensSearchParams),
	component: ItensPage,
})

function ItensPage() {
	const [{ pagina, busca }, setSearch] = useQueryStates(itensSearchParams)
	return <ItemsList page={pagina} query={busca} onPageChange={(next) => setSearch({ pagina: next })} />
}
```

## 9. Notificações, loading, error boundaries e acessibilidade

- Toasts usam `sonner` (`<Toaster />` no `__root.tsx`). Para mutações, dê preferência a `toast.promise`. Não use `window.alert()` nem `console.error` como feedback ao usuário.
- Use `pendingComponent` nas rotas do TanStack Router, `<Suspense fallback={<Skeleton />}>` em componentes lazy e skeletons nos estados `isLoading` e `isPending` do TanStack Query. Listagens vazias exibem um componente de empty state com ação.
- Rotas principais e `__root.tsx` configuram `errorComponent` do TanStack Router com botão `reset`.
- Quando precisar da câmera, encapsule `getUserMedia` em um hook dedicado (`use-camera.ts`) que pare os tracks no unmount (`track.stop()`).
- Use apenas `@app/icons` para ícones, com classes Tailwind (`size-4`, `size-5`, `size-8`). Ícone novo entra em `packages/icons/icons.json`, seguido de `pnpm --filter @app/icons generate`.

## 10. Organização de componentes e responsabilidade única

- Um arquivo `.tsx` contém só o componente (JSX, estado e handlers). Funções puras (cálculos, formatação, agrupamento) e subcomponentes reaproveitáveis ficam fora dele.
- Funções puras usadas por um único componente vão para um arquivo irmão `nome-do-componente.utils.ts` no mesmo diretório.
- Pedaços de UI reaproveitáveis dentro de uma página (um card de estatística, um item de lista) viram arquivos próprios, nunca funções declaradas dentro do arquivo principal.
- Quando uma função ou subcomponente (como um tooltip de gráfico) aparece em mais de uma tela, ele vai para um arquivo compartilhado (ex: `src/components/charts/chart-tooltip.tsx`).
- Teste rápido: se existe uma `function algumaCoisa(...)` em um `.tsx` que não retorna JSX do componente principal, ela pertence a um `.utils.ts` ao lado.

```
src/components/admin/
  admin-activity-charts.tsx        # só o componente (JSX, estado, hooks)
  admin-activity-charts.utils.ts   # buildLoginsPerDay, outcomeBadgeVariant, constantes
  stat-card.tsx                    # subcomponente de apresentação, próprio arquivo

src/components/charts/
  chart-tooltip.tsx                # tooltip de gráfico compartilhado entre várias telas
```

```typescript
// admin-activity-charts.utils.ts — função pura, sem JSX
export function buildLoginsPerDay(createdAtDates: string[]) {
	// agrupa por dia e retorna os dados prontos para o gráfico
}
```

```typescript
// admin-activity-charts.tsx — só o componente
import { ChartTooltip } from '@/components/charts/chart-tooltip'
import { buildLoginsPerDay } from './admin-activity-charts.utils'

export function AdminActivityCharts() {
	const loginsPerDay = React.useMemo(() => buildLoginsPerDay(dates), [dates])
	// ...
}
```

## 11. O que este projeto não faz no frontend

- Não usa APIs, diretivas ou convenções do Next.js (`'use client'`, `'use server'`, `next/*`, `middleware.ts`, pasta `app/`, `process.env.NEXT_PUBLIC_*`): o frontend é uma SPA Vite com `import.meta.env.VITE_*` e `@tanstack/react-router`.
- Não lê `import.meta.env` fora de `src/env.ts`.
- Não protege rotas fora do `beforeLoad` dos layouts `_public` / `_private`.
- Não cria um segundo cliente de auth nem chama `/api/auth/*` com `fetch` manual: usa `authClient`.
- Não controla formulários com vários `useState` manuais: usa React Hook Form + Zod.
- Não faz data fetching client-side com `useEffect` solto: usa TanStack Query.
- Não chama `fetch` com URLs hardcoded: usa `api-client.ts`.
- Não usa `window.alert()` nem `console.error` como feedback ao usuário: usa `sonner`.
- Não manipula câmera direto nos componentes: usa o hook `use-camera.ts`.
- Não usa bibliotecas de ícones de terceiros (como `lucide-react`): usa apenas `@app/icons`.
- Não cria `apps/web/src/components/ui/` nem copia primitivos shadcn para o app: primitivos vivem em `packages/ui` e são importados de `@app/ui`.
- Não usa Context API para estado global com mutações frequentes: usa `zustand`.
- Não deixa funções puras (helpers, formatadores, builders de dados de gráfico) dentro do arquivo do componente: elas vão para um `*.utils.ts` ao lado.
- Não duplica subcomponentes de apresentação genéricos entre arquivos: eles vão para um componente compartilhado.
