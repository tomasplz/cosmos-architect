"use client";

import { useCallback } from "react";
import { QuizBlock } from "@/infrastructure/web/components/lesson/QuizBlock";
import { Link } from "@/i18n/navigation";
import { ArrowLeft } from "lucide-react";
import { completeOptionalQuiz } from "@/infrastructure/web/lib/privileges";
import type { QuizQuestion } from "@/core";

export function OptionalQuizClient({
  quizQuestions,
  quizId,
  title,
  locale,
}: {
  quizQuestions: QuizQuestion[];
  quizId: string;
  title: string;
  locale: "es" | "en";
}) {
  const t = locale === "es";

  const handleComplete = useCallback(() => {
    completeOptionalQuiz(quizId);
  }, [quizId]);

  return (
    <div className="min-h-[calc(100vh-3.5rem)] sm:min-h-[calc(100vh-4rem)]">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Link
          href="/achievements"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          {t ? "Volver a Logros" : "Back to Achievements"}
        </Link>

        <div className="mb-8">
          <h1 className="mb-2 text-2xl font-bold sm:text-3xl">{title}</h1>
          <p className="text-sm text-muted">
            {t
              ? "Quiz opcional. Completalo con 70%+ para desbloquear privilegios de personalización."
              : "Optional quiz. Complete with 70%+ to unlock customization privileges."}
          </p>
        </div>

        <QuizBlock
          title={t ? "Preguntas" : "Questions"}
          questions={quizQuestions}
          locale={locale}
          onComplete={handleComplete}
        />
      </div>
    </div>
  );
}
