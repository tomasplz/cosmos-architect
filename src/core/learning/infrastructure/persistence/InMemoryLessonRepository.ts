import type { Lesson } from "@/core/learning/domain";
import type { LessonRepositoryPort } from "@/core/learning/application";

export class InMemoryLessonRepository implements LessonRepositoryPort {
  private lessons: Map<string, Lesson> = new Map();

  add(lesson: Lesson): void {
    this.lessons.set(lesson.id, lesson);
  }

  async getById(id: string): Promise<Lesson | null> {
    return this.lessons.get(id) ?? null;
  }

  async getAll(): Promise<Lesson[]> {
    return Array.from(this.lessons.values());
  }

  async getByModule(moduleId: string): Promise<Lesson[]> {
    return Array.from(this.lessons.values()).filter((l) => l.moduleId === moduleId);
  }

  async getByLevel(level: string): Promise<Lesson[]> {
    return Array.from(this.lessons.values()).filter((l) => l.level === level);
  }
}
