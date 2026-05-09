import { describe, it, expect } from "vitest";
import { CompleteLessonService } from "@/core/learning/application";
import { InMemoryProgressRepository } from "@/core/learning/infrastructure";
import { Achievement } from "@/core/learning/domain";
import type { AchievementRepositoryPort } from "@/core/learning/application";

class InMemoryAchievementRepo implements AchievementRepositoryPort {
  private achievements = new Map<string, Achievement>();
  private unlocks = new Map<string, Set<string>>();

  constructor() {
    const a = Achievement.create({
      id: "test-achievement",
      title: { es: "Test", en: "Test" },
      description: { es: "Desc", en: "Desc" },
      icon: "⭐",
      requiredLessonIds: ["lesson-1"],
    });
    this.achievements.set(a.id, a);
  }

  async getById(id: string) { return this.achievements.get(id) ?? null; }
  async getAll() { return Array.from(this.achievements.values()); }
  async getByUser(userId: string) {
    const ids = this.unlocks.get(userId) ?? new Set();
    return Array.from(this.achievements.values()).filter((a) => ids.has(a.id));
  }
  async unlock(userId: string, achievementId: string) {
    if (!this.unlocks.has(userId)) this.unlocks.set(userId, new Set());
    this.unlocks.get(userId)!.add(achievementId);
  }
  async getUnlockedIds(userId: string) {
    return this.unlocks.get(userId) ?? new Set();
  }
}

describe("CompleteLessonService", () => {
  it("should complete a lesson for the first time", async () => {
    const progressRepo = new InMemoryProgressRepository();
    const achievementRepo = new InMemoryAchievementRepo();
    const service = new CompleteLessonService(progressRepo, achievementRepo);

    const result = await service.execute({
      userId: "user-1",
      lessonId: "lesson-1",
      quizScore: 90,
    });

    expect(result.completed).toBe(true);
    expect(result.lessonId).toBe("lesson-1");

    const progress = await progressRepo.getByUserAndLesson("user-1", "lesson-1");
    expect(progress).not.toBeNull();
    expect(progress!.isCompleted).toBe(true);
    expect(progress!.quizScore).toBe(90);
  });

  it("should not duplicate completed lessons", async () => {
    const progressRepo = new InMemoryProgressRepository();
    const achievementRepo = new InMemoryAchievementRepo();
    const service = new CompleteLessonService(progressRepo, achievementRepo);

    await service.execute({ userId: "user-1", lessonId: "lesson-1" });
    await service.execute({ userId: "user-1", lessonId: "lesson-1" });

    const all = await progressRepo.getByUser("user-1");
    expect(all).toHaveLength(1);
  });

  it("should unlock achievements when all requirements are met", async () => {
    const progressRepo = new InMemoryProgressRepository();
    const achievementRepo = new InMemoryAchievementRepo();
    const service = new CompleteLessonService(progressRepo, achievementRepo);

    const result = await service.execute({
      userId: "user-1",
      lessonId: "lesson-1",
    });

    expect(result.newAchievements).toContain("test-achievement");
  });

  it("should not re-unlock already unlocked achievements", async () => {
    const progressRepo = new InMemoryProgressRepository();
    const achievementRepo = new InMemoryAchievementRepo();
    const service = new CompleteLessonService(progressRepo, achievementRepo);

    await service.execute({ userId: "user-1", lessonId: "lesson-1" });
    const result = await service.execute({ userId: "user-1", lessonId: "lesson-1" });

    expect(result.newAchievements).toHaveLength(0);
  });
});
