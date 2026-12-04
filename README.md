# Shizu Code

A calm way to learn to code. Short lessons where mistakes cost nothing, and every one gets explained.

**Status:** early development. The API has authentication and user profile; the mobile app has no lesson screens yet.

## Stack

- `apps/api`: Fastify, better-auth, Drizzle, PostgreSQL
- `apps/mobile`: Expo (React Native)
- `packages/`: database, env, i18n, icons, TypeScript config

## Running locally

Requires Node 24+, pnpm 11+ and Docker.

```sh
pnpm install
cp .env.example .env.local   # set BETTER_AUTH_SECRET
docker compose -f docker-compose.dev.yml up -d
pnpm --filter @app/db db:migrate
pnpm dev
```

The mobile app reaches the API at `http://10.0.2.2:3333` (Android emulator). Set `EXPO_PUBLIC_API_URL` to change it.

## Checks

```sh
pnpm lint
pnpm typecheck
pnpm test   # needs the database running
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). To report a vulnerability, see [SECURITY.md](SECURITY.md).

## License

Code: [MIT](LICENSE). The "Shizu Code" name and logo are not covered by it; all rights reserved.
