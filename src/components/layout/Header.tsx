"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/", label: "Trang chủ" },
  { href: "/docs", label: "Tài liệu" },
  { href: "/ai-store", label: "AI Store" },
  { href: "/blog", label: "Blog" },
  { href: "/tai-nguyen", label: "Tài nguyên" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#0a0a0a]/95 backdrop-blur-md">
      <div className="container mx-auto px-4 h-14 md:h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-1.5 md:gap-2">
          <div className="w-8 h-8 md:w-9 md:h-9 rounded-lg bg-gradient-to-br from-zinc-700 to-zinc-800 border border-zinc-600 flex items-center justify-center">
            <span className="text-lg md:text-xl">⚡</span>
          </div>
          <span className="text-lg md:text-xl font-bold text-[#F1ECEC]">OpenCode</span>
          <span className="text-[10px] md:text-xs text-zinc-500 font-medium">.io.vn</span>
        </Link>
        
        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href} 
              className="text-sm text-gray-400 hover:text-[#F1ECEC] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* Desktop CTA */}
          <Button 
            asChild
            size="sm"
            className="hidden sm:flex bg-[#F1ECEC] hover:bg-white text-zinc-900 text-sm font-semibold"
          >
            <Link href="/docs/cai-dat">
              Bắt đầu ngay
            </Link>
          </Button>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0a0a0a]/95 backdrop-blur-md">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link 
                key={link.href}
                href={link.href} 
                className="text-gray-400 hover:text-[#F1ECEC] transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Button 
              asChild
              className="bg-[#F1ECEC] hover:bg-white text-zinc-900 mt-2 w-full font-semibold"
            >
              <Link href="/docs/cai-dat">
                Bắt đầu ngay
              </Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
