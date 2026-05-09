export type Language = "es" | "en";

export const SUPPORTED_LANGUAGES: Language[] = ["es", "en"];

export function isValidLanguage(value: string): value is Language {
  return SUPPORTED_LANGUAGES.includes(value as Language);
}

export function getFallbackLanguage(): Language {
  return "es";
}
