import { Progress } from "@/core/learning/domain";
import type { ProgressRepositoryPort } from "@/core/learning/application";

export class LocalStorageProgressAdapter implements ProgressRepositoryPort {
  private readonly STORAGE_KEY = "cosmos-architect:progress";

  private loadAll(): Map<string, Progress> {
    if (typeof window === "undefined") return new Map();
    const raw = window.localStorage.getItem(this.STORAGE_KEY);
    if (!raw) return new Map();
    try {
      const entries: Array<{
        id: string;
        userId: string;
        lessonId: string;
        completed: boolean;
        completedAt: string | null;
        quizScore: number | null;
        createdAt: string;
      }> = JSON.parse(raw);

      const map = new Map<string, Progress>();
      for (const entry of entries) {
        const progress = Object.assign(
          Object.create(Progress.prototype),
          entry,
          {
            completedAt: entry.completedAt ? new Date(entry.completedAt) : null,
            createdAt: new Date(entry.createdAt),
          },
        ) as Progress;
        map.set(progress.id, progress);
      }
      return map;
    } catch {
      return new Map();
    }
  }

  private saveAll(progresses: Map<string, Progress>): void {
    if (typeof window === "undefined") return;
    const entries = Array.from(progresses.values()).map((p) => ({
      id: p.id,
      userId: p.userId,
      lessonId: p.lessonId,
      completed: p.completed,
      completedAt: p.completedAt?.toISOString() ?? null,
      quizScore: p.quizScore,
      createdAt: p.createdAt.toISOString(),
    }));
    window.localStorage.setItem(this.STORAGE_KEY, JSON.stringify(entries));
  }

  async getByUser(userId: string): Promise<Progress[]> {
    const all = this.loadAll();
    return Array.from(all.values()).filter((p) => p.userId === userId);
  }

  async getByUserAndLesson(userId: string, lessonId: string): Promise<Progress | null> {
    const all = this.loadAll();
    const key = `${userId}:${lessonId}`;
    return all.get(key) ?? null;
  }

  async save(progress: Progress): Promise<void> {
    const all = this.loadAll();
    all.set(progress.id, progress);
    this.saveAll(all);
  }

  async getCompletedLessonIds(userId: string): Promise<Set<string>> {
    const progresses = await this.getByUser(userId);
    return new Set(progresses.filter((p) => p.isCompleted).map((p) => p.lessonId));
  }
}
