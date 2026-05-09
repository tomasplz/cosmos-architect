import {
  type CelestialKind,
  REWARDS_CATALOG,
  RARITY_CONFIG,
} from "@/../config/rewards-catalog";

export type { CelestialKind };

export interface CelestialUnlock {
  kind: CelestialKind;
  achievementIds: string[];
  label_es: string;
  label_en: string;
  hint_es: string;
  hint_en: string;
  spawnWeight: number;
  maxOnScreen: number;
  rarity: number;
  densityImmune: boolean;
  spawnMinSec: number;
  spawnMaxSec: number;
  defaultSec: number;
}

function buildUnlock(entry: typeof REWARDS_CATALOG[number]): CelestialUnlock {
  const rarityConfig = RARITY_CONFIG[entry.rarity];
  return {
    kind: entry.kind as CelestialKind,
    achievementIds: entry.achievementIds,
    label_es: entry.name_es,
    label_en: entry.name_en,
    hint_es: entry.hint_es,
    hint_en: entry.hint_en,
    spawnWeight: entry.spawnWeight,
    maxOnScreen: entry.maxOnScreen,
    rarity: entry.rarity,
    densityImmune: rarityConfig.densityImmune,
    spawnMinSec: rarityConfig.spawnMinSec,
    spawnMaxSec: rarityConfig.spawnMaxSec,
    defaultSec: rarityConfig.defaultSec,
  };
}

const CATALOG_UNLOCKS: CelestialUnlock[] = REWARDS_CATALOG
  .filter((e) => e.status === "implemented")
  .map(buildUnlock);

export const CELESTIAL_UNLOCKS: CelestialUnlock[] = CATALOG_UNLOCKS;

export function loadCelestialSettings(): Set<CelestialKind> {
  if (typeof window === "undefined") return new Set(["star"]);
  try {
    const raw = window.localStorage.getItem("cosmos-architect:celestial");
    if (!raw) return new Set(["star"]);
    const parsed = JSON.parse(raw);
    return new Set(parsed);
  } catch {
    return new Set(["star"]);
  }
}

export function saveCelestialSettings(enabled: Set<CelestialKind>): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem("cosmos-architect:celestial", JSON.stringify([...enabled]));
}

export function getUnlockablesForAchievement(achievementId: string): CelestialUnlock[] {
  return CELESTIAL_UNLOCKS.filter((u) => u.achievementIds.includes(achievementId));
}

export function isCelestialUnlocked(unlock: CelestialUnlock, unlockedAchievementIds: Set<string>): boolean {
  if (unlock.achievementIds.length === 0) return true;
  return unlock.achievementIds.every((id) => unlockedAchievementIds.has(id));
}

export function calculateSpawnInterval(unlock: CelestialUnlock, enabledCount: number, priority: number): number {
  const base = unlock.densityImmune
    ? unlock.defaultSec
    : unlock.defaultSec * Math.max(1, enabledCount * 0.4);

  const priorityFactor = 1.5 - priority * 0.25;
  return Math.max(unlock.spawnMinSec, Math.min(unlock.spawnMaxSec, base * priorityFactor));
}
