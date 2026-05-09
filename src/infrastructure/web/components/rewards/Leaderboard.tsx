"use client";

import { useEffect, useState } from "react";
import { progressRepo } from "@/infrastructure/web/lib/di";
import { Medal, Star } from "lucide-react";

interface LeaderboardProps {
  locale: "es" | "en";
}

interface LeaderEntry {
  userId: string;
  completedCount: number;
  lastCompleted: Date | null;
}

export function Leaderboard({ locale }: LeaderboardProps) {
  const [entries, setEntries] = useState<LeaderEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const allProgress = await progressRepo.getByUser("anonymous");
      const completed = allProgress.filter((p) => p.isCompleted);

      // In a real multi-user app, this would query all users
      // For now, show the local user's progress
      setEntries([
        {
          userId: "anonymous",
          completedCount: completed.length,
          lastCompleted:
            completed.length > 0
              ? completed.reduce((latest, p) => {
                  if (!latest.completedAt) return p;
                  if (!p.completedAt) return latest;
                  return p.completedAt > latest.completedAt ? p : latest;
                }).completedAt
              : null,
        },
      ]);
      setLoading(false);
    };
    load();
  }, []);

  if (loading) {
    return (
      <div className="cosmic-card p-6 text-center text-muted">
        {locale === "es" ? "Cargando..." : "Loading..."}
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex items-center gap-2">
        <Medal className="h-5 w-5 text-accent" />
        <h2 className="text-sm font-semibold sm:text-base">
          {locale === "es" ? "Tu Progreso" : "Your Progress"}
        </h2>
      </div>

      <div className="space-y-3">
        {entries.map((entry, idx) => (
          <div key={entry.userId} className="cosmic-card flex items-center gap-4 p-4">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary-glow">
              {idx + 1}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 text-accent" />
                <span className="text-sm font-medium">
                  {entry.completedCount}{" "}
                  {locale === "es" ? "lecciones completadas" : "completed lessons"}
                </span>
              </div>
              {entry.lastCompleted && (
                <p className="mt-1 text-xs text-muted">
                  {locale === "es" ? "Última: " : "Last: "}
                  {entry.lastCompleted.toLocaleDateString()}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 cosmic-card border-dashed p-6 text-center">
        <p className="mb-2 text-3xl">🚀</p>
        <p className="text-sm text-muted">
          {locale === "es"
            ? "El leaderboard multijugador llegará con Supabase Auth en una iteración futura."
            : "The multiplayer leaderboard will arrive with Supabase Auth in a future iteration."}
        </p>
      </div>
    </div>
  );
}
