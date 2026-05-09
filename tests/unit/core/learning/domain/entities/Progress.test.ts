import { describe, it, expect } from "vitest";
import { Progress } from "@/core/learning/domain";

describe("Progress", () => {
  it("should create a new progress record", () => {
    const progress = Progress.create({
      userId: "user-1",
      lessonId: "lesson-1",
    });

    expect(progress.userId).toBe("user-1");
    expect(progress.lessonId).toBe("lesson-1");
    expect(progress.isCompleted).toBe(false);
  });

  it("should complete a progress record", () => {
    const progress = Progress.create({
      userId: "user-1",
      lessonId: "lesson-1",
    });

    const completed = progress.complete(85);

    expect(completed.isCompleted).toBe(true);
    expect(completed.quizScore).toBe(85);
    expect(completed.completedAt).toBeInstanceOf(Date);
  });

  it("should not mutate the original progress record", () => {
    const progress = Progress.create({
      userId: "user-1",
      lessonId: "lesson-1",
    });

    progress.complete(90);

    expect(progress.isCompleted).toBe(false);
    expect(progress.quizScore).toBeNull();
  });

  it("should generate id from userId and lessonId", () => {
    const progress = Progress.create({
      userId: "user-1",
      lessonId: "lesson-1",
    });

    expect(progress.id).toBe("user-1:lesson-1");
  });

  it("should allow custom id", () => {
    const progress = Progress.create({
      id: "custom-id",
      userId: "user-1",
      lessonId: "lesson-1",
    });

    expect(progress.id).toBe("custom-id");
  });
});
