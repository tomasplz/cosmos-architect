import type {
  CompleteLessonPort,
  CompleteLessonCommand,
  CompleteLessonResult,
} from "../ports/in/CompleteLessonPort";
import type { ProgressRepositoryPort } from "../ports/out/ProgressRepositoryPort";
import type { AchievementRepositoryPort } from "../ports/out/AchievementRepositoryPort";
import { Progress } from "@/core/learning/domain";

export class CompleteLessonService implements CompleteLessonPort {
  constructor(
    private readonly progressRepo: ProgressRepositoryPort,
    private readonly achievementRepo: AchievementRepositoryPort,
  ) {}

  async execute(command: CompleteLessonCommand): Promise<CompleteLessonResult> {
    const existing = await this.progressRepo.getByUserAndLesson(
      command.userId,
      command.lessonId,
    );

    let progress: Progress;
    if (existing) {
      progress = existing.complete(command.quizScore);
    } else {
      progress = Progress.create({
        userId: command.userId,
        lessonId: command.lessonId,
        completed: true,
        quizScore: command.quizScore,
      });
    }

    await this.progressRepo.save(progress);

    const completedIds = await this.progressRepo.getCompletedLessonIds(command.userId);
    const allAchievements = await this.achievementRepo.getAll();
    const unlockedIds = await this.achievementRepo.getUnlockedIds(command.userId);
    const newAchievements: string[] = [];

    for (const achievement of allAchievements) {
      if (
        !unlockedIds.has(achievement.id) &&
        achievement.isUnlocked(completedIds)
      ) {
        await this.achievementRepo.unlock(command.userId, achievement.id);
        newAchievements.push(achievement.id);
      }
    }

    return {
      progressId: progress.id,
      lessonId: command.lessonId,
      completed: true,
      newAchievements,
    };
  }
}
