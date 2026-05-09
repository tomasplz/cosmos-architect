import type { Progress } from "@/core/learning/domain";
import type { ProgressRepositoryPort } from "@/core/learning/application";

export class InMemoryProgressRepository implements ProgressRepositoryPort {
  private progresses: Map<string, Progress> = new Map();

  private key(userId: string, lessonId: string): string {
    return `${userId}:${lessonId}`;
  }

  async getByUser(userId: string): Promise<Progress[]> {
    return Array.from(this.progresses.values()).filter((p) => p.userId === userId);
  }

  async getByUserAndLesson(userId: string, lessonId: string): Promise<Progress | null> {
    return this.progresses.get(this.key(userId, lessonId)) ?? null;
  }

  async save(progress: Progress): Promise<void> {
    this.progresses.set(progress.id, progress);
  }

  async getCompletedLessonIds(userId: string): Promise<Set<string>> {
    const progresses = await this.getByUser(userId);
    return new Set(progresses.filter((p) => p.isCompleted).map((p) => p.lessonId));
  }
}
