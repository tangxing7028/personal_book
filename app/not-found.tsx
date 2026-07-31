import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="not-found page-shell">
        <p className="eyebrow">404</p>
        <h1>这里还没有内容。</h1>
        <p>可能是课程地址写错了，或者这节课还没有发布。</p>
        <Link className="text-link" href="/courses/frontend">
          <ArrowLeft aria-hidden="true" size={17} />
          返回前端课程
        </Link>
      </main>
    </>
  );
}
