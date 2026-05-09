import type { Lesson } from "@/core/learning/domain";

export interface LessonRepositoryPort {
  getById(id: string): Promise<Lesson | null>;
  getAll(): Promise<Lesson[]>;
  getByModule(moduleId: string): Promise<Lesson[]>;
  getByLevel(level: string): Promise<Lesson[]>;
}
