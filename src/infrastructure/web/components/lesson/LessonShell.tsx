"use client";

import type { InteractiveElement, QuizQuestion } from "@/core";
import { ConceptCard } from "./ConceptCard";
import { QuizBlock } from "./QuizBlock";
import { ProgressTracker } from "./ProgressTracker";
import { ArrowLeft, Clock, Tag, Star } from "lucide-react";
import { Link } from "@/i18n/navigation";

export interface SerializedLesson {
  id: string;
  title: string;
  level: string;
  moduleId: string;
  durationMinutes: number;
  prerequisites: string[];
  tags: string[];
  interactiveElements: InteractiveElement[];
  quizQuestions: QuizQuestion[];
  achievementId: string;
  content: string;
  celestialName: string;
  celestialType: string;
  celestialDescription: string;
}

interface LessonShellProps {
  lesson: SerializedLesson;
  locale: "es" | "en";
}

export function LessonShell({ lesson, locale }: LessonShellProps) {
  const levelLabels: Record<string, Record<"es" | "en", string>> = {
    basic: { es: "Básico", en: "Basic" },
    intermediate: { es: "Intermedio", en: "Intermediate" },
    advanced: { es: "Avanzado", en: "Advanced" },
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] sm:min-h-[calc(100vh-4rem)]">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mb-8">
          <Link
            href="/galaxy"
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
            {lesson.title}
          </h1>

          <p className="mb-4 text-sm text-muted sm:text-base">
            {lesson.celestialDescription}
          </p>

          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1 text-xs text-muted">
              <Star className="h-3.5 w-3.5 text-accent" />
              {lesson.celestialName}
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

        <div className="prose-cosmos cosmic-card mb-10 p-5 sm:p-8">
          <div
            className="mdx-content"
            dangerouslySetInnerHTML={{
              __html: renderMDXBody(lesson.content),
            }}
          />
        </div>

        {lesson.interactiveElements.map((element, idx) => {
          switch (element.type) {
            case "quiz":
              return (
                <QuizBlock
                  key={idx}
                  title={locale === "es" ? element.title_es : element.title_en}
                  questions={lesson.quizQuestions}
                  locale={locale}
                />
              );
            default:
              return (
                <ConceptCard
                  key={idx}
                  title={locale === "es" ? element.title_es : element.title_en}
                  variant={element.type}
                  description={
                    locale === "es" ? element.description_es : element.description_en
                  }
                  hints={element.hints}
                />
              );
          }
        })}

        <div className="mt-12 text-center">
          <Link
            href="/galaxy"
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

function renderMDXBody(content: string): string {
  const withoutFrontmatter = content.replace(/^---[\s\S]*?---\n*/, "");
  const lines = withoutFrontmatter.split("\n");
  const output: string[] = [];

  let inCodeBlock = false;
  let codeLang = "";
  let codeLines: string[] = [];
  let inList: "ul" | "ol" | null = null;

  function flushList(): void {
    if (inList) {
      output.push(inList === "ul" ? "</ul>" : "</ol>");
      inList = null;
    }
  }

  function esc(html: string): string {
    return html
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function renderInline(text: string): string {
    return text
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.*?)\*/g, "<em>$1</em>");
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (inCodeBlock) {
      if (line.trim() === "```") {
        output.push(
          `<pre class="code-block p-4 mb-4 overflow-x-auto text-xs sm:text-sm"><code>${
            codeLang ? ` class="language-${codeLang}"` : ""
          }>${codeLines.map(esc).join("\n")}</code></pre>`,
        );
        inCodeBlock = false;
        codeLang = "";
        codeLines = [];
        continue;
      }
      codeLines.push(line);
      continue;
    }

    if (line.trim().startsWith("```")) {
      flushList();
      inCodeBlock = true;
      codeLang = line.trim().slice(3).trim();
      continue;
    }

    if (line.trim() === "") {
      flushList();
      if (output.length > 0 && output[output.length - 1] !== "") {
        output.push("");
      }
      continue;
    }

    const h1Match = line.match(/^# (.+)/);
    if (h1Match) {
      flushList();
      output.push(
        `<h1 class="mb-4 text-xl font-bold sm:text-2xl">${renderInline(h1Match[1])}</h1>`,
      );
      continue;
    }

    const h2Match = line.match(/^## (.+)/);
    if (h2Match) {
      flushList();
      output.push(
        `<h2 class="mt-6 mb-3 text-lg font-semibold text-primary-glow sm:text-xl">${renderInline(h2Match[1])}</h2>`,
      );
      continue;
    }

    const h3Match = line.match(/^### (.+)/);
    if (h3Match) {
      flushList();
      output.push(
        `<h3 class="mt-4 mb-2 text-base font-medium sm:text-lg">${renderInline(h3Match[1])}</h3>`,
      );
      continue;
    }

    const hrMatch = line.match(/^---+$/);
    if (hrMatch) {
      flushList();
      output.push('<hr class="my-6 border-border">');
      continue;
    }

    const blockquoteMatch = line.match(/^> ?(.*)/);
    if (blockquoteMatch) {
      flushList();
      output.push(
        `<blockquote class="border-l-4 border-primary pl-4 my-4 text-muted italic">${renderInline(blockquoteMatch[1])}</blockquote>`,
      );
      continue;
    }

    const ulMatch = line.match(/^- (.*)/);
    if (ulMatch) {
      if (inList !== "ul") {
        flushList();
        output.push('<ul class="mb-3 space-y-1">');
        inList = "ul";
      }
      output.push(`<li class="ml-5 list-disc">${renderInline(ulMatch[1])}</li>`);
      continue;
    }

    const olMatch = line.match(/^(\d+)\. (.*)/);
    if (olMatch) {
      if (inList !== "ol") {
        flushList();
        output.push('<ol class="mb-3 space-y-1 list-decimal">');
        inList = "ol";
      }
      output.push(`<li class="ml-5">${renderInline(olMatch[2])}</li>`);
      continue;
    }

    const tableMatch = line.match(/^\|(.+)\|/);
    if (tableMatch && i + 1 < lines.length && lines[i + 1].match(/^\|[\s\-:]+\|/)) {
      flushList();
      const headerLine = line;
      i++; // skip separator
      const headers = headerLine
        .split("|")
        .filter(Boolean)
        .map((h) => h.trim());

      output.push(
        '<div class="overflow-x-auto mb-4"><table class="w-full text-sm border-collapse"><thead><tr>',
      );
      for (const h of headers) {
        output.push(
          `<th class="border border-border px-3 py-2 text-left text-primary-glow font-semibold">${renderInline(h)}</th>`,
        );
      }
      output.push("</tr></thead><tbody>");

      while (i + 1 < lines.length && lines[i + 1].match(/^\|/)) {
        i++;
        const cells = lines[i]
          .split("|")
          .filter(Boolean)
          .map((c) => c.trim());
        output.push('<tr class="border border-border">');
        for (const cell of cells) {
          output.push(
            `<td class="border border-border px-3 py-2">${renderInline(cell)}</td>`,
          );
        }
        output.push("</tr>");
      }
      output.push("</tbody></table></div>");
      continue;
    }

    flushList();
    output.push(`<p class="mb-3">${renderInline(line)}</p>`);
  }

  flushList();

  if (inCodeBlock) {
    output.push(
      `<pre class="code-block p-4 mb-4 overflow-x-auto text-xs sm:text-sm"><code>${
        codeLang ? ` class="language-${codeLang}"` : ""
      }>${codeLines.map(esc).join("\n")}</code></pre>`,
    );
  }

  return output.join("\n");
}
