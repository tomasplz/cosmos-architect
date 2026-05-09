export interface InteractiveElement {
  type: "code_sandbox" | "quiz" | "exercise" | "diagram";
  title_es: string;
  title_en: string;
  language?: string;
  template_file?: string;
  solution_file?: string;
  questions?: number;
  hints?: string[];
  diagram?: string;
  description_es?: string;
  description_en?: string;
}

export interface QuizQuestion {
  id: string;
  question_es: string;
  question_en: string;
  options: { es: string; en: string }[];
  correctIndex: number;
  explanation_es: string;
  explanation_en: string;
}
