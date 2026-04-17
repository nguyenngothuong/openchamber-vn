import { Metadata } from "next";
import { siteConfig } from "@/lib/seo-config";

export const metadata: Metadata = {
  title: "Tài nguyên - Kho GitHub Repos từ Cộng đồng",
  description:
    "Kho tài nguyên OpenCode - MCP servers, commands, skills, configs và templates từ cộng đồng Việt Nam. Tất cả miễn phí và open source.",
  keywords: [
    "opencode resources",
    "mcp servers",
    "opencode skills",
    "opencode commands",
    "opencode configs",
    "github repos",
    "ai tools vietnam",
  ],
  openGraph: {
    title: "Tài nguyên OpenCode - Kho GitHub Repos từ Cộng đồng",
    description:
      "MCP servers, commands, skills, configs và templates từ cộng đồng OpenCode Việt Nam. Miễn phí và open source.",
    url: `${siteConfig.url}/tai-nguyen`,
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tài nguyên OpenCode - Kho GitHub Repos",
    description: "MCP servers, commands, skills, configs từ cộng đồng Việt Nam",
  },
  alternates: {
    canonical: `${siteConfig.url}/tai-nguyen`,
  },
};

export default function TaiNguyenLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
