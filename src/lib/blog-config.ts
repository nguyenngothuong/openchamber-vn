export interface BlogPost {
  title: string;
  slug: string;
  description: string;
  date: string;
  author: string;
  tags: string[];
  featured?: boolean;
}

// Blog posts - Đang cập nhật nội dung mới
export const blogPosts: BlogPost[] = [
  {
    title: "OpenCode đạt 100.000 Stars trên GitHub - Cột mốc lịch sử của open source",
    slug: "opencode-100k-stars-github",
    description:
      "OpenCode chính thức chạm mốc 100k stars trên GitHub chỉ trong chưa đầy 10 tháng. 453 contributors, 697 releases, 9.800+ forks - hành trình và ý nghĩa.",
    date: "2026-02-11",
    author: "OpenCode Vietnam",
    tags: ["opencode", "open-source", "milestone", "100k-stars", "community", "github"],
    featured: true,
  },
  {
    title: "10 Mẹo Sử Dụng Claude Code Từ Người Tạo Ra Nó - Boris Cherny",
    slug: "meo-su-dung-claude-code-tu-boris-cherny",
    description:
      "Boris Cherny - creator của Claude Code - chia sẻ 10 mẹo sử dụng từ chính team của ông. Chi tiết từ Worktrees, Plan Mode, CLAUDE.md đến Skills và Subagents.",
    date: "2026-02-01",
    author: "OpenCode Vietnam",
    tags: ["claude-code", "tips", "productivity", "workflow", "ai-coding", "best-practices"],
    featured: true,
  },
  {
    title: "Nghiên cứu Anthropic: AI giúp code nhanh nhưng làm giảm kỹ năng",
    slug: "nghien-cuu-anthropic-ai-coding-skills",
    description:
      "Phân tích nghiên cứu mới từ Anthropic về tác động của AI coding assistants đến kỹ năng lập trình. 6 patterns sử dụng AI và cách dùng đúng.",
    date: "2026-01-31",
    author: "OpenCode Vietnam",
    tags: ["nghien-cuu", "anthropic", "ai-coding", "learning", "best-practices"],
    featured: true,
  },
  {
    title: "OpenCode vs Claude Code - So sánh chi tiết 2026",
    slug: "opencode-vs-claude-code",
    description:
      "So sánh OpenCode và Claude Code: tính năng, pricing, privacy. Giúp bạn chọn AI coding assistant phù hợp.",
    date: "2026-01-31",
    author: "OpenCode Vietnam",
    tags: ["so-sanh", "opencode", "claude-code", "ai-coding"],
    featured: true,
  },
  {
    title: "Agents vs Skills vs Commands - Chọn đúng công cụ trong OpenCode",
    slug: "agents-vs-skills-vs-commands",
    description:
      "Phân biệt Agents, Skills, Commands trong OpenCode. Khi nào dùng gì? Hướng dẫn chi tiết với ví dụ thực tế.",
    date: "2026-01-31",
    author: "OpenCode Vietnam",
    tags: ["agents", "skills", "commands", "huong-dan", "opencode"],
    featured: true,
  },
  {
    title: "Hướng dẫn tạo Custom Agents trong OpenCode",
    slug: "huong-dan-tao-custom-agents",
    description:
      "Tạo AI assistants chuyên biệt với OpenCode Agents. Từ cấu trúc file đến templates thực tế cho BA, DevOps, QA.",
    date: "2026-01-31",
    author: "OpenCode Vietnam",
    tags: ["agents", "custom-agents", "huong-dan", "templates", "opencode"],
    featured: false,
  },
];

// Helper functions
export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getFeaturedPosts(): BlogPost[] {
  return blogPosts.filter((post) => post.featured);
}

export function getRecentPosts(limit: number = 5): BlogPost[] {
  return [...blogPosts]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);
}

export function getPostsByTag(tag: string): BlogPost[] {
  return blogPosts.filter((post) =>
    post.tags.map((t) => t.toLowerCase()).includes(tag.toLowerCase())
  );
}
