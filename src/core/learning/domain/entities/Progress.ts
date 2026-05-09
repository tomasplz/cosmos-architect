import { BaseEntity } from "@/core/shared/domain/BaseEntity";

export class Progress extends BaseEntity {
  private constructor(
    id: string,
    public readonly userId: string,
    public readonly lessonId: string,
    public readonly completed: boolean,
    public readonly completedAt: Date | null,
    public readonly quizScore: number | null,
    public readonly createdAt: Date,
  ) {
    super(id);
  }

  static create(params: {
    id?: string;
    userId: string;
    lessonId: string;
    completed?: boolean;
    completedAt?: Date | null;
    quizScore?: number | null;
  }): Progress {
    return new Progress(
      params.id ?? `${params.userId}:${params.lessonId}`,
      params.userId,
      params.lessonId,
      params.completed ?? false,
      params.completedAt ?? null,
      params.quizScore ?? null,
      new Date(),
    );
  }

  complete(quizScore?: number): Progress {
    return new Progress(
      this.id,
      this.userId,
      this.lessonId,
      true,
      new Date(),
      quizScore ?? this.quizScore,
      this.createdAt,
    );
  }

  get isCompleted(): boolean {
    return this.completed;
  }
}
