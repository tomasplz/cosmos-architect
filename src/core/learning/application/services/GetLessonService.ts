import type { GetLessonPort, GetLessonQuery, GetLessonResult } from "../ports/in/GetLessonPort";
import type { LessonRepositoryPort } from "../ports/out/LessonRepositoryPort";
import type { ProgressRepositoryPort } from "../ports/out/ProgressRepositoryPort";
import { LessonNotFoundError } from "@/core/learning/domain";

export class GetLessonService implements GetLessonPort {
  constructor(
    private readonly lessonRepo: LessonRepositoryPort,
    private readonly progressRepo: ProgressRepositoryPort,
  ) {}

  async execute(query: GetLessonQuery): Promise<GetLessonResult> {
    const lesson = await this.lessonRepo.getById(query.lessonId);
    if (!lesson) {
      throw new LessonNotFoundError(query.lessonId);
    }

    const completedLessonIds = query.lessonId
      ? await this.progressRepo.getCompletedLessonIds("anonymous")
      : new Set<string>();

    const missingPrerequisites = lesson.prerequisites.filter(
      (id) => !completedLessonIds.has(id),
    );

    return {
      lesson,
      isUnlocked: missingPrerequisites.length === 0,
      missingPrerequisites,
    };
  }
}
