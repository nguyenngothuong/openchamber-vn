import {
  Home,
  Download,
  Settings,
  Terminal,
  Bot,
  Puzzle,
  Zap,
  Cloud,
  Sparkles,
  Scale,
  Award,
  HelpCircle,
  Monitor,
  Cpu,
  Wrench,
  FileText,
  AlertCircle,
  BookOpen,
  type LucideIcon,
} from "lucide-react";

// Types for navigation structure
export interface NavItem {
  title: string;
  href: string;
  icon?: LucideIcon;
  description?: string;
}

export interface SidebarNavSection {
  title: string;
  items: NavItem[];
}

export interface DocsConfig {
  mainNav: NavItem[];
  sidebarNav: SidebarNavSection[];
}

// Main docs configuration with grouped navigation
export const docsNavConfig: DocsConfig = {
  mainNav: [
    { title: "Tài liệu", href: "/docs" },
    { title: "Blog", href: "/blog" },
    { title: "Tài nguyên", href: "/tai-nguyen" },
  ],

  sidebarNav: [
    {
      title: "Bắt đầu",
      items: [
        {
          title: "Giới thiệu",
          href: "/docs",
          icon: Home,
          description: "Tổng quan về OpenCode - AI Coding Assistant mã nguồn mở",
        },
        {
          title: "OpenCode là gì?",
          href: "/docs/opencode-la-gi",
          icon: Bot,
          description: "Giới thiệu OpenCode - AI Coding Agent mã nguồn mở",
        },
        {
          title: "Cài đặt",
          href: "/docs/cai-dat",
          icon: Download,
          description: "Hướng dẫn cài đặt OpenCode trong 30 giây",
        },
        {
          title: "Terminal UI (TUI)",
          href: "/docs/tui",
          icon: Monitor,
          description: "Hướng dẫn sử dụng giao diện terminal",
        },
        {
          title: "CLI Commands",
          href: "/docs/cli",
          icon: Terminal,
          description: "Tất cả lệnh CLI và environment variables",
        },
      ],
    },
    {
      title: "Sử dụng",
      items: [
        {
          title: "Agents",
          href: "/docs/agents",
          icon: Bot,
          description: "Build vs Plan agents, custom agents, subagents",
        },
        {
          title: "Models",
          href: "/docs/models",
          icon: Cpu,
          description: "Chọn và cấu hình AI models",
        },
        {
          title: "Tools",
          href: "/docs/tools",
          icon: Wrench,
          description: "Built-in tools: bash, edit, read, grep...",
        },
        {
          title: "Rules (AGENTS.md)",
          href: "/docs/rules",
          icon: FileText,
          description: "Tùy chỉnh instructions với AGENTS.md",
        },
      ],
    },
    {
      title: "Tùy chỉnh",
      items: [
        {
          title: "Cấu hình",
          href: "/docs/config",
          icon: Settings,
          description: "opencode.json - tất cả options cấu hình",
        },
        {
          title: "Custom Commands",
          href: "/docs/custom-commands",
          icon: Terminal,
          description: "Tạo slash commands tùy chỉnh",
        },
        {
          title: "Agent Skills",
          href: "/docs/agent-skills",
          icon: BookOpen,
          description: "Dạy AI các kỹ năng mới với Skills",
        },
        {
          title: "MCP Tools",
          href: "/docs/mcp-tools",
          icon: Puzzle,
          description: "Kết nối OpenCode với 200+ MCP servers",
        },
      ],
    },
    {
      title: "Providers",
      items: [
        {
          title: "Tổng quan Providers",
          href: "/docs/providers",
          icon: Cloud,
          description: "Kết nối 75+ LLM providers",
        },
        {
          title: "OpenCode Zen",
          href: "/docs/opencode-zen",
          icon: Zap,
          description: "Models đã test (có free models)",
        },
        {
          title: "Claude API",
          href: "/docs/claude-api",
          icon: Cloud,
          description: "Sử dụng Anthropic Claude API",
        },
        {
          title: "Gemini API",
          href: "/docs/gemini-api",
          icon: Sparkles,
          description: "Sử dụng Google Gemini API",
        },
      ],
    },
    {
      title: "Tham khảo",
      items: [
        {
          title: "Xử lý lỗi",
          href: "/docs/troubleshooting",
          icon: AlertCircle,
          description: "Debug và xử lý lỗi thường gặp",
        },
        {
          title: "Tính năng mới",
          href: "/docs/features-moi",
          icon: Sparkles,
          description: "Changelog và tính năng mới nhất",
        },
      ],
    },
  ],
};

// Legacy flat config for backward compatibility
export interface DocItem {
  title: string;
  slug: string;
  description: string;
}

// Helper to extract flat list from sidebarNav (excluding index page)
export function getAllDocItems(): DocItem[] {
  const items: DocItem[] = [];

  for (const section of docsNavConfig.sidebarNav) {
    for (const item of section.items) {
      // Skip index page (/docs)
      if (item.href === "/docs") continue;

      // Extract slug from href (remove /docs/ prefix)
      const slug = item.href.replace("/docs/", "");

      items.push({
        title: item.title,
        slug,
        description: item.description || "",
      });
    }
  }

  return items;
}

// Legacy export - flat array for backward compatibility
export const docsConfig: DocItem[] = getAllDocItems();
