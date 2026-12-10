import Link from "next/link";
import { ArrowUpRight, Clock3 } from "lucide-react";
import type { Lesson } from "@/lib/content";

type LessonCardProps = {
  courseSlug: string;
  lesson: Lesson;
};

export function LessonCard({ courseSlug, lesson }: LessonCardProps) {
  const lessonHref = `/courses/${courseSlug}/${lesson.slug}`;

  return (
    <article className="lesson-card">
      <p className="lesson-order" aria-label={`第 ${lesson.order} 节`}>
        {String(lesson.order).padStart(2, "0")}
      </p>
      <div className="lesson-card-main">
        <p className="lesson-module">{lesson.module}</p>
        <h2>
          <Link href={lessonHref}>{lesson.title}</Link>
        </h2>
        <p className="lesson-description">{lesson.description}</p>
        <div className="lesson-tags" aria-label="课程标签">
          {lesson.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
      <div className="lesson-card-side">
        {lesson.duration ? (
          <p className="lesson-duration">
            <Clock3 aria-hidden="true" size={15} />
            {lesson.duration}
          </p>
        ) : null}
        <Link className="text-link" href={lessonHref}>
          阅读课程
          <ArrowUpRight aria-hidden="true" size={16} />
        </Link>
      </div>
    </article>
  );
}
