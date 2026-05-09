import { Lesson } from "@/core/learning/domain";
import type { LessonFrontmatter } from "@/core/learning/domain";

export interface MDXLessonFile {
  frontmatter: LessonFrontmatter;
  content: string;
}

export class MDXLessonLoader {
  private loaded: Map<string, Lesson> = new Map();

  registerLesson(frontmatter: LessonFrontmatter, content: string): Lesson {
    const lesson = Lesson.create(frontmatter, content);
    this.loaded.set(lesson.id, lesson);
    return lesson;
  }

  getById(id: string): Lesson | null {
    return this.loaded.get(id) ?? null;
  }

  getAll(): Lesson[] {
    return Array.from(this.loaded.values());
  }

  getByModule(moduleId: string): Lesson[] {
    return Array.from(this.loaded.values()).filter((l) => l.moduleId === moduleId);
  }

  getByLevel(level: string): Lesson[] {
    return Array.from(this.loaded.values()).filter((l) => l.level === level);
  }
}
