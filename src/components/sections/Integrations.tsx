import { Badge } from "@/components/ui/badge";
import { 
  Terminal, 
  Database, 
  Globe,
  Github,
  Zap,
  Bot,
  Brain,
  Code2,
  FolderGit2,
  Search,
  Workflow,
  Puzzle,
  Cloud,
  Server,
  Boxes
} from "lucide-react";

const mcpTools = [
  { name: "Filesystem", icon: FolderGit2, color: "text-amber-400", desc: "Đọc/ghi files" },
  { name: "Git", icon: Github, color: "text-[#F1ECEC]", desc: "Version control" },
  { name: "Web Search", icon: Search, color: "text-zinc-400", desc: "Google, Bing" },
  { name: "Browser", icon: Globe, color: "text-cyan-400", desc: "Web scraping" },
  { name: "Database", icon: Database, color: "text-emerald-400", desc: "SQL queries" },
  { name: "n8n", icon: Workflow, highlight: true, color: "text-orange-400", desc: "Automation" },
  { name: "Lark/Feishu", icon: Zap, highlight: true, color: "text-zinc-300", desc: "Workspace API" },
  { name: "Custom MCPs", icon: Puzzle, color: "text-purple-400", desc: "Build your own" },
];

const aiProviders = [
  { name: "Claude", icon: Bot, color: "text-orange-400", highlight: true },
  { name: "GPT-4", icon: Brain, color: "text-emerald-400" },
  { name: "Gemini", icon: Zap, color: "text-zinc-400" },
  { name: "Ollama", icon: Server, color: "text-[#F1ECEC]" },
  { name: "Groq", icon: Cloud, color: "text-red-400" },
  { name: "DeepSeek", icon: Code2, color: "text-cyan-400" },
  { name: "OpenRouter", icon: Boxes, color: "text-purple-400" },
  { name: "Local LLMs", icon: Terminal, color: "text-green-400" },
];

export function Integrations() {
  return (
    <section className="py-16 md:py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-2 mb-8 md:mb-12">
          <span className="text-[#F1ECEC] text-xl md:text-2xl">❯</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Tích hợp mạnh mẽ</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8 max-w-5xl mx-auto">
          {/* MCP Tools */}
          <div className="bg-[#111] rounded-xl md:rounded-2xl border border-white/10 p-4 md:p-6">
            <h3 className="text-base md:text-lg font-semibold text-gray-300 mb-4 md:mb-6 flex items-center gap-2">
              <Puzzle className="w-4 h-4 md:w-5 md:h-5 text-[#F1ECEC]" />
              MCP Tools
            </h3>
            <div className="grid grid-cols-2 gap-2 md:gap-3">
              {mcpTools.map((tool) => {
                const Icon = tool.icon;
                return (
                  <div
                    key={tool.name}
                    className={`flex items-center gap-2 md:gap-3 p-2.5 md:p-3 rounded-lg md:rounded-xl transition-all duration-200 ${
                      tool.highlight
                        ? "bg-zinc-700/30 border border-zinc-600 hover:bg-zinc-700/50"
                        : "bg-white/5 hover:bg-white/10 border border-transparent"
                    }`}
                  >
                    <Icon className={`w-4 h-4 md:w-5 md:h-5 flex-shrink-0 ${tool.color}`} />
                    <div className="min-w-0">
                      <span className="font-medium text-sm md:text-base block truncate">{tool.name}</span>
                      <span className="text-[10px] md:text-xs text-gray-500 block truncate">{tool.desc}</span>
                    </div>
                    {tool.highlight && (
                      <Badge className="ml-auto bg-zinc-600 text-[9px] md:text-[10px] px-1 md:px-1.5 flex-shrink-0">HOT</Badge>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* AI Providers */}
          <div className="bg-[#111] rounded-xl md:rounded-2xl border border-white/10 p-4 md:p-6">
            <h3 className="text-base md:text-lg font-semibold text-gray-300 mb-4 md:mb-6 flex items-center gap-2">
              <Brain className="w-4 h-4 md:w-5 md:h-5 text-[#F1ECEC]" />
              AI Providers
            </h3>
            <div className="grid grid-cols-2 gap-2 md:gap-3">
              {aiProviders.map((provider) => {
                const Icon = provider.icon;
                return (
                  <div
                    key={provider.name}
                    className={`flex items-center gap-2 md:gap-3 p-2.5 md:p-3 rounded-lg md:rounded-xl transition-all duration-200 ${
                      provider.highlight
                        ? "bg-orange-600/20 border border-orange-500/50 hover:bg-orange-600/30"
                        : "bg-white/5 hover:bg-white/10 border border-transparent"
                    }`}
                  >
                    <Icon className={`w-4 h-4 md:w-5 md:h-5 flex-shrink-0 ${provider.color}`} />
                    <span className="font-medium text-sm md:text-base truncate">{provider.name}</span>
                    {provider.highlight && (
                      <Badge className="ml-auto bg-orange-600 text-[9px] md:text-[10px] px-1 md:px-1.5 flex-shrink-0">Best</Badge>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Highlight MCP */}
        <div className="mt-6 md:mt-10 max-w-5xl mx-auto">
          <div className="p-4 md:p-6 bg-gradient-to-r from-zinc-800/50 via-zinc-800/30 to-transparent rounded-xl md:rounded-2xl border border-zinc-700">
            <div className="flex flex-col sm:flex-row items-center gap-4 md:gap-6 text-center sm:text-left">
              <div className="flex items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-zinc-700 flex-shrink-0">
                <Puzzle className="w-6 h-6 md:w-8 md:h-8 text-[#F1ECEC]" />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-bold text-[#F1ECEC] mb-1 md:mb-2">
                  MCP - Model Context Protocol
                </h3>
                <p className="text-gray-400 text-sm md:text-base">
                  Mở rộng khả năng của AI với hàng trăm tools: database, API, automation workflows. 
                  Tự build custom MCP để kết nối với bất kỳ service nào.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats & Links */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-6 mt-6 md:mt-10 text-xs sm:text-sm">
          <div className="flex items-center gap-2 text-gray-400">
            <Puzzle className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#F1ECEC]" />
            <span>100+ MCP servers</span>
          </div>
          <span className="hidden sm:block text-gray-600">•</span>
          <a
            href="https://github.com/modelcontextprotocol/servers"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#F1ECEC] hover:underline"
          >
            Xem MCP Servers →
          </a>
          <span className="hidden sm:block text-gray-600">•</span>
          <a
            href="/tai-nguyen"
            className="text-[#F1ECEC] hover:underline"
          >
            Tài nguyên cộng đồng →
          </a>
        </div>
      </div>
    </section>
  );
}
