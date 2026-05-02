# AGENTS.md — my-tanstack-app

> Durable project context for AI agents working on this TanStack Start application.
> Keep this file updated as the project evolves.

<!-- intent-skills:start -->
## Skill Loading

Before substantial work:
- Skill check: run `npx @tanstack/intent@latest list`, or use skills already listed in context.
- Skill guidance: if one local skill clearly matches the task, run `npx @tanstack/intent@latest load <package>#<skill>` and follow the returned `SKILL.md`.
- Monorepos: when working across packages, run the skill check from the workspace root and prefer the local skill for the package being changed.
- Multiple matches: prefer the most specific local skill for the package or concern you are changing; load additional skills only when the task spans multiple packages or concerns.
<!-- intent-skills:end -->

---

## 1. Project Overview

A full-stack product app built with **TanStack Start**, featuring authentication, PostgreSQL, forms, error monitoring with Sentry, and type-safe routing. This project demonstrates the core TanStack ecosystem working together.

### Stack
- **Framework**: TanStack Start (React 19, SSR/Streaming)
- **Router**: TanStack Router (file-based, type-safe)
- **Data Fetching**: TanStack Query (server functions + client cache)
- **Forms**: TanStack Form + Zod validation
- **Database**: PostgreSQL + Prisma ORM
- **Auth**: Better Auth (email/password)
- **Monitoring**: Sentry (@sentry/tanstackstart-react)
- **Styling**: Tailwind CSS v4
- **Package Manager**: pnpm
- **Toolchain**: Biome (lint + format)
- **ORM Reference**: Prisma schema included for comparison

---

## 2. Scaffolding Commands

### TanStack CLI
```bash
npx @tanstack/cli@latest create my-tanstack-app \
  --agent \
  --add-ons tanstack-query,better-auth,drizzle,form,sentry
```
- CLI version: `@tanstack/cli@0.65.0`
- Created: `my-tanstack-app/` with all add-ons pre-configured
- The `--agent` flag includes AGENTS.md scaffolding and TanStack Intent setup

### TanStack Intent
```bash
npx @tanstack/intent@latest install   # Install/update skills in AGENTS.md
npx @tanstack/intent@latest list      # List available skills (32 skills across 10 packages)
```

Key available skills:
- `@tanstack/react-start#react-start` — Framework setup, server functions, RSC
- `@tanstack/router-core#router-core` — Route trees, navigation, type safety
- `@tanstack/start-client-core#start-core` — TanStack Start core concepts
- `@tanstack/router-plugin#router-plugin` — Bundler plugin config
- `dotenv#dotenv` — Environment variable management

---

## 3. Architecture Decisions

### File-Based Routing
Routes live in `src/routes/` and are auto-generated into `src/routeTree.gen.ts` by the Vite plugin. Convention:
- `src/routes/index.tsx` → `/`
- `src/routes/about.tsx` → `/about`
- `src/routes/demo/drizzle.tsx` → `/demo/drizzle`
- `src/routes/api/auth/$.ts` → `/api/auth/*` (catch-all for Better Auth)

### Server Functions
Use `createServerFn` from `@tanstack/react-start` for server-side logic:
```ts
const myFunc = createServerFn({ method: 'GET' })
  .inputValidator((data: { name: string }) => data)
  .handler(async ({ data }) => { ... })
```

### Database Layer
- **Active ORM**: Prisma (`prisma/schema.prisma`, `src/db/index.ts`)
- **Schema**: PostgreSQL tables in `prisma/schema.prisma`
- **Migrations**: Prisma Migrate (`npx prisma migrate dev`)
- **Connection**: PostgreSQL via `pg` driver and `DATABASE_URL`
- **Client**: `@prisma/client` with singleton pattern in `src/db/index.ts`

### Authentication
- **Provider**: Better Auth (`src/lib/auth.ts`)
- **Client**: `src/lib/auth-client.ts`
- **API Route**: `src/routes/api/auth/$.ts` handles all auth endpoints
- **Method**: Email + password (extensible to OAuth)

### Query Client Integration
TanStack Query is wired into the router context via `src/integrations/tanstack-query/root-provider.tsx` and `src/router.tsx`. This enables:
- SSR hydration of query data
- Router-level invalidation
- Devtools panel

### Sentry Integration
- **Server Instrumentation**: `instrument.server.mjs` (imported via NODE_OPTIONS)
- **Client Usage**: `@sentry/tanstackstart-react` in routes
- **Env Var**: `VITE_SENTRY_DSN`
- Features: Error tracking, performance traces, session replay

---

## 4. Environment Variables

Create `.env.local` (already exists with defaults):

```env
# Database
DATABASE_URL=postgresql://user:pass@host:5432/dbname
DATABASE_URL_POOLER=postgresql://user:pass@host:5432/dbname

# Sentry
VITE_SENTRY_DSN=https://xxx@yyy.ingest.sentry.io/zzz

# Better Auth (auto-generated secret)
BETTER_AUTH_SECRET=your-secret-here
BETTER_AUTH_URL=http://localhost:3000
```

### Required for full functionality
| Variable | Purpose | Required For |
|---|---|---|
| `DATABASE_URL` | PostgreSQL connection | Prisma ORM, auth sessions |
| `DATABASE_URL_POOLER` | Pooled PostgreSQL connection | Production deploys |
| `VITE_SENTRY_DSN` | Sentry error tracking | Sentry demo/features |
| `BETTER_AUTH_SECRET` | Auth token signing | Authentication |
| `BETTER_AUTH_URL` | Auth callback base URL | Authentication |

---

## 5. Scripts

```bash
# Development
pnpm dev                    # Start dev server on port 3000

# Database
pnpm db:generate            # Generate Prisma client
pnpm db:migrate             # Run Prisma migrations
pnpm db:push                # Push schema directly (dev)
pnpm db:studio              # Open Prisma Studio

# Build & Deploy
pnpm build                  # Production build
pnpm preview                # Preview production build
pnpm start                  # Start production server

# Quality
pnpm lint                   # Biome lint check
pnpm lint:fix               # Biome lint + auto-fix
pnpm format                 # Biome format
pnpm test                   # Vitest run
```

---

## 6. Directory Structure

```
my-tanstack-app/
├── src/
│   ├── components/         # Reusable UI (Header, Footer, ThemeToggle)
│   ├── db/
│   │   ├── index.ts        # Drizzle client export
│   │   └── schema.ts       # PostgreSQL schema definitions
│   ├── hooks/              # Custom hooks (form helpers)
│   ├── integrations/
│   │   ├── better-auth/    # Auth UI components
│   │   └── tanstack-query/ # Query provider + devtools
│   ├── lib/
│   │   ├── auth.ts         # Better Auth server config
│   │   └── auth-client.ts  # Better Auth client
│   ├── routes/             # File-based routes
│   │   ├── __root.tsx      # Root layout (shell)
│   │   ├── index.tsx       # Home page
│   │   ├── about.tsx       # About page
│   │   ├── api/auth/$.ts   # Auth API catch-all
│   │   └── demo/           # Feature demos
│   │       ├── better-auth.tsx
│   │       ├── drizzle.tsx
│   │       ├── form.simple.tsx
│   │       ├── form.address.tsx
│   │       ├── sentry.testing.tsx
│   │       └── tanstack-query.tsx
│   ├── router.tsx          # Router factory
│   ├── styles.css          # Tailwind + custom tokens
│   └── routeTree.gen.ts    # Auto-generated (do not edit)
├── prisma/
│   └── schema.prisma       # Prisma schema (reference)
├── public/                 # Static assets
├── biome.json              # Biome configuration
├── drizzle.config.ts       # Drizzle Kit config
├── instrument.server.mjs   # Sentry server instrumentation
├── vite.config.ts          # Vite + TanStack Start plugin
├── tsconfig.json           # TypeScript config
├── package.json            # Dependencies + scripts
├── pnpm-lock.yaml          # Lockfile
├── .env.local              # Local environment
├── .env.example            # Environment template
└── AGENTS.md               # This file
```

---

## 7. TanStack Libraries Demonstrated

| Library | Location | Purpose |
|---|---|---|
| **TanStack Start** | `src/router.tsx`, `vite.config.ts` | Full-stack React framework |
| **TanStack Router** | `src/routes/`, `src/router.tsx` | Type-safe file-based routing |
| **TanStack Query** | `src/integrations/tanstack-query/`, `src/routes/demo/tanstack-query.tsx` | Server state management |
| **TanStack Form** | `src/routes/demo/form.simple.tsx`, `src/hooks/demo.form.ts` | Form handling + validation |
| **TanStack Intent** | `AGENTS.md` (this file) | AI skill discovery |
| **TanStack CLI** | Project scaffold | Project creation + add-ons |

---

## 8. Partner Integrations

### Represented
- ✅ **Better Auth** — Authentication with email/password
- ✅ **Sentry** — Error monitoring with `@sentry/tanstackstart-react`
- ✅ **Prisma** — Active ORM for database operations

### Drizzle → Prisma Migration
The TanStack CLI originally scaffolded this project with **Drizzle** ORM. It has been migrated to **Prisma** as the active ORM to satisfy the partner integration preference. The `prisma/schema.prisma` file is the single source of truth for the database schema, and `@prisma/client` is used for all database queries.

---

## 9. Known Issues & Gotchas

1. **npm vs pnpm**: The TanStack CLI defaulted to `npm install` during scaffold, which failed. Dependencies were reinstalled with `pnpm`.
2. **Sentry DSN**: Required for Sentry features. Without `VITE_SENTRY_DSN`, Sentry logs a warning and demo buttons are disabled.
3. **Database URL**: Required for Prisma/Better Auth. Without it, auth and database demos will error.
4. **Biome scripts**: Added `lint`, `lint:fix`, `format` scripts. Run `pnpm approve-builds` if Biome binaries need script execution approval.
5. **Route generation**: `routeTree.gen.ts` is auto-generated. Never edit it directly; the Vite plugin regenerates it on dev/build.
6. **Server instrumentation**: `instrument.server.mjs` must be imported via `NODE_OPTIONS` for Sentry server-side tracking.
7. **Theme hydration**: `__root.tsx` includes an inline script for dark/light mode to prevent flash on load.

---

## 10. Next Steps

1. **Environment Setup**: Copy `.env.example` to `.env.local` and fill in `DATABASE_URL` and `VITE_SENTRY_DSN`
2. **Database Init**: Run `pnpm db:push` to sync schema with PostgreSQL
3. **Auth Test**: Visit `/demo/better-auth` to test sign-up/sign-in
4. **Form Test**: Visit `/demo/form` to test TanStack Form + Zod
5. **Query Test**: Visit `/demo/tanstack-query` to test client-side caching
6. **Sentry Test**: Visit `/demo/sentry/testing` to trigger errors/traces
7. **Add Routes**: Create new files in `src/routes/` — they auto-register
8. **Styling**: Customize tokens in `src/styles.css`
9. **Deploy**: Build with `pnpm build`, deploy `.output/` to Node.js server or Docker

---

## 11. Deployment Notes

### Node.js / Docker
```dockerfile
FROM node:22-alpine
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install --prod
COPY . .
RUN pnpm build
EXPOSE 3000
CMD ["pnpm", "start"]
```

### Environment for Production
- Set `BETTER_AUTH_URL` to your production domain
- Use `DATABASE_URL_POOLER` for connection pooling
- Set `VITE_SENTRY_DSN` for production error tracking
- Consider adding `BETTER_AUTH_TRUSTED_ORIGINS` for CORS

---

*Last updated: 2026-05-02*
