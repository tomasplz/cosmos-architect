import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { LessonFrontmatter } from "@/core";

export function loadMDXBySlugFromPath(slug: string, dirPath: string): { frontmatter: LessonFrontmatter; content: string } | null {
  const fullPath = path.join(process.cwd(), dirPath);

  try {
    const entries = fs.readdirSync(fullPath, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isFile() && entry.name.endsWith(".mdx")) {
        const raw = fs.readFileSync(path.join(fullPath, entry.name), "utf-8");
        const { data, content } = matter(raw);
        const frontmatter = data as LessonFrontmatter;
        if (frontmatter.id === slug) {
          return { frontmatter, content };
        }
      }
    }
  } catch {
    return null;
  }

  return null;
}
