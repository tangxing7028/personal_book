import { CourseCard } from "@/components/CourseCard";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getCourses, getLessons } from "@/lib/content";

export default function Home() {
  const courses = getCourses();

  return (
    <>
      <SiteHeader />
      <main className="home-main">
        <section className="home-intro page-shell">
          <p className="eyebrow">课程</p>
          <h1>若你也是 0 基础，<br />那你可能来对了</h1>
          <p>每个专栏都是一条从概念到作品的学习路径。</p>
        </section>

        <section className="page-shell course-catalogue" id="courses" aria-label="全部课程">
          <div className="course-card-grid">
            {courses.map((course) => (
              <CourseCard
                key={course.slug}
                course={course}
                lessonCount={getLessons(course.slug).length}
              />
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}