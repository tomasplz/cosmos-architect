import { galaxies } from "@/data/learning-paths/architecture";
import { Link } from "@/i18n/navigation";
import { getLocale } from "next-intl/server";

export default async function HomePage() {
  const locale = await getLocale();
  const t = locale === "es";

  return (
    <div className="cosmic-gradient min-h-[calc(100vh-3.5rem)] sm:min-h-[calc(100vh-4rem)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        {/* Hero */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 inline-block rounded-full border border-border bg-surface px-3 py-1 text-xs text-primary-glow sm:text-sm">
            {t ? "Aprendizaje Interactivo" : "Interactive Learning"}
          </p>
          <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            <span className="glow-text">Cosmos</span>{" "}
            <span>Architect</span>
          </h1>
          <p className="mx-auto mb-10 max-w-xl text-base text-muted sm:text-lg">
            {t
              ? "Explora galaxias de conocimiento. Cada sistema solar es una arquitectura, cada planeta una lección. Descubre, aprende y conviértete en un Arquitecto Cósmico."
              : "Explore knowledge galaxies. Each solar system is an architecture, each planet a lesson. Discover, learn, and become a Cosmic Architect."}
          </p>

          {/* Quick Nav */}
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/galaxy"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white transition-all hover:bg-primary-glow hover:shadow-lg hover:shadow-primary/20 sm:px-8 sm:text-base"
            >
              {t ? "Explorar Galaxias" : "Explore Galaxies"}
            </Link>
            <Link
              href="/galaxy/architecture"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-medium text-foreground transition-all hover:border-primary hover:text-primary-glow sm:px-8 sm:text-base"
            >
              {t ? "Comenzar Arquitectura" : "Start Architecture"}
            </Link>
          </div>
        </div>

        {/* Galaxies Grid */}
        <div className="mx-auto mt-20 max-w-5xl sm:mt-28">
          <h2 className="mb-8 text-center text-lg font-semibold text-muted sm:text-xl">
            {t ? "Galaxias Disponibles" : "Available Galaxies"}
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {galaxies.map((g) => {
              const isAvailable = g.modules.length > 0;
              return (
                <div
                  key={g.id}
                  className={`cosmic-card p-5 text-center sm:p-6 ${
                    isAvailable ? "" : "opacity-50"
                  }`}
                >
                  <span className="mb-3 block text-3xl" role="img">
                    {g.icon}
                  </span>
                  <h3 className="mb-2 text-sm font-semibold sm:text-base">
                    {g.title[locale as "es" | "en"]}
                  </h3>
                  <p className="mb-4 text-xs text-muted">
                    {g.modules.length}{" "}
                    {t ? "sistemas" : "systems"}
                    {!isAvailable && (
                      <span className="ml-1 text-muted">
                        ({t ? "próximamente" : "coming soon"})
                      </span>
                    )}
                  </p>
                  <Link
                    href={isAvailable ? `/galaxy/${g.id}` : "#"}
                    className={`inline-flex items-center gap-1 text-xs transition-colors ${
                      isAvailable
                        ? "text-primary hover:text-primary-glow"
                        : "cursor-default text-muted"
                    }`}
                  >
                    {isAvailable
                      ? t ? "Entrar" : "Enter"
                      : t ? "Próximamente" : "Coming Soon"}
                    {isAvailable && " →"}
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
