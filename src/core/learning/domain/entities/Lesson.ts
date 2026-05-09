import { BaseEntity } from "@/core/shared/domain/BaseEntity";
import { Level, isLevel } from "../value-objects/Level";
import { CelestialType } from "../value-objects/CelestialType";
import { AstroData } from "../value-objects/AstroData";
import type { InteractiveElement, QuizQuestion } from "../value-objects/Exercise";
import type { Language } from "@/core/shared/domain/Language";

export interface LessonFrontmatter {
  id: string;
  title_en: string;
  title_es: string;
  level: string;
  module: string;
  order: number;
  duration_minutes: number;
  celestial_body: {
    name: string;
    type: string;
    description_es: string;
    description_en: string;
    real_facts: string[];
  };
  prerequisites: string[];
  tags: string[];
  interactive_elements: InteractiveElement[];
  quiz_questions?: QuizQuestion[];
  achievement: string;
}

export class Lesson extends BaseEntity {
  public readonly level: Level;
  public readonly celestialType: CelestialType;
  public readonly astroData: AstroData;

  private constructor(
    id: string,
    public readonly title: Record<Language, string>,
    level: string,
    public readonly moduleId: string,
    public readonly order: number,
    public readonly durationMinutes: number,
    celestialBody: LessonFrontmatter["celestial_body"],
    public readonly prerequisites: string[],
    public readonly tags: string[],
    public readonly interactiveElements: InteractiveElement[],
    public readonly quizQuestions: QuizQuestion[],
    public readonly achievementId: string,
    public readonly content: string,
  ) {
    super(id);

    if (!isLevel(level)) {
      throw new Error(`Invalid level: ${level}`);
    }
    this.level = level;

    if (!CelestialType.isValid(celestialBody.type)) {
      throw new Error(`Invalid celestial type: ${celestialBody.type}`);
    }
    this.celestialType = CelestialType.fromString(celestialBody.type);

    this.astroData = new AstroData(
      celestialBody.name,
      celestialBody.description_es,
      celestialBody.description_en,
      celestialBody.real_facts,
    );
  }

  static create(frontmatter: LessonFrontmatter, content: string): Lesson {
    return new Lesson(
      frontmatter.id,
      { es: frontmatter.title_es, en: frontmatter.title_en },
      frontmatter.level,
      frontmatter.module,
      frontmatter.order,
      frontmatter.duration_minutes,
      frontmatter.celestial_body,
      frontmatter.prerequisites,
      frontmatter.tags,
      frontmatter.interactive_elements,
      frontmatter.quiz_questions ?? [],
      frontmatter.achievement,
      content,
    );
  }

  getTitle(lang: Language): string {
    return this.title[lang];
  }

  hasPrerequisitesCompleted(completedLessonIds: Set<string>): boolean {
    if (this.prerequisites.length === 0) return true;
    return this.prerequisites.every((id) => completedLessonIds.has(id));
  }
}
