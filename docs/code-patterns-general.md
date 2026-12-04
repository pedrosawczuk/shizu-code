# Padrões de código: convenções gerais

Regras de engenharia e estilo válidas para todo o monorepo (backend e frontend).

## 1. Stack e convenções globais

| Item                                     | Padrão                                                                                                      |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Linguagem                                | TypeScript / Node.js (Strict mode)                                                                          |
| Gerenciador de pacotes                   | pnpm (monorepo com workspaces e Turborepo)                                                                  |
| Estilo de módulo                         | ESM (`"type": "module"`)                                                                                    |
| Formatação e linter                      | BiomeJS (regras em `biome.json`)                                                                            |
| Idioma dos commits e código              | Inglês (commits com Conventional Commits, nomes de branches, variáveis, funções e código em geral)          |
| Idioma das mensagens ao usuário          | Internacionalizado (`pt-BR` e `en` no MVP; `es` no pós-MVP), sem texto fixo apenas em um idioma                                          |
| Nomenclatura de arquivos                 | `kebab-case` (ex: `create-exam.ts`, `use-camera.ts`)                                                        |
| Nomenclatura de variáveis/funções        | `camelCase` (ex: `createExamModule`, `isValid`)                                                             |
| Nomenclatura de classes/tipos/interfaces | `PascalCase` (ex: `AppError`, `CreateExamInput`)                                                            |
| Nomenclatura de constantes globais       | `UPPER_SNAKE_CASE` (ex: `MAX_QUESTIONS_LIMIT`)                                                              |

## 2. Variáveis de ambiente (`env.ts`)

- Todas as variáveis de ambiente passam por um único schema Zod centralizado (ex: `env.ts` ou `@app/env`). Nenhum arquivo de negócio lê `process.env.X` diretamente.
- Use `z.coerce` para números e booleanos, e `.default()` quando houver fallback seguro.
- Variáveis obrigatórias sem default não levam `.optional()` nem fallback silencioso. Se alguma faltar, o boot da aplicação deve falhar na hora.
- Todo o código consome o objeto `env` tipado e validado.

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

## 3. Tipagem e tipos primitivos

- `any` e `unknown` como tipos finais são proibidos.
- Toda tipagem de entrada e saída vem de schemas Zod, com `z.infer<typeof schema>`.
- Não duplique interfaces TypeScript manualmente quando já existir um schema Zod correspondente.

## 4. Comentários e lint

- Não escreva comentários para explicar o que o código faz. Se o trecho precisa de explicação, melhore os nomes das funções e variáveis ou divida a lógica. A única exceção é `// TODO:` e `// FIXME:` para marcar pendências conhecidas.
- Nunca use `biome-ignore`. Suprimir um erro de lint esconde o problema em vez de resolvê-lo. Quando o Biome apontar algo, corrija a causa raiz (como gerar chaves estáveis em vez de usar o índice do array).

## 5. O que este projeto não faz

- Não usa `biome-ignore`: corrigimos a causa raiz do lint.
- Não usa `any` nem `unknown` para tipar dados.
- Não usa `moment.js`: apenas `day.js`.
- Não usa `export default` (exceto em arquivos obrigatórios do framework).
- Não lê `process.env.X` fora dos arquivos de validação de ambiente (`env.ts`).
- Não escreve comentários explicativos no código.
