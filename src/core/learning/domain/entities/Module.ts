import { BaseEntity } from "@/core/shared/domain/BaseEntity";
import type { Language } from "@/core/shared/domain/Language";
import type { Level } from "../value-objects/Level";

export class Module extends BaseEntity {
  private constructor(
    id: string,
    public readonly title: Record<Language, string>,
    public readonly description: Record<Language, string>,
    public readonly level: Level,
    public readonly order: number,
    public readonly lessonIds: string[],
  ) {
    super(id);
  }

  static create(params: {
    id: string;
    title: Record<Language, string>;
    description: Record<Language, string>;
    level: Level;
    order: number;
    lessonIds: string[];
  }): Module {
    return new Module(
      params.id,
      params.title,
      params.description,
      params.level,
      params.order,
      params.lessonIds,
    );
  }

  completionProgress(completedLessonIds: Set<string>): number {
    if (this.lessonIds.length === 0) return 1;
    const completed = this.lessonIds.filter((id) => completedLessonIds.has(id)).length;
    return completed / this.lessonIds.length;
  }
}
