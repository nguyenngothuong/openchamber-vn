"use client";

import { motion } from "framer-motion";
import { Check, Settings, Bot, GraduationCap, Rocket, FileText, MessageSquare, Shield, Headphones, Target, Activity, LucideIcon } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const iconMap: Record<string, LucideIcon> = {
  Settings,
  Bot,
  GraduationCap,
  Rocket,
  FileText,
  MessageSquare,
  Shield,
  Headphones,
  Target,
  Activity,
};

type FeatureItem = string | { text: string };

interface ServiceCardProps {
  iconName: string;
  title: string;
  subtitle: string;
  description: string;
  features: FeatureItem[];
  time: string;
  price?: string;
  highlight?: boolean;
  index: number;
  ctaText?: string;
  ctaHref?: string;
}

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

export function ServiceCard({
  iconName,
  title,
  subtitle,
  description,
  features,
  time,
  price,
  highlight = false,
  index,
  ctaText = "Tìm hiểu thêm",
  ctaHref = "/lien-he",
}: ServiceCardProps) {
  const Icon = iconMap[iconName] || Settings;
  return (
    <motion.div
      variants={itemVariants}
      className={`relative rounded-2xl border transition-all duration-300 group h-full flex flex-col ${
        highlight
          ? "bg-gradient-to-b from-[#F1ECEC]/10 to-[#111] border-[#F1ECEC]/30 shadow-lg shadow-[#F1ECEC]/5"
          : "bg-[#111] border-white/10 hover:border-[#F1ECEC]/20"
      }`}
    >
      {/* Popular badge */}
      {highlight && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="px-4 py-1 rounded-full bg-[#F1ECEC] text-zinc-900 text-xs font-bold uppercase tracking-wide">
            Phổ biến nhất
          </span>
        </div>
      )}

      <div className="p-6 md:p-8 flex flex-col flex-1">
        {/* Header */}
        <div className="mb-6">
          <div
            className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${
              highlight
                ? "bg-[#F1ECEC]/20 text-[#F1ECEC]"
                : "bg-white/5 text-[#F1ECEC]"
            }`}
          >
            <Icon className="w-7 h-7" />
          </div>
          <h3 className="text-white text-xl md:text-2xl font-bold mb-1">
            {title}
          </h3>
          <p className="text-[#F1ECEC]/70 text-sm font-medium">{subtitle}</p>
        </div>

        {/* Description */}
        <p className="text-gray-400 text-sm md:text-base mb-6 leading-relaxed">
          {description}
        </p>

        {/* Features list */}
        <ul className="space-y-3 mb-6 flex-1">
          {features.map((feature, i) => {
            const text = typeof feature === "string" ? feature : feature.text;
            return (
              <li key={i} className="flex items-start gap-3">
                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    highlight ? "bg-[#F1ECEC]/20" : "bg-white/5"
                  }`}
                >
                  <Check
                    className={`w-3 h-3 ${
                      highlight ? "text-[#F1ECEC]" : "text-gray-400"
                    }`}
                  />
                </div>
                <span className="text-gray-300 text-sm">{text}</span>
              </li>
            );
          })}
        </ul>

        {/* Time & Price */}
        <div className="flex items-center justify-between pt-4 border-t border-white/10 mb-6">
          <div className="flex items-center gap-2">
            <span className="text-gray-500 text-xs">Thời gian:</span>
            <span className="text-[#F1ECEC] text-sm font-semibold">{time}</span>
          </div>
          {price && (
            <div className="text-right">
              <span className="text-gray-500 text-xs">Từ</span>
              <span className="text-white text-lg font-bold ml-1">
                {price}
              </span>
            </div>
          )}
        </div>

        {/* CTA */}
        <Button
          asChild
          className={`w-full font-semibold ${
            highlight
              ? "bg-[#F1ECEC] hover:bg-white text-zinc-900"
              : "bg-white/10 hover:bg-white/20 text-white border border-white/20"
          }`}
        >
          <Link href={ctaHref}>{ctaText}</Link>
        </Button>
      </div>
    </motion.div>
  );
}
