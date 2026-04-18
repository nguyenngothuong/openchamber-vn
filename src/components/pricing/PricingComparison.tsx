"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

interface ComparisonRow {
  feature: string;
  starter: boolean;
  professional: boolean;
  enterprise: boolean;
}

const comparisonData: ComparisonRow[] = [
  { feature: "Số máy/server", starter: true, professional: true, enterprise: true },
  { feature: "Cài đặt OpenChamber", starter: true, professional: true, enterprise: true },
  { feature: "Cấu hình AI provider", starter: true, professional: true, enterprise: true },
  { feature: "Tạo tài khoản team", starter: true, professional: true, enterprise: true },
  { feature: "Số buổi đào tạo", starter: true, professional: true, enterprise: true },
  { feature: "Thời gian hỗ trợ", starter: true, professional: true, enterprise: true },
  { feature: "Setup trên server", starter: false, professional: true, enterprise: true },
  { feature: "AI Agents tùy chỉnh (5)", starter: false, professional: true, enterprise: true },
  { feature: "Skills/commands riêng", starter: false, professional: true, enterprise: true },
  { feature: "Tích hợp Lark/Zalo/CRM", starter: false, professional: true, enterprise: true },
  { feature: "Managed hosting", starter: false, professional: false, enterprise: true },
  { feature: "AI Agents không giới hạn", starter: false, professional: false, enterprise: true },
  { feature: "Cập nhật tự động", starter: false, professional: false, enterprise: true },
  { feature: "Hỗ trợ ưu tiên (SLA 4h)", starter: false, professional: false, enterprise: true },
  { feature: "Training on-demand", starter: false, professional: false, enterprise: true },
  { feature: "Tùy chỉnh giao diện", starter: false, professional: false, enterprise: true },
];

const starterDetails = ["1 máy", "1 provider", "1 tài khoản", "1 buổi (2h)", "1 tháng"];
const professionalDetails = ["1 server", "Nhiều provider", "Không giới hạn", "3 buổi", "3 tháng"];
const enterpriseDetails = ["Server riêng", "Không giới hạn", "Không giới hạn", "On-demand", "Theo hợp đồng"];

export function PricingComparison() {
  return (
    <section className="py-16 md:py-24 bg-[#0a0a0a]">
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
              So sánh chi tiết
            </h2>
          </div>
          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
            Bảng so sánh đầy đủ tính năng giữa 3 gói dịch vụ
          </p>
        </motion.div>

        {/* Comparison table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto overflow-x-auto"
        >
          <table className="w-full min-w-[640px]">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-4 px-4 text-gray-400 font-medium text-sm">
                  Tính năng
                </th>
                <th className="text-center py-4 px-4">
                  <div className="text-white font-semibold">Khởi đầu</div>
                  <div className="text-gray-500 text-xs mt-1">10 - 15 triệu</div>
                </th>
                <th className="text-center py-4 px-4">
                  <div className="text-[#F1ECEC] font-semibold flex items-center justify-center gap-1">
                    Chuyên nghiệp
                    <span className="text-[10px] px-1.5 py-0.5 bg-[#F1ECEC] text-zinc-900 rounded-full">
                      Popular
                    </span>
                  </div>
                  <div className="text-gray-500 text-xs mt-1">25 - 35 triệu</div>
                </th>
                <th className="text-center py-4 px-4">
                  <div className="text-white font-semibold">Toàn diện</div>
                  <div className="text-gray-500 text-xs mt-1">Liên hệ</div>
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonData.map((row, index) => (
                <motion.tr
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.03 }}
                  viewport={{ once: true }}
                  className="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
                >
                  <td className="py-3 px-4 text-sm text-gray-300">
                    {row.feature}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {row.starter ? (
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    ) : (
                      <X className="w-5 h-5 text-gray-700 mx-auto" />
                    )}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {row.professional ? (
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    ) : (
                      <X className="w-5 h-5 text-gray-700 mx-auto" />
                    )}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {row.enterprise ? (
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    ) : (
                      <X className="w-5 h-5 text-gray-700 mx-auto" />
                    )}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Details row */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm"
        >
          <div className="p-4 rounded-lg bg-white/[0.02] border border-white/10">
            <div className="font-semibold text-white mb-2">Khởi đầu</div>
            <ul className="space-y-1 text-gray-400">
              {starterDetails.map((d, i) => (
                <li key={i}>• {d}</li>
              ))}
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-[#F1ECEC]/5 border border-[#F1ECEC]/20">
            <div className="font-semibold text-[#F1ECEC] mb-2">Chuyên nghiệp</div>
            <ul className="space-y-1 text-gray-400">
              {professionalDetails.map((d, i) => (
                <li key={i}>• {d}</li>
              ))}
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-white/[0.02] border border-white/10">
            <div className="font-semibold text-white mb-2">Toàn diện</div>
            <ul className="space-y-1 text-gray-400">
              {enterpriseDetails.map((d, i) => (
                <li key={i}>• {d}</li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
