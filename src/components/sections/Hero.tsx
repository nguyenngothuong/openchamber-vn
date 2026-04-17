"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Star, Download, Layers, ChevronDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden">
      {/* Background grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
      
      {/* Background gradient overlay - warm subtle glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-700/10 via-transparent to-transparent" />
      
      {/* Radial glow effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-600/5 via-transparent to-transparent" />
      
      <div className="container mx-auto px-4 pt-20 md:pt-24 pb-12 md:pb-16 text-center relative z-10">
        {/* OpenCode Logo/Icon - Monochrome style */}
        <div className="mb-4 md:mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 rounded-2xl bg-gradient-to-br from-zinc-700 to-zinc-800 border border-zinc-600 shadow-lg shadow-black/50">
            <span className="text-4xl sm:text-5xl md:text-6xl">⚡</span>
          </div>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-2 md:mb-4">
          <span className="text-[#F1ECEC]">
            OpenCode
          </span>
          <span className="block text-2xl sm:text-3xl md:text-4xl mt-2 text-zinc-400">
            AI Coding Agent Mã Nguồn Mở
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-[#F1ECEC] text-base sm:text-lg md:text-xl font-semibold mb-2 md:mb-3">
          Miễn phí. Mạnh mẽ. Hỗ trợ đa model AI.
        </p>
        <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-6 md:mb-8 px-2">
          Thay thế Claude Code với tính năng vượt trội.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center px-4">
          <Button 
            size="lg"
            className="bg-[#F1ECEC] hover:bg-white text-zinc-900 text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 w-full sm:w-auto font-semibold"
            asChild
          >
            <Link href="/docs/cai-dat">
              Bắt đầu miễn phí
            </Link>
          </Button>
          <Button 
            size="lg"
            variant="outline"
            className="border-zinc-600 text-[#F1ECEC] hover:bg-zinc-800 text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 w-full sm:w-auto"
            asChild
          >
            <Link href="/docs">
              Xem Demo
            </Link>
          </Button>
        </div>

        {/* Optional tagline */}
        <p className="text-gray-500 text-xs sm:text-sm mt-4">
          Không cần API key. Dùng Claude, Gemini, GPT ngay.
        </p>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-8 mt-8 md:mt-12 text-xs sm:text-sm text-gray-500">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-500" />
            <span className="font-semibold text-white">60K+</span>
            <span>GitHub Stars</span>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-zinc-400" />
            <span className="font-semibold text-white">4M+</span>
            <span>Downloads</span>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-zinc-400" />
            <span className="font-semibold text-white">7+</span>
            <span>AI Providers</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-5 h-5 md:w-6 md:h-6 text-gray-500" />
      </div>
    </section>
  );
}
