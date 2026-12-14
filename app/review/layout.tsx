import type { ReactNode } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export default function ReviewLayout({ children }: { children: ReactNode }) {
  return <><SiteHeader currentPage="review" />{children}<SiteFooter /></>;
}
