import { ListTree } from "lucide-react";
import type { TableOfContentsItem } from "@/lib/content";

type CourseTableOfContentsProps = {
  items: TableOfContentsItem[];
  className?: string;
  defaultOpen?: boolean;
};

export function CourseTableOfContents({ items, className = "", defaultOpen = true }: CourseTableOfContentsProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <details className={`article-toc ${className}`} open={defaultOpen}>
      <summary>
        <span>
          <ListTree aria-hidden="true" size={17} />
          本节目录
        </span>
      </summary>
      <nav aria-label="文章目录">
        <ol>
          {items.map((item) => (
            <li key={item.id} className={item.depth === 3 ? "toc-subitem" : undefined}>
              <a href={`#${item.id}`}>{item.title}</a>
            </li>
          ))}
        </ol>
      </nav>
    </details>
  );
}
