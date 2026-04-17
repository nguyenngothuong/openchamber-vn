import Link from "next/link";
import { Github, Youtube, Facebook } from "lucide-react";

const quickLinks = [
  { href: "/", label: "Trang chủ" },
  { href: "/docs", label: "Tài liệu" },
  { href: "/blog", label: "Blog" },
  { href: "/tai-nguyen", label: "Tài nguyên" },
];

const communityLinks = [
  { href: "https://www.facebook.com/groups/opencode.io.vn", label: "Facebook Group" },
  { href: "https://www.youtube.com/@nguyenngothuong", label: "YouTube" },
  { href: "https://github.com/anomalyco/opencode", label: "GitHub" },
  { href: "#", label: "Discord (Coming soon)" },
];

const socialLinks = [
  { icon: Github, href: "https://github.com/anomalyco/opencode", label: "GitHub" },
  { icon: Youtube, href: "https://www.youtube.com/@nguyenngothuong", label: "YouTube" },
  { icon: Facebook, href: "https://www.facebook.com/groups/opencode.io.vn", label: "Facebook" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0a0a0a] py-8 md:py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1 space-y-3 md:space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 md:w-9 md:h-9 rounded-lg bg-gradient-to-br from-zinc-700 to-zinc-800 border border-zinc-600 flex items-center justify-center">
                <span className="text-lg md:text-xl">⚡</span>
              </div>
              <span className="text-lg md:text-xl font-bold text-[#F1ECEC]">OpenCode</span>
              <span className="text-xs text-zinc-500 font-medium">.io.vn</span>
            </div>
            <p className="text-xs md:text-sm text-gray-400">
              Cộng đồng OpenCode Việt Nam. AI Coding Agent cho người Việt.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-[#F1ECEC] transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-3 md:mb-4 text-sm md:text-base text-[#F1ECEC]">Liên kết nhanh</h4>
            <ul className="space-y-2 text-xs md:text-sm text-gray-400">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-[#F1ECEC] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="font-semibold mb-3 md:mb-4 text-sm md:text-base text-[#F1ECEC]">Cộng đồng</h4>
            <ul className="space-y-2 text-xs md:text-sm text-gray-400">
              {communityLinks.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href} 
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="hover:text-[#F1ECEC] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-3 md:mb-4 text-sm md:text-base text-[#F1ECEC]">Tài nguyên</h4>
            <ul className="space-y-2 text-xs md:text-sm text-gray-400">
              <li>
                <Link href="https://github.com/nguyenngothuong/opencode-docs-vi" target="_blank" rel="noopener noreferrer" className="hover:text-[#F1ECEC] transition-colors">
                  Tài liệu tiếng Việt
                </Link>
              </li>
              <li>
                <Link href="https://opencode.ai" target="_blank" rel="noopener noreferrer" className="hover:text-[#F1ECEC] transition-colors">
                  OpenCode Official
                </Link>
              </li>
              <li>
                <Link href="https://github.com/anomalyco/opencode/releases" target="_blank" rel="noopener noreferrer" className="hover:text-[#F1ECEC] transition-colors">
                  Download
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-6 md:mt-8 pt-6 md:pt-8 text-center">
          <p className="text-xs md:text-sm text-gray-500">
            © 2026 OpenCode Vietnam. Built with ❤️ for Vietnamese developers.
          </p>
        </div>
      </div>
    </footer>
  );
}
