export const siteConfig = {
  name: "OpenCode Vietnam",
  url: "https://opencode.io.vn",
  ogImage: "/og-default.png",
  title: {
    default: "OpenCode Vietnam - AI Coding Agent Mã Nguồn Mở",
    template: "%s | OpenCode Vietnam",
  },
  description:
    "Cộng đồng OpenCode Việt Nam - Hướng dẫn, tài liệu, và hỗ trợ cho AI coding agent mã nguồn mở. Miễn phí, mạnh mẽ, hỗ trợ đa model AI.",
  keywords: [
    "OpenCode",
    "OpenCode Vietnam",
    "AI coding agent",
    "Claude Code alternative",
    "mã nguồn mở",
    "coding assistant",
    "Anthropic Claude",
    "Gemini",
    "GPT",
    "developer tools",
    "Vietnam developer",
  ],
  authors: [{ name: "OpenCode Vietnam Community" }],
  creator: "Nguyen Ngo Thuong",
  publisher: "OpenCode Vietnam",

  social: {
    github: "https://github.com/anomalyco/opencode",
    youtube: "https://www.youtube.com/@nguyenngothuong",
    facebook: "https://www.facebook.com/groups/opencodevn",
  },

  organization: {
    name: "OpenCode Vietnam",
    url: "https://opencode.io.vn",
    logo: "/logo.svg",
    sameAs: [
      "https://github.com/anomalyco/opencode",
      "https://www.youtube.com/@nguyenngothuong",
      "https://www.facebook.com/groups/opencodevn",
    ],
  },

  // Legacy links for backward compatibility
  links: {
    github: "https://github.com/anomalyco/opencode",
    facebook: "https://www.facebook.com/groups/opencodevn",
    docsRepo: "https://github.com/nguyenngothuong/opencode-docs-vi",
  },

  locale: "vi_VN",
  language: "vi",
};

export const docsMetadata: Record<string, { title: string; description: string; keywords: string[] }> = {
  "opencode-la-gi": {
    title: "OpenCode là gì? AI Coding Agent Mã Nguồn Mở",
    description:
      "Tìm hiểu OpenCode - AI coding agent mã nguồn mở. So sánh với Claude Code, Cursor, Copilot. Hỗ trợ Claude, Gemini, GPT và nhiều models khác.",
    keywords: ["opencode là gì", "ai coding agent", "claude code alternative", "open source coding assistant"],
  },
  "cai-dat": {
    title: "Hướng dẫn cài đặt OpenCode trong 30 giây",
    description:
      "Cài đặt OpenCode nhanh chóng với curl, npm, brew, choco, hoặc scoop. Hỗ trợ macOS, Linux, và Windows.",
    keywords: ["cài đặt opencode", "setup opencode", "npm install opencode", "opencode install"],
  },
  "features-moi": {
    title: "Tính năng mới OpenCode - Changelog 2026",
    description:
      "Cập nhật tính năng mới nhất: Multi-model support, MCP tools, Skills system, Custom commands, và nhiều hơn.",
    keywords: ["opencode changelog", "tính năng mới", "opencode 2026", "opencode features"],
  },
  "custom-commands": {
    title: "Custom Commands - Tạo Slash Commands Tùy Chỉnh",
    description:
      "Hướng dẫn tạo custom slash commands trong OpenCode. Tự động hóa workflows với commands markdown.",
    keywords: ["opencode commands", "slash commands", "custom commands", "opencode automation"],
  },
  "agent-skills": {
    title: "Agent Skills - Dạy AI Kỹ Năng Mới",
    description:
      "Hướng dẫn tạo Skills để mở rộng khả năng của OpenCode. SKILL.md files, permissions, và best practices.",
    keywords: ["opencode skills", "agent skills", "ai skills", "opencode customization"],
  },
  "mcp-tools": {
    title: "MCP Tools - Kết nối 200+ External Tools",
    description:
      "Hướng dẫn cấu hình MCP (Model Context Protocol) servers. Local và remote MCP, OAuth, và ví dụ thực tế.",
    keywords: ["opencode mcp", "mcp servers", "model context protocol", "opencode tools"],
  },
  "opencode-zen": {
    title: "OpenCode Zen - Models Đã Test & Verify",
    description:
      "Sử dụng OpenCode Zen - danh sách models đã được test. Có free models, pricing minh bạch, và team features.",
    keywords: ["opencode zen", "opencode models", "free ai models", "opencode pricing"],
  },
  "claude-api": {
    title: "Claude API - Sử dụng Anthropic Claude với OpenCode",
    description:
      "Hướng dẫn kết nối Anthropic Claude API. Claude Pro/Max subscription, API keys, và các models available.",
    keywords: ["opencode claude", "anthropic api", "claude api", "claude coding"],
  },
  "gemini-api": {
    title: "Gemini API - Sử dụng Google Gemini với OpenCode",
    description:
      "Hướng dẫn sử dụng Google Gemini API qua Vertex AI hoặc OpenCode Zen. Setup, pricing, và tips.",
    keywords: ["opencode gemini", "google gemini", "vertex ai", "gemini coding"],
  },
  tui: {
    title: "Terminal UI - Giao Diện Terminal Tương Tác",
    description:
      "Hướng dẫn sử dụng giao diện terminal (TUI) của OpenCode. Các lệnh slash commands, keybinds, tham chiếu files, và cấu hình.",
    keywords: ["opencode tui", "terminal ui", "opencode commands", "slash commands", "keybinds"],
  },
  rules: {
    title: "Rules (AGENTS.md) - Hướng Dẫn Tùy Chỉnh AI",
    description:
      "Tạo file AGENTS.md để cung cấp hướng dẫn tùy chỉnh cho OpenCode. Project rules, global rules, và tương thích với CLAUDE.md.",
    keywords: ["opencode rules", "agents.md", "claude.md", "custom instructions", "opencode config"],
  },
  cli: {
    title: "CLI Commands - Tất Cả Lệnh OpenCode CLI",
    description:
      "Tài liệu đầy đủ về OpenCode CLI: các lệnh, flags, environment variables. Quản lý agents, sessions, MCP servers và automation.",
    keywords: ["opencode cli", "opencode commands", "opencode flags", "environment variables", "cli reference"],
  },
  troubleshooting: {
    title: "Xử lý lỗi OpenCode - Troubleshooting Guide",
    description:
      "Hướng dẫn debug và xử lý các lỗi thường gặp khi sử dụng OpenCode. Vị trí logs, common errors.",
    keywords: ["opencode troubleshooting", "opencode lỗi", "opencode debug", "opencode logs"],
  },
  models: {
    title: "Cấu hình Models - Chọn và Tùy Chỉnh AI Models",
    description:
      "Hướng dẫn chọn và cấu hình AI models trong OpenCode. Default model, variants, thinking models.",
    keywords: ["opencode models", "ai models", "claude models", "gpt models", "model config"],
  },
  config: {
    title: "Cấu hình OpenCode - opencode.json Reference",
    description:
      "Hướng dẫn cấu hình OpenCode với opencode.json. Tất cả options cho model, provider, tools, permissions.",
    keywords: ["opencode config", "opencode.json", "cấu hình opencode", "opencode settings"],
  },
  agents: {
    title: "Agents - Build vs Plan Mode trong OpenCode",
    description:
      "Tìm hiểu về Build và Plan agents, cách tạo custom agents, subagents system trong OpenCode.",
    keywords: ["opencode agents", "build agent", "plan agent", "custom agents", "subagents"],
  },
  providers: {
    title: "Providers - Kết nối 75+ LLM Providers với OpenCode",
    description:
      "Hướng dẫn setup Anthropic, OpenAI, Google Vertex AI, AWS Bedrock, Azure, Ollama và 70+ providers khác trong OpenCode.",
    keywords: [
      "opencode providers",
      "llm providers",
      "anthropic",
      "openai",
      "aws bedrock",
      "azure openai",
      "google vertex ai",
      "ollama",
      "github copilot",
      "openrouter",
    ],
  },
  tools: {
    title: "Built-in Tools - Công Cụ Tích Hợp Sẵn",
    description:
      "Danh sách các tools tích hợp sẵn trong OpenCode: bash, edit, read, grep, glob, webfetch, task và nhiều hơn.",
    keywords: ["opencode tools", "built-in tools", "bash tool", "edit tool", "opencode features"],
  },
};
