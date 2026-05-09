import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { LessonFrontmatter } from "@/core";

export interface MDXFrontmatterResult {
  frontmatter: LessonFrontmatter;
  content: string;
}

export function loadMDXBySlug(slug: string, locale: string): MDXFrontmatterResult | null {
  const langDir = locale === "es" ? "es" : "en";
  const contentRoot = path.join(process.cwd(), "src", "content", "architecture", langDir);

  const results = findAllMDX(contentRoot);

  for (const result of results) {
    if (result.frontmatter.id === slug) {
      return result;
    }
  }

  return null;
}

export function loadMDXLesson(filePath: string): MDXFrontmatterResult | null {
  try {
    const fullPath = path.join(process.cwd(), filePath);
    const raw = fs.readFileSync(fullPath, "utf-8");
    const { data, content } = matter(raw);
    return { frontmatter: data as LessonFrontmatter, content };
  } catch {
    return null;
  }
}

export function loadAllMDXLessons(globPattern: string): MDXFrontmatterResult[] {
  const baseDir = path.join(process.cwd(), globPattern.replace(/[*?[\]]/g, "").split(path.sep).join(path.sep));
  return findAllMDX(baseDir);
}

function findAllMDX(dir: string): MDXFrontmatterResult[] {
  const results: MDXFrontmatterResult[] = [];

  try {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        results.push(...findAllMDX(fullPath));
      } else if (entry.name.endsWith(".mdx")) {
        const raw = fs.readFileSync(fullPath, "utf-8");
        const { data, content } = matter(raw);
        results.push({ frontmatter: data as LessonFrontmatter, content });
      }
    }
  } catch {
    // Directory doesn't exist, return empty
  }

  return results;
}
