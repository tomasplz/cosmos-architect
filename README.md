# Cosmos Architect

Interactive platform to learn software architecture through a cosmic journey. Each architecture is a solar system, each lesson is a planet ready to be explored.

Built with **hexagonal architecture** (ports & adapters) — the app itself is a living example to learn from.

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
├── app/                     # Next.js App Router pages
├── content/                 # MDX lessons (es/en)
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
| 1 | Big Bang | Core hex arch, 3 basic lessons, space theme |
| 2 | Nebula | 3D planets (R3F), Sandpack, Clean Arch module |
| 3 | Constellation | Onion Arch, DDD, IndexedDB |
| 4 | Supernova | CQRS, Event-Driven, Migration patterns |
| 5 | Cosmos | Microservices, Auth, production polish |

See `config/modules-roadmap.ts` for full details.
