import Link from "next/link";
import { Code2, Menu } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export function SiteHeader({ currentPage }: { currentPage?: "review" } = {}) {
  return (
    <header className="site-header">
      <div className="page-shell header-inner">
        <Link className="brand" href="/" aria-label="吃草的🐏首页">
          <span className="brand-mark" aria-hidden="true">
            <Code2 size={19} strokeWidth={2.2} />
          </span>
          <span>吃草的🐏</span>
        </Link>

        <nav className="desktop-navigation" aria-label="主导航">
          <Link href="/">首页</Link>
          <Link href="/#courses">课程</Link>
          <Link href="/review" aria-current={currentPage === "review" ? "page" : undefined}>复习</Link>
        </nav>

        <div className="header-actions">
          <ThemeToggle />
          <details className="mobile-navigation">
            <summary aria-label="打开导航" title="打开导航">
              <Menu aria-hidden="true" size={21} />
            </summary>
            <nav aria-label="移动端导航">
              <Link href="/">首页</Link>
              <Link href="/#courses">课程</Link>
              <Link href="/review" aria-current={currentPage === "review" ? "page" : undefined}>复习</Link>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}