# Cosmos Architect

Interactive platform to learn software architecture through a cosmic journey. Each **galaxy** is a knowledge area, each **solar system** is an architecture, each **planet** is a lesson waiting to be explored.

Built with **hexagonal architecture (ports & adapters)** — the app itself is a living example to learn from.

## Routes

| Route | What you see |
|---|---|
| `/` | Home dashboard with galaxy overview |
| `/galaxy` | All knowledge galaxies (Architecture, Technologies, Languages) |
| `/galaxy/architecture` | Solar systems inside the Architecture galaxy |
| `/lessons/{slug}` | Individual lesson (planet) |

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Commands

| Command | What it does |
|---------|-------------|
| `pnpm dev` | Development server (Turbopack) |
| `pnpm build` | Production build |
| `pnpm lint` | ESLint |
| `pnpm test` | Vitest test suite |
| `pnpm test -- --grep "Lesson"` | Run specific tests |

## Architecture

This project follows **hexagonal architecture**:

```
src/
├── core/                    # Domain + Application (0 framework deps)
│   ├── shared/domain/       # BaseEntity, Language, DomainError
│   └── learning/            # Learning bounded context
│       ├── domain/          # Lesson, Module, Progress, Achievement
│       ├── application/     # Ports (interfaces) + Services (use cases)
│       └── infrastructure/  # InMemory repos, localStorage adapter, MDX loader
├── infrastructure/web/      # Next.js adapter (React components, hooks, DI)
├── app/[locale]/            # Next.js App Router pages
├── content/architecture/    # MDX lessons (es/en)
├── data/                    # Learning paths, astronomy data
└── messages/                # i18n translations
```

**Domain NEVER imports from infrastructure or React/Next.js.**

See `AGENTS.md` for detailed contribution guidelines.

## Docker

```bash
docker build -t cosmos-architect .
docker run -p 3000:3000 cosmos-architect
```

Designed for Dokploy + Traefik auto-deploy. See `.env.example` for environment variables.

## Roadmap

| Iteration | Name | Focus |
|-----------|------|-------|
| 1 | Big Bang | Core hex arch, 3 basic lessons, space theme, i18n, tests |
| 2 | Nebula | 3D planets (R3F), Sandpack, Clean Architecture + Testing modules |
| 3 | Constellation | Onion Architecture, DDD, IndexedDB |
| 4 | Supernova | CQRS, Event-Driven, Migration patterns |
| 5 | Cosmos | Microservices, Auth, production polish |

See `config/modules-roadmap.ts` for full details.
