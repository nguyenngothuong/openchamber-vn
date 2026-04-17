import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Github, Youtube, Facebook, Users, Video, Settings, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Về chúng tôi - OpenCode Vietnam",
  description:
    "Tìm hiểu về OpenCode Vietnam - cộng đồng developer Việt Nam sử dụng AI coding agent mã nguồn mở",
};

const values = [
  {
    icon: "🌟",
    title: "Mở & Miễn phí",
    description: "Tất cả tài nguyên đều free và open source",
  },
  {
    icon: "🤝",
    title: "Cộng đồng",
    description: "Học hỏi và chia sẻ cùng nhau",
  },
  {
    icon: "🚀",
    title: "Thực chiến",
    description: "Focus vào use cases thực tế, không lý thuyết suông",
  },
  {
    icon: "🇻🇳",
    title: "Bản địa hóa",
    description: "Tài liệu, hỗ trợ hoàn toàn bằng tiếng Việt",
  },
];

const stats = [
  { icon: Users, value: "100+", label: "Thành viên" },
  { icon: Video, value: "10+", label: "Video tutorials" },
  { icon: Settings, value: "20+", label: "Configs chia sẻ" },
  { icon: Sparkles, value: "30+", label: "Skills tạo" },
];

export default function VeChungToiPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Header />
      <main className="pt-16 md:pt-20">
        {/* Hero Section */}
        <section className="py-16 md:py-24 text-center">
          <div className="container mx-auto px-4">
            <div className="inline-flex items-center justify-center w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-gradient-to-br from-zinc-700 to-zinc-800 border border-zinc-600 shadow-lg shadow-black/50 mb-4">
              <span className="text-4xl md:text-5xl">⚡</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6">
              Về OpenCode Vietnam
            </h1>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Cộng đồng developer Việt Nam sử dụng và đóng góp cho OpenCode - AI
              coding agent mã nguồn mở phổ biến nhất thế giới.
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-12 md:py-16 bg-[#080808]">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">
              Câu chuyện của chúng tôi
            </h2>
            <div className="space-y-4 text-gray-300 text-base md:text-lg leading-relaxed">
              <p>
                OpenCode Vietnam bắt đầu từ nhu cầu thực tế: Developer Việt cần
                một công cụ AI coding mạnh mẽ, miễn phí, và có tài liệu tiếng
                Việt.
              </p>
              <p>
                Từ một video YouTube chia sẻ cách dùng OpenCode, cộng đồng đã
                phát triển với hàng trăm thành viên, tạo ra configs, skills, và
                tutorials riêng cho developer Việt Nam.
              </p>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">Sứ mệnh</h2>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Giúp developer Việt Nam tiếp cận AI coding hiệu quả nhất, hoàn
              toàn miễn phí và bằng tiếng Việt.
            </p>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-12 md:py-16 bg-[#080808]">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold mb-8 md:mb-12 text-center">
              Giá trị cốt lõi
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto">
              {values.map((value, index) => (
                <Card
                  key={index}
                  className="bg-[#111] border-white/10 hover:border-zinc-600 transition-all"
                >
                  <CardContent className="p-6 text-center">
                    <span className="text-4xl mb-4 block">{value.icon}</span>
                    <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                    <p className="text-gray-400 text-sm">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={index}
                    className="text-center p-6 rounded-xl bg-white/5 border border-white/10"
                  >
                    <Icon className="w-8 h-8 mx-auto mb-3 text-[#F1ECEC]" />
                    <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Founder Section */}
        <section className="py-12 md:py-16 bg-[#080808]">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-8">Founder</h2>
            <div className="max-w-sm mx-auto">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-zinc-700 to-zinc-800 border border-zinc-600 mx-auto mb-4 flex items-center justify-center">
                <span className="text-4xl md:text-5xl">👨‍💻</span>
              </div>
              <h3 className="text-xl md:text-2xl font-semibold mb-2">
                Nguyen Ngo Thuong
              </h3>
              <p className="text-gray-400 mb-4">Founder & Maintainer</p>
              <div className="flex justify-center gap-4">
                <Link
                  href="https://github.com/nguyenngothuong"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="w-6 h-6" />
                </Link>
                <Link
                  href="https://www.youtube.com/@nguyenngothuong"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-red-500 transition-colors"
                  aria-label="YouTube"
                >
                  <Youtube className="w-6 h-6" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center p-8 md:p-12 bg-white/5 rounded-2xl border border-white/10">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Tham gia cùng chúng tôi
              </h2>
              <p className="text-gray-400 mb-8">
                Bạn muốn đóng góp? Viết bài, chia sẻ config, hoặc dịch docs?
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  asChild
                  size="lg"
                  className="bg-[#F1ECEC] hover:bg-white text-zinc-900 font-semibold"
                >
                  <Link
                    href="https://www.facebook.com/groups/opencode.io.vn"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Facebook className="w-5 h-5 mr-2" />
                    Tham gia Facebook Group
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white/20 hover:bg-white/10"
                >
                  <Link
                    href="https://github.com/anomalyco/opencode"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="w-5 h-5 mr-2" />
                    Xem GitHub
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
