import Link from "next/link";

type HostingType = "vps" | "vps-pro" | "vps-n8n" | "hosting" | "free" | "all";

interface HostingBoxProps {
  type?: HostingType;
  variant?: "default" | "compact" | "inline";
}

const hostingProducts = {
  "vps": {
    name: "Cloud VPS Giá Rẻ",
    description: "VPS cho OpenCode, AI agents. Từ 89K/tháng, SSD NVMe, bandwidth không giới hạn.",
    price: "Từ 89K/tháng",
    highlight: "Hot",
    url: "https://client.123host.vn/?affid=3801&campaign=cloud-vps-gia-re",
    color: "from-zinc-600 to-zinc-700",
    bgColor: "bg-zinc-700/20",
    borderColor: "border-zinc-600/50",
    textColor: "text-[#F1ECEC]",
  },
  "vps-pro": {
    name: "Cloud VPS Pro",
    description: "VPS cao cấp cho production workloads. CPU dedicated, RAM ECC, uptime 99.99%.",
    price: "Từ 299K/tháng",
    highlight: "Pro",
    url: "https://client.123host.vn/?affid=3801&campaign=cloud-vps-pro",
    color: "from-orange-500 to-red-600",
    bgColor: "bg-orange-500/10",
    borderColor: "border-orange-500/30",
    textColor: "text-orange-400",
  },
  "vps-n8n": {
    name: "VPS n8n",
    description: "VPS tối ưu cho n8n automation. Pre-installed, ready to use ngay.",
    price: "Từ 149K/tháng",
    highlight: "n8n Ready",
    url: "https://client.123host.vn/?affid=3801&campaign=vps-n8n",
    color: "from-pink-500 to-rose-600",
    bgColor: "bg-pink-500/10",
    borderColor: "border-pink-500/30",
    textColor: "text-pink-400",
  },
  "hosting": {
    name: "Hosting Giá Rẻ",
    description: "Web hosting cho websites nhỏ. cPanel, SSL free, backup tự động.",
    price: "Từ 29K/tháng",
    highlight: "Rẻ nhất",
    url: "https://client.123host.vn/?affid=3801&campaign=hosting-gia-re",
    color: "from-green-500 to-emerald-600",
    bgColor: "bg-green-500/10",
    borderColor: "border-green-500/30",
    textColor: "text-green-400",
  },
  "free": {
    name: "Hosting Miễn Phí",
    description: "Hosting free để test và học. Phù hợp cho beginners.",
    price: "Miễn phí",
    highlight: "Free",
    url: "https://client.123host.vn/?affid=3801&campaign=free-hosting",
    color: "from-violet-500 to-purple-600",
    bgColor: "bg-violet-500/10",
    borderColor: "border-violet-500/30",
    textColor: "text-violet-400",
  },
};

// For OpenCode context, recommend these
const opencodeRecommended = ["vps", "vps-n8n"];

export function HostingBox({ type = "vps", variant = "default" }: HostingBoxProps) {
  const items = type === "all" 
    ? Object.values(hostingProducts)
    : [hostingProducts[type]];

  if (variant === "inline") {
    return (
      <div className="not-prose my-6 flex flex-wrap gap-3">
        {items.map((item) => (
          <Link
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg ${item.bgColor} ${item.borderColor} border hover:opacity-80 transition-opacity`}
          >
            <span className={`text-xs font-bold ${item.textColor}`}>{item.highlight}</span>
            <span className="text-zinc-300 text-sm">{item.name}</span>
            <span className="text-zinc-500 text-xs">{item.price}</span>
          </Link>
        ))}
      </div>
    );
  }

  if (variant === "compact") {
    return (
      <div className="not-prose my-6 p-4 rounded-xl bg-zinc-900 border border-zinc-800">
        <p className="text-xs text-zinc-500 uppercase tracking-wider mb-3">VPS cho OpenCode</p>
        <div className="space-y-2">
          {items.map((item) => (
            <Link
              key={item.name}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 rounded-lg bg-zinc-800/50 hover:bg-zinc-800 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <span className={`text-xs font-bold px-2 py-1 rounded ${item.bgColor} ${item.textColor}`}>
                  {item.highlight}
                </span>
                <span className="text-zinc-200 text-sm font-medium">{item.name}</span>
              </div>
              <span className="text-zinc-400 text-sm group-hover:text-white transition-colors">
                {item.price} →
              </span>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  // Default variant - full cards
  return (
    <div className="not-prose my-8">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-lg">🖥️</span>
        <p className="text-sm text-zinc-400">VPS/Hosting cho OpenCode & AI Agents</p>
      </div>
      
      <div className={`grid gap-4 ${items.length > 1 ? "md:grid-cols-2" : ""}`}>
        {items.map((item) => (
          <Link
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`block p-5 rounded-xl ${item.bgColor} ${item.borderColor} border hover:border-opacity-60 transition-all group`}
          >
            <div className="flex items-start justify-between mb-3">
              <h4 className="text-white font-semibold">{item.name}</h4>
              <span className={`text-xs font-bold px-2 py-1 rounded bg-gradient-to-r ${item.color} text-white`}>
                {item.highlight}
              </span>
            </div>
            
            <p className="text-zinc-400 text-sm mb-4">{item.description}</p>
            
            <div className="flex items-center justify-between">
              <span className={`font-bold ${item.textColor}`}>{item.price}</span>
              <span className="text-zinc-500 text-sm group-hover:text-white transition-colors">
                Xem ngay →
              </span>
            </div>
          </Link>
        ))}
      </div>
      
      <p className="text-xs text-zinc-600 mt-3 text-center">
        * Link affiliate 123HOST - hosting provider Việt Nam uy tín
      </p>
    </div>
  );
}

// Combined box for OpenCode setup recommendation
export function OpenCodeHostingBox() {
  const recommended = opencodeRecommended.map(key => hostingProducts[key as keyof typeof hostingProducts]);
  
  return (
    <div className="not-prose my-8 p-6 rounded-xl bg-gradient-to-br from-zinc-900 to-zinc-800 border border-zinc-700">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-zinc-700 to-zinc-800 border border-zinc-600 flex items-center justify-center">
          <span className="text-xl">⚡</span>
        </div>
        <div>
          <h4 className="text-white font-semibold">VPS cho OpenCode</h4>
          <p className="text-xs text-zinc-400">Khuyến nghị chạy trên VPS riêng, không dùng máy chính</p>
        </div>
      </div>
      
      <div className="grid gap-3 md:grid-cols-2">
        {recommended.map((item) => (
          <Link
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center justify-between p-4 rounded-lg ${item.bgColor} ${item.borderColor} border hover:border-opacity-60 transition-all group`}
          >
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className={`text-xs font-bold px-2 py-0.5 rounded bg-gradient-to-r ${item.color} text-white`}>
                  {item.highlight}
                </span>
                <span className="text-white font-medium text-sm">{item.name}</span>
              </div>
              <p className="text-zinc-500 text-xs">{item.price}</p>
            </div>
            <span className="text-zinc-500 group-hover:text-white transition-colors">→</span>
          </Link>
        ))}
      </div>
      
      <p className="text-xs text-zinc-600 mt-4 text-center">
        123HOST - Hosting provider Việt Nam, hỗ trợ tiếng Việt 24/7
      </p>
    </div>
  );
}

// Inline link components
export function VPSLink({ children }: { children?: React.ReactNode }) {
  return (
    <Link
      href={hostingProducts.vps.url}
      target="_blank"
      rel="noopener noreferrer"
      className="text-[#F1ECEC] hover:text-white underline underline-offset-2"
    >
      {children || "Cloud VPS 123HOST"}
    </Link>
  );
}

export function VPSn8nLink({ children }: { children?: React.ReactNode }) {
  return (
    <Link
      href={hostingProducts["vps-n8n"].url}
      target="_blank"
      rel="noopener noreferrer"
      className="text-pink-400 hover:text-pink-300 underline underline-offset-2"
    >
      {children || "VPS n8n 123HOST"}
    </Link>
  );
}
