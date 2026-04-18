"use client";

import { Badge } from "@/components/ui/badge";
import { Check, X, AlertTriangle, Star, Smartphone, Monitor } from "lucide-react";
import { motion } from "framer-motion";

type CellStatus = "yes" | "no" | "limited";

interface ComparisonRow {
  criteria: string;
  chatgpt: CellStatus | string;
  cursor: CellStatus | string;
  openchamber: CellStatus | string;
}

interface MobileCardData {
  competitor: string;
  advantages: string[];
  disadvantages: string[];
}

const comparisonData: ComparisonRow[] = [
  {
    criteria: "Setup",
    chatgpt: "no",
    cursor: "limited",
    openchamber: "yes",
  },
  {
    criteria: "Đào tạo team",
    chatgpt: "no",
    cursor: "no",
    openchamber: "yes",
  },
  {
    criteria: "Quy trình SOP",
    chatgpt: "no",
    cursor: "limited",
    openchamber: "yes",
  },
  {
    criteria: "Bảo mật dữ liệu",
    chatgpt: "no",
    cursor: "limited",
    openchamber: "yes",
  },
  {
    criteria: "Hỗ trợ tiếng Việt",
    chatgpt: "limited",
    cursor: "limited",
    openchamber: "yes",
  },
  {
    criteria: "Tích hợp Lark/Zalo",
    chatgpt: "no",
    cursor: "no",
    openchamber: "yes",
  },
  {
    criteria: "Đo lường KPI",
    chatgpt: "no",
    cursor: "limited",
    openchamber: "yes",
  },
  {
    criteria: "Dành cho cả team",
    chatgpt: "yes",
    cursor: "no",
    openchamber: "yes",
  },
  {
    criteria: "Chi phí (10 người)",
    chatgpt: "$200/tháng",
    cursor: "$200/tháng",
    openchamber: "~$30-50/tháng",
  },
];

const mobileCards: MobileCardData[] = [
  {
    competitor: "vs ChatGPT",
    advantages: [
      "Dữ liệu an toàn, không lo rò rỉ",
      "Rẻ hơn 75% chi phí",
      "AI Agents tùy chỉnh theo nghiệp vụ",
      "Tích hợp Lark, Zalo, tools nội bộ",
    ],
    disadvantages: ["Cần cài đặt ban đầu"],
  },
  {
    competitor: "vs Cursor/CoPilot",
    advantages: [
      "Dành cho cả team, không chỉ dev",
      "Rẻ hơn 75% chi phí",
      "Quy trình SOP chuẩn cho doanh nghiệp",
      "Đào tạo + mentoring đi kèm",
    ],
    disadvantages: ["Ít tính năng code chuyên sâu"],
  },
];

function renderCell(value: CellStatus | string, isHighlight = false) {
  if (value === "yes") {
    return (
      <span className={`inline-flex items-center justify-center ${isHighlight ? "text-white" : "text-green-400"}`}>
        <Check className="w-4 h-4 md:w-5 md:h-5" />
      </span>
    );
  }
  if (value === "no") {
    return (
      <span className={`inline-flex items-center justify-center ${isHighlight ? "text-white/70" : "text-red-400"}`}>
        <X className="w-4 h-4 md:w-5 md:h-5" />
      </span>
    );
  }
  if (value === "limited") {
    return (
      <span className={`inline-flex items-center justify-center ${isHighlight ? "text-white/70" : "text-yellow-400"}`}>
        <AlertTriangle className="w-4 h-4 md:w-5 md:h-5" />
      </span>
    );
  }
  // Plain text (e.g. pricing)
  return (
    <span className={`text-sm md:text-base font-medium ${isHighlight ? "text-white" : "text-gray-300"}`}>
      {value}
    </span>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

export function ComparisonTable() {
  return (
    <section id="comparison" className="py-16 md:py-24 bg-secondary/50">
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
            So sánh với các giải pháp{" "}
            <span className="text-primary">khác</span>
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto">
            OpenChamber kết hợp ưu điểm của tất cả, loại bỏ nhược điểm
          </p>
        </motion.div>

        {/* Desktop Table */}
        <motion.div
          className="hidden md:block max-w-5xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <div className="bg-card border border-border/60 rounded-2xl overflow-hidden shadow-lg">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-muted/50 border-b border-border/60">
                    <th className="text-left py-4 px-5 text-sm font-semibold text-muted-foreground w-[22%]">
                      Tiêu chí
                    </th>
                    <th className="text-center py-4 px-4 text-sm font-semibold text-muted-foreground w-[26%]">
                      <div className="flex flex-col items-center gap-1">
                        <span>ChatGPT</span>
                        <span className="text-xs font-normal text-muted-foreground/70">Solo</span>
                      </div>
                    </th>
                    <th className="text-center py-4 px-4 text-sm font-semibold text-muted-foreground w-[26%]">
                      <div className="flex flex-col items-center gap-1">
                        <span>Cursor/CoPilot</span>
                        <span className="text-xs font-normal text-muted-foreground/70">Dev-focused</span>
                      </div>
                    </th>
                    <th className="text-center py-4 px-5 text-sm font-semibold bg-primary/10 text-primary relative w-[26%]">
                      <div className="flex flex-col items-center gap-1">
                        <div className="flex items-center gap-1.5">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          <span>OpenChamber</span>
                        </div>
                        <Badge className="bg-primary text-primary-foreground text-[10px] px-1.5 py-0 h-4">
                          Recommended
                        </Badge>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, index) => (
                    <motion.tr
                      key={row.criteria}
                      variants={itemVariants}
                      className={`border-b border-border/40 last:border-b-0 transition-colors hover:bg-muted/30 ${
                        index % 2 === 0 ? "bg-transparent" : "bg-muted/20"
                      }`}
                    >
                      <td className="py-3.5 px-5 text-sm font-medium text-card-foreground">
                        {row.criteria}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        {renderCell(row.chatgpt)}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        {renderCell(row.cursor)}
                      </td>
                      <td className="py-3.5 px-5 text-center bg-primary/[0.07]">
                        {renderCell(row.openchamber, true)}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>

        {/* Mobile Cards */}
        <motion.div
          className="md:hidden space-y-4 max-w-md mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {/* Note about desktop table */}
          <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground mb-2">
            <Monitor className="w-3.5 h-3.5" />
            <span>Xem bảng đầy đủ trên desktop</span>
          </div>

          {mobileCards.map((card, index) => (
            <motion.div
              key={card.competitor}
              variants={itemVariants}
              className="bg-card border border-border/60 rounded-xl p-4 md:p-5 shadow-sm"
            >
              <div className="flex items-center gap-2 mb-3">
                <Smartphone className="w-4 h-4 text-primary" />
                <h3 className="text-base font-semibold text-card-foreground">
                  {card.competitor}
                </h3>
              </div>

              <div className="space-y-2">
                {card.advantages.map((adv, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{adv}</span>
                  </div>
                ))}
                {card.disadvantages.map((dis, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm">
                    <X className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground/80">{dis}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
