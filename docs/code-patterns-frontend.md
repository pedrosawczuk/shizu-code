# Code patterns: frontend (Vite, React and Tailwind CSS)

Patterns for `apps/web`: a pure SPA with Vite + React 19, TanStack Router, the `better-auth/react` client and shared components from `packages/ui` (`@app/ui`).

## 1. Frontend stack

| Item | Standard |
|---|---|
| Build tool / bundler | Vite (`@vitejs/plugin-react`) |
| UI library | React 19 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Routing | TanStack Router (`@tanstack/react-router` + `@tanstack/router-plugin`) |
| Language | TypeScript (strict mode) |
| UI components | `@app/ui` (`packages/ui`, shadcn/ui + Radix primitives) |
| Authentication | `better-auth/react` (`src/lib/auth-client.ts`) |
| Environment variables | `import.meta.env.VITE_*` validated with Zod in `src/env.ts` |
| Forms and validation | React Hook Form + `@hookform/resolvers/zod` |
| Data fetching / server state | TanStack Query (`@tanstack/react-query`) |
| URL state / search params | `nuqs` (adapter `nuqs/adapters/tanstack-router`), keys in PT-BR |
| Global client state | `zustand` |
| Visual feedback / toasts | `sonner` |
| Icons | `@app/icons` (`packages/icons`) |
| Onboarding tour | `driver.js` |

## 2. Styling (Tailwind CSS) and UI components

- Theme tokens and the Tailwind CSS v4 base live in `packages/ui` (`@app/ui/styles.css`). `apps/web/src/styles.css` only imports it and points `@source` to the package:

```css
@import "@app/ui/styles.css";
@source "../../../packages/ui/src";
```

- Primitives (button, input, dialog, form, sidebar etc.) and `cn()` **always** come from the `@app/ui` barrel. There is no `apps/web/src/components/ui/`.
- A new primitive, or a change to an existing one, is made in `packages/ui/src/components/` (with `.stories.tsx` and `.test.tsx`) and exported in `packages/ui/src/index.ts`.
- Domain components (with the business rule of a screen or flow) live in `apps/web/src/components/<domain>/` and compose the `@app/ui` primitives.

```typescript
import { Button, Card, CardContent, cn } from '@app/ui'
```

## 3. SPA architecture and code splitting

- The frontend is a pure React SPA with Vite. There are no Server Components and no `'use client'` or `'use server'` directives.
- `QueryClientProvider` and `RouterProvider` live in `src/main.tsx`; the router receives `context: { queryClient }` for the loaders. The global layout and the `<Toaster />` live in `src/routes/__root.tsx`.
- For heavy routes or modules (charts, editors), use `lazyRouteComponent` / TanStack Router `.lazy.tsx` files or `React.lazy` with `<Suspense>`.

## 4. Forms and validation

- Every form uses React Hook Form with Zod via `@hookform/resolvers/zod`.
- Validation schemas live in `*-schema.ts` files or come from the application's type packages.
- Do not control forms with several manual `useState` calls, one per field.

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

## 5. Environment variables (`src/env.ts`)

- Only variables with the `VITE_` prefix reach the bundle. All go through a Zod schema in `src/env.ts`; no other file reads `import.meta.env` directly.
- The type comes from `z.infer` via the `env` object; do not declare `ImportMetaEnv` by hand.

```typescript
// src/env.ts
import { z } from 'zod'

const envSchema = z.object({
	VITE_API_URL: z.url(),
})

export const env = envSchema.parse(import.meta.env)
```

## 6. Authentication (`better-auth/react`) and routes (TanStack Router)

### 6.1 Auth client

- A single client in `src/lib/auth-client.ts`, pointing to the API (which mounts `better-auth` at `/api/auth/*`) and sending the HttpOnly cookies with `credentials: 'include'`.
- Components use `authClient.useSession()`; `beforeLoad` uses `authClient.getSession()`.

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

### 6.2 Route groups and session guard

- File-based routing in `src/routes/`; `@tanstack/router-plugin` generates `src/routeTree.gen.ts` (never edited by hand).
- User-visible URL segments are in PT-BR (`/entrar`, `/esqueci-a-senha`, `/redefinir-senha`, `/turmas`).
- Groups with no URL segment use an underscore:
  - `src/routes/_public.tsx` + `src/routes/_public/`: `/entrar`, `/admin/entrar`, `/esqueci-a-senha`, `/redefinir-senha`, `/accept-invite`. A signed-in user is redirected to `/dashboard` (or `/admin`, if admin).
  - `src/routes/_private.tsx`: only the session guard. Without a session, redirects to `/entrar` (or `/admin/entrar` on `/admin` routes).
  - `src/routes/_private/_app.tsx` + `src/routes/_private/_app/`: planner layout, with `AppSidebar` and header.
  - `src/routes/_private/admin.tsx` + `src/routes/_private/admin/`: admin area, with a role guard and its own `AdminSidebar`.
- The guard lives **only** in the `beforeLoad` of the layout route, with `throw redirect(...)`. No session checks in `useEffect` or inside pages.
- Child routes of `_private` read the session with `Route.useRouteContext()`, without a new request.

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

## 7. HTTP client (`api-client.ts`)

- Calls to the API's business routes go through `src/lib/api-client.ts`; auth routes go through `authClient`.
- The client uses `env.VITE_API_URL`, sends `credentials: 'include'`, validates the response with the endpoint's Zod schema and converts the API's standard error (`{ errorCode, message }`) into an exception with the `message` in PT-BR, shown via toast.

## 8. Data fetching, URL state and global state

- Async queries and mutations use `@tanstack/react-query`. Do not do a loose `fetch` inside `useEffect`.
- Search filters, pagination, sorting and tabs live in the URL and are read and written with `nuqs` (`useQueryStates`). The `<NuqsAdapter>` lives in `__root.tsx`.
- Parameter keys and values are in PT-BR (`?ano=2027&mes=1&periodo=bimestre-2`, `?pagina=2&acao=auth.login`).
- Each route's parsers live in a sibling file `<route>-search-params.ts`. Reusable parsers (`parseAsYear`, `parseAsMonth`, `parseAsPage`, `parseAsNonEmptyString`) live in `src/lib/search-params.ts`.
- The route declares `validateSearch: createSearchValidator(params)` (from `src/lib/search-params.ts`) with the same parsers. This types the `search` of `<Link>`s and discards invalid URL values without breaking the page; the component reads the values with `useQueryStates(params)`.
- The router uses `parseSearch`/`stringifySearch` that keep values as strings, because `nuqs` does the conversion.
- In-memory state shared between components (such as an action queue or global UI state) lives in focused `zustand` stores.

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

## 9. Notifications, loading, error boundaries and accessibility

- Toasts use `sonner` (`<Toaster />` in `__root.tsx`). For mutations, prefer `toast.promise`. Do not use `window.alert()` or `console.error` as user feedback.
- Use `pendingComponent` on TanStack Router routes, `<Suspense fallback={<Skeleton />}>` on lazy components and skeletons in TanStack Query's `isLoading` and `isPending` states. Empty lists show an empty state component with an action.
- Main routes and `__root.tsx` set TanStack Router's `errorComponent` with a `reset` button.
- When you need the camera, wrap `getUserMedia` in a dedicated hook (`use-camera.ts`) that stops the tracks on unmount (`track.stop()`).
- Use only `@app/icons` for icons, sized with the `size` prop (`size={24}`). A new icon goes into `icons.json` in the design repository, followed by `python packages/icons/scripts/build.py <path to the generate-icons build.py> <icons design dir>`.

## 10. Component organization and single responsibility

- A `.tsx` file contains only the component (JSX, state and handlers). Pure functions (calculations, formatting, grouping) and reusable subcomponents stay outside it.
- Pure functions used by a single component go to a sibling file `component-name.utils.ts` in the same directory.
- Reusable UI pieces inside a page (a stat card, a list item) become their own files, never functions declared inside the main file.
- When a function or subcomponent (such as a chart tooltip) appears on more than one screen, it goes to a shared file (e.g. `src/components/charts/chart-tooltip.tsx`).
- Quick test: if there is a `function something(...)` in a `.tsx` that does not return the main component's JSX, it belongs in a `.utils.ts` next to it.

```
src/components/admin/
  admin-activity-charts.tsx        # component only (JSX, state, hooks)
  admin-activity-charts.utils.ts   # buildLoginsPerDay, outcomeBadgeVariant, constants
  stat-card.tsx                    # presentation subcomponent, own file

src/components/charts/
  chart-tooltip.tsx                # chart tooltip shared by several screens
```

```typescript
// admin-activity-charts.utils.ts : pure function, no JSX
export function buildLoginsPerDay(createdAtDates: string[]) {
	// groups by day and returns chart-ready data
}
```

```typescript
// admin-activity-charts.tsx : component only
import { ChartTooltip } from '@/components/charts/chart-tooltip'
import { buildLoginsPerDay } from './admin-activity-charts.utils'

export function AdminActivityCharts() {
	const loginsPerDay = React.useMemo(() => buildLoginsPerDay(dates), [dates])
	// ...
}
```

## 11. What this project does not do in the frontend

- Does not use Next.js APIs, directives or conventions (`'use client'`, `'use server'`, `next/*`, `middleware.ts`, `app/` folder, `process.env.NEXT_PUBLIC_*`): the frontend is a Vite SPA with `import.meta.env.VITE_*` and `@tanstack/react-router`.
- Does not read `import.meta.env` outside `src/env.ts`.
- Does not protect routes outside the `beforeLoad` of the `_public` / `_private` layouts.
- Does not create a second auth client or call `/api/auth/*` with a manual `fetch`: uses `authClient`.
- Does not control forms with several manual `useState` calls: uses React Hook Form + Zod.
- Does not do client-side data fetching with a loose `useEffect`: uses TanStack Query.
- Does not call `fetch` with hardcoded URLs: uses `api-client.ts`.
- Does not use `window.alert()` or `console.error` as user feedback: uses `sonner`.
- Does not handle the camera directly in components: uses the `use-camera.ts` hook.
- Does not use third-party icon libraries (such as `lucide-react`): uses only `@app/icons`.
- Does not create `apps/web/src/components/ui/` or copy shadcn primitives into the app: primitives live in `packages/ui` and are imported from `@app/ui`.
- Does not use the Context API for global state with frequent mutations: uses `zustand`.
- Does not leave pure functions (helpers, formatters, chart data builders) inside the component file: they go to a `*.utils.ts` next to it.
- Does not duplicate generic presentation subcomponents across files: they go to a shared component.
