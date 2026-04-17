import Link from "next/link";

type AffiliateType = "minimax" | "glm" | "both";

interface AffiliateBoxProps {
  type?: AffiliateType;
  variant?: "default" | "compact" | "inline";
}

const affiliates = {
  minimax: {
    name: "MiniMax Coding Plan",
    description: "API mạnh mẽ cho coding với giá cực tốt. New Year Mega Offer - 10% OFF!",
    price: "Từ $10/tháng",
    highlight: "10% OFF",
    url: "https://platform.minimax.io/subscribe/coding-plan?code=D4famCldle&source=link",
    color: "from-purple-500 to-indigo-600",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/30",
    textColor: "text-purple-400",
  },
  glm: {
    name: "GLM Coding Plan (Z.AI)",
    description: "Hỗ trợ Claude Code, Cline, và 10+ coding tools. Rẻ nhất thị trường!",
    price: "Từ $3/tháng",
    highlight: "Best Value",
    url: "https://z.ai/subscribe?ic=5KTOS2WB3S",
    color: "from-emerald-500 to-teal-600",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/30",
    textColor: "text-emerald-400",
  },
};

export function AffiliateBox({ type = "both", variant = "default" }: AffiliateBoxProps) {
  const items = type === "both" 
    ? [affiliates.minimax, affiliates.glm] 
    : [affiliates[type]];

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
        <p className="text-xs text-zinc-500 uppercase tracking-wider mb-3">Khuyến mãi API</p>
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
        <span className="text-lg">🎁</span>
        <p className="text-sm text-zinc-400">Khuyến mãi API cho OpenCode</p>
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
                Đăng ký ngay →
              </span>
            </div>
          </Link>
        ))}
      </div>
      
      <p className="text-xs text-zinc-600 mt-3 text-center">
        * Link affiliate - bạn được giảm giá, mình nhận hoa hồng nhỏ
      </p>
    </div>
  );
}

// Single affiliate link for inline use in MDX
export function MiniMaxLink({ children }: { children?: React.ReactNode }) {
  return (
    <Link
      href={affiliates.minimax.url}
      target="_blank"
      rel="noopener noreferrer"
      className="text-purple-400 hover:text-purple-300 underline underline-offset-2"
    >
      {children || "MiniMax Coding Plan"}
    </Link>
  );
}

export function GLMLink({ children }: { children?: React.ReactNode }) {
  return (
    <Link
      href={affiliates.glm.url}
      target="_blank"
      rel="noopener noreferrer"
      className="text-emerald-400 hover:text-emerald-300 underline underline-offset-2"
    >
      {children || "GLM Z.AI"}
    </Link>
  );
}
