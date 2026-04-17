import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getBlogPostBySlug, blogPosts } from "@/lib/blog-config";
import { siteConfig } from "@/lib/seo-config";
import { Badge } from "@/components/ui/badge";
import { Calendar, User, Clock, ChevronLeft, ArrowLeft, ArrowRight } from "lucide-react";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { getMDXContent } from "../../../components/mdx/MDXContent";

const slug = "meo-su-dung-claude-code-tu-boris-cherny";

export async function generateMetadata(): Promise<Metadata> {
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    authors: [{ name: post.author }],
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `${siteConfig.url}/blog/${slug}`,
      publishedTime: post.date,
    },
  };
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("vi-VN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function Page() {
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const mdxPath = `${process.cwd()}/src/app/blog/${slug}/content.mdx`;
  const content = await getMDXContent(mdxPath);
  if (!content) notFound();

  const currentIndex = blogPosts.findIndex((p) => p.slug === slug);
  const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
  const nextPost = currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <div className="border-b border-zinc-800 bg-zinc-900/50">
        <div className="container mx-auto px-4 py-8 md:py-12 max-w-4xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-6 text-sm"
          >
            <ChevronLeft className="w-4 h-4" />
            Quay lại Blog
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="flex items-center gap-1.5 text-sm text-zinc-400">
              <Calendar className="w-4 h-4" />
              {formatDate(post.date)}
            </span>
            <span className="flex items-center gap-1.5 text-sm text-zinc-400">
              <User className="w-4 h-4" />
              {post.author}
            </span>
            <span className="flex items-center gap-1.5 text-sm text-zinc-400">
              <Clock className="w-4 h-4" />
              15 phút đọc
            </span>
          </div>

          <h1 className="text-2xl md:text-4xl font-bold text-white mb-4">
            {post.title}
          </h1>
          <p className="text-lg text-zinc-400 mb-6">{post.description}</p>
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="bg-zinc-800 text-zinc-400"
              >
                #{tag}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="flex gap-8 max-w-6xl mx-auto">
          <article className="flex-1 min-w-0">
            <div className="prose prose-invert prose-zinc max-w-none prose-headings:scroll-mt-28 prose-headings:text-white prose-p:text-zinc-300 prose-p:leading-relaxed prose-a:text-[#F1ECEC] prose-a:no-underline hover:prose-a:text-white prose-strong:text-white prose-code:text-[#F1ECEC] prose-code:bg-zinc-800 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:before:content-none prose-code:after:content-none prose-pre:bg-zinc-900 prose-pre:border prose-pre:border-zinc-800 prose-blockquote:border-l-4 prose-blockquote:border-zinc-500 prose-blockquote:pl-4 prose-blockquote:italic prose-blockquote:text-zinc-400 prose-table:w-full prose-table:border-collapse prose-table:my-6 prose-thead:border-b prose-thead:border-zinc-700 prose-th:border prose-th:border-zinc-700 prose-th:bg-zinc-800 prose-th:p-3 prose-th:text-white prose-th:font-semibold prose-td:border prose-td:border-zinc-700 prose-td:p-3 prose-td:text-zinc-300 prose-tr:border-b prose-tr:border-zinc-800 prose-tr:hover:bg-zinc-800/30 prose-ul:list-disc prose-ul:marker:text-zinc-400 prose-ol:list-decimal prose-ol:marker:text-zinc-400 prose-li:text-zinc-300 prose-li:marker:text-zinc-400">
              {content}
            </div>

            {/* Navigation */}
            <div className="border-t border-zinc-800 mt-12 pt-8">
              <div className="flex flex-col sm:flex-row gap-4 justify-between">
                {prevPost ? (
                  <Link
                    href={`/blog/${prevPost.slug}`}
                    className="group flex items-center gap-3 p-4 rounded-xl border border-zinc-800 hover:border-zinc-600 bg-zinc-900/50 hover:bg-zinc-800/50 transition-all flex-1"
                  >
                    <ArrowLeft className="w-5 h-5 text-zinc-500 group-hover:text-white transition-colors" />
                    <div className="text-left">
                      <span className="text-xs text-zinc-500 block mb-1">
                        Bài trước
                      </span>
                      <span className="text-sm text-white group-hover:text-zinc-200 transition-colors line-clamp-1">
                        {prevPost.title}
                      </span>
                    </div>
                  </Link>
                ) : (
                  <div className="flex-1" />
                )}

                {nextPost ? (
                  <Link
                    href={`/blog/${nextPost.slug}`}
                    className="group flex items-center gap-3 p-4 rounded-xl border border-zinc-800 hover:border-zinc-600 bg-zinc-900/50 hover:bg-zinc-800/50 transition-all flex-1 justify-end"
                  >
                    <div className="text-right">
                      <span className="text-xs text-zinc-500 block mb-1">
                        Bài tiếp
                      </span>
                      <span className="text-sm text-white group-hover:text-zinc-200 transition-colors line-clamp-1">
                        {nextPost.title}
                      </span>
                    </div>
                    <ArrowRight className="w-5 h-5 text-zinc-500 group-hover:text-white transition-colors" />
                  </Link>
                ) : (
                  <div className="flex-1" />
                )}
              </div>

              <div className="mt-8 text-center">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Xem tất cả bài viết
                </Link>
              </div>
            </div>
          </article>

          {/* Table of Contents */}
          <aside className="hidden xl:block w-64 flex-shrink-0">
            <TableOfContents />
          </aside>
        </div>
      </div>
    </div>
  );
}
