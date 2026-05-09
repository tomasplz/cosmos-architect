"use client";

import { useEffect, useState } from "react";
import { achievementRepo } from "@/infrastructure/web/lib/di";
import type { Achievement } from "@/core";
import { Trophy, Sparkles, LockKeyhole, Eye, EyeOff, Star, ShieldAlert } from "lucide-react";
import {
  type CelestialKind,
  CELESTIAL_UNLOCKS,
  loadCelestialSettings,
  saveCelestialSettings,
  isCelestialUnlocked,
} from "@/infrastructure/web/lib/celestial-unlocks";
import { loadPrivileges } from "@/infrastructure/web/lib/privileges";
import { Link } from "@/i18n/navigation";

interface AchievementDisplayProps {
  locale: "es" | "en";
}

const CELESTIAL_ICONS: Record<CelestialKind, string> = {
  star: "✨",
  sun: "☀️",
  comet: "☄️",
  shooting_star: "💫",
  tesla_roadster: "🚗",
  nebula_pulse: "🌌",
  black_hole: "🕳️",
  hexagon_pattern: "⬡",
  adapter_rings: "🔄",
  dependency_arrows: "➡️",
  green_checkmarks: "✅",
  code_rain: "💻",
  docker_whale: "🐳",
  git_branches: "🌿",
  aurora_boreal: "🌠",
  stardust: "✨",
  constellation: "🔷",
};

export function AchievementDisplay({ locale }: AchievementDisplayProps) {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [unlockedIds, setUnlockedIds] = useState<Set<string>>(new Set());
  const [celestialEnabled, setCelestialEnabled] = useState<Set<CelestialKind>>(new Set(["star"]));
  const [priorities, setPriorities] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const privileges = loadPrivileges();

  useEffect(() => {
    const load = async () => {
      const all = await achievementRepo.getAll();
      const unlocked = await achievementRepo.getUnlockedIds("anonymous");
      setAchievements(all);
      setUnlockedIds(unlocked);
      setCelestialEnabled(loadCelestialSettings());
      setLoading(false);
    };
    load();
  }, []);

  const toggleCelestial = (kind: CelestialKind) => {
    setCelestialEnabled((prev) => {
      const next = new Set(prev);
      if (next.has(kind)) {
        next.delete(kind);
      } else {
        next.add(kind);
      }
      saveCelestialSettings(next);
      return next;
    });
  };

  const setPriority = (kind: string, value: number) => {
    setPriorities((prev) => {
      const next = { ...prev, [kind]: value };
      if (typeof window !== "undefined") {
        window.localStorage.setItem("cosmos-architect:priorities", JSON.stringify(next));
      }
      return next;
    });
  };

  if (loading) {
    return (
      <div className="cosmic-card p-6 text-center text-muted">
        Loading achievements...
      </div>
    );
  }

  const unlockedCount = achievements.filter((a) => unlockedIds.has(a.id)).length;

  const sortedCelestials = [...CELESTIAL_UNLOCKS].sort((a, b) => {
    const aUnlocked = isCelestialUnlocked(a, unlockedIds);
    const bUnlocked = isCelestialUnlocked(b, unlockedIds);
    if (aUnlocked !== bUnlocked) return aUnlocked ? -1 : 1;
    return b.achievementIds.length - a.achievementIds.length;
  });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Trophy className="h-5 w-5 text-accent" />
          <h2 className="text-sm font-semibold sm:text-base">
            {locale === "es" ? "Logros" : "Achievements"}
          </h2>
        </div>
        <span className="text-xs text-muted">
          {unlockedCount} / {achievements.length}
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {achievements.map((achievement) => {
          const isUnlocked = unlockedIds.has(achievement.id);
          return (
            <div
              key={achievement.id}
              className={`cosmic-card flex items-center gap-4 p-4 transition-all ${
                isUnlocked ? "" : "opacity-50"
              }`}
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg ${
                  isUnlocked ? "bg-primary/20" : "bg-surface-elevated"
                }`}
              >
                {isUnlocked ? achievement.icon : <LockKeyhole className="h-4 w-4 text-muted" />}
              </div>
              <div className="min-w-0">
                <h3 className="truncate text-xs font-semibold sm:text-sm">
                  {achievement.title[locale]}
                </h3>
                <p className="truncate text-xs text-muted">
                  {achievement.description[locale]}
                </p>
              </div>
              {isUnlocked && (
                <Sparkles className="h-4 w-4 shrink-0 text-accent" />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-8 border-t border-border pt-6">
        <h3 className="mb-4 text-sm font-semibold">
          {locale === "es" ? "Objetos Celestiales" : "Celestial Objects"}
        </h3>
        <p className="mb-4 text-xs text-muted">
          {locale === "es"
            ? "Se desbloquean al conseguir logros. Los bloqueados muestran cómo obtenerlos."
            : "Unlocked by earning achievements. Locked ones show how to obtain them."}
        </p>
        <div className="space-y-2">
          {sortedCelestials.map((unlock) => {
            const isUnlocked = isCelestialUnlocked(unlock, unlockedIds);
            const isEnabled = celestialEnabled.has(unlock.kind);
            const requirementCount = unlock.achievementIds.length;

            return (
              <div
                key={unlock.kind}
                className={`cosmic-card flex items-center justify-between p-3 ${
                  isUnlocked ? "" : "opacity-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">
                    {isUnlocked ? (CELESTIAL_ICONS[unlock.kind as CelestialKind] ?? "✨") : "🔒"}
                  </span>
                  <div>
                    {isUnlocked ? (
                      <span className="text-xs font-medium sm:text-sm">
                        {locale === "es" ? unlock.label_es : unlock.label_en}
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-muted sm:text-sm">
                        ???{" "}
                        {requirementCount > 1 && (
                          <span className="text-xs text-muted">
                            [{requirementCount}{" "}
                            {locale === "es" ? "logros requeridos" : "achievements required"}]
                          </span>
                        )}
                      </span>
                    )}
                    <p className="text-xs text-muted">
                      {isUnlocked
                        ? locale === "es"
                          ? "Desbloqueado"
                          : "Unlocked"
                        : locale === "es"
                          ? unlock.hint_es
                          : unlock.hint_en}
                    </p>
                  </div>
                </div>
                {isUnlocked && (
                  <button
                    onClick={() => toggleCelestial(unlock.kind)}
                    className="rounded-md p-1 transition-colors hover:bg-surface-elevated"
                    title={isEnabled ? "Disable" : "Enable"}
                  >
                    {isEnabled ? (
                      <Eye className="h-4 w-4 text-primary-glow" />
                    ) : (
                      <EyeOff className="h-4 w-4 text-muted" />
                    )}
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {privileges.level >= 1 && (
          <div className="mt-6 border-t border-border pt-4">
            <h4 className="mb-3 text-xs font-semibold text-primary-glow">
              {locale === "es" ? "Prioridad de Aparición" : "Spawn Priority"}
            </h4>
            <div className="space-y-2">
              {sortedCelestials.map((unlock) => {
                if (!isCelestialUnlocked(unlock, unlockedIds)) return null;
                const currentPriority = priorities[unlock.kind] ?? 2;
                return (
                  <div key={`prio-${unlock.kind}`} className="flex items-center gap-3 text-xs">
                    <span className="w-24 truncate text-muted">
                      {locale === "es" ? unlock.label_es : unlock.label_en}
                    </span>
                    {[1, 2, 3].map((p) => (
                      <button
                        key={p}
                        onClick={() => setPriority(unlock.kind, p)}
                        className={`rounded transition-colors ${
                          currentPriority >= p ? "text-accent" : "text-muted"
                        }`}
                      >
                        <Star className={`h-3.5 w-3.5 ${currentPriority >= p ? "fill-current" : ""}`} />
                      </button>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {privileges.level < 1 && (
          <div className="mt-6 border-t border-border pt-4">
            <div className="cosmic-card flex items-center gap-3 border-dashed p-4">
              <ShieldAlert className="h-4 w-4 shrink-0 text-muted" />
              <div>
                <p className="text-xs font-medium text-muted">
                  {locale === "es" ? "Prioridad de Aparición Bloqueada" : "Spawn Priority Locked"}
                </p>
                <p className="text-xs text-muted">
                  {locale === "es"
                    ? "Completá quizzes opcionales para desbloquear el control de frecuencia. Nivel requerido: Curador."
                    : "Complete optional quizzes to unlock frequency control. Required level: Curator."}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="mt-6 border-t border-border pt-4">
          <div className="cosmic-card flex items-center justify-between p-3">
            <div className="flex items-center gap-2">
              <span className="text-lg">🔭</span>
              <div>
                <span className="text-xs font-medium sm:text-sm">
                  {locale === "es" ? "Santuario Cósmico" : "Cosmic Sanctuary"}
                </span>
                <p className="text-xs text-muted">
                  {locale === "es" ? "Ver todos tus objetos desbloqueados" : "View all your unlocked objects"}
                </p>
              </div>
            </div>
            <Link
              href="/sanctuary"
              className="rounded-md px-3 py-1 text-xs text-primary transition-colors hover:bg-surface-elevated"
            >
              {locale === "es" ? "Entrar" : "Enter"} →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
