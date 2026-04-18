"use client";

import { motion } from "framer-motion";
import { Search, Settings, GraduationCap, Rocket } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Khảo sát",
    desc: "Đánh giá hiện trạng team & nhu cầu. Hiểu rõ điểm đau và mục tiêu AI của doanh nghiệp bạn.",
    time: "30 phút",
    icon: Search,
  },
  {
    number: "02",
    title: "Setup",
    desc: "Cài đặt workspace, tools, quy trình. Tích hợp AI vào hệ thống hiện có, sẵn sàng trong 48 giờ.",
    time: "1-2 ngày",
    icon: Settings,
  },
  {
    number: "03",
    title: "Training",
    desc: "Workshop + mentoring cho team. Nhân viên biết cách dùng AI hiệu quả ngay sau buổi đầu tiên.",
    time: "3-5 ngày",
    icon: GraduationCap,
  },
  {
    number: "04",
    title: "Vận hành",
    desc: "Theo dõi, optimize, hỗ trợ liên tục. Cập nhật phiên bản mới, điều chỉnh khi cần qua Zalo/Lark.",
    time: "Liên tục",
    icon: Rocket,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
};

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="flex items-center gap-2 mb-4 md:mb-6">
          <span className="text-[#F1ECEC] text-xl md:text-2xl">❯</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
            4 bước triển khai OpenChamber
          </h2>
        </div>
        <p className="text-gray-400 text-base md:text-lg mb-12 md:mb-16 max-w-2xl">
          Không cần kỹ thuật. Chúng tôi lo hết — từ khảo sát đến vận hành.
        </p>

        {/* Desktop: horizontal timeline */}
        <motion.div
          className="hidden md:grid md:grid-cols-4 gap-6 relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {/* Connecting line */}
          <div className="absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-[#F1ECEC]/30 via-[#F1ECEC]/50 to-[#F1ECEC]/30" />

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div key={index} variants={itemVariants} className="relative">
                {/* Arrow connector (except last) */}
                {index < steps.length - 1 && (
                  <div className="absolute top-16 left-full w-6 h-0.5 -translate-x-3 z-10">
                    <div className="w-full h-full bg-[#F1ECEC]/50" />
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-r-2 border-t-2 border-[#F1ECEC]/50 rotate-45" />
                  </div>
                )}

                {/* Step card */}
                <div className="bg-[#111] border border-white/10 rounded-xl p-6 hover:border-[#F1ECEC]/30 transition-all duration-300 group">
                  {/* Number circle */}
                  <div className="relative z-10 w-14 h-14 rounded-full bg-[#F1ECEC]/10 border-2 border-[#F1ECEC]/30 flex items-center justify-center mb-5 mx-auto group-hover:bg-[#F1ECEC]/20 group-hover:scale-110 transition-all duration-300">
                    <span className="text-[#F1ECEC] font-bold text-lg">
                      {step.number}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center mb-4 mx-auto text-[#F1ECEC] group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Title */}
                  <h3 className="text-white text-xl font-bold text-center mb-3">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 text-sm text-center mb-4 leading-relaxed">
                    {step.desc}
                  </p>

                  {/* Time badge */}
                  <div className="inline-block mx-auto px-3 py-1 rounded-full bg-[#F1ECEC]/10 border border-[#F1ECEC]/20">
                    <span className="text-[#F1ECEC] text-xs font-semibold">
                      {step.time}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Mobile: vertical timeline */}
        <motion.div
          className="md:hidden space-y-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div key={index} variants={itemVariants} className="relative flex gap-4">
                {/* Timeline line */}
                <div className="flex flex-col items-center">
                  {/* Number circle */}
                  <div className="w-12 h-12 rounded-full bg-[#F1ECEC]/10 border-2 border-[#F1ECEC]/30 flex items-center justify-center flex-shrink-0">
                    <span className="text-[#F1ECEC] font-bold text-sm">
                      {step.number}
                    </span>
                  </div>
                  {/* Vertical connector */}
                  {index < steps.length - 1 && (
                    <div className="w-0.5 flex-1 bg-gradient-to-b from-[#F1ECEC]/50 to-[#F1ECEC]/20 mt-2" />
                  )}
                </div>

                {/* Step content */}
                <div className="bg-[#111] border border-white/10 rounded-xl p-4 flex-1 pb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-[#F1ECEC]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-white text-lg font-bold">{step.title}</h3>
                  </div>
                  <p className="text-gray-400 text-sm mb-3 leading-relaxed">
                    {step.desc}
                  </p>
                  <div className="inline-block px-3 py-1 rounded-full bg-[#F1ECEC]/10 border border-[#F1ECEC]/20">
                    <span className="text-[#F1ECEC] text-xs font-semibold">
                      {step.time}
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
