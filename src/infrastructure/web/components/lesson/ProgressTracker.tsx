"use client";

import { useEffect, useState } from "react";
import { getCompleteLessonService, progressRepo, achievementRepo } from "@/infrastructure/web/lib/di";
import { getUnlockablesForAchievement, saveCelestialSettings, loadCelestialSettings } from "@/infrastructure/web/lib/celestial-unlocks";
import { showAchievementToast } from "@/infrastructure/web/components/rewards/AchievementToast";

interface ProgressTrackerProps {
  lessonId: string;
}

export function ProgressTracker({ lessonId }: ProgressTrackerProps) {
  const [completed, setCompleted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    progressRepo.getByUserAndLesson("anonymous", lessonId).then((p) => {
      if (p?.isCompleted) setCompleted(true);
    });
  }, [lessonId]);

  const handleComplete = async () => {
    setLoading(true);
    try {
      const service = getCompleteLessonService();
      const result = await service.execute({
        userId: "anonymous",
        lessonId,
      });
      setCompleted(true);

      for (const achievementId of result.newAchievements) {
        const achievement = await achievementRepo.getById(achievementId);
        if (!achievement) continue;
        showAchievementToast(
          achievement.title["es"],
          achievement.description["es"],
          achievement.icon,
        );
        const unlockables = getUnlockablesForAchievement(achievementId);
        if (unlockables.length > 0) {
          const settings = loadCelestialSettings();
          for (const unlockable of unlockables) {
            settings.add(unlockable.kind);
          }
          saveCelestialSettings(settings);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  if (completed) {
    return (
      <div className="flex items-center gap-2 rounded-md border border-green-500/30 bg-green-500/5 px-4 py-2 text-xs text-green-400 sm:text-sm">
        <span className="text-base">✅</span>
        Lesson completed
      </div>
    );
  }

  return (
    <button
      onClick={handleComplete}
      disabled={loading}
      className="rounded-md bg-primary px-5 py-2 text-xs font-medium text-white transition-all hover:bg-primary-glow hover:shadow-lg hover:shadow-primary/20 disabled:opacity-50 sm:text-sm"
    >
      {loading ? "Completing..." : "Mark as Completed"}
    </button>
  );
}
