import { Link, usePathname } from "@/i18n/navigation";
import { useTranslations, useLocale } from "next-intl";
import { GraduationCap, BookOpen, Trophy, Telescope, Languages } from "lucide-react";

export function NavBar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const otherLocale = locale === "es" ? "en" : "es";

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between sm:h-16">
          <Link
            href="/"
            className="flex items-center gap-2 text-base font-semibold tracking-tight sm:text-lg"
          >
            <GraduationCap className="h-5 w-5 text-primary-glow" />
            <span className="glow-text hidden sm:inline">Cosmos Architect</span>
            <span className="glow-text sm:hidden">CA</span>
          </Link>

          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              href="/galaxy"
              className="flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
            >
              <BookOpen className="h-4 w-4" />
              <span className="hidden sm:inline">{t("galaxy")}</span>
            </Link>

            <Link
              href="/achievements"
              className="flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
            >
              <Trophy className="h-4 w-4" />
              <span className="hidden sm:inline">{t("achievements")}</span>
            </Link>

            <Link
              href="/sanctuary"
              className="flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
            >
              <Telescope className="h-4 w-4" />
              <span className="hidden sm:inline">{t("sanctuary")}</span>
            </Link>

            <Link
              href={pathname}
              locale={otherLocale}
              className="flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1 text-xs transition-colors hover:border-primary hover:text-primary-glow"
            >
              <Languages className="h-3.5 w-3.5" />
              <span>{otherLocale.toUpperCase()}</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
