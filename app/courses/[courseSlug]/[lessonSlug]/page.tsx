import { PriceArticle } from "@/components/price-action/Article";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock3, FolderOpen } from "lucide-react";
import { CourseReadingNav } from "@/components/CourseReadingNav";
import { CourseTableOfContents } from "@/components/CourseTableOfContents";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  getCourse,
  getCourses,
  getLessonArticle,
  getLessonNavigation,
  getLessons,
  getVideoIndex,
} from "@/lib/content";
import { notFound } from "next/navigation";

type LessonPageProps = {
  params: Promise<{ courseSlug: string; lessonSlug: string }>;
};

export function generateStaticParams() {
  return getCourses().flatMap((course) => {
    const lessons = getLessons(course.slug);
    const videoIndex = getVideoIndex(course);
    return [...lessons, ...(videoIndex ? [videoIndex] : [])].map((lesson) => ({
      courseSlug: course.slug,
      lessonSlug: lesson.slug,
    }));
  });
}

export async function generateMetadata({ params }: LessonPageProps): Promise<Metadata> {
  const { courseSlug, lessonSlug } = await params;
  const lesson = await getLessonArticle(courseSlug, lessonSlug);

  return lesson
    ? {
        title: lesson.title,
        description: lesson.description,
      }
    : {};
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { courseSlug, lessonSlug } = await params;
  const course = getCourse(courseSlug);
  const lesson = await getLessonArticle(courseSlug, lessonSlug);

  if (!course || !lesson) {
    notFound();
  }

  const courseHref = "/courses/" + course.slug;
  const navigation = getLessonNavigation(courseSlug, lessonSlug);
  const videoIndex = getVideoIndex(course);
  const isVideoIndex = videoIndex?.slug === lessonSlug;

  return (
    <>
      <SiteHeader />
      <main className={videoIndex ? "page-shell article-layout with-reading-sidebar" : "page-shell article-layout"}>
        {videoIndex ? (
          <CourseReadingNav course={course} videoIndex={videoIndex} lessons={getLessons(courseSlug)} currentSlug={lessonSlug} />
        ) : null}
        <article className="lesson-article">
          <nav className="breadcrumbs article-breadcrumbs" aria-label="面包屑导航">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href={courseHref}>{course.title}</Link>
            <span>/</span>
            <span aria-current="page">{lesson.title}</span>
          </nav>

          <header className="article-header">
            <p className="eyebrow">{lesson.module}</p>
            <h1>{lesson.title}</h1>
            <p className="article-description">{lesson.description}</p>
            <div className="article-meta">
              <span>
                <FolderOpen aria-hidden="true" size={16} />
                {course.title}
              </span>
              {lesson.duration ? (
                <span><Clock3 aria-hidden="true" size={16} />{lesson.duration}</span>
              ) : null}
              {!isVideoIndex ? <span>第 {navigation.position} / {navigation.total} 节</span> : null}
            </div>
          </header>

          <CourseTableOfContents className="mobile-toc" items={lesson.tableOfContents} defaultOpen={!videoIndex} />

          {courseSlug === "price-action" ? <PriceArticle html={lesson.html} /> : (
            <div className="lesson-content" dangerouslySetInnerHTML={{ __html: lesson.html }} />
          )}

          <footer className="article-footer">
            <div className="article-tags" aria-label="课程标签">
              {lesson.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <nav className="lesson-navigation" aria-label="课程导航">
              {navigation.previous ? (
                <Link href={courseHref + "/" + navigation.previous.slug}>
                  <span>上一节</span>
                  <strong>{navigation.previous.title}</strong>
                </Link>
              ) : (
                <div className="navigation-placeholder" />
              )}
              {navigation.next ? (
                <Link className="next-lesson" href={courseHref + "/" + navigation.next.slug}>
                  <span>下一节</span>
                  <strong>
                    {navigation.next.title}
                    <ArrowRight aria-hidden="true" size={17} />
                  </strong>
                </Link>
              ) : (
                <Link className="next-lesson" href={courseHref}>
                  <span>{isVideoIndex ? "课件" : "课程完成"}</span>
                  <strong>
                    返回课程目录
                    <ArrowRight aria-hidden="true" size={17} />
                  </strong>
                </Link>
              )}
            </nav>
          </footer>
        </article>

        <aside className="article-aside" aria-label="文章目录">
          <CourseTableOfContents items={lesson.tableOfContents} />
        </aside>
      </main>
      <SiteFooter />
    </>
  );
}