"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";

const installCommands = {
  npm: {
    label: "npm",
    commands: [
      "npx opencode",
    ],
  },
  homebrew: {
    label: "Homebrew",
    commands: [
      "brew install opencode-ai/tap/opencode",
      "opencode",
    ],
  },
  manual: {
    label: "Manual",
    commands: [
      "# Download từ GitHub Releases",
      "# https://github.com/anomalyco/opencode/releases",
      "",
      "# Windows: opencode-windows-x64.exe",
      "# macOS: opencode-darwin-arm64",
      "# Linux: opencode-linux-x64",
    ],
  },
  antigravity: {
    label: "Antigravity (Free)",
    commands: [
      "# Cài Antigravity extension cho VS Code/Cursor",
      "# Login với tài khoản Google",
      "# Dùng Claude miễn phí!",
      "",
      "npx opencode --provider antigravity",
    ],
  },
};

export function QuickStart() {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState("npm");

  const copyToClipboard = (text: string) => {
    const cleanText = text
      .split("\n")
      .filter((line) => !line.startsWith("#") && line.trim())
      .join("\n");
    navigator.clipboard.writeText(cleanText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="quickstart" className="py-16 md:py-24 bg-[#080808]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3">
            Bắt đầu trong 30 giây
          </h2>
          <p className="text-gray-400 text-base sm:text-lg">
            Không cần setup phức tạp. Một lệnh duy nhất, bắt đầu code với AI ngay.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Tabs defaultValue="npm" onValueChange={setActiveTab}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <TabsList className="bg-[#1a1a1a] w-full sm:w-auto overflow-x-auto">
                {Object.entries(installCommands).map(([key, { label }]) => (
                  <TabsTrigger
                    key={key}
                    value={key}
                    className="flex-1 sm:flex-none text-xs sm:text-sm whitespace-nowrap data-[state=active]:bg-zinc-700 data-[state=active]:text-[#F1ECEC]"
                  >
                    {label}
                  </TabsTrigger>
                ))}
              </TabsList>

              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  copyToClipboard(
                    installCommands[activeTab as keyof typeof installCommands].commands.join("\n")
                  )
                }
                className="border-zinc-600 text-[#F1ECEC] hover:bg-zinc-800 w-full sm:w-auto"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 mr-1" /> Đã copy
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-1" /> Copy
                  </>
                )}
              </Button>
            </div>

            {Object.entries(installCommands).map(([key, { commands }]) => (
              <TabsContent key={key} value={key}>
                <div className="bg-[#111] rounded-lg border border-white/10 p-4 md:p-6 font-mono text-xs sm:text-sm overflow-x-auto">
                  {commands.map((line, index) => (
                    <div 
                      key={index} 
                      className={`${line.startsWith("#") ? "text-gray-500" : "text-green-400"} whitespace-pre`}
                    >
                      {line.startsWith("#") ? line : line && `$ ${line}`}
                      {!line && <br />}
                    </div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>

          <p className="text-center text-gray-500 text-xs sm:text-sm mt-4 md:mt-6">
            Hoạt động trên macOS, Windows & Linux. Yêu cầu Node.js 20+.
          </p>
        </div>
      </div>
    </section>
  );
}
