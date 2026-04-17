'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { pricingData, type PricingItem } from '@/lib/ai-store/pricing';
import { motion } from 'framer-motion';
import { Crown, ShoppingCart, MessageCircle } from 'lucide-react';
import Link from 'next/link';

// Mobile card component
function PricingCard({ item, index }: { item: PricingItem; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      viewport={{ once: true }}
    >
      <Card
        className={`p-4 bg-zinc-900/30 border-zinc-800 ${
          item.isHighlight ? 'border-[#F1ECEC]/50 bg-[#F1ECEC]/5' : ''
        }`}
      >
        {/* Header: Tool + Price */}
        <div className="flex items-start justify-between mb-3">
          <div>
            <div className="font-semibold text-white flex items-center gap-2">
              {item.tool}
              {item.isHighlight && <Crown className="w-4 h-4 text-[#F1ECEC]" />}
            </div>
            <div className="text-sm text-zinc-400 mt-0.5">{item.package}</div>
          </div>
          <div className="text-right">
            <div className="font-bold text-[#F1ECEC] text-lg">{item.price}</div>
          </div>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {item.warranty && (
            <Badge
              variant={item.warranty === 'BHF' ? 'default' : 'secondary'}
              className={`text-xs ${
                item.warranty === 'BHF'
                  ? 'bg-green-600 hover:bg-green-700'
                  : item.warranty === 'LIMITED'
                    ? 'bg-amber-600 hover:bg-amber-700'
                    : 'bg-zinc-700 text-zinc-300'
              }`}
            >
              {item.warranty}
            </Badge>
          )}
          {item.isOwner && (
            <Badge variant="outline" className="text-xs border-zinc-600 text-zinc-300">
              Chính chủ
            </Badge>
          )}
        </div>

        {/* Note */}
        {item.note && <p className="text-xs text-zinc-500 mb-3 line-clamp-2">{item.note}</p>}

        {/* Action Button */}
        <div className="pt-2 border-t border-zinc-800">
          {item.isAutoCheckout && item.productId ? (
            <Button asChild size="sm" className="w-full bg-[#F1ECEC] text-zinc-900 hover:bg-[#F1ECEC]/90">
              <Link href={`/ai-store/checkout/${item.productId}`}>
                <ShoppingCart className="w-4 h-4 mr-1.5" />
                Mua ngay
              </Link>
            </Button>
          ) : (
            <Button
              asChild
              size="sm"
              variant="outline"
              className="w-full border-zinc-700 text-zinc-300 hover:bg-zinc-800"
            >
              <a href="https://zalo.me/0816226086" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-4 h-4 mr-1.5" />
                Liên hệ Zalo
              </a>
            </Button>
          )}
        </div>
      </Card>
    </motion.div>
  );
}

// Desktop table row component
function PricingRow({ item, index }: { item: PricingItem; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      viewport={{ once: true }}
    >
      <Card
        className={`grid grid-cols-12 gap-4 px-6 py-4 items-center transition-all bg-zinc-900/30 border-zinc-800 hover:bg-zinc-900/60 ${
          item.isHighlight ? 'border-[#F1ECEC]/50 bg-[#F1ECEC]/5' : ''
        }`}
      >
        <div className="col-span-2 font-medium flex items-center gap-2 text-white">
          {item.tool}
          {item.isHighlight && <Crown className="w-4 h-4 text-[#F1ECEC]" />}
        </div>
        <div className="col-span-3 text-zinc-400">{item.package}</div>
        <div className="col-span-2 font-semibold text-[#F1ECEC]">{item.price}</div>
        <div className="col-span-3 flex gap-1 flex-wrap items-center">
          {item.warranty && (
            <Badge
              variant={item.warranty === 'BHF' ? 'default' : 'secondary'}
              className={`text-xs ${
                item.warranty === 'BHF'
                  ? 'bg-green-600 hover:bg-green-700'
                  : item.warranty === 'LIMITED'
                    ? 'bg-amber-600 hover:bg-amber-700'
                    : 'bg-zinc-700 text-zinc-300'
              }`}
            >
              {item.warranty}
            </Badge>
          )}
          {item.isOwner && (
            <Badge variant="outline" className="text-xs border-zinc-600 text-zinc-300">
              Chính chủ
            </Badge>
          )}
          {item.note && <span className="text-xs text-zinc-500">{item.note}</span>}
        </div>
        <div className="col-span-2 flex justify-end">
          {item.isAutoCheckout && item.productId ? (
            <Button asChild size="sm" className="bg-[#F1ECEC] text-zinc-900 hover:bg-[#F1ECEC]/90">
              <Link href={`/ai-store/checkout/${item.productId}`}>
                <ShoppingCart className="w-4 h-4 mr-1" />
                Mua ngay
              </Link>
            </Button>
          ) : (
            <Button
              asChild
              size="sm"
              variant="outline"
              className="border-zinc-700 text-zinc-300 hover:bg-zinc-800"
            >
              <a href="https://zalo.me/0816226086" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-4 h-4 mr-1" />
                Liên hệ
              </a>
            </Button>
          )}
        </div>
      </Card>
    </motion.div>
  );
}

export function PricingTabs() {
  return (
    <section id="pricing" className="py-20 bg-zinc-950">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white">Bảng giá & Gói dịch vụ</h2>
            <p className="text-zinc-400 text-lg">Chọn công cụ phù hợp với nhu cầu của bạn</p>
          </motion.div>

          {/* Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Tabs defaultValue="ai-coding" className="w-full">
              <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-3 mb-8 bg-zinc-900 border border-zinc-800">
                {pricingData.map((category) => (
                  <TabsTrigger
                    key={category.id}
                    value={category.id}
                    className="text-xs sm:text-sm md:text-base text-zinc-400 data-[state=active]:bg-zinc-800 data-[state=active]:text-white px-2 sm:px-4"
                  >
                    {category.name}
                  </TabsTrigger>
                ))}
              </TabsList>

              {pricingData.map((category) => (
                <TabsContent key={category.id} value={category.id}>
                  <div className="mb-6 text-center">
                    <p className="text-zinc-400 text-sm sm:text-base">{category.description}</p>
                  </div>

                  {/* Mobile: Card Grid */}
                  <div className="md:hidden grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {category.items.map((item, index) => (
                      <PricingCard key={index} item={item} index={index} />
                    ))}
                  </div>

                  {/* Desktop: Table Layout */}
                  <div className="hidden md:block">
                    {/* Table Header */}
                    <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-zinc-900/50 rounded-t-lg font-semibold text-sm text-zinc-300 border border-zinc-800">
                      <div className="col-span-2">Công cụ</div>
                      <div className="col-span-3">Gói</div>
                      <div className="col-span-2">Giá</div>
                      <div className="col-span-3">Ghi chú</div>
                      <div className="col-span-2 text-right">Hành động</div>
                    </div>

                    {/* Table Body */}
                    <div className="space-y-2 mt-2">
                      {category.items.map((item, index) => (
                        <PricingRow key={index} item={item} index={index} />
                      ))}
                    </div>
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </motion.div>

          {/* Legend */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-8 text-center text-xs sm:text-sm text-zinc-500"
          >
            <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-4">
              <span className="flex items-center gap-1">
                <Badge className="bg-green-600 text-xs">BHF</Badge>
                <span className="hidden sm:inline">= Bảo hành full</span>
              </span>
              <span className="flex items-center gap-1">
                <Badge className="bg-amber-600 text-xs">LIMITED</Badge>
                <span className="hidden sm:inline">= Có điều kiện</span>
              </span>
              <span className="flex items-center gap-1">
                <Badge className="bg-zinc-700 text-zinc-300 text-xs">KBH</Badge>
                <span className="hidden sm:inline">= Không BH</span>
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
