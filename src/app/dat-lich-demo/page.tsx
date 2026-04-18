import { Metadata } from 'next';
import { Card } from '@/components/ui/card';
import { Phone, MessageCircle, Mail } from 'lucide-react';
import { DatLichDemoForm } from '@/components/demo-booking/DatLichDemoForm';

export const metadata: Metadata = {
  title: "Đặt lịch demo OpenChamber miễn phí | OpenChamber.vn",
  description: "30 phút tư vấn online miễn phí. Tìm hiểu cách OpenChamber giúp doanh nghiệp bạn dùng AI hiệu quả.",
};

export default function DatLichDemoPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#F1ECEC]/5 via-transparent to-transparent" />
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-[#F1ECEC]/5 rounded-full blur-3xl" />
          <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-zinc-700/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
              Đặt lịch demo miễn phí
            </h1>
            <p className="text-lg md:text-xl text-gray-400">
              30 phút tư vấn online, không cam kết
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-8 md:py-16 bg-[#0a0a0a]">
        <div className="container mx-auto px-4">
          <DatLichDemoForm />

          {/* Mobile Contact Info */}
          <div className="lg:hidden mt-8 space-y-4">
            <Card className="bg-zinc-900/50 border-zinc-800 p-6">
              <h3 className="text-lg font-semibold text-white mb-4">
                Liên hệ với chúng tôi
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#F1ECEC]" />
                  <span className="text-white text-sm">0901 234 567</span>
                </div>
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-4 h-4 text-[#F1ECEC]" />
                  <span className="text-white text-sm">@openchamber</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#F1ECEC]" />
                  <span className="text-white text-sm">contact@openchamber.vn</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
