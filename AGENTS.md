# Cosmos Architect — Agent Instructions

## Project Identity

- Full-stack TypeScript + React + Next.js 16 (App Router)
- Bilingual (es/en) via `next-intl`
- Space/universe visual theme — subtle, not gamer-like
- Package manager: **pnpm** (not npm, not yarn)

## Commands

```bash
pnpm dev          # Start dev server (Turbopack)
pnpm build        # Production build
pnpm lint         # ESLint
pnpm test         # Run all tests (Vitest)
pnpm test -- run  # Single run (no watch)
```

## Architecture: Hexagonal (Ports & Adapters)

This project **is** hexagonal architecture — intended as a living example to learn from.

### Dependency Rule (enforced, not just convention)

```
core/              NUNCA importa de infrastructure/ ni de React/Next.js
infrastructure/    Importa de core/ (y puede importar React/Next)
app/               Thin pages that import from infrastructure/ and core/
```

### Core directory structure

```
src/core/shared/domain/          # BaseEntity, Language, DomainError
src/core/learning/               # Learning bounded context
  ├── domain/
  │   ├── entities/              # Lesson, Module, Progress, Achievement
  │   ├── value-objects/         # Level, CelestialType, AstroData, Exercise
  │   └── errors/                # Learning-specific domain errors
  ├── application/
  │   ├── ports/in/              # Input ports (use case interfaces)
  │   ├── ports/out/             # Output ports (repository interfaces)
  │   └── services/              # Use case implementations (orchestrators)
  └── infrastructure/
      ├── persistence/           # InMemory repos + LocalStorage adapter
      ├── content/               # MDXLessonLoader
      └── astronomy/             # StaticAstroDataAdapter
```

### Infrastructure directory structure

```
src/infrastructure/web/
  ├── components/                # React components
  │   ├── ui/                    # shadcn-style primitives (Button, Card)
  │   ├── lesson/                # LessonShell, ConceptCard, QuizBlock, ProgressTracker
  │   ├── galaxy/                # Starfield, GalaxyMap
  │   └── navigation/            # NavBar
  ├── hooks/                     # useProgress, useI18n, useAchievements
  └── lib/
      ├── di.ts                  # Composition root / manual DI
      └── mdx.ts                 # MDX file loading utilities
```

## Content: How to Add a Lesson

### 1. Create the MDX file

Place in `src/content/architecture/{es|en}/{basico|intermedio|avanzado}/` with this frontmatter schema:

```yaml
---
id: "lesson-slug"                  # Unique, kebab-case
title_en: "English Title"
title_es: "Título en Español"
level: "basic"                     # basic | intermediate | advanced
module: "module-id"                # Must match a module in learning-paths
order: 1                           # Position within module
duration_minutes: 30               # Expected reading + exercises time
celestial_body:
  name: "RealAstronomicalName"     # Real celestial body name (for 3D later)
  type: "exoplanet"                # Must be valid CelestialType
  description_es: "..."            # 1-2 sentences in Spanish
  description_en: "..."            # 1-2 sentences in English
  real_facts: ["Fact 1", "Fact 2"] # 3-5 real astronomical facts
prerequisites: ["other-lesson-id"] # Can be empty array
tags: ["tag1", "tag2"]
interactive_elements:              # Rendered by LessonShell
  - type: "quiz"                   # quiz | code_sandbox | exercise | diagram
    title_es: "Título"
    title_en: "Title"
    questions: 3                   # Only for type: "quiz"
  - type: "code_sandbox"
    title_es: "Título"
    title_en: "Title"
    language: "typescript"
achievement: "achievement-id"      # Must match an Achievement in di.ts
---
```

### 2. Register in learning path

Add the lesson ID to the corresponding module in `src/data/learning-paths/architecture.ts`.

### 3. Content minimums by level

| Level | Concepts | Exercises | Sandboxes | Quiz Qs | Duration |
|-------|----------|-----------|-----------|---------|----------|
| Basic | 4-5 | ≥ 3 | ≥ 1 | ≥ 5 | 25-35 min |
| Intermediate | 5-7 | ≥ 4 | ≥ 2 | ≥ 7 | 35-50 min |
| Advanced | 6-8 | ≥ 5 | ≥ 2 | ≥ 10 | 45-60 min |

## Testing

```bash
pnpm test                        # All tests
pnpm test -- --grep "Lesson"    # Filter by name
```

- Domain tests: Pure TypeScript, no React. Use InMemory repositories.
- Service tests: Inject InMemory adapters into services, test business logic.
- Component tests: Testing Library + jsdom, test rendering + interactions.
- No snapshot tests.

Each test file is a reference for the future "Testing Strategies" solar system module.

## Persistence

- MVP: localStorage (via `LocalStorageProgressAdapter`)
- Abstraído tras `ProgressRepositoryPort` — cambiar a Supabase/IndexedDB solo requiere un nuevo adaptador
- Progress key format: `cosmos-architect:progress`

## i18n

- Messages in `src/messages/{es,en}.json`
- Route-based: `/[locale]/...` (middleware handles redirect)
- Lesson content is separated by language in `src/content/architecture/{es,en}/`
- Fallback: Spanish (`es`)

## Visual Theme

- Tailwind CSS with custom cosmic palette (see `globals.css`)
- Colors: `--background: #0b0d17`, `--primary: #7c3aed`, `--secondary: #14b8a6`
- Starfield: Canvas-based animated background (client component)
- shadcn-style components in `src/infrastructure/web/components/ui/`

## Docker & Deployment

- `Dockerfile`: Multi-stage build, standalone output
- `output: "standalone"` in next.config.ts
- Designed for Dokploy + Traefik
- `.env.example` documents needed environment variables
- No auth (yet) → Supabase planned for future iteration

## Future Modules (see config/modules-roadmap.ts)

- Clean Architecture, Testing Strategies, Onion Architecture
- DDD Tactical, CQRS + Event Sourcing, Event-Driven
- Migrating Legacy to Hexagonal, Microservices vs Modular Monolith
- Technologies: NestJS hex implementation, Next.js architecture patterns
- Infrastructure: R3F 3D planets, Sandpack, IndexedDB, Supabase Auth

## Conventions

- No barrel exports from `index.ts` inside entity/value-object files (only explicit named exports)
- Server Components by default, `"use client"` only when needed
- Tailwind responsive classes: `sm:` tablet, `lg:` desktop
- No emojis in code, only in content
- TypeScript strict mode enabled
- No class-based React components — functional with hooks only
