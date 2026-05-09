import { DomainError } from "@/core/shared/domain/DomainError";

export class LessonNotFoundError extends DomainError {
  constructor(lessonId: string) {
    super(`Lesson not found: ${lessonId}`, "LESSON_NOT_FOUND");
  }
}

export class PrerequisitesNotMetError extends DomainError {
  constructor(lessonId: string, missing: string[]) {
    super(
      `Prerequisites not met for lesson ${lessonId}. Missing: ${missing.join(", ")}`,
      "PREREQUISITES_NOT_MET",
    );
  }
}

export class ModuleNotFoundError extends DomainError {
  constructor(moduleId: string) {
    super(`Module not found: ${moduleId}`, "MODULE_NOT_FOUND");
  }
}

export class AchievementNotFoundError extends DomainError {
  constructor(achievementId: string) {
    super(`Achievement not found: ${achievementId}`, "ACHIEVEMENT_NOT_FOUND");
  }
}
