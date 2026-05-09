import { getLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { AchievementDisplay } from "@/infrastructure/web/components/rewards/AchievementDisplay";
import { Leaderboard } from "@/infrastructure/web/components/rewards/Leaderboard";
import { ArrowLeft } from "lucide-react";

export default async function AchievementsPage() {
  const locale = await getLocale();
  const t = locale === "es";

  return (
    <div className="cosmic-gradient min-h-[calc(100vh-3.5rem)] sm:min-h-[calc(100vh-4rem)]">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          {t ? "Volver al Inicio" : "Back to Home"}
        </Link>

        <div className="mb-10 text-center sm:mb-14">
          <h1 className="mb-3 text-2xl font-bold sm:text-4xl glow-text">
            {t ? "Centro de Recompensas" : "Rewards Center"}
          </h1>
          <p className="mx-auto max-w-md text-sm text-muted sm:text-base">
            {t
              ? "Completá lecciones para desbloquear logros. Cada logro representa un hito en tu viaje de aprendizaje."
              : "Complete lessons to unlock achievements. Each achievement represents a milestone in your learning journey."}
          </p>
        </div>

        <div className="space-y-10">
          <AchievementDisplay locale={locale as "es" | "en"} />
          <hr className="border-border" />
          <Leaderboard locale={locale as "es" | "en"} />
        </div>
      </div>
    </div>
  );
}
