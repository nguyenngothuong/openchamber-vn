import Link from "next/link";
import { blogPosts } from "@/lib/blog-config";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  User,
  ArrowRight,
  Clock,
  ChevronLeft,
} from "lucide-react";

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("vi-VN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function estimateReadTime(description: string): number {
  // Rough estimate based on description length
  const wordsPerMinute = 200;
  const words = description.split(" ").length * 10; // Assume full article is ~10x description
  return Math.max(5, Math.ceil(words / wordsPerMinute));
}

export default function BlogIndexPage() {
  const sortedPosts = [...blogPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const featuredPost = sortedPosts.find((post) => post.featured);

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Header */}
      <div className="border-b border-zinc-800 bg-zinc-900/50">
        <div className="container mx-auto px-4 py-8 md:py-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-6 text-sm"
          >
            <ChevronLeft className="w-4 h-4" />
            Quay lại trang chủ
          </Link>

          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Blog
          </h1>
          <p className="text-lg text-zinc-400 max-w-2xl">
            Tin tức, hướng dẫn, và câu chuyện từ cộng đồng OpenCode Việt Nam.
            Cập nhật mới nhất về AI assistants và automation.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Featured Post */}
        {featuredPost && (
          <div className="mb-12">
            <h2 className="text-xs uppercase tracking-wider text-zinc-500 font-semibold mb-4">
              Bài viết nổi bật
            </h2>
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="group block p-6 md:p-8 rounded-2xl border border-zinc-800 hover:border-zinc-600 bg-gradient-to-br from-zinc-900 to-zinc-900/50 hover:from-zinc-800/50 hover:to-zinc-900/50 transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <Badge
                      variant="outline"
                      className="border-zinc-500/50 text-[#F1ECEC]"
                    >
                      Nổi bật
                    </Badge>
                    <span className="flex items-center gap-1 text-xs text-zinc-500">
                      <Calendar className="w-3 h-3" />
                      {formatDate(featuredPost.date)}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-zinc-500">
                      <Clock className="w-3 h-3" />
                      {estimateReadTime(featuredPost.description)} phút đọc
                    </span>
                  </div>

                  <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-[#F1ECEC] transition-colors mb-3">
                    {featuredPost.title}
                  </h3>

                  <p className="text-zinc-400 mb-4 line-clamp-3">
                    {featuredPost.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    {featuredPost.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="bg-zinc-800 text-zinc-400 text-xs"
                      >
                        #{tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-sm text-zinc-500">
                      <User className="w-4 h-4" />
                      {featuredPost.author}
                    </span>
                    <span className="flex items-center gap-1 text-[#F1ECEC] text-sm font-medium group-hover:gap-2 transition-all">
                      Đọc bài viết
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        )}

        {/* All Posts */}
        <div>
          <h2 className="text-xs uppercase tracking-wider text-zinc-500 font-semibold mb-4">
            Tất cả bài viết ({blogPosts.length})
          </h2>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {sortedPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group block p-5 rounded-xl border border-zinc-800 hover:border-zinc-600 bg-zinc-900/50 hover:bg-zinc-800/50 transition-all"
              >
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="flex items-center gap-1 text-xs text-zinc-500">
                    <Calendar className="w-3 h-3" />
                    {formatDate(post.date)}
                  </span>
                    <span className="flex items-center gap-1 text-xs text-zinc-500">
                      <Clock className="w-3 h-3" />
                      {estimateReadTime(post.description)} phút
                    </span>
                </div>

                <h3 className="text-lg font-semibold text-white group-hover:text-[#F1ECEC] transition-colors mb-2 line-clamp-2">
                  {post.title}
                </h3>

                <p className="text-sm text-zinc-400 mb-4 line-clamp-2">
                  {post.description}
                </p>

                <div className="flex flex-wrap gap-1 mb-3">
                  {post.tags.slice(0, 3).map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="bg-zinc-800 text-zinc-500 text-xs"
                    >
                      #{tag}
                    </Badge>
                  ))}
                  {post.tags.length > 3 && (
                    <Badge
                      variant="secondary"
                      className="bg-zinc-800 text-zinc-500 text-xs"
                    >
                      +{post.tags.length - 3}
                    </Badge>
                  )}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-zinc-800">
                  <span className="text-xs text-zinc-500">{post.author}</span>
                  <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-[#F1ECEC] group-hover:translate-x-1 transition-all" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Empty State */}
        {blogPosts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-4xl mb-4">📝</div>
            <h3 className="text-lg font-semibold text-white mb-2">
              Chưa có bài viết nào
            </h3>
            <p className="text-zinc-400">
              Các bài viết mới sẽ sớm được cập nhật. Hãy quay lại sau!
            </p>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-12 p-6 rounded-xl border border-zinc-800 bg-gradient-to-r from-zinc-800/50 to-transparent">
          <h3 className="text-lg font-semibold text-white mb-2">
            Muốn đóng góp bài viết?
          </h3>
          <p className="text-zinc-400 mb-4">
            Nếu bạn có kinh nghiệm với OpenCode hoặc muốn chia sẻ kiến thức về AI
            assistants, hãy liên hệ với chúng tôi!
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://www.facebook.com/groups/opencode.io.vn"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#F1ECEC] hover:bg-white text-zinc-900 rounded-lg font-semibold transition-colors text-sm"
            >
              Tham gia Facebook Group
            </a>
            <Link
              href="/docs"
              className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg font-medium transition-colors text-sm"
            >
              Đọc tài liệu
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
