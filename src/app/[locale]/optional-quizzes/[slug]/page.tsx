import { notFound } from "next/navigation";
import { loadMDXBySlugFromPath } from "@/infrastructure/web/lib/mdx-quiz";
import { OptionalQuizClient } from "@/infrastructure/web/components/quiz/OptionalQuizClient";

interface Props {
  params: Promise<{ slug: string; locale: string }>;
}

export default async function OptionalQuizPage({ params }: Props) {
  const { slug, locale } = await params;
  const langDir = locale === "es" ? "es" : "en";
  const result = loadMDXBySlugFromPath(slug, `src/content/quizzes/${langDir}/`);

  if (!result) notFound();

  const quizQuestions = result.frontmatter.quiz_questions ?? [];
  const title = locale === "es" ? result.frontmatter.title_es : result.frontmatter.title_en;

  return (
    <OptionalQuizClient
      quizQuestions={quizQuestions}
      quizId={slug}
      title={title}
      locale={locale as "es" | "en"}
    />
  );
}
