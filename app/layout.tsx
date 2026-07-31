import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "吃草的🐏 · 前端从零开始",
    template: "%s · 吃草的🐏",
  },
  description: "一个由 Markdown 驱动的前端课程站。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" data-theme="light">
      <body>{children}</body>
    </html>
  );
}
