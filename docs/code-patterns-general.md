# Code patterns: general conventions

Engineering and style rules valid for the whole monorepo (backend and frontend).

## 1. Stack and global conventions

| Item | Standard |
|---|---|
| Language | TypeScript / Node.js (strict mode) |
| Package manager | pnpm (monorepo with workspaces and Turborepo) |
| Module style | ESM (`"type": "module"`) |
| Formatting and linter | BiomeJS (rules in `biome.json`) |
| Language of commits and code | English (Conventional Commits, branch names, variables, functions and code in general) |
| Language of user messages | Internationalized (`pt-BR` and `en` in the MVP; `es` after the MVP), with no fixed text in only one language |
| File naming | `kebab-case` (e.g. `create-exam.ts`, `use-camera.ts`) |
| Variable/function naming | `camelCase` (e.g. `createExamModule`, `isValid`) |
| Class/type/interface naming | `PascalCase` (e.g. `AppError`, `CreateExamInput`) |
| Global constant naming | `UPPER_SNAKE_CASE` (e.g. `MAX_QUESTIONS_LIMIT`) |

## 2. Environment variables (`env.ts`)

- All environment variables go through a single centralized Zod schema (e.g. `env.ts` or `@app/env`). No business file reads `process.env.X` directly.
- Use `z.coerce` for numbers and booleans, and `.default()` when there is a safe fallback.
- Required variables without a default take no `.optional()` and no silent fallback. If any is missing, the application boot must fail right away.
- All code consumes the typed and validated `env` object.

```typescript
// packages/env/src/index.ts
import { z } from 'zod'

const envSchema = z.object({
	NODE_ENV: z.enum(['dev', 'prod', 'test']).default('dev'),
	PORT: z.coerce.number().default(3333),
	DATABASE_URL: z.string().url(),
	JWT_SECRET: z.string().min(1),
})

export const env = envSchema.parse(process.env)
```

## 3. Typing and primitive types

- `any` and `unknown` as final types are forbidden.
- All input and output typing comes from Zod schemas, with `z.infer<typeof schema>`.
- Do not manually duplicate TypeScript interfaces when a matching Zod schema already exists.

## 4. Comments and lint

- Do not write comments to explain what the code does. If the snippet needs explanation, improve the function and variable names or split the logic. The only exception is `// TODO:` and `// FIXME:` to mark known pending items.
- Never use `biome-ignore`. Suppressing a lint error hides the problem instead of solving it. When Biome points something out, fix the root cause (such as generating stable keys instead of using the array index).

## 5. What this project does not do

- Does not use `biome-ignore`: we fix the root cause of the lint.
- Does not use `any` or `unknown` to type data.
- Does not use `moment.js`: only `day.js`.
- Does not use `export default` (except in files the framework requires).
- Does not read `process.env.X` outside the environment validation files (`env.ts`).
- Does not write explanatory comments in code.
