"use client";

import { motion } from "framer-motion";
import {
  MessageSquare,
  FileText,
  Settings,
  Bot,
  GraduationCap,
  Rocket,
  Clock,
  DollarSign,
} from "lucide-react";

interface ProcessStep {
  number: string;
  title: string;
  desc: string;
  time: string;
  cost: string;
  icon: React.ElementType;
}

const steps: ProcessStep[] = [
  {
    number: "01",
    title: "Khảo sát nhu cầu",
    desc: "Trao đổi trực tiếp để hiểu rõ nghiệp vụ, điểm đau và mục tiêu AI của doanh nghiệp bạn. Đánh giá hệ thống hiện tại và đề xuất hướng đi phù hợp.",
    time: "30 phút",
    cost: "Miễn phí",
    icon: MessageSquare,
  },
  {
    number: "02",
    title: "Đề xuất giải pháp",
    desc: "Gửi báo cáo chi tiết kèm phương án triển khai, timeline và chi phí cụ thể. Điều chỉnh theo phản hồi đến khi bạn hài lòng.",
    time: "1-2 ngày",
    cost: "Miễn phí",
    icon: FileText,
  },
  {
    number: "03",
    title: "Cài đặt hệ thống",
    desc: "Thiết lập OpenChamber trên máy chủ, cấu hình AI providers, tạo tài khoản team, tích hợp với tools hiện có (Lark, Zalo, Email...).",
    time: "1-2 ngày",
    cost: "Theo gói đã chọn",
    icon: Settings,
  },
  {
    number: "04",
    title: "Tùy chỉnh AI agents",
    desc: "Phân tích nghiệp vụ từng phòng ban, xây dựng AI agents chuyên biệt (Sales, HR, Kế toán...), viết skills và commands riêng.",
    time: "3-5 ngày",
    cost: "Theo gói đã chọn",
    icon: Bot,
  },
  {
    number: "05",
    title: "Đào tạo team",
    desc: "Workshop thực tế + mentoring cho nhân viên. Tài liệu hướng dẫn bằng tiếng Việt. Đảm bảo mọi người tự tin sử dụng AI hàng ngày.",
    time: "2-3 ngày",
    cost: "Theo gói đã chọn",
    icon: GraduationCap,
  },
  {
    number: "06",
    title: "Bàn giao & Hỗ trợ",
    desc: "Bàn giao toàn bộ hệ thống, tài liệu. Hỗ trợ qua Zalo/Lark trong giờ hành chính. Cập nhật phiên bản mới và optimize liên tục.",
    time: "Liên tục",
    cost: "Theo gói hỗ trợ",
    icon: Rocket,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
};

export function ProcessTimeline() {
  return (
    <section className="py-16 md:py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="flex items-center gap-2 mb-4 md:mb-6">
          <span className="text-[#F1ECEC] text-xl md:text-2xl">❯</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
            Quy trình triển khai 6 bước
          </h2>
        </div>
        <p className="text-gray-400 text-base md:text-lg mb-12 md:mb-16 max-w-2xl">
          Từ khảo sát đến vận hành — minh bạch về thời gian và chi phí từng giai đoạn.
        </p>

        {/* Desktop: timeline with details */}
        <motion.div
          className="hidden lg:block relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#F1ECEC]/30 via-[#F1ECEC]/50 to-[#F1ECEC]/30" />

          <div className="space-y-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="relative flex gap-6 group"
                >
                  {/* Number circle */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-[#111] border-2 border-[#F1ECEC]/30 flex items-center justify-center group-hover:bg-[#F1ECEC]/20 group-hover:border-[#F1ECEC]/50 transition-all duration-300">
                      <span className="text-[#F1ECEC] font-bold text-lg">
                        {step.number}
                      </span>
                    </div>
                  </div>

                  {/* Step card */}
                  <div className="flex-1 bg-[#111] border border-white/10 rounded-xl p-6 hover:border-[#F1ECEC]/20 transition-all duration-300">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-[#F1ECEC]">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="text-white text-xl font-bold">
                          {step.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-gray-400 text-sm md:text-base mb-4 leading-relaxed">
                      {step.desc}
                    </p>

                    {/* Time & Cost badges */}
                    <div className="flex items-center gap-4 flex-wrap">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F1ECEC]/10 border border-[#F1ECEC]/20">
                        <Clock className="w-3.5 h-3.5 text-[#F1ECEC]" />
                        <span className="text-[#F1ECEC] text-xs font-semibold">
                          {step.time}
                        </span>
                      </div>
                      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                        <DollarSign className="w-3.5 h-3.5 text-gray-400" />
                        <span className="text-gray-300 text-xs font-semibold">
                          {step.cost}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Tablet: simplified timeline */}
        <motion.div
          className="hidden md:lg:hidden lg:grid lg:grid-cols-2 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div key={index} variants={itemVariants}>
                <div className="bg-[#111] border border-white/10 rounded-xl p-6 h-full hover:border-[#F1ECEC]/20 transition-all duration-300 group">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-[#F1ECEC]/10 border border-[#F1ECEC]/30 flex items-center justify-center">
                      <span className="text-[#F1ECEC] font-bold text-sm">
                        {step.number}
                      </span>
                    </div>
                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-[#F1ECEC] group-hover:scale-110 transition-transform">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="text-white text-lg font-bold mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                    {step.desc}
                  </p>
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F1ECEC]/10 border border-[#F1ECEC]/20">
                      <Clock className="w-3 h-3 text-[#F1ECEC]" />
                      <span className="text-[#F1ECEC] text-xs font-semibold">
                        {step.time}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10">
                      <DollarSign className="w-3 h-3 text-gray-400" />
                      <span className="text-gray-300 text-xs font-semibold">
                        {step.cost}
                      </span>
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Mobile: vertical compact */}
        <motion.div
          className="md:hidden space-y-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div key={index} variants={itemVariants} className="relative flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-[#F1ECEC]/10 border-2 border-[#F1ECEC]/30 flex items-center justify-center flex-shrink-0">
                    <span className="text-[#F1ECEC] font-bold text-xs">
                      {step.number}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="w-0.5 flex-1 bg-gradient-to-b from-[#F1ECEC]/30 to-[#F1ECEC]/10 mt-1" />
                  )}
                </div>
                <div className="bg-[#111] border border-white/10 rounded-xl p-4 flex-1 pb-5">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center text-[#F1ECEC]">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <h3 className="text-white text-base font-bold">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-gray-400 text-xs mb-3 leading-relaxed">
                    {step.desc}
                  </p>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F1ECEC]/10 border border-[#F1ECEC]/20">
                      <Clock className="w-2.5 h-2.5 text-[#F1ECEC]" />
                      <span className="text-[#F1ECEC] text-[10px] font-semibold">
                        {step.time}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/5 border border-white/10">
                      <DollarSign className="w-2.5 h-2.5 text-gray-400" />
                      <span className="text-gray-300 text-[10px] font-semibold">
                        {step.cost}
                      </span>
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
