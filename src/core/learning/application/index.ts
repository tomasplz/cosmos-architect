export type { GetLessonPort, GetLessonQuery, GetLessonResult } from "./ports/in/GetLessonPort";
export type { CompleteLessonPort, CompleteLessonCommand, CompleteLessonResult } from "./ports/in/CompleteLessonPort";
export type { GetGalaxyPort, GetGalaxyQuery, GetGalaxyResult, GalaxyModuleView } from "./ports/in/GetGalaxyPort";
export type { UnlockAchievementPort, UnlockAchievementQuery, UnlockAchievementResult } from "./ports/in/UnlockAchievementPort";

export type { LessonRepositoryPort } from "./ports/out/LessonRepositoryPort";
export type { ProgressRepositoryPort } from "./ports/out/ProgressRepositoryPort";
export type { AchievementRepositoryPort } from "./ports/out/AchievementRepositoryPort";
export type { AstroDataRepositoryPort } from "./ports/out/AstroDataRepositoryPort";

export { GetLessonService } from "./services/GetLessonService";
export { CompleteLessonService } from "./services/CompleteLessonService";
export { GetGalaxyService } from "./services/GetGalaxyService";
export { UnlockAchievementService } from "./services/UnlockAchievementService";
