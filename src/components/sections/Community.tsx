import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Facebook, Youtube, Github, MessageSquare, Pin } from "lucide-react";

const communityLinks = [
  {
    icon: Facebook,
    title: "Facebook Group",
    description: "Thảo luận, Q&A, chia sẻ tips hàng ngày",
    href: "https://www.facebook.com/groups/opencode.io.vn",
    cta: "Tham gia ngay",
    highlight: true,
    color: "text-[#1877F2]",
    stats: "100+",
  },
  {
    icon: Youtube,
    title: "YouTube",
    description: "Video tutorials, demos, livestream coding",
    href: "https://www.youtube.com/@nguyenngothuong",
    cta: "Subscribe",
    color: "text-red-500",
    stats: "1K+",
  },
  {
    icon: Github,
    title: "GitHub",
    description: "Source code, issues, contributions",
    href: "https://github.com/anomalyco/opencode",
    cta: "View source",
    color: "text-[#F1ECEC]",
    stats: "60K+",
  },
  {
    icon: MessageSquare,
    title: "Discord",
    description: "Voice chat, screen share, realtime support",
    href: "#",
    cta: "Coming soon",
    color: "text-indigo-400",
    stats: "Coming soon",
    disabled: true,
  },
];

export function Community() {
  return (
    <section id="community" className="py-16 md:py-24 bg-[#080808]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 md:mb-12">
          <span className="text-5xl md:text-6xl mb-3 md:mb-4 block">🇻🇳</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4">Tham gia cộng đồng</h2>
          <p className="text-gray-400 text-sm md:text-lg max-w-xl mx-auto px-2">
            Không code một mình. Hàng nghìn developer Việt đang dùng OpenCode hàng ngày.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 max-w-5xl mx-auto">
          {communityLinks.map((link, index) => {
            const Icon = link.icon;
            const isDisabled = 'disabled' in link && link.disabled;
            return (
              <Card
                key={index}
                className={`bg-[#111] border-white/10 transition-all duration-300 ${
                  link.highlight ? "border-zinc-500/50 ring-1 ring-zinc-500/20 hover:border-zinc-400/70" : ""
                } ${isDisabled ? "opacity-60" : "hover:border-zinc-600"}`}
              >
                <CardHeader className="text-center p-3 md:p-6 pb-2 md:pb-4">
                  <div className={`w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-white/5 flex items-center justify-center mx-auto mb-2 ${link.color}`}>
                    <Icon className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <CardTitle className="text-white text-sm md:text-base">{link.title}</CardTitle>
                  {link.stats && (
                    <span className={`text-xs ${isDisabled ? "text-gray-500" : "text-gray-400"}`}>
                      {link.stats} {link.title === "GitHub" ? "stars" : link.title === "YouTube" ? "subs" : link.title === "Facebook Group" ? "members" : ""}
                    </span>
                  )}
                </CardHeader>
                <CardContent className="text-center p-3 md:p-6 pt-0">
                  <CardDescription className="text-gray-400 mb-3 text-xs md:text-sm line-clamp-2">
                    {link.description}
                  </CardDescription>
                  {isDisabled ? (
                    <Button
                      size="sm"
                      variant="outline"
                      disabled
                      className="w-full text-xs md:text-sm border-gray-600 text-gray-500 cursor-not-allowed"
                    >
                      {link.cta}
                    </Button>
                  ) : (
                    <Button
                      asChild
                      size="sm"
                      variant={link.highlight ? "default" : "outline"}
                      className={`w-full text-xs md:text-sm ${
                        link.highlight
                          ? "bg-[#F1ECEC] hover:bg-white text-zinc-900 font-semibold"
                          : "border-zinc-600 text-[#F1ECEC] hover:bg-zinc-800"
                      }`}
                    >
                      <Link href={link.href} target="_blank" rel="noopener noreferrer">
                        {link.cta}
                      </Link>
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA - Tham gia Facebook Group */}
        <div className="mt-8 md:mt-12 max-w-2xl mx-auto">
          <Card className="bg-gradient-to-r from-zinc-800/50 to-transparent border-zinc-700">
            <CardContent className="p-4 md:p-6">
              <div className="flex items-start gap-3 md:gap-4">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-zinc-700 flex items-center justify-center flex-shrink-0">
                  <Pin className="w-4 h-4 md:w-5 md:h-5 text-[#F1ECEC]" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-base md:text-lg mb-1 md:mb-2 text-[#F1ECEC]">Bắt đầu ngay hôm nay!</h3>
                  <p className="text-gray-400 text-xs md:text-sm mb-3 md:mb-4 line-clamp-2">
                    Tham gia Facebook Group để nhận hỗ trợ, chia sẻ kinh nghiệm, và cập nhật tin tức mới nhất về OpenCode.
                  </p>
                  <Button asChild size="sm" className="bg-[#F1ECEC] hover:bg-white text-zinc-900 font-semibold">
                    <Link 
                      href="https://www.facebook.com/groups/opencode.io.vn" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      Tham gia Facebook Group →
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
