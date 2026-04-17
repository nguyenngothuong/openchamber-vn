import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Zap, 
  DollarSign, 
  Terminal, 
  Bot, 
  Puzzle, 
  Shield, 
  Layers, 
  Users 
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Multi-Model Support",
    description: "Dùng Claude, Gemini, GPT, GLM, Grok trong 1 tool. Chuyển đổi linh hoạt giữa các model.",
    color: "text-yellow-500",
  },
  {
    icon: DollarSign,
    title: "Miễn phí với Antigravity",
    description: "Dùng Claude Sonnet miễn phí qua Antigravity auth. Không cần API key, không giới hạn.",
    color: "text-green-500",
  },
  {
    icon: Terminal,
    title: "Custom Commands",
    description: "Tạo slash commands riêng: /fix, /test, /refactor. Workflow của bạn, cách của bạn.",
    color: "text-zinc-300",
  },
  {
    icon: Bot,
    title: "Agent Skills",
    description: "Dạy AI kiến thức chuyên biệt. Load skill theo task, tối ưu context window.",
    color: "text-purple-500",
  },
  {
    icon: Puzzle,
    title: "MCP Servers",
    description: "Tích hợp 200+ MCP servers. Database, APIs, file systems - tất cả accessible cho AI.",
    color: "text-orange-500",
  },
  {
    icon: Shield,
    title: "Local & Private",
    description: "Code của bạn ở local. Không upload lên cloud. Bảo mật tuyệt đối.",
    color: "text-red-500",
  },
  {
    icon: Layers,
    title: "Build & Plan Mode",
    description: "Plan mode cho complex tasks. Build mode cho direct coding. Chọn mode phù hợp.",
    color: "text-cyan-500",
  },
  {
    icon: Users,
    title: "Cộng đồng Việt Nam",
    description: "Tài liệu tiếng Việt. Hỗ trợ qua FB, Zalo, Discord. Không bao giờ code một mình.",
    color: "text-pink-500",
  },
];

export function Features() {
  return (
    <section id="features" className="py-16 md:py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-2 mb-8 md:mb-12">
          <span className="text-[#F1ECEC] text-xl md:text-2xl">❯</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Tính năng chính</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index}
                className="bg-[#111] border-white/10 hover:border-zinc-600 transition-all duration-300 group"
              >
                <CardHeader className="pb-2 md:pb-4">
                  <div className={`w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-white/5 flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-transform ${feature.color}`}>
                    <Icon className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <CardTitle className="text-white text-lg md:text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <CardDescription className="text-gray-400 text-sm md:text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
