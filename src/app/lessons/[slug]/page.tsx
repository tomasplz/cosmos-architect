import { notFound } from "next/navigation";
import { loadMDXLesson } from "@/infrastructure/web/lib/mdx";
import { Lesson } from "@/core";
import { LessonShell } from "@/infrastructure/web/components/lesson/LessonShell";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string }>;
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { lang } = await searchParams;

  const locale = lang === "en" ? "en" : "es";
  const langDir = locale === "es" ? "es/basico" : "en/basic";
  const result = loadMDXLesson(`src/content/architecture/${langDir}/${slug}.mdx`);

  if (!result) {
    return { title: "Not Found" };
  }

  const lesson = Lesson.create(result.frontmatter, result.content);
  return {
    title: `${lesson.getTitle(locale)} - Cosmos Architect`,
    description: result.frontmatter?.celestial_body?.description_en ?? "",
  };
}

export default async function LessonPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { lang } = await searchParams;

  const locale = lang === "en" ? "en" : "es";
  const langDir = locale === "es" ? "es/basico" : "en/basic";
  const result = loadMDXLesson(`src/content/architecture/${langDir}/${slug}.mdx`);

  if (!result) {
    notFound();
  }

  const lesson = Lesson.create(result.frontmatter, result.content);

  return <LessonShell lesson={lesson} locale={locale} />;
}
