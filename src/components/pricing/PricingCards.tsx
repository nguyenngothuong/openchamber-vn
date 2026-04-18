"use client";

import { motion } from "framer-motion";
import { Check, X, Star, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

interface PricingFeature {
  text: string;
  included: boolean;
}

interface PricingPackage {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  priceNote: string;
  suitableFor: string;
  features: PricingFeature[];
  cta: string;
  isPopular: boolean;
}

const packages: PricingPackage[] = [
  {
    id: "starter",
    name: "Khởi đầu",
    subtitle: "Gói Cơ Bản",
    price: "10 - 15 triệu",
    priceNote: "Thanh toán 1 lần",
    suitableFor: "Team 1-5 người, muốn thử AI",
    features: [
      { text: "Cài đặt OpenChamber trên 1 máy", included: true },
      { text: "Cấu hình 1 AI provider", included: true },
      { text: "Tạo tài khoản team", included: true },
      { text: "Đào tạo 1 buổi (2 giờ)", included: true },
      { text: "Hỗ trợ 1 tháng qua Zalo", included: true },
      { text: "AI Agents tùy chỉnh", included: false },
      { text: "Tích hợp Lark/CRM", included: false },
    ],
    cta: "Bắt đầu ngay",
    isPopular: false,
  },
  {
    id: "professional",
    name: "Chuyên nghiệp",
    subtitle: "Gói Nâng Cao",
    price: "25 - 35 triệu",
    priceNote: "Thanh toán 1 lần",
    suitableFor: "Team 5-20 người, muốn AI theo nghiệp vụ",
    features: [
      { text: "Tất cả Gói Cơ Bản", included: true },
      { text: "Setup trên server (cả team dùng)", included: true },
      { text: "Tạo 5 AI Agents tùy chỉnh", included: true },
      { text: "Viết skills/commands riêng", included: true },
      { text: "Kết nối Lark/Zalo/CRM", included: true },
      { text: "Đào tạo 3 buổi", included: true },
      { text: "Hỗ trợ 3 tháng", included: true },
      { text: "Managed hosting", included: false },
    ],
    cta: "Tư vấn ngay",
    isPopular: true,
  },
  {
    id: "enterprise",
    name: "Toàn diện",
    subtitle: "Gói Doanh Nghiệp",
    price: "Liên hệ",
    priceNote: "Theo tháng",
    suitableFor: "Team 20+ người, cần managed service",
    features: [
      { text: "Tất cả Gói Nâng Cao", included: true },
      { text: "Managed hosting server riêng", included: true },
      { text: "AI Agents không giới hạn", included: true },
      { text: "Cập nhật phiên bản tự động", included: true },
      { text: "Hỗ trợ ưu tiên (SLA 4h)", included: true },
      { text: "Training on-demand", included: true },
      { text: "Tùy chỉnh giao diện (branding)", included: true },
    ],
    cta: "Liên hệ tư vấn",
    isPopular: false,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

function PricingCardComponent({ pkg, index }: { pkg: PricingPackage; index: number }) {
  return (
    <motion.div
      variants={cardVariants}
      className="relative"
    >
      <Card
        className={`flex flex-col h-full transition-all duration-300 ${
          pkg.isPopular
            ? "border-[#F1ECEC]/50 bg-[#F1ECEC]/5 shadow-lg shadow-[#F1ECEC]/10 scale-[1.02] lg:scale-105"
            : "border-white/10 bg-white/[0.02] hover:border-white/20"
        }`}
      >
        {/* Popular badge */}
        {pkg.isPopular && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F1ECEC] text-zinc-900 text-xs font-semibold">
              <Star className="w-3 h-3" />
              Phổ biến nhất
            </span>
          </div>
        )}

        <CardHeader className="pb-4">
          {/* Package name */}
          <div className="text-sm text-gray-400 mb-1">{pkg.subtitle}</div>
          <h3 className="text-2xl font-bold text-white">{pkg.name}</h3>

          {/* Price */}
          <div className="mt-4">
            <div className="text-3xl font-bold text-[#F1ECEC]">{pkg.price}</div>
            <div className="text-sm text-gray-400 mt-1">{pkg.priceNote}</div>
          </div>

          {/* Suitable for */}
          <p className="text-sm text-gray-400 mt-3">
            Phù hợp: <span className="text-gray-300">{pkg.suitableFor}</span>
          </p>
        </CardHeader>

        <CardContent className="flex-1">
          <ul className="space-y-3">
            {pkg.features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-3">
                {feature.included ? (
                  <Check className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                ) : (
                  <X className="w-5 h-5 text-gray-600 shrink-0 mt-0.5" />
                )}
                <span
                  className={`text-sm ${
                    feature.included ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  {feature.text}
                </span>
              </li>
            ))}
          </ul>
        </CardContent>

        <CardFooter className="pt-6 border-t border-white/10">
          <Button
            asChild
            size="lg"
            className={`w-full ${
              pkg.isPopular
                ? "bg-[#F1ECEC] text-zinc-900 hover:bg-[#F1ECEC]/90"
                : "bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            <Link href="/lien-he">
              {pkg.cta}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}

export function PricingCards() {
  return (
    <section id="pricing" className="py-16 md:py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-[#F1ECEC] text-xl md:text-2xl">❯</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              Bảng giá & Gói dịch vụ
            </h2>
          </div>
          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
            3 gói dịch vụ triển khai OpenChamber. Tiết kiệm đến 80% so với Cursor/ChatGPT Teams.
          </p>
        </motion.div>

        {/* Pricing cards grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-4 max-w-6xl mx-auto"
        >
          {packages.map((pkg, index) => (
            <PricingCardComponent key={pkg.id} pkg={pkg} index={index} />
          ))}
        </motion.div>

        {/* Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-8 text-sm text-gray-500"
        >
          <p>
            💡 Phí API AI (Claude, OpenAI...) tính theo lượng sử dụng thực tế.
            Trung bình <span className="text-gray-400">$3-5/người/tháng</span>.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
