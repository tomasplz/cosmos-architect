import type { AstroData } from "@/core/learning/domain";

export interface AstroDataRepositoryPort {
  getByName(name: string): Promise<AstroData | null>;
  getAll(): Promise<AstroData[]>;
}
