import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { renderMarkdownArticle } from "@/lib/content";

const reviewRoot = path.join(process.cwd(), "content", "review");

type ReviewEntry = { id: string; day: number; title: string; html: string; recordedAt?: string };
type ReviewGroup = { id: string; title: string; entries: ReviewEntry[] };

// Review files are intentionally separate from the course catalogue. A new
// day appears only when a personal review Markdown file is added here.
export async function getReviewGroups(): Promise<ReviewGroup[]> {
  if (!fs.existsSync(reviewRoot)) return [];

  const directories = fs.readdirSync(reviewRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && /^[a-z0-9-]+$/.test(entry.name))
    .sort((a, b) => a.name.localeCompare(b.name));

  const groups = await Promise.all(directories.map(async ({ name }) => {
    const directory = path.join(reviewRoot, name);
    const configPath = path.join(directory, "review.json");
    if (!fs.existsSync(configPath)) return null;
    const config = JSON.parse(fs.readFileSync(configPath, "utf8"));
    const title = typeof config.title === "string" ? config.title : name;
    const id = `review-${name}`;
    const days = fs.readdirSync(directory, { withFileTypes: true })
      .filter((entry) => entry.isFile() && /^day-\d+\.md$/.test(entry.name))
      .map((entry) => ({ file: entry.name, day: Number(entry.name.match(/\d+/)![0]) }))
      .sort((a, b) => a.day - b.day);

    const entries = await Promise.all(days.map(async ({ file, day }): Promise<ReviewEntry> => {
      const { content, data } = matter(fs.readFileSync(path.join(directory, file), "utf8"));
      const dayId = `${id}-${file.slice(0, -3)}`;
      const article = await renderMarkdownArticle(content, false, { headingPrefix: `${dayId}-`, questionCards: true });
      const recordedAt = typeof data.recordedAt === "string" && /^\d{4}-\d{2}-\d{2}$/.test(data.recordedAt)
        ? data.recordedAt
        : undefined;
      return { id: dayId, day, title: typeof data.title === "string" ? data.title : "", html: article.html, recordedAt };
    }));

    return entries.length ? { id, title, entries } : null;
  }));

  return groups.filter((group): group is ReviewGroup => group !== null);
}
