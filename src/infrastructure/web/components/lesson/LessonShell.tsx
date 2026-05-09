"use client";

import type { Lesson } from "@/core";
import type { Language } from "@/core/shared/domain/Language";
import { ConceptCard } from "./ConceptCard";
import { QuizBlock } from "./QuizBlock";
import { ProgressTracker } from "./ProgressTracker";
import { ArrowLeft, Clock, Tag, Star } from "lucide-react";
import Link from "next/link";

interface LessonShellProps {
  lesson: Lesson;
  locale: Language;
}

export function LessonShell({ lesson, locale }: LessonShellProps) {
  const levelLabels: Record<string, Record<Language, string>> = {
    basic: { es: "Básico", en: "Basic" },
    intermediate: { es: "Intermedio", en: "Intermediate" },
    advanced: { es: "Avanzado", en: "Advanced" },
  };

  return (
    <div className="cosmic-gradient min-h-[calc(100vh-3.5rem)] sm:min-h-[calc(100vh-4rem)]">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            href={`/${locale}/galaxy`}
            className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            {locale === "es" ? "Volver a la Galaxia" : "Back to Galaxy"}
          </Link>

          <div className="mb-2 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-primary/20 px-2.5 py-0.5 text-xs text-primary-glow">
              {levelLabels[lesson.level]?.[locale] ?? lesson.level}
            </span>
            <span className="flex items-center gap-1 text-xs text-muted">
              <Clock className="h-3.5 w-3.5" />
              {lesson.durationMinutes}{" "}
              {locale === "es" ? "minutos" : "minutes"}
            </span>
          </div>

          <h1 className="mb-2 text-2xl font-bold sm:text-3xl lg:text-4xl">
            {lesson.getTitle(locale)}
          </h1>

          <p className="mb-4 text-sm text-muted sm:text-base">
            {lesson.astroData.description(locale)}
          </p>

          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1 text-xs text-muted">
              <Star className="h-3.5 w-3.5 text-accent" />
              {lesson.astroData.celestialName}
            </span>
            {lesson.tags.map((tag) => (
              <span
                key={tag}
                className="flex items-center gap-1 rounded-full border border-border px-2.5 py-0.5 text-xs text-muted"
              >
                <Tag className="h-3 w-3" />
                {tag}
              </span>
            ))}
          </div>

          <ProgressTracker lessonId={lesson.id} />
        </div>

        {/* Content */}
        <div className="prose-cosmos cosmic-card mb-10 p-5 sm:p-8">
          <div
            className="mdx-content"
            dangerouslySetInnerHTML={{ __html: renderMDXBody(lesson.content, lesson.interactiveElements, locale) }}
          />
        </div>

        {/* Interactive Elements */}
        {lesson.interactiveElements.map((element, idx) => {
          switch (element.type) {
            case "quiz":
              return (
                <QuizBlock
                  key={idx}
                  title={locale === "es" ? element.title_es : element.title_en}
                />
              );
            default:
              return (
                <ConceptCard
                  key={idx}
                  title={locale === "es" ? element.title_es : element.title_en}
                  variant={element.type}
                />
              );
          }
        })}

        {/* Back to Galaxy */}
        <div className="mt-12 text-center">
          <Link
            href={`/${locale}/galaxy`}
            className="cosmic-card inline-flex items-center gap-2 px-6 py-3 text-sm transition-colors hover:border-primary sm:text-base"
          >
            <ArrowLeft className="h-4 w-4" />
            {locale === "es" ? "Volver a la Galaxia" : "Back to Galaxy"}
          </Link>
        </div>
      </div>
    </div>
  );
}

function renderMDXBody(
  content: string,
  _elements: Lesson["interactiveElements"],
  _locale: Language,
): string {
  let html = content
    .replace(/^---[\s\S]*?---/, "")
    .replace(/^# (.*$)/gim, '<h1 class="mb-4 text-xl font-bold sm:text-2xl">$1</h1>')
    .replace(/^## (.*$)/gim, '<h2 class="mt-6 mb-3 text-lg font-semibold text-primary-glow sm:text-xl">$1</h2>')
    .replace(/^### (.*$)/gim, '<h3 class="mt-4 mb-2 text-base font-medium sm:text-lg">$1</h3>')
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/^- (.*$)/gim, '<li class="ml-4 list-disc">$1</li>')
    .replace(/^(\d+)\. (.*$)/gim, '<li class="ml-4 list-decimal">$1</li>')
    .replace(/\n\n/g, "</p><p class='mb-3'>")
    .replace(/\n/g, "<br/>");

  html = html.replace(
    /```(\w+)?\n([\s\S]*?)```/g,
    (_: string, lang?: string, code?: string) => {
      const cleanCode = code
        ? code
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
        : "";
      return `<pre class="code-block p-4 mb-4 overflow-x-auto text-xs sm:text-sm"><code${
        lang ? ` class="language-${lang}"` : ""
      }>${cleanCode}</code></pre>`;
    },
  );

  html = `<p class='mb-3'>${html}</p>`;

  return html;
}
