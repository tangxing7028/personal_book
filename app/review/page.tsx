import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ReviewLegacyLinks } from "@/components/ReviewLegacyLinks";
import { getReviewGroups, reviewHref, reviewTitle } from "@/lib/review";

export const metadata: Metadata = { title: "复习", description: "个人学习重点记录" };

export default function ReviewPage() {
  const groups = getReviewGroups();
  return (
    <main className="page-shell review-page review-overview">
      <ReviewLegacyLinks links={groups.flatMap((group) => group.entries.map((entry) => ({ id: entry.id, href: reviewHref(group.slug, entry.slug) })))} />
      <header className="review-heading">
        <h1>复习</h1>
        <p>把书读薄，只留下自己学到的重点。</p>
      </header>
      {groups.length ? groups.map((group) => (
        <section className="review-subject" key={group.id} id={group.id} aria-labelledby={`${group.id}-title`}>
          <div className="review-subject-heading">
            <h2 id={`${group.id}-title`}>{group.title}</h2>
            <span>{group.entries.length} 天学习记录</span>
          </div>
          <ul className="review-overview-list">
            {group.entries.map((entry) => (
              <li key={entry.id}>
                <Link href={reviewHref(group.slug, entry.slug)}>
                  <span>{reviewTitle(entry)}</span>
                  {entry.recordedAt && <time dateTime={entry.recordedAt}>{entry.recordedAt}</time>}
                  <ChevronRight size={16} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )) : <p className="review-empty">还没有学习记录。</p>}
    </main>
  );
}
