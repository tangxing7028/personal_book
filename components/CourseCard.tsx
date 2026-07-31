import Link from "next/link";
import { ArrowRight, BookOpenCheck } from "lucide-react";
import type { Course } from "@/lib/content";

type CourseCardProps = {
  course: Course;
  lessonCount: number;
};

export function CourseCard({ course, lessonCount }: CourseCardProps) {
  const courseHref = "/courses/" + course.slug;

  return (
    <article className="course-card" data-accent={course.accent} data-status={course.status}>
      <div className="course-card-topline">
        <span className="course-card-badge">{course.badge}</span>
        {course.status === "available" ? (
          <span className="course-card-count">
            <BookOpenCheck aria-hidden="true" size={14} />
            {lessonCount} 节课程
          </span>
        ) : null}
      </div>

      <h2>{course.title}</h2>
      <p className="course-card-description">{course.description}</p>

      <div className="course-card-tags" aria-label="专栏标签">
        {course.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>

      {course.status === "available" ? (
        <Link className="course-card-action" href={courseHref}>
          进入课程
          <ArrowRight aria-hidden="true" size={17} />
        </Link>
      ) : (
        <span className="course-card-action is-disabled" aria-label="课程筹备中">
          加入等待
        </span>
      )}
    </article>
  );
}