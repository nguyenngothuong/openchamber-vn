import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProductById, getAllProductIds } from '@/lib/ai-store/products';
import { CheckoutClient } from './checkout-client';

export const metadata: Metadata = {
  title: 'Thanh toán - AI Store | OpenCode Vietnam',
  description: 'Thanh toán mua tài khoản Claude',
};

export function generateStaticParams() {
  return getAllProductIds().map((productId) => ({ productId }));
}

interface CheckoutPageProps {
  params: Promise<{ productId: string }>;
}

export default async function CheckoutPage({ params }: CheckoutPageProps) {
  const { productId } = await params;
  const product = getProductById(productId);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-zinc-950">
      <CheckoutClient product={product} />
    </main>
  );
}
