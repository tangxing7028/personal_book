import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ListTree } from "lucide-react";
import { CourseTableOfContents } from "@/components/CourseTableOfContents";
import { getReviewGroups, renderReviewEntry, reviewHref, reviewTitle } from "@/lib/review";

type ReviewEntryPageProps = { params: Promise<{ subject: string; day: string }> };

export function generateStaticParams() {
  return getReviewGroups().flatMap((group) => group.entries.map((entry) => ({ subject: group.slug, day: entry.slug })));
}

export async function generateMetadata({ params }: ReviewEntryPageProps): Promise<Metadata> {
  const { subject, day } = await params;
  const entry = getReviewGroups().find((group) => group.slug === subject)?.entries.find((entry) => entry.slug === day);
  return { title: entry ? `${reviewTitle(entry)} · 复习` : "复习" };
}

export default async function ReviewEntryPage({ params }: ReviewEntryPageProps) {
  const { subject, day } = await params;
  const groups = getReviewGroups();
  const group = groups.find((item) => item.slug === subject);
  const entry = group?.entries.find((item) => item.slug === day);
  if (!group || !entry) notFound();

  const { html, tableOfContents } = await renderReviewEntry(group, entry);
  const heading = reviewTitle(entry);

  return (
    <main className={`page-shell review-page review-layout${tableOfContents.length ? " with-review-toc" : ""}`}>
      <aside className="review-sidebar">
        <details className="article-toc review-directory" open>
          <summary><span><ListTree size={16} aria-hidden="true" /> 复习目录</span></summary>
          <nav aria-label="全部复习记录">
            {groups.map((subjectGroup) => (
              <div className="review-directory-group" key={subjectGroup.id}>
                <p className="review-directory-subject">{subjectGroup.title}</p>
                <ul>
                  {subjectGroup.entries.map((item) => (
                    <li key={item.id}>
                      <Link href={reviewHref(subjectGroup.slug, item.slug)} aria-current={item.id === entry.id ? "page" : undefined}>{reviewTitle(item)}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </details>
      </aside>
      <article className="review-day" id={entry.id} aria-labelledby={`${entry.id}-title`}>
        <nav className="breadcrumbs article-breadcrumbs review-breadcrumbs" aria-label="面包屑导航">
          <Link href="/review">复习</Link><span>/</span><span>{group.title}</span>
        </nav>
        <header className="review-day-heading">
          <h1 id={`${entry.id}-title`}>{heading}</h1>
          {entry.recordedAt && <time dateTime={entry.recordedAt}>{entry.recordedAt}</time>}
        </header>
        <CourseTableOfContents items={tableOfContents} className="review-inline-toc" defaultOpen={false} />
        <div className="lesson-content review-content" dangerouslySetInnerHTML={{ __html: html }} />
      </article>
      {tableOfContents.length > 0 && (
        <aside className="review-section-sidebar" aria-label="本节目录">
          <CourseTableOfContents items={tableOfContents} />
        </aside>
      )}
    </main>
  );
}
