import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { ServiceCard } from "@/components/services/ServiceCard";
import { ProcessTimeline } from "@/components/services/ProcessTimeline";
import { siteConfig } from "@/lib/seo-config";

export const metadata: Metadata = {
  title: "Dịch vụ triển khai OpenChamber cho doanh nghiệp | OpenChamber.vn",
  description:
    "Cài đặt, tùy chỉnh AI agents, đào tạo team sử dụng OpenChamber. Triển khai trong 3-7 ngày, hỗ trợ sau bàn giao.",
  alternates: {
    canonical: `${siteConfig.url}/dich-vu`,
  },
  openGraph: {
    title: "Dịch vụ triển khai OpenChamber cho doanh nghiệp",
    description:
      "Cài đặt, tùy chỉnh AI agents, đào tạo team sử dụng OpenChamber. Triển khai trong 3-7 ngày, hỗ trợ sau bàn giao.",
    url: `${siteConfig.url}/dich-vu`,
    images: [
      {
        url: "/og-default.svg",
        width: 1200,
        height: 630,
        alt: "Dịch vụ triển khai OpenChamber",
      },
    ],
  },
};

const services = [
  {
    iconName: "Settings",
    title: "Cài đặt & Cấu hình",
    subtitle: "Nền tảng sẵn sàng trong 48 giờ",
    description:
      "Thiết lập OpenChamber trên máy tính hoặc server của bạn. Cấu hình AI providers, tạo tài khoản team và kết nối với các tools hiện có.",
    features: [
      "Setup OpenChamber trên máy tính/server",
      "Cấu hình AI provider (Claude, OpenAI, Gemini)",
      "Tạo tài khoản cho toàn bộ team",
      "Kết nối tools hiện có (Lark, Zalo, Email)",
      "Kiểm tra và tối ưu hiệu suất ban đầu",
    ],
    time: "1-2 ngày",
    price: "Liên hệ",
    highlight: false,
    ctaText: "Tư vấn gói này",
    ctaHref: "/lien-he",
  },
  {
    iconName: "Bot",
    title: "Tạo AI Agents tùy chỉnh",
    subtitle: "AI làm việc đúng nghiệp vụ của bạn",
    description:
      "Phân tích quy trình từng phòng ban và xây dựng AI agents chuyên biệt. Từ sales bot đến hỗ trợ khách hàng, xử lý đơn hàng tự động.",
    features: [
      "Phân tích nghiệp vụ từng phòng ban",
      "Tạo AI agents chuyên biệt (Sales, HR, Marketing, Kế toán...)",
      "Viết skills và commands riêng cho doanh nghiệp",
      "Tích hợp dữ liệu nội bộ (LarkBase, CRM, ERP)",
      "Testing và điều chỉnh trước khi bàn giao",
    ],
    time: "3-5 ngày",
    price: "Liên hệ",
    highlight: true,
    ctaText: "Tư vấn gói này",
    ctaHref: "/lien-he",
  },
  {
    iconName: "GraduationCap",
    title: "Đào tạo & Hỗ trợ",
    subtitle: "Team tự tin dùng AI hàng ngày",
    description:
      "Đào tạo thực tế tại chỗ hoặc online. Tài liệu tiếng Việt chi tiết. Hỗ trợ liên tục qua Zalo/Lark sau khi bàn giao.",
    features: [
      "Đào tạo tại chỗ hoặc online",
      "Tài liệu hướng dẫn bằng tiếng Việt",
      "Hỗ trợ sau triển khai qua Zalo/Lark",
      "Cập nhật phiên bản mới",
      "Workshop prompt engineering thực tế",
    ],
    time: "Liên tục",
    price: "Liên hệ",
    highlight: false,
    ctaText: "Tư vấn gói này",
    ctaHref: "/lien-he",
  },
];

export default function DichVuPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Header />
      <main className="pt-14 md:pt-16">
        {/* Small Hero */}
        <section className="relative py-16 md:py-24 overflow-hidden">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#F1ECEC]/5 via-transparent to-transparent" />
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-[#F1ECEC]/5 rounded-full blur-3xl" />
            <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-zinc-700/10 rounded-full blur-3xl" />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F1ECEC]/10 border border-[#F1ECEC]/20 mb-6">
                <span className="text-[#F1ECEC] text-sm font-medium">
                  Dịch vụ
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 md:mb-6">
                Dịch vụ triển khai{" "}
                <span className="text-[#F1ECEC]">OpenChamber</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                Từ tư vấn đến đào tạo, chúng tôi đồng hành cùng bạn trên hành
                trình đưa AI vào doanh nghiệp.
              </p>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-16 md:py-24 bg-[#0a0a0a]">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-2 mb-4 md:mb-6">
              <span className="text-[#F1ECEC] text-xl md:text-2xl">❯</span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                Gói dịch vụ
              </h2>
            </div>
            <p className="text-gray-400 text-base md:text-lg mb-12 md:mb-16 max-w-2xl">
              Chọn gói phù hợp với nhu cầu. Có thể kết hợp nhiều gói hoặc yêu cầu
              giải pháp riêng.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
              {services.map((service, index) => (
                <ServiceCard key={index} {...service} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Process Timeline */}
        <ProcessTimeline />

        {/* Summary Timeline Table */}
        <section className="py-16 md:py-24 bg-[#0a0a0a]">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-2 mb-4 md:mb-6">
              <span className="text-[#F1ECEC] text-xl md:text-2xl">❯</span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                Tổng quan timeline & chi phí
              </h2>
            </div>
            <p className="text-gray-400 text-base md:text-lg mb-12 md:mb-16 max-w-2xl">
              Bảng tóm tắt thời gian và chi phí ước tính cho từng giai đoạn.
            </p>

            <div className="max-w-4xl mx-auto overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-4 px-4 text-[#F1ECEC] font-semibold text-sm">
                      Giai đoạn
                    </th>
                    <th className="text-left py-4 px-4 text-[#F1ECEC] font-semibold text-sm">
                      Thời gian
                    </th>
                    <th className="text-left py-4 px-4 text-[#F1ECEC] font-semibold text-sm">
                      Chi phí
                    </th>
                    <th className="text-left py-4 px-4 text-[#F1ECEC] font-semibold text-sm">
                      Trạng thái
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4 text-white font-medium">
                      Khảo sát nhu cầu
                    </td>
                    <td className="py-4 px-4 text-gray-400 text-sm">
                      30 phút
                    </td>
                    <td className="py-4 px-4 text-green-400 text-sm font-medium">
                      Miễn phí
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-green-500/10 text-green-400 text-xs font-medium">
                        Bắt đầu
                      </span>
                    </td>
                  </tr>
                  <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4 text-white font-medium">
                      Đề xuất giải pháp
                    </td>
                    <td className="py-4 px-4 text-gray-400 text-sm">
                      1-2 ngày
                    </td>
                    <td className="py-4 px-4 text-green-400 text-sm font-medium">
                      Miễn phí
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-medium">
                        Planning
                      </span>
                    </td>
                  </tr>
                  <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4 text-white font-medium">
                      Cài đặt hệ thống
                    </td>
                    <td className="py-4 px-4 text-gray-400 text-sm">
                      1-2 ngày
                    </td>
                    <td className="py-4 px-4 text-gray-300 text-sm">
                      Theo gói đã chọn
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-medium">
                        Setup
                      </span>
                    </td>
                  </tr>
                  <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4 text-white font-medium">
                      Tùy chỉnh AI agents
                    </td>
                    <td className="py-4 px-4 text-gray-400 text-sm">
                      3-5 ngày
                    </td>
                    <td className="py-4 px-4 text-gray-300 text-sm">
                      Theo gói đã chọn
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-400 text-xs font-medium">
                        Development
                      </span>
                    </td>
                  </tr>
                  <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4 text-white font-medium">
                      Đào tạo team
                    </td>
                    <td className="py-4 px-4 text-gray-400 text-sm">
                      2-3 ngày
                    </td>
                    <td className="py-4 px-4 text-gray-300 text-sm">
                      Theo gói đã chọn
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-medium">
                        Training
                      </span>
                    </td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4 text-white font-medium">
                      Bàn giao & Hỗ trợ
                    </td>
                    <td className="py-4 px-4 text-gray-400 text-sm">
                      Liên tục
                    </td>
                    <td className="py-4 px-4 text-gray-300 text-sm">
                      Theo gói hỗ trợ
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium">
                        Ongoing
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-8 max-w-4xl mx-auto p-4 md:p-6 rounded-xl bg-[#F1ECEC]/5 border border-[#F1ECEC]/10">
              <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                <strong className="text-[#F1ECEC]">Tổng thời gian triển khai:</strong>{" "}
                3-7 ngày tùy quy mô và độ phức tạp. Gói cơ bản (cài đặt + đào
                tạo) hoàn thành trong 3 ngày. Gói nâng cao (thêm AI agents tùy
                chỉnh) từ 5-7 ngày.
              </p>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
