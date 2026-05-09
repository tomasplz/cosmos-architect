import type { Achievement } from "@/core/learning/domain";

export interface AchievementRepositoryPort {
  getById(id: string): Promise<Achievement | null>;
  getAll(): Promise<Achievement[]>;
  getByUser(userId: string): Promise<Achievement[]>;
  unlock(userId: string, achievementId: string): Promise<void>;
  getUnlockedIds(userId: string): Promise<Set<string>>;
}
