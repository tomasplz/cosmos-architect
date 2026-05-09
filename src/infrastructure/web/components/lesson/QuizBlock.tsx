"use client";

import { useState } from "react";
import { CheckCircle, XCircle, HelpCircle } from "lucide-react";

interface QuizBlockProps {
  title: string;
}

const QUIZ_QUESTIONS = [
  {
    id: "q1",
    question: "What is the main benefit of hexagonal architecture?",
    options: [
      "Faster compilation",
      "Separation of concerns through ports and adapters",
      "Better CSS styling",
      "Automatic code generation",
    ],
    correctIndex: 1,
  },
  {
    id: "q2",
    question: "In hexagonal architecture, what is a 'port'?",
    options: [
      "A network endpoint",
      "A physical USB port",
      "An interface defining a contract",
      "A deployment target",
    ],
    correctIndex: 2,
  },
  {
    id: "q3",
    question: "What is an 'adapter' in hexagonal architecture?",
    options: [
      "A design pattern for UI",
      "A concrete implementation of a port",
      "A database driver",
      "A CSS framework",
    ],
    correctIndex: 1,
  },
];

export function QuizBlock({ title }: QuizBlockProps) {
  const [selected, setSelected] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});

  const handleSelect = (questionId: string, index: number) => {
    if (submitted[questionId]) return;
    setSelected((prev) => ({ ...prev, [questionId]: index }));
  };

  const handleSubmit = (questionId: string) => {
    setSubmitted((prev) => ({ ...prev, [questionId]: true }));
  };

  return (
    <div className="cosmic-card mb-6 p-5 sm:p-6">
      <div className="mb-4 flex items-center gap-2">
        <HelpCircle className="h-5 w-5 text-accent" />
        <h3 className="text-sm font-semibold sm:text-base">{title}</h3>
      </div>

      <div className="space-y-6">
        {QUIZ_QUESTIONS.map((q) => (
          <div key={q.id}>
            <p className="mb-3 text-sm sm:text-base">{q.question}</p>
            <div className="space-y-2">
              {q.options.map((option, idx) => {
                const isSelected = selected[q.id] === idx;
                const isSubmitted = submitted[q.id];
                const isCorrect = idx === q.correctIndex;
                const showCorrect = isSubmitted && isCorrect;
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
                        <span className="flex h-4 w-4 shrink-0 rounded-full border border-border" />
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
                    <span>{option}</span>
                  </button>
                );
              })}
            </div>

            {!submitted[q.id] && selected[q.id] !== undefined && (
              <button
                onClick={() => handleSubmit(q.id)}
                className="mt-3 rounded-md bg-primary px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-primary-glow sm:text-sm"
              >
                Submit
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
