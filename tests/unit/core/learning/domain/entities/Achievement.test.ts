import { describe, it, expect } from "vitest";
import { Achievement } from "@/core/learning/domain";

describe("Achievement", () => {
  const achievement = Achievement.create({
    id: "exoplanet-explorer",
    title: { es: "Explorador", en: "Explorer" },
    description: { es: "Primera lección", en: "First lesson" },
    icon: "🌍",
    requiredLessonIds: ["lesson-1", "lesson-2"],
  });

  it("should create an achievement", () => {
    expect(achievement.id).toBe("exoplanet-explorer");
    expect(achievement.icon).toBe("🌍");
  });

  it("should be locked when no lessons completed", () => {
    expect(achievement.isUnlocked(new Set())).toBe(false);
  });

  it("should be locked when only some lessons completed", () => {
    expect(achievement.isUnlocked(new Set(["lesson-1"]))).toBe(false);
  });

  it("should be unlocked when all required lessons completed", () => {
    expect(achievement.isUnlocked(new Set(["lesson-1", "lesson-2"]))).toBe(true);
  });

  it("should handle achievement with no required lessons", () => {
    const empty = Achievement.create({
      id: "empty",
      title: { es: "Vacío", en: "Empty" },
      description: { es: "Nada requerido", en: "Nothing required" },
      icon: "❓",
      requiredLessonIds: [],
    });

    expect(empty.isUnlocked(new Set())).toBe(false);
  });
});
