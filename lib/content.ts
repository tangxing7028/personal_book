import fs from "node:fs";
import path from "node:path";
import rehypeHighlight from "rehype-highlight";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";

export type CourseStatus = "available" | "coming-soon";
export type CourseAccent = "teal" | "coral" | "blue";

export type Course = {
  slug: string;
  title: string;
  description: string;
  badge: string;
  status: CourseStatus;
  tags: string[];
  accent: CourseAccent;
  order: number;
};

export type Lesson = {
  slug: string;
  file: string;
  title: string;
  description: string;
  module: string;
  order: number;
  duration: string;
  tags: string[];
};

export type TableOfContentsItem = {
  id: string;
  title: string;
  depth: 2 | 3;
};

export type LessonArticle = Lesson & {
  html: string;
  tableOfContents: TableOfContentsItem[];
};

type MarkdownNode = {
  type?: string;
  depth?: number;
  value?: string;
  children?: MarkdownNode[];
};

const courseRoot = path.join(process.cwd(), "content", "courses");

function getCourseDirectory(courseSlug: string) {
  return path.join(courseRoot, courseSlug);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getString(value: unknown, fallback = "") {
  return typeof value === "string" ? value : fallback;
}

function getNumber(value: unknown, fallback = 0) {
  if (typeof value === "number") {
    return value;
  }

  if (typeof value === "string") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
  }

  return fallback;
}

function getTags(value: unknown) {
  return Array.isArray(value) ? value.filter((tag): tag is string => typeof tag === "string") : [];
}

function getStatus(value: unknown): CourseStatus {
  return value === "coming-soon" ? "coming-soon" : "available";
}

function getAccent(value: unknown): CourseAccent {
  return value === "coral" || value === "blue" ? value : "teal";
}

function readJsonFile(filePath: string): Record<string, unknown> | null {
  if (!fs.existsSync(filePath)) {
    return null;
  }

  try {
    const parsed: unknown = JSON.parse(fs.readFileSync(filePath, "utf8"));
    return isRecord(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function readCourseConfig(courseSlug: string): Course | null {
  const parsed = readJsonFile(path.join(getCourseDirectory(courseSlug), "course.json"));

  if (!parsed) {
    return null;
  }

  const status = getStatus(parsed.status);

  return {
    slug: courseSlug,
    title: getString(parsed.title, courseSlug),
    description: getString(parsed.description),
    badge: getString(parsed.badge, status === "available" ? "已发布" : "筹备中"),
    status,
    tags: getTags(parsed.tags),
    accent: getAccent(parsed.accent),
    order: getNumber(parsed.order),
  };
}

function getLessonEntries(courseSlug: string) {
  const parsed = readJsonFile(path.join(getCourseDirectory(courseSlug), "lessons.json"));

  if (!parsed || !Array.isArray(parsed.lessons)) {
    return [];
  }

  return parsed.lessons.filter(isRecord);
}

function getMarkdownFileName(value: unknown) {
  const file = getString(value);

  if (!file.endsWith(".md") || path.basename(file) !== file) {
    return null;
  }

  return file;
}

function createLesson(data: Record<string, unknown>, course: Course): Lesson | null {
  const file = getMarkdownFileName(data.file);

  if (!file || data.draft === true || !fs.existsSync(path.join(getCourseDirectory(course.slug), file))) {
    return null;
  }

  return {
    slug: file.replace(/\.md$/, ""),
    file,
    title: getString(data.title, "未命名课程"),
    description: getString(data.description),
    module: getString(data.module, "课程内容"),
    order: getNumber(data.order),
    duration: getString(data.duration, "阅读中"),
    tags: getTags(data.tags),
  };
}

function getText(node: MarkdownNode): string {
  if (typeof node.value === "string") {
    return node.value;
  }

  return node.children?.map(getText).join("") ?? "";
}

function createHeadingId(title: string) {
  return title
    .trim()
    .toLowerCase()
    .replace(/[^\w\u4e00-\u9fff\s-]/g, "")
    .replace(/\s+/g, "-");
}

function getTableOfContents(markdown: string): TableOfContentsItem[] {
  const tree = remark().use(remarkGfm).parse(markdown) as MarkdownNode;
  const tableOfContents: TableOfContentsItem[] = [];

  const visit = (node: MarkdownNode) => {
    if (node.type === "heading" && (node.depth === 2 || node.depth === 3)) {
      const title = getText(node);

      if (title) {
        tableOfContents.push({
          id: createHeadingId(title),
          title,
          depth: node.depth,
        });
      }
    }

    node.children?.forEach(visit);
  };

  visit(tree);
  return tableOfContents;
}

export function getCourses(): Course[] {
  if (!fs.existsSync(courseRoot)) {
    return [];
  }

  return fs
    .readdirSync(courseRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => readCourseConfig(entry.name))
    .filter((course): course is Course => course !== null)
    .sort((first, second) => first.order - second.order || first.title.localeCompare(second.title, "zh-CN"));
}

export function getCourse(courseSlug: string) {
  return readCourseConfig(courseSlug);
}

export function getLessons(courseSlug: string): Lesson[] {
  const course = getCourse(courseSlug);

  if (!course) {
    return [];
  }

  return getLessonEntries(courseSlug)
    .map((entry) => createLesson(entry, course))
    .filter((lesson): lesson is Lesson => lesson !== null)
    .sort((first, second) => first.order - second.order);
}

export function getLesson(courseSlug: string, lessonSlug: string) {
  const lesson = getLessons(courseSlug).find((item) => item.slug === lessonSlug);

  if (!lesson) {
    return null;
  }

  return {
    lesson,
    markdown: fs.readFileSync(path.join(getCourseDirectory(courseSlug), lesson.file), "utf8"),
  };
}

export async function getLessonArticle(courseSlug: string, lessonSlug: string): Promise<LessonArticle | null> {
  const lessonFile = getLesson(courseSlug, lessonSlug);

  if (!lessonFile) {
    return null;
  }

  const html = String(
    await remark()
      .use(remarkGfm)
      .use(remarkRehype)
      .use(rehypeSlug)
      .use(rehypeHighlight)
      .use(rehypeStringify)
      .process(lessonFile.markdown),
  );

  return {
    ...lessonFile.lesson,
    html,
    tableOfContents: getTableOfContents(lessonFile.markdown),
  };
}

export function getLessonNavigation(courseSlug: string, lessonSlug: string) {
  const lessons = getLessons(courseSlug);
  const index = lessons.findIndex((lesson) => lesson.slug === lessonSlug);

  return {
    previous: index > 0 ? lessons[index - 1] : null,
    next: index >= 0 && index < lessons.length - 1 ? lessons[index + 1] : null,
    position: index >= 0 ? index + 1 : 0,
    total: lessons.length,
  };
}