import { describe, it, expect } from "vitest";
import { Lesson } from "@/core/learning/domain";
import type { LessonFrontmatter } from "@/core/learning/domain";

const mockFrontmatter: LessonFrontmatter = {
  id: "hexagonal-intro",
  title_en: "Introduction to Hexagonal Architecture",
  title_es: "Introducción a la Arquitectura Hexagonal",
  level: "basic",
  module: "hexagonal-fundamentals",
  order: 1,
  duration_minutes: 30,
  celestial_body: {
    name: "Kepler-186f",
    type: "exoplanet",
    description_es: "Primer exoplaneta en zona habitable.",
    description_en: "First exoplanet in habitable zone.",
    real_facts: ["Descubierto en 2014", "Orbita enana roja"],
  },
  prerequisites: [],
  tags: ["hexagonal"],
  interactive_elements: [],
  achievement: "exoplanet-explorer",
};

describe("Lesson", () => {
  it("should create a lesson from frontmatter", () => {
    const lesson = Lesson.create(mockFrontmatter, "# My Lesson\n\nSome content");

    expect(lesson.id).toBe("hexagonal-intro");
    expect(lesson.level).toBe("basic");
    expect(lesson.moduleId).toBe("hexagonal-fundamentals");
    expect(lesson.order).toBe(1);
    expect(lesson.durationMinutes).toBe(30);
  });

  it("should return title in the correct language", () => {
    const lesson = Lesson.create(mockFrontmatter, "content");

    expect(lesson.getTitle("es")).toBe("Introducción a la Arquitectura Hexagonal");
    expect(lesson.getTitle("en")).toBe("Introduction to Hexagonal Architecture");
  });

  it("should be unlocked when there are no prerequisites", () => {
    const lesson = Lesson.create(mockFrontmatter, "content");

    expect(lesson.hasPrerequisitesCompleted(new Set())).toBe(true);
  });

  it("should be locked when prerequisites are not completed", () => {
    const withPrereqs: LessonFrontmatter = {
      ...mockFrontmatter,
      prerequisites: ["solid-principles", "ports-adapters"],
    };
    const lesson = Lesson.create(withPrereqs, "content");

    expect(lesson.hasPrerequisitesCompleted(new Set())).toBe(false);
  });

  it("should be unlocked when all prerequisites are completed", () => {
    const withPrereqs: LessonFrontmatter = {
      ...mockFrontmatter,
      prerequisites: ["solid-principles", "ports-adapters"],
    };
    const lesson = Lesson.create(withPrereqs, "content");

    expect(
      lesson.hasPrerequisitesCompleted(new Set(["solid-principles", "ports-adapters"])),
    ).toBe(true);
  });

  it("should have valid celestial body data", () => {
    const lesson = Lesson.create(mockFrontmatter, "content");

    expect(lesson.astroData.celestialName).toBe("Kepler-186f");
    expect(lesson.astroData.realFacts).toHaveLength(2);
    expect(lesson.astroData.description("es")).toBe("Primer exoplaneta en zona habitable.");
    expect(lesson.astroData.description("en")).toBe("First exoplanet in habitable zone.");
  });

  it("should throw for invalid level", () => {
    const invalid: LessonFrontmatter = { ...mockFrontmatter, level: "expert" as string };

    expect(() => Lesson.create(invalid, "content")).toThrow("Invalid level");
  });
});
