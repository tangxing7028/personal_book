import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { renderMarkdownArticle } from "@/lib/content";

const reviewRoot = path.join(process.cwd(), "content", "review");

type ReviewEntry = { id: string; slug: string; day: number; title: string; recordedAt?: string };
export type ReviewGroup = { id: string; slug: string; title: string; entries: ReviewEntry[] };

export function reviewHref(subject: string, day: string) {
  return `/review/${subject}/${day}`;
}

export function reviewTitle({ day, title }: ReviewEntry) {
  return `Day ${String(day).padStart(2, "0")}${title ? ` · ${title}` : ""}`;
}

// Listing the directory does not render every note. Each day renders its own Markdown.
export function getReviewGroups(): ReviewGroup[] {
  if (!fs.existsSync(reviewRoot)) return [];

  const directories = fs.readdirSync(reviewRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && /^[a-z0-9-]+$/.test(entry.name))
    .sort((a, b) => a.name.localeCompare(b.name));

  return directories.flatMap(({ name }): ReviewGroup[] => {
    const directory = path.join(reviewRoot, name);
    const configPath = path.join(directory, "review.json");
    if (!fs.existsSync(configPath)) return [];
    const config = JSON.parse(fs.readFileSync(configPath, "utf8"));
    const title = typeof config.title === "string" ? config.title : name;
    const id = `review-${name}`;
    const entries = fs.readdirSync(directory, { withFileTypes: true })
      .filter((entry) => entry.isFile() && /^day-\d+\.md$/.test(entry.name))
      .map(({ name: file }): ReviewEntry => {
        const { data } = matter(fs.readFileSync(path.join(directory, file), "utf8"));
        const slug = file.slice(0, -3);
        return {
          id: `${id}-${slug}`,
          slug,
          day: Number(slug.slice(4)),
          title: typeof data.title === "string" ? data.title : "",
          recordedAt: typeof data.recordedAt === "string" && /^\d{4}-\d{2}-\d{2}$/.test(data.recordedAt)
            ? data.recordedAt
            : undefined,
        };
      })
      .sort((a, b) => a.day - b.day);

    return entries.length ? [{ id, slug: name, title, entries }] : [];
  });
}

export async function renderReviewEntry(group: ReviewGroup, entry: ReviewEntry) {
  const { content } = matter(fs.readFileSync(path.join(reviewRoot, group.slug, `${entry.slug}.md`), "utf8"));
  return renderMarkdownArticle(content, false, { headingPrefix: `${entry.id}-`, questionCards: true });
}
