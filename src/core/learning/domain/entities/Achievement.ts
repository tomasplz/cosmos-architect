import { BaseEntity } from "@/core/shared/domain/BaseEntity";
import type { Language } from "@/core/shared/domain/Language";

export class Achievement extends BaseEntity {
  private constructor(
    id: string,
    public readonly title: Record<Language, string>,
    public readonly description: Record<Language, string>,
    public readonly icon: string,
    public readonly requiredLessonIds: string[],
  ) {
    super(id);
  }

  static create(params: {
    id: string;
    title: Record<Language, string>;
    description: Record<Language, string>;
    icon: string;
    requiredLessonIds: string[];
  }): Achievement {
    return new Achievement(
      params.id,
      params.title,
      params.description,
      params.icon,
      params.requiredLessonIds,
    );
  }

  isUnlocked(completedLessonIds: Set<string>): boolean {
    if (this.requiredLessonIds.length === 0) return false;
    return this.requiredLessonIds.every((id) => completedLessonIds.has(id));
  }
}
