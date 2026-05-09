import { galaxies } from "@/data/learning-paths/architecture";
import { Link } from "@/i18n/navigation";
import { getLocale } from "next-intl/server";

export default async function GalaxyOverviewPage() {
  const locale = await getLocale();
  const t = locale === "es";

  return (
    <div className="cosmic-gradient min-h-[calc(100vh-3.5rem)] sm:min-h-[calc(100vh-4rem)]">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-12 text-center sm:mb-16">
          <h1 className="mb-3 text-2xl font-bold sm:text-4xl glow-text">
            {t ? "Explora las Galaxias" : "Explore the Galaxies"}
          </h1>
          <p className="mx-auto max-w-lg text-sm text-muted sm:text-base">
            {t
              ? "Cada galaxia es un área de conocimiento. Dentro encontrarás sistemas solares con lecciones por descubrir."
              : "Each galaxy is a knowledge area. Inside you'll find solar systems with lessons to discover."}
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {galaxies.map((galaxy) => {
            const isAvailable = galaxy.modules.length > 0;
            return (
              <Link
                key={galaxy.id}
                href={isAvailable ? `/galaxy/${galaxy.id}` : "#"}
                className={`cosmic-card group relative overflow-hidden p-6 transition-all no-underline ${
                  isAvailable
                    ? "cursor-pointer hover:border-primary hover:shadow-lg hover:shadow-primary/10"
                    : "cursor-default opacity-60"
                }`}
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="text-3xl" role="img">
                    {galaxy.icon}
                  </span>
                  <div>
                    <h2 className="text-base font-semibold sm:text-lg">
                      {galaxy.title[locale as "es" | "en"]}
                    </h2>
                    {!isAvailable && (
                      <span className="rounded-full border border-border px-2 py-0.5 text-xs text-muted">
                        {t ? "Próximamente" : "Coming soon"}
                      </span>
                    )}
                  </div>
                </div>
                <p className="mb-4 text-xs text-muted sm:text-sm">
                  {galaxy.description[locale as "es" | "en"]}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-primary-glow">
                    {galaxy.modules.length}{" "}
                    {t ? "sistemas solares" : "solar systems"}
                  </span>
                  {isAvailable && (
                    <span className="text-xs text-primary opacity-0 transition-opacity group-hover:opacity-100">
                      {t ? "Explorar" : "Explore"} →
                    </span>
                  )}
                </div>

                {!isAvailable && (
                  <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-background/60 backdrop-blur-[1px]">
                    <span className="rounded-full bg-surface px-4 py-1.5 text-xs font-medium text-muted">
                      {t ? "En construcción" : "Under construction"}
                    </span>
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
