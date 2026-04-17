export type ResourceCategory = 'mcp' | 'commands' | 'skills' | 'configs' | 'starters' | 'plugins';

export interface RepoItem {
  name: string;
  description: string;
  url: string;
  category: ResourceCategory;
  stars?: number;
  author: string;
  featured?: boolean;
}

export const categories = [
  { value: 'all', label: 'Tất cả' },
  { value: 'plugins', label: 'Plugins' },
  { value: 'mcp', label: 'MCP Servers' },
  { value: 'commands', label: 'Commands' },
  { value: 'skills', label: 'Skills' },
  { value: 'configs', label: 'Configs' },
  { value: 'starters', label: 'Starters' },
] as const;

export const repos: RepoItem[] = [
  // Plugins - Featured (Hot!)
  {
    name: "oh-my-opencode",
    description: "The Best Agent Harness! Multi-agent orchestration (Sisyphus, Oracle, Librarian), LSP/AST tools, background tasks, Claude Code compatibility. 26k+ stars!",
    url: "https://github.com/code-yeongyu/oh-my-opencode",
    category: "plugins",
    stars: 26700,
    author: "code-yeongyu",
    featured: true,
  },
  
  // Plugins - Featured (Vietnamese Community)
  {
    name: "opencode-claude-quota",
    description: "Plugin hiển thị quota Claude.ai subscription với progress bars - session & weekly usage",
    url: "https://github.com/nguyenngothuong/opencode-claude-quota",
    category: "plugins",
    author: "nguyenngothuong",
    featured: true,
  },
  {
    name: "opencode-google-quota",
    description: "Plugin check Google/Antigravity quota cho Gemini và Claude models",
    url: "https://github.com/nguyenngothuong/opencode-google-quota",
    category: "plugins",
    author: "nguyenngothuong",
    featured: true,
  },

  // Commands - Featured (Vietnamese Community)
  {
    name: "opencode-commands",
    description: "Collection commands hữu ích: git commit, PR review, code quality, refactor, spellcheck...",
    url: "https://github.com/nguyenngothuong/opencode-commands",
    category: "commands",
    author: "nguyenngothuong",
    featured: true,
  },

  // MCP Servers - Featured
  {
    name: "context7-mcp",
    description: "MCP server để query documentation của libraries - tra cứu docs real-time",
    url: "https://github.com/upstash/context7",
    category: "mcp",
    author: "upstash",
    featured: true,
  },
  {
    name: "lark-mcp",
    description: "Lark/Feishu integration MCP server - tương tác với Lark ecosystem",
    url: "https://github.com/nicepkg/lark-mcp",
    category: "mcp",
    author: "nicepkg",
    featured: true,
  },
  
  // MCP Servers - Regular
  {
    name: "gh-grep",
    description: "GitHub code search MCP server - tìm kiếm code patterns trên GitHub",
    url: "https://github.com/nichochar/gh-grep",
    category: "mcp",
    author: "nichochar",
  },
  {
    name: "mcp-server-fetch",
    description: "MCP server để fetch và parse web content, hỗ trợ HTML to Markdown",
    url: "https://github.com/modelcontextprotocol/servers/tree/main/src/fetch",
    category: "mcp",
    author: "modelcontextprotocol",
  },
  {
    name: "mcp-server-filesystem",
    description: "MCP server cung cấp file system access an toàn cho AI",
    url: "https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem",
    category: "mcp",
    author: "modelcontextprotocol",
  },
  {
    name: "mcp-server-postgres",
    description: "MCP server để query PostgreSQL databases",
    url: "https://github.com/modelcontextprotocol/servers/tree/main/src/postgres",
    category: "mcp",
    author: "modelcontextprotocol",
  },
  {
    name: "n8n-mcp",
    description: "MCP server để interact với n8n workflows - automation integration",
    url: "https://github.com/nerding-io/n8n-mcp-server",
    category: "mcp",
    author: "nerding-io",
  },
  
  // Skills
  {
    name: "opencode-skills",
    description: "Collection of useful skills cho OpenCode - từ cộng đồng Việt Nam",
    url: "https://github.com/anomalyco/opencode",
    category: "skills",
    author: "community",
    featured: true,
  },
  {
    name: "skill-youtube-transcript",
    description: "Skill để download và xử lý YouTube video transcripts",
    url: "https://github.com/anomalyco/opencode",
    category: "skills",
    author: "community",
  },
  {
    name: "skill-web-scraper",
    description: "Skill để extract nội dung từ web pages một cách thông minh",
    url: "https://github.com/anomalyco/opencode",
    category: "skills",
    author: "community",
  },
  
  // Commands
  {
    name: "git-workflow-commands",
    description: "Git workflow commands - PR, review, commit message helpers",
    url: "https://github.com/nguyenngothuong/opencode-commands/tree/master/git",
    category: "commands",
    author: "nguyenngothuong",
  },
  {
    name: "code-quality-commands",
    description: "Code quality commands - rmslop, spellcheck, fix-types, refactor, optimize",
    url: "https://github.com/nguyenngothuong/opencode-commands/tree/master/code-quality",
    category: "commands",
    author: "nguyenngothuong",
  },
  {
    name: "docs-commands",
    description: "Documentation commands - thêm docs, explain code",
    url: "https://github.com/nguyenngothuong/opencode-commands/tree/master/docs",
    category: "commands",
    author: "nguyenngothuong",
  },
  
  // Configs
  {
    name: "claude-md-templates",
    description: "CLAUDE.md templates cho các project types khác nhau",
    url: "https://github.com/anomalyco/opencode",
    category: "configs",
    author: "community",
    featured: true,
  },
  {
    name: "mcp-config-examples",
    description: "MCP configuration examples - .mcp.json templates",
    url: "https://github.com/anomalyco/opencode",
    category: "configs",
    author: "community",
  },
  {
    name: "settings-json-presets",
    description: "OpenCode settings.json presets cho các use cases",
    url: "https://github.com/anomalyco/opencode",
    category: "configs",
    author: "community",
  },
  
  // Starters
  {
    name: "nextjs-opencode-starter",
    description: "Next.js starter template đã setup sẵn với OpenCode conventions",
    url: "https://github.com/anomalyco/opencode",
    category: "starters",
    author: "community",
  },
  {
    name: "n8n-lark-starter",
    description: "n8n + Lark integration starter - automation workflows template",
    url: "https://github.com/anomalyco/opencode",
    category: "starters",
    author: "community",
  },
];

export function getReposByCategory(category: string): RepoItem[] {
  if (category === 'all') {
    return repos;
  }
  return repos.filter(repo => repo.category === category);
}

export function getFeaturedRepos(): RepoItem[] {
  return repos.filter(repo => repo.featured);
}
