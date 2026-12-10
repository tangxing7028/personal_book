import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { Course, Lesson } from "@/lib/content";

type CourseReadingNavProps = {
  course: Course;
  videoIndex: Lesson;
  lessons: Lesson[];
  currentSlug: string;
};

export function CourseRelatedLinks({ course, videoIndex, currentSlug }: {
  course: Course;
  videoIndex: Lesson;
  currentSlug?: string;
}) {
  return (
    <section className="course-related-links" aria-label="相关链接">
      <h2>相关链接</h2>
      <ul>
        <li>
          <Link href={`/courses/${course.slug}/${videoIndex.slug}`}
            aria-current={currentSlug === videoIndex.slug ? "page" : undefined}>
            {videoIndex.title}
          </Link>
        </li>
        {course.sources.map(({ url, label }) => (
          <li key={url}>
            <a href={url} target="_blank" rel="noreferrer">
              {label}<ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function CourseReadingNav({ course, videoIndex, lessons, currentSlug }: CourseReadingNavProps) {
  const blocks = new Map<string, Lesson[]>();
  for (const lesson of lessons) {
    const group = blocks.get(lesson.module);
    if (group) group.push(lesson);
    else blocks.set(lesson.module, [lesson]);
  }

  const contents = (
    <div className="course-reading-content">
      <Link className="course-reading-title" href={`/courses/${course.slug}`}>{course.title}</Link>
      <nav aria-label="课程章节">
        {Array.from(blocks, ([module, items]) => (
          <details key={module} className="course-reading-group" open={items.some((item) => item.slug === currentSlug)}>
            <summary>{module}<ChevronDown size={14} aria-hidden="true" /></summary>
            <ul>
              {items.map(({ slug, title }) => (
                <li key={slug}>
                  <Link href={`/courses/${course.slug}/${slug}`} aria-current={currentSlug === slug ? "page" : undefined}>
                    {title}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </nav>
      <CourseRelatedLinks course={course} videoIndex={videoIndex} currentSlug={currentSlug} />
    </div>
  );

  return (
    <aside className="course-reading-sidebar" aria-label="课程章节与相关链接">
      <div className="course-reading-desktop">{contents}</div>
      <details className="course-reading-mobile">
        <summary>课程导航 <ChevronDown size={16} aria-hidden="true" /></summary>
        {contents}
      </details>
    </aside>
  );
}
