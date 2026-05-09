import { describe, it, expect } from "vitest";
import { GetLessonService } from "@/core/learning/application";
import { InMemoryLessonRepository, InMemoryProgressRepository } from "@/core/learning/infrastructure";
import { Lesson } from "@/core/learning/domain";
import type { LessonFrontmatter } from "@/core/learning/domain";
import { LessonNotFoundError } from "@/core/learning/domain";
import { Progress } from "@/core/learning/domain";

const frontmatter: LessonFrontmatter = {
  id: "hexagonal-intro",
  title_en: "Hexagonal Intro",
  title_es: "Intro Hexagonal",
  level: "basic",
  module: "hexagonal-fundamentals",
  order: 1,
  duration_minutes: 30,
  celestial_body: {
    name: "Kepler-186f",
    type: "exoplanet",
    description_es: "Un exoplaneta",
    description_en: "An exoplanet",
    real_facts: ["Interesting fact"],
  },
  prerequisites: ["solid-principles"],
  tags: ["hexagonal"],
  interactive_elements: [],
  achievement: "explorer",
};

describe("GetLessonService", () => {
  it("should return a lesson by id", async () => {
    const lessonRepo = new InMemoryLessonRepository();
    const progressRepo = new InMemoryProgressRepository();
    const lesson = Lesson.create(frontmatter, "content");
    lessonRepo.add(lesson);

    const service = new GetLessonService(lessonRepo, progressRepo);
    const result = await service.execute({ lessonId: "hexagonal-intro", language: "es" });

    expect(result.lesson.id).toBe("hexagonal-intro");
  });

  it("should throw when lesson not found", async () => {
    const lessonRepo = new InMemoryLessonRepository();
    const progressRepo = new InMemoryProgressRepository();
    const service = new GetLessonService(lessonRepo, progressRepo);

    await expect(
      service.execute({ lessonId: "nonexistent", language: "es" }),
    ).rejects.toThrow(LessonNotFoundError);
  });

  it("should mark lesson as locked when prerequisites not met", async () => {
    const lessonRepo = new InMemoryLessonRepository();
    const progressRepo = new InMemoryProgressRepository();
    const lesson = Lesson.create(frontmatter, "content");
    lessonRepo.add(lesson);

    const service = new GetLessonService(lessonRepo, progressRepo);
    const result = await service.execute({ lessonId: "hexagonal-intro", language: "es" });

    expect(result.isUnlocked).toBe(false);
    expect(result.missingPrerequisites).toContain("solid-principles");
  });

  it("should mark lesson as unlocked when prerequisites are met", async () => {
    const lessonRepo = new InMemoryLessonRepository();
    const progressRepo = new InMemoryProgressRepository();
    const lesson = Lesson.create(frontmatter, "content");
    lessonRepo.add(lesson);

    await progressRepo.save(
      Progress.create({ userId: "anonymous", lessonId: "solid-principles", completed: true }),
    );

    const service = new GetLessonService(lessonRepo, progressRepo);
    const result = await service.execute({ lessonId: "hexagonal-intro", language: "es" });

    expect(result.isUnlocked).toBe(true);
    expect(result.missingPrerequisites).toHaveLength(0);
  });
});
