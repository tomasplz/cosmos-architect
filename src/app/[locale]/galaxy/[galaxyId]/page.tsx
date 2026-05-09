import { notFound } from "next/navigation";
import { galaxies } from "@/data/learning-paths/architecture";
import { Link } from "@/i18n/navigation";

interface Props {
  params: Promise<{ galaxyId: string; locale: string }>;
}

export default async function GalaxyDetailPage({ params }: Props) {
  const { galaxyId, locale } = await params;
  const galaxy = galaxies.find((g) => g.id === galaxyId);

  if (!galaxy) notFound();

  const t = locale === "es";

  return (
    <div className="cosmic-gradient min-h-[calc(100vh-3.5rem)] sm:min-h-[calc(100vh-4rem)]">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* Breadcrumb */}
        <Link
          href="/galaxy"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
        >
          ← {t ? "Todas las Galaxias" : "All Galaxies"}
        </Link>

        {/* Galaxy Header */}
        <div className="mb-10 text-center sm:mb-14">
          <span className="mb-4 inline-block text-5xl" role="img">
            {galaxy.icon}
          </span>
          <h1 className="mb-3 text-2xl font-bold sm:text-4xl glow-text">
            {galaxy.title[locale as "es" | "en"]}
          </h1>
          <p className="mx-auto max-w-lg text-sm text-muted sm:text-base">
            {galaxy.description[locale as "es" | "en"]}
          </p>
        </div>

        {/* Solar Systems */}
        {galaxy.modules.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2">
            {galaxy.modules.map((mod) => (
              <div key={mod.id} className="cosmic-card p-5 sm:p-6">
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-elevated text-xl">
                    🌌
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold sm:text-base">
                      {mod.title[locale as "es" | "en"]}
                    </h3>
                    <span className="rounded-full bg-primary/20 px-2 py-0.5 text-xs text-primary-glow">
                      {mod.level === "basic"
                        ? t
                          ? "Básico"
                          : "Basic"
                        : mod.level}
                    </span>
                  </div>
                </div>

                <p className="mb-4 text-xs text-muted sm:text-sm">
                  {mod.description[locale as "es" | "en"]}
                </p>

                {/* Planets (Lessons) */}
                <div className="mb-4 space-y-2">
                  {mod.lessonIds.map((lessonId, idx) => (
                    <Link
                      key={lessonId}
                      href={`/lessons/${lessonId}`}
                      className="group flex items-center gap-3 rounded-md border border-border px-3 py-2 text-xs transition-colors hover:border-primary hover:bg-surface-elevated sm:px-4 sm:py-2.5 sm:text-sm"
                    >
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-surface-elevated text-xs">
                        {idx + 1}
                      </span>
                      <span className="flex-1 text-muted">
                        {t ? "Lección" : "Lesson"} {idx + 1}
                      </span>
                      <span className="text-primary opacity-0 transition-opacity group-hover:opacity-100">
                        →
                      </span>
                    </Link>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-xs text-muted">
                  <span>
                    {mod.lessonIds.length}{" "}
                    {t ? "planetas" : "planets"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="cosmic-card p-8 text-center sm:p-12">
            <p className="mb-2 text-4xl">🚀</p>
            <h2 className="mb-2 text-lg font-semibold sm:text-xl">
              {t ? "Sistemas solares próximamente" : "Solar systems coming soon"}
            </h2>
            <p className="text-sm text-muted">
              {t
                ? "Esta galaxia aún está en construcción. ¡Vuelve pronto!"
                : "This galaxy is still under construction. Check back soon!"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
