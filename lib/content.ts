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

type CourseSource = {
  label: string;
  url: string;
};

export type Course = {
  slug: string;
  title: string;
  description: string;
  badge: string;
  status: CourseStatus;
  tags: string[];
  sources: CourseSource[];
  groupLessons: boolean;
  videoIndex: string | null;
  allowHtml: boolean;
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

type HtmlNode = {
  type?: string;
  tagName?: string;
  value?: string;
  data?: { meta?: string | null };
  properties?: { id?: unknown; loading?: string; decoding?: string; href?: unknown; src?: unknown; className?: string[] };
  children?: HtmlNode[];
};

const courseRoot = path.join(process.cwd(), "content", "courses");
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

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

function getSources(value: unknown): CourseSource[] {
  if (!Array.isArray(value)) return [];

  return value.filter(isRecord).flatMap((source) => {
    const label = getString(source.label).trim();
    const url = getString(source.url).trim();

    if (!label) return [];

    try {
      const parsed = new URL(url);
      return parsed.protocol === "https:" || parsed.protocol === "http:"
        ? [{ label, url: parsed.href }]
        : [];
    } catch {
      return [];
    }
  });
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
    sources: getSources(parsed.sources),
    groupLessons: parsed.groupLessons === true,
    videoIndex: getMarkdownFileName(parsed.videoIndex),
    allowHtml: parsed.allowHtml !== false,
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

function getText(node: HtmlNode): string {
  return node.type === "text" ? node.value ?? "" : node.children?.map(getText).join("") ?? "";
}

function prepareArticle(node: HtmlNode, items: TableOfContentsItem[], headingPrefix = "") {
  // Markdown links and images bypass Next.js's Link component.
  const urlProperty = node.tagName === "a" ? "href" : node.tagName === "img" ? "src" : null;
  if (basePath && urlProperty && node.properties) {
    const url = node.properties[urlProperty];
    if (typeof url === "string" && url.startsWith("/") && !url.startsWith("//")) {
      node.properties[urlProperty] = basePath + url;
    }
  }

  if (node.tagName === "img" && node.properties) {
    node.properties.loading = "lazy";
    node.properties.decoding = "async";
  }
  if (headingPrefix && node.properties && typeof node.properties.id === "string" && /^h[1-6]$/.test(node.tagName ?? "")) {
    node.properties.id = headingPrefix + node.properties.id;
  }
  const id = node.properties?.id;
  if (node.type === "element" && typeof id === "string" && (node.tagName === "h2" || node.tagName === "h3")) {
    const title = getText(node).trim();
    if (title) items.push({ id, title, depth: node.tagName === "h2" ? 2 : 3 });
  }
  node.children?.forEach((child) => prepareArticle(child, items, headingPrefix));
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

export function getVideoIndex(course: Course): Lesson | null {
  return course.videoIndex
    ? createLesson({
        file: course.videoIndex,
        title: "视频分 P 目录",
        description: "按课件章节查找 B 站分 P，点击可跳转到对应视频。",
        module: "相关链接",
        duration: "",
      }, course)
    : null;
}

export function getLesson(courseSlug: string, lessonSlug: string) {
  const course = getCourse(courseSlug);
  const videoIndex = course ? getVideoIndex(course) : null;
  const lesson = videoIndex?.slug === lessonSlug
    ? videoIndex
    : getLessons(courseSlug).find((item) => item.slug === lessonSlug);

  if (!lesson) {
    return null;
  }

  return {
    lesson,
    allowHtml: course?.allowHtml ?? true,
    markdown: fs.readFileSync(path.join(getCourseDirectory(courseSlug), lesson.file), "utf8"),
  };
}

export async function getLessonArticle(courseSlug: string, lessonSlug: string): Promise<LessonArticle | null> {
  const lessonFile = getLesson(courseSlug, lessonSlug);

  if (!lessonFile) {
    return null;
  }

  const article = await renderMarkdownArticle(lessonFile.markdown, lessonFile.allowHtml);
  return { ...lessonFile.lesson, ...article };
}

function reviewElement(tagName: string, className: string, children: HtmlNode[]): HtmlNode {
  return { type: "element", tagName, properties: { className: [className] }, children };
}

// Pair a marked Java example with its following Markdown image. Each is
// still usable on its own in a Markdown reader or if its partner is missing.
function groupReviewFlows(tree: HtmlNode) {
  const nodes = tree.children ?? [];
  const result: HtmlNode[] = [];
  const caption = (value: string) => reviewElement("figcaption", "flow-caption", [{ type: "text", value }]);

  for (let i = 0; i < nodes.length; i++) {
    const block = nodes[i];
    const code = block.tagName === "pre" ? block.children?.[0] : undefined;
    if (code?.data?.meta !== "flow" || !code.properties?.className?.includes("language-java")) {
      result.push(block);
      continue;
    }

    let next = i + 1;
    while (nodes[next]?.type === "text" && !nodes[next].value?.trim()) next++;
    const paragraph = nodes[next];
    const image = paragraph?.children?.[0];
    if (paragraph?.tagName !== "p" || paragraph.children?.length !== 1 || image?.tagName !== "img") {
      result.push(block);
      continue;
    }

    const link = reviewElement("a", "flow-enlarge", [image]);
    link.properties = { ...link.properties, href: image.properties?.src };
    result.push(reviewElement("div", "review-flow", [
      reviewElement("figure", "flow-java", [caption("Java 写法"), block]),
      reviewElement("figure", "flow-chart", [caption("执行流程"), link]),
    ]));
    i = next;
  }
  tree.children = result;
}

// In review notes, level-three headings start topics and level-four
// headings start Q&A cards. Course Markdown never uses these wrappers.
function formatReviewNotes(tree: HtmlNode, items: TableOfContentsItem[]) {
  const result: HtmlNode[] = [];
  let topic: HtmlNode[] = result;
  let answer: HtmlNode[] | undefined;
  let number = 0;

  const addToContents = (node: HtmlNode, depth: TableOfContentsItem["depth"] = 2) => {
    const id = node.properties?.id;
    const title = getText(node).trim();
    if (typeof id === "string" && title) items.push({ id, title, depth });
  };

  for (const node of tree.children ?? []) {
    if (node.type === "element" && node.tagName === "h3") {
      addToContents(node);
      topic = [{ ...node, tagName: "h2" }];
      answer = undefined;
      result.push(reviewElement("section", "review-topic", topic));
    } else if (node.type === "element" && node.tagName === "h4") {
      answer = [];
      number += 1;
      const label = reviewElement("span", "review-question-label", [{ type: "text", value: `问 ${String(number).padStart(2, "0")}` }]);
      const standalone = topic === result;
      if (standalone) addToContents(node);
      const heading = { ...node, tagName: standalone ? "h2" : "h3" };
      topic.push(reviewElement("section", "review-qa", [
        reviewElement("div", "review-qa-question", [label, heading]),
        reviewElement("div", "review-qa-answer", answer),
      ]));
    } else if (node.type === "element" && (node.tagName === "h1" || node.tagName === "h2")) {
      topic = result;
      answer = undefined;
      addToContents(node);
      result.push({ ...node, tagName: "h2" });
    } else if (node.type === "element" && node.tagName === "h5" && topic !== result) {
      if (!answer) addToContents(node, 3);
      (answer ?? topic).push({ ...node, tagName: answer ? "h4" : "h3" });
    } else {
      (answer ?? topic).push(node);
    }
  }
  tree.children = result;
}

export async function renderMarkdownArticle(markdown: string, allowHtml: boolean, options: { headingPrefix?: string; questionCards?: boolean } = {}) {
  const tableOfContents: TableOfContentsItem[] = [];
  const html = String(
    await remark()
      .use(remarkGfm)
      // Authored demos may include HTML; imported handouts can opt out.
      .use(remarkRehype, { allowDangerousHtml: allowHtml })
      .use(rehypeSlug)
      .use(() => (tree) => {
        prepareArticle(tree, options.questionCards ? [] : tableOfContents, options.headingPrefix);
        if (options.questionCards) {
          groupReviewFlows(tree);
          formatReviewNotes(tree, tableOfContents);
        }
      })
      .use(rehypeHighlight)
      .use(rehypeStringify, { allowDangerousHtml: allowHtml })
      .process(markdown),
  );
  return { html, tableOfContents };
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
