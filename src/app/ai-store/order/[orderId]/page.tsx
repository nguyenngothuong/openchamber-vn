import type { Metadata } from 'next';
import { OrderPageClient } from './OrderPageClient';

// Static metadata (dynamic title không work với static export)
export const metadata: Metadata = {
  title: 'Thong tin don hang - AI Store | OpenCode Vietnam',
  description: 'Xem trang thai don hang cua ban',
  robots: {
    index: false, // Don't index order pages
    follow: false,
  },
};

// Static params for static export
// We provide a placeholder that will be replaced by client-side routing
// The actual orderId is extracted from the URL path on the client
export function generateStaticParams() {
  // Return a placeholder to satisfy static export requirement
  // Real order pages will be handled client-side via Next.js client routing
  return [{ orderId: '_' }];
}

interface OrderPageProps {
  params: Promise<{ orderId: string }>;
}

export default async function OrderPage({ params }: OrderPageProps) {
  const { orderId } = await params;
  
  return <OrderPageClient orderId={orderId} />;
}
