import type { Progress } from "@/core/learning/domain";

export interface ProgressRepositoryPort {
  getByUser(userId: string): Promise<Progress[]>;
  getByUserAndLesson(userId: string, lessonId: string): Promise<Progress | null>;
  save(progress: Progress): Promise<void>;
  getCompletedLessonIds(userId: string): Promise<Set<string>>;
}
