"use client";

import { Button } from "@/components/ui/button";
import { MessageCircle, Phone, ArrowRight, Users } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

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
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
};

const socialProofVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: "easeOut" as const,
      delay: 0.4,
    },
  },
};

export function FinalCTA() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#F1ECEC]/10 via-zinc-900 to-zinc-950" />

      {/* Decorative blurs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-[#F1ECEC]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-zinc-700/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Headline */}
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6 text-white"
            variants={itemVariants}
          >
            Sẵn sàng đưa AI vào doanh nghiệp của bạn?
          </motion.h2>

          {/* Subheadline */}
          <motion.p
            className="text-lg md:text-xl text-zinc-400 mb-10 md:mb-12 max-w-2xl mx-auto"
            variants={itemVariants}
          >
            Bắt đầu với buổi tư vấn miễn phí 30 phút.
            <span className="block mt-1 text-zinc-500">
              Không cam kết, không phí ẩn.
            </span>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10 md:mb-12"
            variants={itemVariants}
          >
            <Button
              size="lg"
              className="gap-2 text-base md:text-lg px-8 py-6 bg-[#F1ECEC] hover:bg-white text-zinc-900 font-semibold w-full sm:w-auto"
              asChild
            >
              <Link href="/dat-lich-demo">
                Đặt lịch demo miễn phí
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="gap-2 text-base md:text-lg px-8 py-6 border-zinc-600 text-[#F1ECEC] hover:bg-zinc-800 hover:text-white w-full sm:w-auto"
              asChild
            >
              <a
                href="https://zalo.me/0987654321"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-5 h-5" />
                Chat qua Zalo
              </a>
            </Button>
          </motion.div>

          {/* Social proof */}
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-800/50 border border-zinc-700/50"
            variants={socialProofVariants}
          >
            <Users className="w-4 h-4 text-zinc-400" />
            <span className="text-sm text-zinc-400">
              Đã đồng hành cùng{" "}
              <span className="font-semibold text-[#F1ECEC]">50+ doanh nghiệp</span>
            </span>
          </motion.div>

          {/* Phone alternative */}
          <motion.div
            className="mt-8 md:mt-10"
            variants={itemVariants}
          >
            <a
              href="tel:0987654321"
              className="inline-flex items-center gap-2 text-zinc-500 hover:text-[#F1ECEC] transition-colors text-sm md:text-base"
            >
              <Phone className="w-4 h-4" />
              Hoặc gọi hotline: <span className="font-medium">098 765 4321</span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
