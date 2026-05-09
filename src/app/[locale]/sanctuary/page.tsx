import { getLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SanctuaryCanvas } from "@/infrastructure/web/components/sanctuary/SanctuaryCanvas";
import { ArrowLeft } from "lucide-react";

export default async function SanctuaryPage() {
  const locale = await getLocale();
  const t = locale === "es";

  return (
    <div className="min-h-[calc(100vh-3.5rem)] sm:min-h-[calc(100vh-4rem)]">
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Link
          href="/achievements"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          {t ? "Volver a Logros" : "Back to Achievements"}
        </Link>

        <div className="mb-10 text-center sm:mb-14">
          <h1 className="mb-3 text-2xl font-bold sm:text-4xl glow-text">
            {t ? "Santuario Cósmico" : "Cosmic Sanctuary"}
          </h1>
          <p className="mx-auto max-w-md text-sm text-muted sm:text-base">
            {t
              ? "Contemplá todos los objetos celestiales que has desbloqueado. Cada uno tiene datos astronómicos reales."
              : "Contemplate all the celestial objects you have unlocked. Each one has real astronomical data."}
          </p>
        </div>

        <SanctuaryCanvas locale={locale as "es" | "en"} />
      </div>
    </div>
  );
}
