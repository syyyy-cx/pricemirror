"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-lg mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">🪞</span>
          <span className="text-lg font-bold text-gray-900">价镜</span>
        </Link>
        <span className="text-xs text-gray-400">PriceMirror</span>
      </div>
    </header>
  );
}
