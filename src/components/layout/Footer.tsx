import Link from "next/link";
import { Github, Youtube, Facebook } from "lucide-react";

const quickLinks = [
  { href: "/dich-vu", label: "Dịch vụ" },
  { href: "/bang-gia", label: "Bảng giá" },
  { href: "/blog", label: "Blog" },
  { href: "/lien-he", label: "Liên hệ" },
];

const supportLinks = [
  { href: "/ho-tro", label: "Hỗ trợ" },
  { href: "/dieu-khoan", label: "Điều khoản sử dụng" },
  { href: "/bao-mat", label: "Chính sách bảo mật" },
  { href: "/faq", label: "Câu hỏi thường gặp" },
];

const socialLinks = [
  { icon: Github, href: "https://github.com/openchamber-vn", label: "GitHub" },
  { icon: Youtube, href: "https://youtube.com/@openchamber", label: "YouTube" },
  { icon: Facebook, href: "https://facebook.com/openchamber.vn", label: "Facebook" },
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
              <span className="text-lg md:text-xl font-bold text-[#F1ECEC]">OpenChamber</span>
              <span className="text-xs text-zinc-500 font-medium">.vn</span>
            </div>
            <p className="text-xs md:text-sm text-gray-400">
              Giải pháp AI Automation & Setup cho doanh nghiệp Việt.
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

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-3 md:mb-4 text-sm md:text-base text-[#F1ECEC]">Hỗ trợ</h4>
            <ul className="space-y-2 text-xs md:text-sm text-gray-400">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href} 
                    className="hover:text-[#F1ECEC] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Dịch vụ AI */}
          <div>
            <h4 className="font-semibold mb-3 md:mb-4 text-sm md:text-base text-[#F1ECEC]">Dịch vụ AI</h4>
            <ul className="space-y-2 text-xs md:text-sm text-gray-400">
              <li>
                <Link href="/dich-vu#ai-agents" className="hover:text-[#F1ECEC] transition-colors">
                  AI Agents Setup
                </Link>
              </li>
              <li>
                <Link href="/dich-vu#automation" className="hover:text-[#F1ECEC] transition-colors">
                  Workflow Automation
                </Link>
              </li>
              <li>
                <Link href="/dich-vu#consulting" className="hover:text-[#F1ECEC] transition-colors">
                  Tư vấn chuyển đổi số
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-6 md:mt-8 pt-6 md:pt-8 text-center">
          <p className="text-xs md:text-sm text-gray-500">
            © {new Date().getFullYear()} OpenChamber.vn. Powered by Diginno.
          </p>
        </div>
      </div>
    </footer>
  );
}
