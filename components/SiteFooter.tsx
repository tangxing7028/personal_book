import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-shell footer-inner">
        <p>吃草的🐏 · 从第一行代码到第一个作品</p>
        <nav aria-label="页脚导航">
          <Link href="/">首页</Link>
          <Link href="/#courses">全部课程</Link>
          <Link href="/review">复习</Link>
        </nav>
      </div>
    </footer>
  );
}