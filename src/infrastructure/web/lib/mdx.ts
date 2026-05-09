import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { LessonFrontmatter } from "@/core";

export interface MDXFrontmatterResult {
  frontmatter: LessonFrontmatter;
  content: string;
}

export function loadMDXLesson(filePath: string): MDXFrontmatterResult | null {
  try {
    const fullPath = path.join(process.cwd(), filePath);
    const raw = fs.readFileSync(fullPath, "utf-8");
    const { data, content } = matter(raw);
    return {
      frontmatter: data as LessonFrontmatter,
      content,
    };
  } catch {
    return null;
  }
}

export function loadAllMDXLessons(globPattern: string): MDXFrontmatterResult[] {
  const lessons: MDXFrontmatterResult[] = [];
  const baseDir = path.join(process.cwd(), globPattern.replace(/(\*|\?|\[)/g, "").split(path.sep).join(path.sep));

  function walk(dir: string): void {
    if (!fs.existsSync(dir)) return;
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (entry.name.endsWith(".mdx")) {
        const result = loadMDXLesson(fullPath);
        if (result) lessons.push(result);
      }
    }
  }

  walk(baseDir);
  return lessons;
}
