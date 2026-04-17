"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { docsNavConfig } from "@/lib/docs-config";
import { ChevronLeft, FileText } from "lucide-react";

export function DocsSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 shrink-0 hidden lg:block">
      <div className="sticky top-20 space-y-2">
        <Link
          href="/"
          className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-6 text-sm"
        >
          <ChevronLeft className="w-4 h-4" />
          Quay lại trang chủ
        </Link>

        {/* Sidebar Navigation Sections */}
        <nav className="space-y-6">
          {docsNavConfig.sidebarNav.map((section) => (
            <div key={section.title}>
              <h3 className="text-xs uppercase tracking-wider text-zinc-500 font-semibold mb-3 px-3">
                {section.title}
              </h3>
              <div className="space-y-1">
                {section.items.map((item) => {
                  const isActive =
                    pathname === item.href ||
                    (item.href !== "/docs" && pathname.startsWith(item.href));
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${
                        isActive
                          ? "bg-zinc-700/30 text-[#F1ECEC] border border-zinc-600"
                          : "text-zinc-400 hover:text-white hover:bg-zinc-800"
                      }`}
                    >
                      {Icon && <Icon className="w-4 h-4 shrink-0" />}
                      <span>{item.title}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Blog Section */}
        <div className="pt-4 mt-4 border-t border-zinc-800">
          <h3 className="text-xs uppercase tracking-wider text-zinc-500 font-semibold mb-3 px-3">
            Blog
          </h3>
          <Link
            href="/blog"
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${
              pathname.startsWith("/blog")
                ? "bg-zinc-700/30 text-[#F1ECEC] border border-zinc-600"
                : "text-zinc-400 hover:text-white hover:bg-zinc-800"
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Tất cả bài viết</span>
          </Link>
        </div>

        {/* External Links */}
        <div className="pt-4 mt-4 border-t border-zinc-800">
          <h3 className="text-xs uppercase tracking-wider text-zinc-500 font-semibold mb-3 px-3">
            Liên kết
          </h3>
          <nav className="space-y-1">
            <a
              href="https://github.com/anomalyco/opencode"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all"
            >
              GitHub
            </a>
            <a
              href="https://www.facebook.com/groups/opencode.io.vn"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all"
            >
              Facebook Group
            </a>
          </nav>
        </div>
      </div>
    </aside>
  );
}
