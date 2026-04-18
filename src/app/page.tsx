import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { PainPoints } from "@/components/sections/PainPoints";
import { Features } from "@/components/sections/Features";
import { ComparisonTable } from "@/components/sections/ComparisonTable";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { FAQJsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/seo-config";

export const metadata: Metadata = {
  title: "OpenCode - Cộng đồng OpenCode Việt Nam | AI Assistant Mã Nguồn Mở",
  description:
    "OpenCode - AI Assistant mã nguồn mở với 97K+ GitHub stars. Chạy local, nhớ vĩnh viễn, chat qua Zalo/Telegram/WhatsApp/Discord/Feishu. Hướng dẫn tiếng Việt đầy đủ, cộng đồng hỗ trợ nhiệt tình.",
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    title: "OpenCode - Cộng đồng OpenCode Việt Nam",
    description:
      "AI Assistant mã nguồn mở, nhớ vĩnh viễn, tích hợp 15+ kênh chat. Hướng dẫn tiếng Việt.",
    url: siteConfig.url,
    images: [
      {
        url: "/og-default.svg",
        width: 1200,
        height: 630,
        alt: "OpenCode - Cộng đồng OpenCode Việt Nam",
      },
    ],
  },
};

// FAQ data for structured data
const faqData = [
  {
    question: "OpenCode là gì?",
    answer:
      "OpenCode là AI Assistant mã nguồn mở giống ChatGPT, nhưng chạy trên máy tính của bạn và nhớ vĩnh viễn mọi thứ bạn nói. Có hơn 97,000 GitHub stars.",
  },
  {
    question: "OpenCode có miễn phí không?",
    answer:
      "OpenCode hoàn toàn miễn phí và mã nguồn mở (MIT License). Bạn chỉ cần trả tiền API cho Claude hoặc GPT, hoặc dùng Ollama local miễn phí 100%.",
  },
  {
    question: "OpenCode hỗ trợ những kênh chat nào?",
    answer:
      "OpenCode hỗ trợ 15+ kênh: WhatsApp, Telegram, Discord, Slack, Zalo, LINE, iMessage, Signal, Matrix, MS Teams, Feishu/Lark (sắp có), và nhiều hơn nữa.",
  },
  {
    question: "Có hướng dẫn tiếng Việt không?",
    answer:
      "Có! OpenCode.io.vn cung cấp hướng dẫn tiếng Việt đầy đủ từ cài đặt đến sử dụng nâng cao. Cộng đồng Facebook hỗ trợ nhiệt tình.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <FAQJsonLd questions={faqData} />
      <Header />
      <main>
        <Hero />
        <PainPoints />
        <Features />
        <ComparisonTable />
        <HowItWorks />
        <FAQSection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
