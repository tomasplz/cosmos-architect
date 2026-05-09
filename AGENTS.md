# Cosmos Architect — Agent Instructions

## Project Identity

- Full-stack TypeScript + React + Next.js 16 (App Router)
- Bilingual (es/en) via `next-intl` with locale-prefix routing (`/[locale]/...`)
- Space/universe visual theme — subtle, not gamer-like
- Package manager: **pnpm** (not npm, not yarn)

## Commands

```bash
pnpm dev          # Start dev server (Turbopack)
pnpm build        # Production build
pnpm lint         # ESLint
pnpm test         # Run all tests (Vitest)
pnpm test -- run  # Single run (no watch)
pnpm test -- --grep "Lesson"  # Filter by name
```

## Architecture: Hexagonal (Ports & Adapters)

This project **is** hexagonal architecture — intended as a living example to learn from.

### Dependency Rule (enforced, not just convention)

```
core/              NUNCA importa de infrastructure/ ni de React/Next.js
infrastructure/    Importa de core/ (y puede importar React/Next)
app/               Thin pages that import from infrastructure/ and core/
```

### Route Structure (next-intl prefix-based)

```
/[locale]                          # Home / Dashboard
/[locale]/galaxy                   # Galaxy overview (all knowledge areas)
/[locale]/galaxy/[galaxyId]        # Galaxy detail (solar systems inside)
/[locale]/lessons/[slug]           # Individual lesson page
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

## Critical Rules

### 1. Serialization: Entities CANNOT cross Server → Client boundary

Domain entities (`Lesson`, `Progress`, `Achievement`, etc.) are **classes**. React Server Components CANNOT pass class instances to Client Components. Always serialize to a plain object (DTO) first.

```typescript
// ❌ WRONG: passes class instance to "use client" component
const lesson = Lesson.create(frontmatter, content);
return <LessonShell lesson={lesson} />;

// ✅ CORRECT: serialize to plain object first
const lesson = Lesson.create(frontmatter, content);
const dto = toPlainObject(lesson); // { id, title, level, ... }
return <LessonShell lesson={dto} />;
```

See `src/app/[locale]/lessons/[slug]/page.tsx` for the reference implementation.

### 2. i18n Navigation: ALWAYS use `@/i18n/navigation` link

DO NOT use `next/link` directly. Use the locale-aware `Link` from `@/i18n/navigation`:

```typescript
import { Link } from "@/i18n/navigation";  // NOT next/link

// Regular link (preserves current locale)
<Link href="/galaxy">Galaxy</Link>

// Switch locale while staying on same page
const pathname = usePathname();  // from @/i18n/navigation
<Link href={pathname} locale="en">EN</Link>
```

### 3. MDX Lessons are found by `id`, NOT filename

Files in `src/content/architecture/{es|en}/{level}/` can be named anything. The system reads ALL `.mdx` files and matches by the `id` field in frontmatter. The URL is `/lessons/{id}`, not based on the filename.

## Content: How to Add a Lesson

### 1. Create the MDX file

Place in `src/content/architecture/{es|en}/{basico|intermedio|avanzado}/`.
The **filename** can be anything (e.g., `mi-leccion.mdx`). The system finds lessons by their `id` in frontmatter.

```yaml
---
id: "lesson-slug"                  # Unique, kebab-case — used in URLs: /lessons/{id}
title_en: "English Title"
title_es: "Título en Español"
level: "basic"                     # basic | intermediate | advanced
module: "module-id"                # Must match a module in learning-paths
order: 1                           # Position within module
duration_minutes: 30
celestial_body:
  name: "RealAstronomicalName"     # Real celestial body name (for 3D Iteration 2)
  type: "exoplanet"                # Must be valid CelestialType
  description_es: "..."
  description_en: "..."
  real_facts: ["Fact 1", "Fact 2"] # 3-5 real astronomical facts
prerequisites: ["other-lesson-id"] # Can be empty array
tags: ["tag1", "tag2"]
interactive_elements:
  - type: "quiz"                   # quiz | code_sandbox | exercise | diagram
    title_es: "Título"
    title_en: "Title"
    questions: 3                   # Only for type: "quiz"
  - type: "code_sandbox"
    title_es: "Título"
    title_en: "Title"
    language: "typescript"
achievement: "achievement-id"
---
```

### 2. Register in the galaxy

The data model in `src/data/learning-paths/architecture.ts`:

```
galaxies[]                # Knowledge areas (architecture, technologies, languages)
  └── modules[]           # Solar systems (hexagonal-fundamentals, clean-architecture, ...)
        └── lessonIds[]   # Planet lesson IDs matching MDX frontmatter id
```

Add your `lessonId` to the correct module under its galaxy.

### 3. Content standards by level

| Requirement | Basic | Intermediate | Advanced |
|---|---|---|---|
| Concepts covered | 5-7 | 7-9 | 8-10 |
| Code examples | ≥ 5 | ≥ 7 | ≥ 8 |
| Practical exercises | ≥ 2 | ≥ 3 | ≥ 4 |
| Quiz questions (in `quiz_questions` frontmatter) | ≥ 10 | ≥ 12 | ≥ 12 |
| Duration (reading + exercises) | 35-45 min | 45-60 min | 55-75 min |
| Bilingual | es AND en MDX files | es AND en | es AND en |

Each quiz question must have:
- `id`, `question_es`, `question_en`
- 4 `options` (each with `es` and `en`)
- `correctIndex` (0-3)
- `explanation_es`, `explanation_en`

Quiz questions live in the MDX frontmatter under `quiz_questions: []`. The `interactive_elements` section should include at least one `type: "quiz"` entry to render the QuizBlock.

## Color Palette

Defined in `src/app/globals.css`. Key variables:

| Variable | Value | Usage |
|----------|-------|-------|
| `--background` | `#080b14` | Page background |
| `--foreground` | `#e2e8f0` | Primary text |
| `--primary` | `#6366f1` | CTAs, active states |
| `--primary-glow` | `#818cf8` | H2 headings, glow effects |
| `--muted` | `#94a3b8` | Secondary text, readable on dark |
| `--surface` | `#111c2e` | Card backgrounds, distinct from page |
| `--border` | `#233554` | Visible card borders with blue tint |

Use `.cosmic-card` for card containers. Use `.glow-text` for title glow effects.

## Component Reusability

When the same UI pattern appears 3+ times, extract it as a reusable component in `src/infrastructure/web/components/`. Reuse `.cosmic-card` and theme utilities rather than inline styles.

## Testing

```bash
pnpm test                        # All tests
pnpm test -- --grep "Lesson"    # Filter by name
```

- Domain tests: Pure TypeScript, no React. Use InMemory repositories.
- Service tests: Inject InMemory adapters into services, test business logic.
- Component tests: Testing Library + jsdom.
- No snapshot tests.

## Persistence

- MVP: localStorage (`LocalStorageProgressAdapter`)
- Abstracted behind `ProgressRepositoryPort` — switching to Supabase/IndexedDB just requires a new adapter
- Progress key format: `cosmos-architect:progress`

## Docker & Deployment

- `Dockerfile`: Multi-stage build, standalone output
- `output: "standalone"` in `next.config.ts`
- Designed for Dokploy + Traefik
- `.env.example` documents needed environment variables

## Conventions

- No barrel exports from `index.ts` inside entity/value-object files (only explicit named exports)
- Server Components by default, `"use client"` only when needed
- Tailwind responsive classes: `sm:` tablet, `lg:` desktop
- No emojis in code, only in content
- TypeScript strict mode enabled
- No class-based React components — functional with hooks only
- Language fallback: Spanish (`es`)

## Reward Development Pipeline

### How to add a new reward

1. **Catalog it** in `config/rewards-catalog.ts` — add entry with `kind`, `scope`, `rarity`, `status`, `achievementIds`, `spawnWeight`, `maxOnScreen`, `hint_es/en`, and optional `astronomicalData`
2. **Build unlock logic** — if `status: "implemented"`, the `celestial-unlocks.ts` auto-builds it from the catalog (no manual CELESTIAL_UNLOCKS entry needed)
3. **Add renderer** in `Starfield.tsx` or `SanctuaryCanvas.tsx` — add a `case` for the new `kind` with the drawing logic
4. **List it** — the `AchievementDisplay` and sanctuary auto-discover it from `CELESTIAL_UNLOCKS`
5. **Add achievement** — if `achievementIds` is non-empty, create the corresponding `Achievement` in `di.ts`

### Rarity & Spawn Rate System

| Rarity | Tier | Spawn range | Density immune | Example |
|--------|------|-------------|----------------|---------|
| 1 — Común | ⭐ | 30s – 3 min | No | Soles brillantes |
| 2 — Poco común | ⭐⭐ | 1 – 8 min | No | Cometas, Fugaces |
| 3 — Raro | ⭐⭐⭐ | 2 – 15 min | Sí | Nebulosa Pulsante |
| 4 — Épico | ⭐⭐⭐⭐ | 3 – 25 min | Sí | Agujero Negro |
| 5 — Legendario | ⭐⭐⭐⭐⭐ | 5 – 60 min | Sí | Tesla Roadster |

**Spawn rate formula**: `(defaultSec * densityFactor) * priorityFactor`, clamped to `[spawnMinSec, spawnMaxSec]`.
- `densityFactor` = 1 for immune rarities, `1 + (enabledCount - 1) * 0.4` for non-immune
- `priorityFactor` = `1.5 - userPriority * 0.25` (lower is faster)
- If user toggles fewer objects ON, the remaining ones spawn more frequently

### Scope & Visual Hierarchy

| Scope | Max simultaneous | Persistence | Priority in queue |
|-------|-----------------|-------------|-------------------|
| Global | 1 | 2 min | Highest |
| Galaxy | 1 per galaxy | Persistent | High |
| System | 1 total | 30-60 sec | Medium |
| Lesson | 3 total | 5-15 sec | Low |

**Global cap**: maximum 5 special objects on screen at once (excludes base stars).

### Privilege System

Privileges control how much customization the user has over rewards. Stored in `localStorage` key `cosmos-architect:privileges`.

| Level | Name | Requirement | Unlocks |
|-------|------|-------------|---------|
| 0 | Espectador | Default | Toggle objects ON/OFF |
| 1 | Curador | 1 optional quiz | Adjust priority (⭐/⭐⭐/⭐⭐⭐) per object |
| 2 | Director | 2 optional quizzes | Config max entities per object, custom sequences |
| 3 | Arquitecto Cósmico | 5 optional quizzes | Full control: rate, entities, scenes, advanced sanctuary |

### Optional Quizzes

- Live in `src/content/quizzes/{es|en}/`
- Same MDX format as lessons, but `achievement: ""` (no lesson achievement)
- At `/optional-quizzes/[slug]`
- Completing with 70%+ score auto-grants privilege level
- Privilege are stored client-side and survive across sessions

### Future: 3D / 2D / Hybrid Modes (Iteration 2)

The reward system is renderer-agnostic. The current 2D canvas renderer will be replaced by React Three Fiber (R3F) in Iteration 2. All celestial types will have a 3D counterpart (spheres, particle trails, torus shapes). The unlock system and data layer remain unchanged.
