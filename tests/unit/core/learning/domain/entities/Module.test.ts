import { describe, it, expect } from "vitest";
import { Module } from "@/core/learning/domain";

describe("Module", () => {
  const testModule = Module.create({
    id: "hexagonal-fundamentals",
    title: { es: "Fundamentos", en: "Fundamentals" },
    description: { es: "Conceptos básicos", en: "Basic concepts" },
    level: "basic",
    order: 1,
    lessonIds: ["lesson-1", "lesson-2", "lesson-3"],
  });

  it("should create a module", () => {
    expect(testModule.id).toBe("hexagonal-fundamentals");
    expect(testModule.lessonIds).toHaveLength(3);
  });

  it("should calculate 0% progress when no lessons completed", () => {
    expect(testModule.completionProgress(new Set())).toBe(0);
  });

  it("should calculate 33% progress when 1 of 3 lessons completed", () => {
    expect(testModule.completionProgress(new Set(["lesson-1"]))).toBeCloseTo(1 / 3);
  });

  it("should calculate 100% progress when all lessons completed", () => {
    expect(
      testModule.completionProgress(new Set(["lesson-1", "lesson-2", "lesson-3"])),
    ).toBe(1);
  });

  it("should return 100% for empty module", () => {
    const empty = Module.create({
      id: "empty",
      title: { es: "Vacío", en: "Empty" },
      description: { es: "", en: "" },
      level: "basic",
      order: 1,
      lessonIds: [],
    });

    expect(empty.completionProgress(new Set())).toBe(1);
  });
});
