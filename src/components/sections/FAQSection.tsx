"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "OpenChamber là gì?",
    answer:
      "OpenChamber là một ứng dụng cho phép cả team dùng AI (như ChatGPT, Claude) qua giao diện đẹp, chạy trên máy tính hoặc trình duyệt. Khác với ChatGPT online, dữ liệu của bạn ở lại máy, không đi ra ngoài.",
  },
  {
    question: "Có cần biết lập trình không?",
    answer:
      "Không. Giao diện của OpenChamber giống ChatGPT - chỉ cần mở app và chat. Chúng tôi sẽ setup và tùy chỉnh sẵn cho bạn.",
  },
  {
    question: "Chi phí hàng tháng bao nhiêu?",
    answer:
      "Không có phí cố định hàng tháng cho phần mềm (OpenChamber miễn phí). Bạn chỉ trả phí API cho AI provider (Claude, OpenAI...) theo lượng sử dụng thực tế. Trung bình khoảng $3-5/người/tháng, rẻ hơn 75% so với Cursor hoặc ChatGPT Plus.",
  },
  {
    question: "Dữ liệu công ty có an toàn không?",
    answer:
      "Rất an toàn. OpenChamber chạy trên máy tính của bạn (local-first). Chỉ câu hỏi gửi đến AI mới đi qua internet - giống như khi bạn Google. Dữ liệu nội bộ, file, code không bao giờ rời khỏi máy.",
  },
  {
    question: "Khác gì ChatGPT Teams / Cursor Business?",
    answer:
      "ChatGPT Teams ($25/người/tháng) chạy trên cloud của OpenAI. Cursor ($20/người/tháng) chỉ dành cho developer. OpenChamber: miễn phí phần mềm, chạy local, dùng cho mọi phòng ban, và bạn chọn AI provider nào tốt nhất.",
  },
  {
    question: "Thời gian triển khai bao lâu?",
    answer:
      "Từ 3-7 ngày tùy quy mô. Gói cơ bản (cài đặt + đào tạo): 3 ngày. Gói nâng cao (thêm AI agents tùy chỉnh): 5-7 ngày.",
  },
  {
    question: "Hỗ trợ sau triển khai thế nào?",
    answer:
      "Chúng tôi hỗ trợ qua Zalo/Lark trong giờ hành chính. Gói cơ bản: hỗ trợ 1 tháng. Gói nâng cao: 3 tháng. Có thể gia hạn hoặc chuyển sang gói Managed Service.",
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
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut" as const,
    },
  },
};

export function FAQSection() {
  return (
    <section id="faq" className="py-16 md:py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="flex items-center gap-2 mb-4 md:mb-6">
          <span className="text-[#F1ECEC] text-xl md:text-2xl">❯</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
            Câu hỏi thường gặp
          </h2>
        </div>
        <p className="text-gray-400 text-base md:text-lg mb-12 md:mb-16 max-w-2xl">
          Giải đáp những thắc mắc phổ biến về OpenChamber.
        </p>

        {/* FAQ Accordion */}
        <motion.div
          className="max-w-3xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <motion.div key={index} variants={itemVariants}>
                <AccordionItem
                  value={`item-${index}`}
                  className="border-b border-white/10"
                >
                  <AccordionTrigger className="text-left text-white text-base md:text-lg font-medium hover:text-[#F1ECEC]">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-400 text-sm md:text-base leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
