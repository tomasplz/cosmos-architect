import { notFound } from "next/navigation";
import { loadMDXBySlug } from "@/infrastructure/web/lib/mdx";
import { Lesson } from "@/core";
import { LessonShell, type SerializedLesson } from "@/infrastructure/web/components/lesson/LessonShell";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string; locale: string }>;
}

function toPlainObject(lesson: Lesson, locale: string): SerializedLesson {
  return {
    id: lesson.id,
    title: lesson.getTitle(locale as "es" | "en"),
    level: lesson.level,
    moduleId: lesson.moduleId,
    durationMinutes: lesson.durationMinutes,
    prerequisites: lesson.prerequisites,
    tags: lesson.tags,
    interactiveElements: lesson.interactiveElements,
    quizQuestions: lesson.quizQuestions,
    achievementId: lesson.achievementId,
    content: lesson.content,
    celestialName: lesson.astroData.celestialName,
    celestialType: lesson.celestialType.value,
    celestialDescription: lesson.astroData.description(locale as "es" | "en"),
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, locale } = await params;
  const result = loadMDXBySlug(slug, locale);

  if (!result) return { title: "Not Found" };

  const lesson = Lesson.create(result.frontmatter, result.content);
  return {
    title: `${lesson.getTitle(locale as "es" | "en")} - Cosmos Architect`,
  };
}

export default async function LessonPage({ params }: Props) {
  const { slug, locale } = await params;
  const result = loadMDXBySlug(slug, locale);

  if (!result) notFound();

  const lesson = Lesson.create(result.frontmatter, result.content);
  const serialized = toPlainObject(lesson, locale);

  return <LessonShell lesson={serialized} locale={locale as "es" | "en"} />;
}
