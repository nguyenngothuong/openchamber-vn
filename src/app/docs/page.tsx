import { Metadata } from "next";
import Link from "next/link";
import { docsConfig } from "@/lib/docs-config";
import { siteConfig } from "@/lib/seo-config";
import {
  BookOpen,
  Brain,
  Search,
  MessageCircle,
  Download,
  Sparkles,
  Users,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Tài liệu OpenCode tiếng Việt - Hướng dẫn đầy đủ",
  description:
    "Hướng dẫn đầy đủ về OpenCode bằng tiếng Việt. Từ cài đặt, cấu hình, đến sử dụng nâng cao. Personal AI Assistant mã nguồn mở với 63K+ GitHub stars.",
  alternates: {
    canonical: `${siteConfig.url}/docs`,
  },
  openGraph: {
    title: "Tài liệu OpenCode tiếng Việt",
    description: "Hướng dẫn đầy đủ về OpenCode - AI Assistant mã nguồn mở",
    url: `${siteConfig.url}/docs`,
  },
};

const iconMap: Record<string, React.ReactNode> = {
  "opencode-la-gi": <BookOpen className="w-6 h-6" />,
  "he-thong-nho": <Brain className="w-6 h-6" />,
  "tim-kiem": <Search className="w-6 h-6" />,
  "cac-kenh-chat": <MessageCircle className="w-6 h-6" />,
  "cai-dat": <Download className="w-6 h-6" />,
  "features-moi": <Sparkles className="w-6 h-6" />,
  showcase: <Users className="w-6 h-6" />,
};

export default function DocsPage() {
  return (
    <div>
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
        Tài liệu OpenCode tiếng Việt
      </h1>
      <p className="text-lg text-zinc-400 mb-8">
        Hướng dẫn đầy đủ về OpenCode - Personal AI Assistant mã nguồn mở với 63K+
        GitHub stars.
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        {docsConfig.map((doc, index) => (
          <Link
            key={doc.slug}
            href={`/docs/${doc.slug}`}
            className="group block p-6 rounded-xl border border-zinc-800 hover:border-zinc-600 bg-zinc-900/50 hover:bg-zinc-800/50 transition-all"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-zinc-700/20 text-[#F1ECEC] group-hover:bg-zinc-700/40 transition-colors">
                {iconMap[doc.slug]}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs text-zinc-500">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="text-lg font-semibold text-white group-hover:text-[#F1ECEC] transition-colors">
                    {doc.title}
                  </h2>
                </div>
                <p className="text-sm text-zinc-400">{doc.description}</p>
              </div>
              <ArrowRight className="w-5 h-5 text-zinc-600 group-hover:text-[#F1ECEC] group-hover:translate-x-1 transition-all" />
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-12 p-6 rounded-xl border border-zinc-800 bg-gradient-to-r from-zinc-800/50 to-transparent">
        <h3 className="text-lg font-semibold text-white mb-2">
          Bắt đầu nhanh
        </h3>
        <p className="text-zinc-400 mb-4">
          Nếu bạn mới bắt đầu, hãy đọc{" "}
          <Link
            href="/docs/opencode-la-gi"
            className="text-[#F1ECEC] hover:underline"
          >
            OpenCode là gì?
          </Link>{" "}
          trước, sau đó làm theo hướng dẫn{" "}
          <Link href="/docs/cai-dat" className="text-[#F1ECEC] hover:underline">
            Cài đặt
          </Link>
          .
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/docs/opencode-la-gi"
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#F1ECEC] hover:bg-white text-zinc-900 rounded-lg font-semibold transition-colors"
          >
            Bắt đầu đọc
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="https://github.com/anomalyco/opencode"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg font-medium transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
}
