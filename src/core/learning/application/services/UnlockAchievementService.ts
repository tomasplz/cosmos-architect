import type {
  UnlockAchievementPort,
  UnlockAchievementQuery,
  UnlockAchievementResult,
} from "../ports/in/UnlockAchievementPort";
import type { AchievementRepositoryPort } from "../ports/out/AchievementRepositoryPort";
import type { ProgressRepositoryPort } from "../ports/out/ProgressRepositoryPort";

export class UnlockAchievementService implements UnlockAchievementPort {
  constructor(
    private readonly achievementRepo: AchievementRepositoryPort,
    private readonly progressRepo: ProgressRepositoryPort,
  ) {}

  async execute(query: UnlockAchievementQuery): Promise<UnlockAchievementResult> {
    const allAchievements = await this.achievementRepo.getAll();
    const unlockedIds = await this.achievementRepo.getUnlockedIds(query.userId);
    const completedLessonIds = await this.progressRepo.getCompletedLessonIds(query.userId);

    const all = await this.achievementRepo.getByUser(query.userId);
    const newlyUnlocked: typeof all = [];

    for (const achievement of allAchievements) {
      if (
        !unlockedIds.has(achievement.id) &&
        achievement.isUnlocked(completedLessonIds)
      ) {
        await this.achievementRepo.unlock(query.userId, achievement.id);
        newlyUnlocked.push(achievement);
      }
    }

    return {
      achievements: all.concat(newlyUnlocked),
      newlyUnlocked,
    };
  }
}
