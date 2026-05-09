import type { GetGalaxyPort, GetGalaxyQuery, GetGalaxyResult } from "../ports/in/GetGalaxyPort";
import type { LessonRepositoryPort } from "../ports/out/LessonRepositoryPort";
import type { ProgressRepositoryPort } from "../ports/out/ProgressRepositoryPort";
import type { Module } from "@/core/learning/domain";

export class GetGalaxyService implements GetGalaxyPort {
  constructor(
    private readonly lessonRepo: LessonRepositoryPort,
    private readonly progressRepo: ProgressRepositoryPort,
    private readonly modules: Module[],
  ) {}

  async execute(query: GetGalaxyQuery): Promise<GetGalaxyResult> {
    const completedLessonIds = query.userId
      ? await this.progressRepo.getCompletedLessonIds(query.userId)
      : new Set<string>();

    const moduleViews = await Promise.all(
      this.modules.map(async (module) => {
        const lessons = await this.lessonRepo.getByModule(module.id);
        const completed = lessons.filter((l) => completedLessonIds.has(l.id)).length;

        return {
          module,
          totalLessons: lessons.length,
          completedLessons: completed,
          progress: module.completionProgress(completedLessonIds),
        };
      }),
    );

    return { modules: moduleViews };
  }
}
