"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { docsNavConfig } from "@/lib/docs-config";
import { Menu, X, ChevronLeft } from "lucide-react";

export function DocsMobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-zinc-800 text-white"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        <span>Menu</span>
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />

          {/* Menu Panel */}
          <div className="fixed inset-x-0 top-0 z-50 bg-zinc-900 border-b border-zinc-700 shadow-2xl max-h-[85vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-4 border-b border-zinc-800">
              <Link href="/" className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-zinc-700 to-zinc-800 border border-zinc-600 flex items-center justify-center">
                  <span className="text-lg">⚡</span>
                </div>
                <span className="font-bold text-[#F1ECEC]">OpenCode</span>
                <span className="text-xs bg-zinc-700/30 text-zinc-300 px-2 py-0.5 rounded">
                  Docs
                </span>
              </Link>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-lg bg-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="px-4 py-4">
              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-4 text-sm"
              >
                <ChevronLeft className="w-4 h-4" />
                Quay lại trang chủ
              </Link>

              {/* Navigation Sections */}
              <nav className="space-y-6">
                {docsNavConfig.sidebarNav.map((section) => (
                  <div key={section.title}>
                    <h3 className="text-xs uppercase tracking-wider text-zinc-500 font-semibold mb-3">
                      {section.title}
                    </h3>
                    <div className="space-y-1">
                      {section.items.map((item) => {
                        const isActive =
                          pathname === item.href ||
                          (item.href !== "/docs" &&
                            pathname.startsWith(item.href));
                        const Icon = item.icon;

                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsOpen(false)}
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-base transition-all ${
                              isActive
                                ? "bg-zinc-700/30 text-[#F1ECEC] border border-zinc-600"
                                : "text-zinc-300 hover:text-white hover:bg-zinc-800"
                            }`}
                          >
                            {Icon && <Icon className="w-4 h-4 shrink-0" />}
                            <span>{item.title}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </nav>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
