import { PricingCards } from "@/components/pricing/PricingCards";
import { PricingComparison } from "@/components/pricing/PricingComparison";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { BreadcrumbJsonLd, FAQJsonLd } from "@/components/seo/JsonLd";

export const metadata = {
  title: "Bảng giá dịch vụ OpenChamber | Từ setup cơ bản đến managed service",
  description:
    "3 gói dịch vụ triển khai OpenChamber: Cơ Bản, Nâng Cao, Doanh Nghiệp. Tiết kiệm đến 80% so với Cursor/ChatGPT Teams.",
};

const faqJsonLdData = [
  {
    question: "Có phí ẩn không?",
    answer: "Không. Giá công khai là trọn gói. Bạn chỉ trả thêm phí API cho AI provider (Claude, OpenAI...) theo lượng sử dụng thực tế, trung bình $3-5/người/tháng.",
  },
  {
    question: "Phí API AI là gì?",
    answer: "Khi dùng AI như Claude hoặc ChatGPT, bạn trả phí theo số lượng câu hỏi/gửi API. Đây là phí trả trực tiếp cho nhà cung cấp AI, không phải cho chúng tôi. Trung bình khoảng $3-5/người/tháng.",
  },
  {
    question: "Có thể nâng cấp gói không?",
    answer: "Có. Bạn có thể nâng cấp từ Gói Cơ Bản lên Gói Nâng Cao hoặc Doanh Nghiệp bất cứ lúc nào. Chúng tôi sẽ hỗ trợ migrate và chỉ tính phần chênh lệch.",
  },
];

export default function PricingPage() {
  return (
    <main>
      <BreadcrumbJsonLd
        items={[
          { name: "Trang chủ", url: "/" },
          { name: "Bảng giá", url: "/bang-gia" },
        ]}
      />
      <FAQJsonLd questions={faqJsonLdData} />

      {/* Hero section */}
      <section className="py-16 md:py-24 bg-[#0a0a0a]">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
              Bảng giá dịch vụ
            </h1>
            <p className="text-gray-400 text-lg md:text-xl leading-relaxed">
              Triển khai OpenChamber cho team của bạn.{" "}
              <span className="text-[#F1ECEC]">
                Tiết kiệm đến 80%
              </span>{" "}
              so với ChatGPT Teams ($25/người/tháng) hoặc Cursor Business ($20/người/tháng).
            </p>
          </div>
        </div>
      </section>

      {/* Pricing cards */}
      <PricingCards />

      {/* Comparison table */}
      <PricingComparison />

      {/* FAQ */}
      <FAQSection />

      {/* Final CTA */}
      <FinalCTA />
    </main>
  );
}
