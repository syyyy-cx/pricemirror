import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "价镜 PriceMirror — 买东西前照一照",
  description: "输入商品和价格，AI 帮你判断买贵了没有。支持超市、外卖、药店、景区、菜市场、餐馆等场景。",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full bg-gray-50 text-gray-900 font-sans">
        {children}
      </body>
    </html>
  );
}
