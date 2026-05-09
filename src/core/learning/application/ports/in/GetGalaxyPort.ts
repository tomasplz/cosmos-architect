import type { Module } from "@/core/learning/domain";
import type { Language } from "@/core/shared/domain/Language";

export interface GalaxyModuleView {
  module: Module;
  totalLessons: number;
  completedLessons: number;
  progress: number;
}

export interface GetGalaxyQuery {
  language: Language;
  userId?: string;
}

export interface GetGalaxyResult {
  modules: GalaxyModuleView[];
}

export interface GetGalaxyPort {
  execute(query: GetGalaxyQuery): Promise<GetGalaxyResult>;
}
