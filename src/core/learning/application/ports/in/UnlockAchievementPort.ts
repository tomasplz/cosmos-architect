import type { Achievement } from "@/core/learning/domain";
import type { Language } from "@/core/shared/domain/Language";

export interface UnlockAchievementQuery {
  userId: string;
  language: Language;
}

export interface UnlockAchievementResult {
  achievements: Achievement[];
  newlyUnlocked: Achievement[];
}

export interface UnlockAchievementPort {
  execute(query: UnlockAchievementQuery): Promise<UnlockAchievementResult>;
}
