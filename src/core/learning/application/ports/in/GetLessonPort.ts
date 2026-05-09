import type { Lesson } from "@/core/learning/domain";
import type { Language } from "@/core/shared/domain/Language";

export interface GetLessonQuery {
  lessonId: string;
  language: Language;
}

export interface GetLessonResult {
  lesson: Lesson;
  isUnlocked: boolean;
  missingPrerequisites: string[];
}

export interface GetLessonPort {
  execute(query: GetLessonQuery): Promise<GetLessonResult>;
}
