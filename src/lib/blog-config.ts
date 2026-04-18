export interface BlogPost {
  title: string;
  slug: string;
  description: string;
  date: string;
  author: string;
  tags: string[];
  category: "Khởi đầu" | "Prompt Engineering" | "AI Agents" | "Case Study";
  featured?: boolean;
}

// Blog posts - OpenChamber
export const blogPosts: BlogPost[] = [
  {
    title: "OpenChamber - Nền tảng AI Agent cho doanh nghiệp Việt",
    slug: "openchamber-ai-agent-cho-doanh-nghiep",
    description:
      "OpenChamber là nền tảng AI Agent giúp doanh nghiệp Việt tự động hóa quy trình với AI. Khám phá cách các công ty tiên phong đang sử dụng AI Agents để tăng 10x hiệu suất.",
    date: "2026-04-15",
    author: "OpenChamber Team",
    tags: ["AI Agents", "Platform", "Automation"],
    category: "Case Study",
    featured: true,
  },
  {
    title: "Bắt đầu với AI Agent: Hướng dẫn cho người mới",
    slug: "bat-dau-voi-ai-agent",
    description:
      "AI Agent không còn là khái niệm xa vời. Hướng dẫn từng bước để bạn bắt đầu xây dựng AI Agent đầu tiên cho doanh nghiệp của mình.",
    date: "2026-04-10",
    author: "OpenChamber Team",
    tags: ["Khởi đầu", "AI Agents", "Tutorial"],
    category: "Khởi đầu",
    featured: true,
  },
  {
    title: "10 Prompt Engineering Tips cho AI Agents",
    slug: "prompt-engineering-cho-ai-agents",
    description:
      "Khám phá 10 kỹ thuật prompt engineering giúp AI Agents của bạn hoạt động hiệu quả hơn. Từ cơ bản đến nâng cao.",
    date: "2026-04-05",
    author: "OpenChamber Team",
    tags: ["Prompt Engineering", "AI Agents", "Best Practices"],
    category: "Prompt Engineering",
    featured: false,
  },
  {
    title: "Cách Techcombank triển khai AI Agent tiết kiệm 50% chi phí",
    slug: "techcombank-ai-agent-case-study",
    description:
      "Case study: Techcombank đã sử dụng AI Agent để tự động hóa quy trình chăm sóc khách hàng, tiết kiệm 50% chi phí vận hành.",
    date: "2026-03-28",
    author: "OpenChamber Team",
    tags: ["Case Study", "Finance", "AI Agents"],
    category: "Case Study",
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
