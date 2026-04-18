import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  MessageCircle, 
  TrendingUp, 
  Shield, 
  Users, 
  Bot, 
  Workflow, 
  Award,
  CheckCircle2,
  Sparkles
} from "lucide-react";

export const metadata: Metadata = {
  title: "Về chúng tôi | OpenChamber.vn - Dịch vụ triển khai AI",
  description: "Diginno - đội ngũ chuyên triển khai OpenChamber và giải pháp AI cho doanh nghiệp Việt Nam.",
};

const trustSignals = [
  {
    icon: Bot,
    title: "50+ Doanh nghiệp",
    description: "Đã triển khai AI và automation cho hơn 50 doanh nghiệp Việt",
  },
  {
    icon: Users,
    title: "Đội ngũ kỹ thuật",
    description: "Chuyên sâu về AI, n8n, Lark và các công nghệ automation",
  },
  {
    icon: Award,
    title: "OpenChamber Contributor",
    description: "Là contributor của dự án OpenChamber open-source",
  },
  {
    icon: MessageCircle,
    title: "Hỗ trợ tiếng Việt",
    description: "Tư vấn, triển khai và hỗ trợ hoàn toàn bằng tiếng Việt",
  },
];

const values = [
  {
    icon: TrendingUp,
    title: "Đồng hành",
    description: "Cùng bạn từ tư vấn đến triển khai và vận hành",
  },
  {
    icon: Sparkles,
    title: "Thực tế",
    description: "Giải pháp được kiểm chứng, phù hợp với doanh nghiệp Việt",
  },
  {
    icon: Shield,
    title: "Cam kết",
    description: "Đảm bảo chất lượng và kết quả thực thi",
  },
];

const caseStudies = [
  {
    name: "Công ty A",
    industry: "F&B",
    result: "Tự động hóa 80% quy trình chăm sóc khách hàng",
  },
  {
    name: "Công ty B",
    industry: "E-commerce",
    result: "Giảm 50% thời gian xử lý đơn hàng với AI workflow",
  },
  {
    name: "Công ty C",
    industry: "Logistics",
    result: "AI chatbot hỗ trợ 24/7, tăng 40% satisfaction rate",
  },
];

const techPartners = [
  { name: "OpenChamber", type: " contributor" },
  { name: "Lark", type: " ISV Partner" },
  { name: "Claude", type: "" },
  { name: "OpenAI", type: "" },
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
              Về OpenChamber.vn
            </h1>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Dịch vụ triển khai AI bởi Diginno -{" "}
              <span className="text-[#F1ECEC]">đối tác chuyển đổi số</span> cho doanh nghiệp Việt Nam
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
                Chúng tôi là team tại <span className="text-[#F1ECEC] font-semibold">Diginno</span>, 
                chuyên triển khai giải pháp công nghệ cho doanh nghiệp Việt Nam từ năm 2020.
              </p>
              <p>
                Sau khi sử dụng và đóng góp cho dự án OpenChamber (open-source), 
                chúng tôi nhận ra đây là công cụ AI tốt nhất cho doanh nghiệp - 
                nhưng việc cài đặt và tùy chỉnh vẫn cần kỹ thuật.
              </p>
              <p>
                <span className="text-[#F1ECEC] font-semibold">OpenChamber.vn</span> ra đời 
                để giúp mọi doanh nghiệp tiếp cận AI một cách dễ dàng, an toàn và tiết kiệm.
              </p>
            </div>
          </div>
        </section>

        {/* Trust Signals Section */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold mb-8 md:mb-12 text-center">
              Tại sao chọn chúng tôi?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto">
              {trustSignals.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Card
                    key={index}
                    className="bg-[#111] border-white/10 hover:border-zinc-600 transition-all"
                  >
                    <CardContent className="p-6 text-center">
                      <Icon className="w-10 h-10 mx-auto mb-4 text-[#F1ECEC]" />
                      <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                      <p className="text-gray-400 text-sm">{item.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Case Studies Section */}
        <section className="py-12 md:py-16 bg-[#080808]">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold mb-8 md:mb-12 text-center">
              Case Studies
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 max-w-5xl mx-auto">
              {caseStudies.map((study, index) => (
                <Card
                  key={index}
                  className="bg-[#111] border-white/10 hover:border-zinc-600 transition-all"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-[#F1ECEC]/10 flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-[#F1ECEC]" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-[#F1ECEC]">{study.name}</h3>
                        <p className="text-xs text-gray-500">{study.industry}</p>
                      </div>
                    </div>
                    <p className="text-gray-400 text-sm">{study.result}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold mb-8 md:mb-12 text-center">
              Giá trị cốt lõi
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <Card
                    key={index}
                    className="bg-[#111] border-white/10 hover:border-zinc-600 transition-all"
                  >
                    <CardContent className="p-6 text-center">
                      <Icon className="w-10 h-10 mx-auto mb-4 text-[#F1ECEC]" />
                      <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                      <p className="text-gray-400 text-sm">{value.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Tech Partners Section */}
        <section className="py-12 md:py-16 bg-[#080808]">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-8 md:mb-12">
              Đối tác & Chứng nhận
            </h2>
            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              {techPartners.map((partner, index) => (
                <div
                  key={index}
                  className="px-6 py-3 rounded-lg bg-white/5 border border-white/10"
                >
                  <span className="text-gray-300 font-medium">{partner.name}</span>
                  {partner.type && (
                    <span className="text-gray-500 text-sm ml-1">{partner.type}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Info Section */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">
                Liên hệ với chúng tôi
              </h2>
              <div className="space-y-3 text-gray-400 mb-8">
                <p>Zalo: OpenChamber.vn</p>
                <p>Email: contact@openchamber.vn</p>
                <p>Địa chỉ: TP. Hồ Chí Minh, Việt Nam</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center p-8 md:p-12 bg-white/5 rounded-2xl border border-white/10">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Hãy liên hệ để được tư vấn
              </h2>
              <p className="text-gray-400 mb-8">
                Chúng tôi sẵn sàng giúp bạn bắt đầu với AI một cách dễ dàng
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  asChild
                  size="lg"
                  className="bg-[#F1ECEC] hover:bg-white text-zinc-900 font-semibold"
                >
                  <Link href="/lien-he">
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Liên hệ tư vấn
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white/20 hover:bg-white/10"
                >
                  <Link href="/dich-vu">
                    <Workflow className="w-5 h-5 mr-2" />
                    Xem dịch vụ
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
