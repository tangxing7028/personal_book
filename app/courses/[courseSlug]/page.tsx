import type { Metadata } from "next";
import Link from "next/link";
import { BookOpenCheck, FolderOpen } from "lucide-react";
import { LessonCard } from "@/components/LessonCard";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getCourse, getCourses, getLessons } from "@/lib/content";
import { notFound } from "next/navigation";

type CoursePageProps = {
  params: Promise<{ courseSlug: string }>;
};

export function generateStaticParams() {
  return getCourses().map((course) => ({ courseSlug: course.slug }));
}

export async function generateMetadata({ params }: CoursePageProps): Promise<Metadata> {
  const { courseSlug } = await params;
  const course = getCourse(courseSlug);

  return course
    ? {
        title: course.title,
        description: course.description,
      }
    : {};
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { courseSlug } = await params;
  const course = getCourse(courseSlug);

  if (!course) {
    notFound();
  }

  const lessons = getLessons(course.slug);

  return (
    <>
      <SiteHeader />
      <main>
        <section className="course-title-band">
          <div className="page-shell course-title-inner">
            <nav className="breadcrumbs" aria-label="面包屑导航">
              <Link href="/">Home</Link>
              <span>/</span>
              <span aria-current="page">{course.title}</span>
            </nav>
            <p className="eyebrow">{course.badge}</p>
            <h1>{course.title}</h1>
            <p>{course.description}</p>
            <div className="course-title-meta">
              <span>
                <BookOpenCheck aria-hidden="true" size={17} />
                {course.status === "available" ? lessons.length + " 节课程" : "课程筹备中"}
              </span>
            </div>
          </div>
        </section>

        <div className="page-shell course-layout" id="course-outline">
          <section className="course-outline" aria-labelledby="course-outline-title">
            <div className="section-heading">
              <p className="eyebrow">课程内容</p>
              <h2 id="course-outline-title">课程目录</h2>
            </div>

            {lessons.length > 0 ? (
              <div className="lesson-list">
                {lessons.map((lesson) => (
                  <LessonCard key={lesson.slug} courseSlug={course.slug} lesson={lesson} />
                ))}
              </div>
            ) : (
              <div className="course-empty">
                <FolderOpen aria-hidden="true" size={23} />
                <h2>课程正在准备</h2>
                <p>这个专栏已经出现在主页。等第一篇 Markdown 放入此目录后，课程列表会自动出现。</p>
              </div>
            )}
          </section>

          <aside className="course-aside" aria-label="专栏信息">
            <section>
              <p className="aside-label">专栏状态</p>
              <p>{course.status === "available" ? "正在更新" : "筹备中"}</p>
            </section>
            <section>
              <p className="aside-label">主题</p>
              <div className="course-aside-tags">
                {course.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}