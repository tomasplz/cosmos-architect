export const LEVELS = ["basic", "intermediate", "advanced"] as const;
export type Level = (typeof LEVELS)[number];

export function isLevel(value: string): value is Level {
  return LEVELS.includes(value as Level);
}

export function levelOrder(level: Level): number {
  return LEVELS.indexOf(level);
}
