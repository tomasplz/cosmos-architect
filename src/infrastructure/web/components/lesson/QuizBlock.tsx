"use client";

import { useState } from "react";
import type { QuizQuestion } from "@/core";
import { CheckCircle, XCircle, HelpCircle } from "lucide-react";

interface QuizBlockProps {
  title: string;
  questions: QuizQuestion[];
  locale: "es" | "en";
  onComplete?: () => void;
}

export function QuizBlock({ title, questions, locale, onComplete }: QuizBlockProps) {
  const [selected, setSelected] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});
  const [allSubmitted, setAllSubmitted] = useState(false);
  const [score, setScore] = useState<number | null>(null);

  const handleSelect = (questionId: string, index: number) => {
    if (submitted[questionId]) return;
    setSelected((prev) => ({ ...prev, [questionId]: index }));
  };

  const handleSubmitOne = (questionId: string) => {
    setSubmitted((prev) => ({ ...prev, [questionId]: true }));
  };

  const handleSubmitAll = () => {
    const all = questions.reduce(
      (acc, q) => { acc[q.id] = true; return acc; },
      {} as Record<string, boolean>,
    );
    setSubmitted(all);
    setAllSubmitted(true);

    const correct = questions.filter(
      (q) => selected[q.id] === q.correctIndex,
    ).length;
    setScore(correct);

    if (correct >= questions.length * 0.7 && onComplete) {
      onComplete();
    }
  };

  if (questions.length === 0) {
    return (
      <div className="cosmic-card mb-6 p-5 text-center text-muted sm:p-6">
        No quiz questions available yet.
      </div>
    );
  }

  return (
    <div className="cosmic-card mb-6 p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-accent" />
          <h3 className="text-sm font-semibold sm:text-base">{title}</h3>
        </div>
        <span className="text-xs text-muted">
          {questions.length} {locale === "es" ? "preguntas" : "questions"}
        </span>
      </div>

      <div className="space-y-8">
        {questions.map((q) => {
          const answer = selected[q.id];
          const isSubmitted = submitted[q.id];
          const isCorrect = answer === q.correctIndex;
          const explanation =
            locale === "es" ? q.explanation_es : q.explanation_en;

          return (
            <div key={q.id}>
              <p className="mb-3 text-sm font-medium sm:text-base">
                {locale === "es" ? q.question_es : q.question_en}
              </p>
              <div className="space-y-2">
                {q.options.map((option, idx) => {
                  const isSelected = answer === idx;
                  const showCorrect = isSubmitted && idx === q.correctIndex;
                  const showWrong = isSubmitted && isSelected && !isCorrect;

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelect(q.id, idx)}
                      disabled={isSubmitted}
                      className={`flex w-full items-center gap-3 rounded-md border px-3 py-2 text-left text-xs transition-colors sm:px-4 sm:py-2.5 sm:text-sm ${
                        isSelected && !isSubmitted
                          ? "border-primary bg-primary/10"
                          : "border-border hover:border-muted"
                      } ${
                        showCorrect
                          ? "border-green-500 bg-green-500/10"
                          : ""
                      } ${
                        showWrong
                          ? "border-red-500 bg-red-500/10"
                          : ""
                      } ${isSubmitted ? "cursor-default" : "cursor-pointer"}`}
                    >
                      {isSubmitted ? (
                        showCorrect ? (
                          <CheckCircle className="h-4 w-4 shrink-0 text-green-500" />
                        ) : showWrong ? (
                          <XCircle className="h-4 w-4 shrink-0 text-red-500" />
                        ) : (
                          <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-border" />
                        )
                      ) : (
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                            isSelected
                              ? "border-primary bg-primary"
                              : "border-border"
                          }`}
                        >
                          {isSelected && (
                            <span className="h-2 w-2 rounded-full bg-white" />
                          )}
                        </span>
                      )}
                      <span>
                        {locale === "es" ? option.es : option.en}
                      </span>
                    </button>
                  );
                })}
              </div>

              {isSubmitted && (
                <p
                  className={`mt-2 text-xs sm:text-sm ${
                    isCorrect ? "text-green-500" : "text-red-500"
                  }`}
                >
                  {isCorrect
                    ? locale === "es" ? "✓ Correcto" : "✓ Correct"
                    : locale === "es" ? "✗ Incorrecto" : "✗ Incorrect"}
                  {explanation && (
                    <span className="ml-2 text-muted">{explanation}</span>
                  )}
                </p>
              )}

              {!isSubmitted && answer !== undefined && (
                <button
                  onClick={() => handleSubmitOne(q.id)}
                  className="mt-2 rounded-md bg-primary px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-primary-glow sm:text-sm"
                >
                  {locale === "es" ? "Responder" : "Submit"}
                </button>
              )}
            </div>
          );
        })}
      </div>

      {!allSubmitted && Object.keys(selected).length >= questions.length && (
        <button
          onClick={handleSubmitAll}
          className="mt-6 w-full rounded-md bg-secondary px-4 py-2.5 text-sm font-medium text-white transition-colors hover:opacity-90"
        >
          {locale === "es" ? "Enviar todas las respuestas" : "Submit All Answers"}
        </button>
      )}

      {allSubmitted && score !== null && (
        <div
          className={`mt-6 rounded-md border px-4 py-3 text-center text-sm font-semibold ${
            score === questions.length
              ? "border-green-500 bg-green-500/10 text-green-500"
              : score >= questions.length * 0.7
                ? "border-accent bg-accent/10 text-accent"
                : "border-red-500 bg-red-500/10 text-red-500"
          }`}
        >
          {score} / {questions.length}{" "}
          {locale === "es" ? "correctas" : "correct"}
          {score === questions.length &&
            ` — ${locale === "es" ? "¡Excelente!" : "Excellent!"}`}
        </div>
      )}
    </div>
  );
}
