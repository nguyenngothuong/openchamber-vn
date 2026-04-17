'use client';

import { Button } from '@/components/ui/button';
import { storeConfig } from '@/lib/ai-store/site';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export function Hero() {
  const scrollToPricing = () => {
    const pricingSection = document.getElementById('pricing');
    pricingSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-zinc-950 via-zinc-950 to-zinc-900/50">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#F1ECEC]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full border border-zinc-800 bg-zinc-900/50 text-sm text-zinc-300"
          >
            <Sparkles className="w-4 h-4 text-[#F1ECEC]" />
            <span>Tài khoản AI Premium giá tốt nhất</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-white"
          >
            Code nhanh hơn, build nhiều hơn —{' '}
            <span className="bg-gradient-to-r from-[#F1ECEC] via-blue-400 to-purple-400 bg-clip-text text-transparent">
              với AI Premium
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg sm:text-xl text-zinc-400 mb-10 max-w-2xl mx-auto"
          >
            Cursor Pro, ChatGPT Pro, Gemini Ultra, JetBrains... Tất cả công cụ AI mà dev cần, một chỗ duy nhất.{' '}
            <span className="font-semibold text-white">Giá chỉ từ 50k/tháng.</span>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button size="lg" className="gap-2 text-base px-8 bg-[#F1ECEC] text-zinc-900 hover:bg-[#F1ECEC]/90" asChild>
              <a href={storeConfig.cta.zalo} target="_blank" rel="noopener noreferrer">
                Nhắn Zalo tư vấn
                <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-base px-8 border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:text-white" 
              onClick={scrollToPricing}
            >
              Xem bảng giá
            </Button>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-12 text-sm text-zinc-500"
          >
            Được tin dùng bởi <span className="font-semibold text-white">500+</span> dev & builder tại Việt Nam
          </motion.div>
        </div>
      </div>
    </section>
  );
}
