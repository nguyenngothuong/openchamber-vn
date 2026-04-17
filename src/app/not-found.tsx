import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft, Search, MessageCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        {/* 404 Number */}
        <div className="mb-6">
          <span className="text-[120px] md:text-[180px] font-bold leading-none bg-gradient-to-b from-zinc-600 to-zinc-800 bg-clip-text text-transparent">
            404
          </span>
        </div>

        {/* Icon */}
        <div className="mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-zinc-700 to-zinc-800 border border-zinc-600">
            <span className="text-3xl">🚧</span>
          </div>
        </div>

        {/* Message */}
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-3">
          Trang đang được xây dựng
        </h1>
        <p className="text-zinc-400 mb-8 leading-relaxed">
          Trang bạn tìm kiếm chưa sẵn sàng hoặc không tồn tại. 
          Chúng tôi đang nỗ lực hoàn thiện nội dung.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
          <Button
            asChild
            className="bg-[#F1ECEC] hover:bg-white text-zinc-900 font-semibold"
          >
            <Link href="/">
              <Home className="w-4 h-4 mr-2" />
              Về trang chủ
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:text-white"
          >
            <Link href="/docs">
              <Search className="w-4 h-4 mr-2" />
              Xem tài liệu
            </Link>
          </Button>
        </div>

        {/* Help Link */}
        <p className="text-sm text-zinc-500">
          Cần hỗ trợ?{" "}
          <Link
            href="https://www.facebook.com/groups/opencode.io.vn"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#F1ECEC] hover:underline inline-flex items-center gap-1"
          >
            <MessageCircle className="w-3 h-3" />
            Liên hệ cộng đồng
          </Link>
        </p>

        {/* Decorative Terminal */}
        <div className="mt-12 p-4 bg-zinc-900 rounded-lg border border-zinc-800 text-left font-mono text-sm">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            <span className="text-zinc-500 text-xs ml-2">terminal</span>
          </div>
          <div className="text-zinc-500">
            <span className="text-green-400">$</span> opencode --help
          </div>
          <div className="text-zinc-400 mt-1">
            <span className="text-zinc-500"># Đang cập nhật...</span>
          </div>
          <div className="text-zinc-400 mt-1">
            <span className="text-zinc-500"># Quay lại sau nhé! 🚀</span>
          </div>
        </div>
      </div>
    </div>
  );
}
