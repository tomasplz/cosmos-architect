import {
  InMemoryLessonRepository,
  InMemoryProgressRepository,
  LocalStorageProgressAdapter,
  StaticAstroDataAdapter,
  GetLessonService,
  CompleteLessonService,
  GetGalaxyService,
  UnlockAchievementService,
  Achievement,
  type AchievementRepositoryPort,
  type LessonRepositoryPort,
  type ProgressRepositoryPort,
  type Lesson,
  type Module,
} from "@/core";

class InMemoryAchievementRepository implements AchievementRepositoryPort {
  private achievementUnlocks: Map<string, Set<string>> = new Map();
  private achievements: Map<string, Achievement> = new Map();

  constructor() {
    this.seed();
  }

  private seed(): void {
    const list = [
      Achievement.create({
        id: "exoplanet-explorer",
        title: { es: "Explorador de Exoplanetas", en: "Exoplanet Explorer" },
        description: {
          es: "Completaste tu primera lección sobre arquitectura hexagonal.",
          en: "You completed your first lesson on hexagonal architecture.",
        },
        icon: "🌍",
        requiredLessonIds: ["hexagonal-intro"],
      }),
      Achievement.create({
        id: "solid-master",
        title: { es: "Maestro SOLID", en: "SOLID Master" },
        description: {
          es: "Dominaste los principios SOLID de diseño de software.",
          en: "You mastered the SOLID principles of software design.",
        },
        icon: "💎",
        requiredLessonIds: ["solid-principles"],
      }),
      Achievement.create({
        id: "port-engineer",
        title: { es: "Ingeniero de Puertos", en: "Port Engineer" },
        description: {
          es: "Aprendiste a diseñar puertos y adaptadores correctamente.",
          en: "You learned to design ports and adapters correctly.",
        },
        icon: "🔌",
        requiredLessonIds: ["ports-adapters"],
      }),
      Achievement.create({
        id: "hexagonal-foundations",
        title: { es: "Fundamentos Hexagonales", en: "Hexagonal Foundations" },
        description: {
          es: "Completaste todas las lecciones del módulo de fundamentos hexagonales.",
          en: "You completed all lessons in the hexagonal fundamentals module.",
        },
        icon: "⭐",
        requiredLessonIds: ["hexagonal-intro", "solid-principles", "ports-adapters"],
      }),
    ];

    for (const a of list) {
      this.achievements.set(a.id, a);
    }
  }

  async getById(id: string): Promise<Achievement | null> {
    return this.achievements.get(id) ?? null;
  }

  async getAll(): Promise<Achievement[]> {
    return Array.from(this.achievements.values());
  }

  async getByUser(userId: string): Promise<Achievement[]> {
    const unlockedIds = this.achievementUnlocks.get(userId) ?? new Set();
    return Array.from(this.achievements.values()).filter((a) => unlockedIds.has(a.id));
  }

  async unlock(userId: string, achievementId: string): Promise<void> {
    if (!this.achievementUnlocks.has(userId)) {
      this.achievementUnlocks.set(userId, new Set());
    }
    this.achievementUnlocks.get(userId)!.add(achievementId);
  }

  async getUnlockedIds(userId: string): Promise<Set<string>> {
    return this.achievementUnlocks.get(userId) ?? new Set();
  }
}

let _lessonRepo: InMemoryLessonRepository | null = null;
let _progressRepo: ProgressRepositoryPort | null = null;
let _achievementRepo: InMemoryAchievementRepository | null = null;
let _astroDataRepo: StaticAstroDataAdapter | null = null;

function getLessonRepo(): InMemoryLessonRepository {
  if (!_lessonRepo) _lessonRepo = new InMemoryLessonRepository();
  return _lessonRepo;
}

function getProgressRepo(): ProgressRepositoryPort {
  if (!_progressRepo) {
    _progressRepo = typeof window !== "undefined"
      ? new LocalStorageProgressAdapter()
      : new InMemoryProgressRepository();
  }
  return _progressRepo;
}

function getAchievementRepo(): InMemoryAchievementRepository {
  if (!_achievementRepo) _achievementRepo = new InMemoryAchievementRepository();
  return _achievementRepo;
}

function getAstroDataRepo(): StaticAstroDataAdapter {
  if (!_astroDataRepo) _astroDataRepo = new StaticAstroDataAdapter();
  return _astroDataRepo;
}

export const lessonRepo: LessonRepositoryPort = {
  getById: (id) => getLessonRepo().getById(id),
  getAll: () => getLessonRepo().getAll(),
  getByModule: (id) => getLessonRepo().getByModule(id),
  getByLevel: (level) => getLessonRepo().getByLevel(level),
};

export const progressRepo: ProgressRepositoryPort = {
  getByUser: (userId) => getProgressRepo().getByUser(userId),
  getByUserAndLesson: (userId, lessonId) => getProgressRepo().getByUserAndLesson(userId, lessonId),
  save: (progress) => getProgressRepo().save(progress),
  getCompletedLessonIds: (userId) => getProgressRepo().getCompletedLessonIds(userId),
};

export const achievementRepo: AchievementRepositoryPort = {
  getById: (id) => getAchievementRepo().getById(id),
  getAll: () => getAchievementRepo().getAll(),
  getByUser: (userId) => getAchievementRepo().getByUser(userId),
  unlock: (userId, achievementId) => getAchievementRepo().unlock(userId, achievementId),
  getUnlockedIds: (userId) => getAchievementRepo().getUnlockedIds(userId),
};

export const astroDataRepo = getAstroDataRepo();

export function getGetLessonService(): GetLessonService {
  return new GetLessonService(lessonRepo, progressRepo);
}

export function getCompleteLessonService(): CompleteLessonService {
  return new CompleteLessonService(progressRepo, achievementRepo);
}

export function getGetGalaxyService(modules: Module[]): GetGalaxyService {
  return new GetGalaxyService(lessonRepo, progressRepo, modules);
}

export function getUnlockAchievementService(): UnlockAchievementService {
  return new UnlockAchievementService(achievementRepo, progressRepo);
}

export function seedLessons(lessons: Lesson[]): void {
  for (const lesson of lessons) {
    getLessonRepo().add(lesson);
  }
}
