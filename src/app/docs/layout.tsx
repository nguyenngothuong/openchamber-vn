import { DocsSidebar } from "@/components/docs/DocsSidebar";
import { DocsMobileNav } from "@/components/docs/DocsMobileNav";
import { TableOfContents } from "@/components/blog/TableOfContents";
import Link from "next/link";

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-zinc-950/80 backdrop-blur-sm border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-zinc-700 to-zinc-800 border border-zinc-600 flex items-center justify-center">
                <span className="text-lg">⚡</span>
              </div>
              <span className="font-bold text-[#F1ECEC]">OpenCode</span>
              <span className="text-xs bg-zinc-700/30 text-zinc-300 px-2 py-0.5 rounded">
                Docs
              </span>
            </Link>

            <DocsMobileNav />
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          <DocsSidebar />

          <main className="flex-1 min-w-0">
            <article className="prose prose-invert prose-zinc max-w-none prose-headings:scroll-mt-28 prose-headings:text-white prose-p:text-zinc-300 prose-p:leading-relaxed prose-a:text-[#F1ECEC] prose-a:no-underline hover:prose-a:text-white prose-strong:text-white prose-code:text-[#F1ECEC] prose-code:bg-zinc-800 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:before:content-none prose-code:after:content-none prose-pre:bg-zinc-900 prose-pre:border prose-pre:border-zinc-800 prose-blockquote:border-l-4 prose-blockquote:border-zinc-500 prose-blockquote:pl-4 prose-blockquote:italic prose-blockquote:text-zinc-400 prose-table:w-full prose-table:border-collapse prose-table:my-6 prose-thead:border-b prose-thead:border-zinc-700 prose-th:border prose-th:border-zinc-700 prose-th:bg-zinc-800 prose-th:p-3 prose-th:text-white prose-th:font-semibold prose-td:border prose-td:border-zinc-700 prose-td:p-3 prose-td:text-zinc-300 prose-tr:border-b prose-tr:border-zinc-800 prose-tr:hover:bg-zinc-800/30 prose-ul:list-disc prose-ul:marker:text-zinc-400 prose-ol:list-decimal prose-ol:marker:text-zinc-400 prose-li:text-zinc-300 prose-li:marker:text-zinc-400">
              {children}
            </article>
          </main>

          {/* Table of Contents - right sidebar */}
          <aside className="hidden xl:block w-56 flex-shrink-0">
            <TableOfContents />
          </aside>
        </div>
      </div>
    </div>
  );
}
