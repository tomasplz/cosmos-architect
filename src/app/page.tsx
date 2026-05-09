import { Module } from "@/core";
import type { Level } from "@/core";
import Link from "next/link";

const modules: Module[] = [
  Module.create({
    id: "hexagonal-fundamentals",
    title: { es: "Fundamentos Hexagonales", en: "Hexagonal Fundamentals" },
    description: {
      es: "Aprende los conceptos básicos de la arquitectura hexagonal: puertos, adaptadores y la regla de dependencia.",
      en: "Learn the basics of hexagonal architecture: ports, adapters, and the dependency rule.",
    },
    level: "basic" as Level,
    order: 1,
    lessonIds: ["hexagonal-intro", "solid-principles", "ports-adapters"],
  }),
];

export default function HomePage() {
  return (
    <div className="cosmic-gradient min-h-[calc(100vh-3.5rem)] sm:min-h-[calc(100vh-4rem)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        {/* Hero */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 inline-block rounded-full border border-border bg-surface px-3 py-1 text-xs text-primary-glow sm:text-sm">
            Software Architecture
          </p>
          <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            <span className="glow-text">Cosmos</span>{" "}
            <span>Architect</span>
          </h1>
          <p className="mx-auto mb-8 max-w-xl text-base text-muted sm:text-lg">
            Explore the universe of software architectures. Each solar system
            is an architecture, each planet a lesson. Discover, learn, and
            become a Cosmic Architect.
          </p>
          <Link
            href="/galaxy"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white transition-all hover:bg-primary-glow hover:shadow-lg hover:shadow-primary/20 sm:px-8 sm:text-base"
          >
            Explore the Galaxy
          </Link>
        </div>

        {/* Modules Preview */}
        <div className="mx-auto mt-16 grid gap-6 sm:mt-24 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((mod) => (
            <div key={mod.id} className="cosmic-card p-5 sm:p-6">
              <div className="mb-3 flex items-center gap-2">
                <span className="text-xl" role="img" aria-label="solar system">
                  🌌
                </span>
                <h3 className="text-sm font-semibold sm:text-base">
                  {mod.title.en}
                </h3>
              </div>
              <p className="mb-4 text-xs text-muted sm:text-sm">
                {mod.description.en}
              </p>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-surface-elevated px-2.5 py-0.5 text-xs text-primary-glow">
                  {mod.lessonIds.length} lessons
                </span>
                <Link
                  href="/galaxy"
                  className="text-xs text-primary transition-colors hover:text-primary-glow sm:text-sm"
                >
                  View system →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
