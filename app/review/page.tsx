import type { Metadata } from "next";
import { ListTree } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getReviewGroups } from "@/lib/review";

export const metadata: Metadata = { title: "复习", description: "个人学习重点记录" };

function dayLabel(day: number) {
  return `Day ${String(day).padStart(2, "0")}`;
}

export default async function ReviewPage() {
  const groups = await getReviewGroups();
  return (
    <>
      <SiteHeader currentPage="review" />
      <main className="page-shell review-page">
        <header className="review-heading">
          <h1>复习</h1>
          <p>把书读薄，只留下自己学到的重点。</p>
        </header>
        {groups.length ? (
          <div className="review-layout">
            <aside className="review-sidebar">
              <details className="article-toc review-directory" open>
                <summary><span><ListTree size={16} aria-hidden="true" /> 复习目录</span></summary>
                <nav aria-label="复习目录">
                  {groups.map((group) => (
                    <div className="review-directory-group" key={group.id}>
                      <a className="review-directory-subject" href={`#${group.id}`}>{group.title}</a>
                      <ul>
                        {group.entries.map((entry) => (
                          <li key={entry.id}><a href={`#${entry.id}`}>{dayLabel(entry.day)}{entry.title ? ` · ${entry.title}` : ""}</a></li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </nav>
              </details>
            </aside>
            <div className="review-notes">
              {groups.map((group) => (
                <section className="review-subject" key={group.id} id={group.id} aria-labelledby={`${group.id}-title`}>
                  <div className="review-subject-heading">
                    <h2 id={`${group.id}-title`}>{group.title}</h2>
                    <span>{group.entries.length} 天学习记录</span>
                  </div>
                  {group.entries.map((entry) => (
                    <article className="review-day" id={entry.id} key={entry.id} aria-labelledby={`${entry.id}-title`}>
                      <header className="review-day-heading">
                        <h3 id={`${entry.id}-title`}><span>{dayLabel(entry.day)}</span>{entry.title && <span> · {entry.title}</span>}</h3>
                        {entry.recordedAt && <time dateTime={entry.recordedAt}>{entry.recordedAt}</time>}
                      </header>
                      <div className="lesson-content review-content" dangerouslySetInnerHTML={{ __html: entry.html }} />
                    </article>
                  ))}
                </section>
              ))}
            </div>
          </div>
        ) : <p className="review-empty">还没有学习记录。</p>}
      </main>
      <SiteFooter />
    </>
  );
}
