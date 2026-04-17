import type { Metadata } from 'next';
import { Hero, PricingTabs, WhyUs, GLMPromo, FAQ, FinalCTA } from '@/components/ai-store';
import { storeConfig } from '@/lib/ai-store/site';

export const metadata: Metadata = {
  title: `${storeConfig.name} - ${storeConfig.tagline}`,
  description: storeConfig.description,
  openGraph: {
    title: `${storeConfig.name} - ${storeConfig.tagline}`,
    description: storeConfig.description,
    type: 'website',
    url: 'https://opencode.io.vn/ai-store',
    siteName: 'OpenCode Vietnam',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${storeConfig.name} - ${storeConfig.tagline}`,
    description: storeConfig.description,
  },
};

export default function AIStorePage() {
  return (
    <main className="min-h-screen bg-zinc-950">
      <Hero />
      <PricingTabs />
      <WhyUs />
      <GLMPromo />
      <FAQ />
      <FinalCTA />
    </main>
  );
}
