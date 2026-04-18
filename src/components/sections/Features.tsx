"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Settings, 
  GraduationCap, 
  Bot, 
  FileText, 
  Activity, 
  Shield, 
  Headphones, 
  Target 
} from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Settings,
    title: "Setup cơ bản",
    description: "Cài đặt workspace, tích hợp tools AI vào quy trình hiện tại. Bạn có hệ thống sẵn sàng trong 48 giờ.",
    color: "text-blue-500",
  },
  {
    icon: GraduationCap,
    title: "Đào tạo team",
    description: "Workshop prompt engineering thực tế. Nhân viên biết cách dùng AI hiệu quả ngay sau buổi đầu tiên.",
    color: "text-amber-500",
  },
  {
    icon: Bot,
    title: "Agent custom",
    description: "Xây dựng AI agents riêng cho nghiệp vụ của bạn. Sales bot, hỗ trợ khách hàng, xử lý đơn hàng tự động.",
    color: "text-purple-500",
  },
  {
    icon: FileText,
    title: "Quy trình chuẩn",
    description: "SOP sử dụng AI hàng ngày cho từng vai trò. Ai làm gì, dùng tool nào, đo lường ra sao - tất cả có tài liệu.",
    color: "text-emerald-500",
  },
  {
    icon: Activity,
    title: "Managed service",
    description: "Theo dõi, optimize AI liên tục. Chúng tôi giám sát performance, cập nhật model, điều chỉnh prompt khi cần.",
    color: "text-cyan-500",
  },
  {
    icon: Shield,
    title: "Bảo mật",
    description: "Đảm bảo an toàn dữ liệu doanh nghiệp. Cấu hình quyền truy cập, mã hóa, audit log đầy đủ.",
    color: "text-red-500",
  },
  {
    icon: Headphones,
    title: "Hỗ trợ 24/7",
    description: "Kênh Zalo, Messenger, email luôn sẵn sàng. Phản hồi nhanh, xử lý sự cố kịp thời.",
    color: "text-pink-500",
  },
  {
    icon: Target,
    title: "Cam kết kết quả",
    description: "Đo lường hiệu quả rõ ràng: thời gian tiết kiệm, chi phí giảm, chất lượng tăng. Báo cáo hàng tháng.",
    color: "text-orange-500",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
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

export function Features() {
  return (
    <section id="features" className="py-16 md:py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-2 mb-4 md:mb-6">
          <span className="text-[#F1ECEC] text-xl md:text-2xl">❯</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Dịch vụ OpenChamber</h2>
        </div>
        <p className="text-gray-400 text-base md:text-lg mb-8 md:mb-12 max-w-2xl">
          Triển khai AI toàn diện cho SME - từ setup, đào tạo đến vận hành. Không cần biết lập trình.
        </p>

        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div key={index} variants={itemVariants}>
                <Card 
                  className="bg-[#111] border-white/10 hover:border-zinc-600 transition-all duration-300 group h-full"
                >
                  <CardHeader className="pb-2 md:pb-4">
                    <div className={`w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-white/5 flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-transform ${feature.color}`}>
                      <Icon className="w-5 h-5 md:w-6 md:h-6" />
                    </div>
                    <CardTitle className="text-white text-lg md:text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <CardDescription className="text-gray-400 text-sm md:text-base">
                      {feature.description}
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
