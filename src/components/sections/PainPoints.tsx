"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, Coins, HelpCircle, Wrench } from "lucide-react";
import { motion } from "framer-motion";

const painPoints = [
  {
    icon: AlertTriangle,
    title: "Nhân viên dùng ChatGPT tùy tiện",
    desc: "Dữ liệu khách hàng, hợp đồng, báo cáo nội bộ bị paste vào ChatGPT mỗi ngày. Không kiểm soát được.",
    color: "text-red-400",
    bgColor: "bg-red-500/10",
  },
  {
    icon: Coins,
    title: "Trả phí AI quá đắt",
    desc: "Mỗi người $20/tháng cho Cursor hoặc ChatGPT Plus. Team 10 người = $200/tháng. Mà chưa chắc dùng hết.",
    color: "text-orange-400",
    bgColor: "bg-orange-500/10",
  },
  {
    icon: HelpCircle,
    title: "Không biết bắt đầu từ đâu",
    desc: "Muốn team dùng AI hiệu quả nhưng ai cũng dùng kiểu khác nhau. Không có quy trình, không có chuẩn.",
    color: "text-yellow-400",
    bgColor: "bg-yellow-500/10",
  },
  {
    icon: Wrench,
    title: "Công cụ AI quá phức tạp",
    desc: "Cursor, Copilot, Windsurf... toàn hướng đến developer. Nhân viên bình thường không biết dùng.",
    color: "text-amber-400",
    bgColor: "bg-amber-500/10",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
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

export function PainPoints() {
  return (
    <section className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 md:mb-14"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3">
            Doanh nghiệp của bạn đang gặp{" "}
            <span className="text-destructive">những vấn đề này</span>?
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto">
            Nếu bạn thấy quen thuộc, bạn không phải người duy nhất.
          </p>
        </motion.div>

        {/* Pain Points Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 max-w-4xl mx-auto"
        >
          {painPoints.map((pain, index) => {
            const Icon = pain.icon;
            return (
              <motion.div key={index} variants={cardVariants}>
                <Card className="bg-card border-border/60 hover:border-destructive/40 transition-all duration-300 group h-full">
                  <CardHeader className="pb-2 md:pb-3">
                    <div
                      className={`w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl ${pain.bgColor} flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-transform`}
                    >
                      <Icon className={`w-5 h-5 md:w-6 md:h-6 ${pain.color}`} />
                    </div>
                    <CardTitle className="text-card-foreground text-lg md:text-xl">
                      {pain.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <CardDescription className="text-muted-foreground text-sm md:text-base leading-relaxed">
                      {pain.desc}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
