export type PrivilegeLevel = 0 | 1 | 2 | 3;

export interface PrivilegeState {
  level: PrivilegeLevel;
  completedQuizzes: string[];
}

const STORAGE_KEY = "cosmos-architect:privileges";

export function loadPrivileges(): PrivilegeState {
  if (typeof window === "undefined") return { level: 0, completedQuizzes: [] };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { level: 0, completedQuizzes: [] };
    return JSON.parse(raw);
  } catch {
    return { level: 0, completedQuizzes: [] };
  }
}

export function savePrivileges(state: PrivilegeState): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function completeOptionalQuiz(quizId: string): PrivilegeState {
  const state = loadPrivileges();
  if (state.completedQuizzes.includes(quizId)) return state;
  state.completedQuizzes.push(quizId);
  state.level = calculateLevel(state.completedQuizzes.length);
  savePrivileges(state);
  return state;
}

function calculateLevel(completedCount: number): PrivilegeLevel {
  if (completedCount >= 5) return 3;
  if (completedCount >= 2) return 2;
  if (completedCount >= 1) return 1;
  return 0;
}

export const PRIVILEGE_DESCRIPTIONS: Record<PrivilegeLevel, { title_es: string; title_en: string; unlocks_es: string; unlocks_en: string }> = {
  0: {
    title_es: "Espectador",
    title_en: "Spectator",
    unlocks_es: "Ver objetos y activar/desactivar su aparición.",
    unlocks_en: "View objects and toggle their appearance.",
  },
  1: {
    title_es: "Curador",
    title_en: "Curator",
    unlocks_es: "Ajustar la prioridad (⭐) de cada objeto celestial para controlar su frecuencia.",
    unlocks_en: "Adjust the priority (⭐) of each celestial object to control its frequency.",
  },
  2: {
    title_es: "Director",
    title_en: "Director",
    unlocks_es: "Configurar el número máximo de entidades por objeto y crear secuencias personalizadas.",
    unlocks_en: "Configure maximum entities per object and create custom sequences.",
  },
  3: {
    title_es: "Arquitecto Cósmico",
    title_en: "Cosmic Architect",
    unlocks_es: "Control total: frecuencia, entidades, escenas combinadas. Modo Santuario Avanzado.",
    unlocks_en: "Full control: frequency, entities, combined scenes. Advanced Sanctuary Mode.",
  },
};
