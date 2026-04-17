'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Loader2, AlertCircle, RefreshCw, ArrowLeft, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { OrderStatus } from '@/components/ai-store/OrderStatus';
import { PaymentQR } from '@/components/ai-store/PaymentQR';

// Type definitions
interface OrderProduct {
  name: string;
  package: string;
  price: number;
}

interface Order {
  id: string;
  product: OrderProduct;
  customerName: string;
  customerEmail: string;
  amount: number;
  status: 'pending' | 'paid' | 'fulfilled' | 'cancelled';
  createdAt: string;
  paidAt?: string;
  qrUrl?: string;
  bankInfo?: {
    id: string;
    accountNo: string;
    accountName: string;
  };
}

interface OrderPageClientProps {
  orderId: string;
}

// Loading skeleton component
function LoadingSkeleton() {
  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-zinc-800 mb-6">
          <Loader2 className="w-8 h-8 text-[#F1ECEC] animate-spin" />
        </div>
        <h2 className="text-xl font-semibold text-white mb-2">
          Dang tai thong tin don hang...
        </h2>
        <p className="text-zinc-400 text-sm">Vui long doi trong giay lat</p>
        
        {/* Skeleton card */}
        <div className="mt-8 bg-zinc-900 border border-zinc-800 rounded-xl p-6 space-y-4 animate-pulse">
          <div className="h-20 w-20 bg-zinc-800 rounded-full mx-auto" />
          <div className="h-6 w-48 bg-zinc-800 rounded mx-auto" />
          <div className="h-4 w-24 bg-zinc-800 rounded mx-auto" />
          <div className="space-y-3 mt-6">
            <div className="h-4 w-full bg-zinc-800 rounded" />
            <div className="h-4 w-full bg-zinc-800 rounded" />
            <div className="h-4 w-3/4 bg-zinc-800 rounded" />
          </div>
        </div>
      </div>
    </div>
  );
}

// Error state component
function ErrorState({ 
  error, 
  onRetry 
}: { 
  error: string; 
  onRetry: () => void;
}) {
  const isNotFound = error.includes('404') || error.includes('not found');
  
  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/20 mb-6">
          <AlertCircle className="w-8 h-8 text-red-400" />
        </div>
        
        <h1 className="text-2xl font-bold text-white mb-3">
          {isNotFound ? 'Khong tim thay don hang' : 'Co loi xay ra'}
        </h1>
        
        <p className="text-zinc-400 mb-8 leading-relaxed">
          {isNotFound 
            ? 'Don hang ban tim kiem khong ton tai hoac da bi xoa. Vui long kiem tra lai ma don hang.'
            : 'Khong the tai thong tin don hang. Vui long thu lai sau.'}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            onClick={onRetry}
            className="bg-[#F1ECEC] hover:bg-white text-zinc-900 font-semibold"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Thu lai
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:text-white"
          >
            <Link href="/ai-store">
              <ShoppingBag className="w-4 h-4 mr-2" />
              Ve cua hang
            </Link>
          </Button>
        </div>
        
        {/* Help section */}
        <p className="mt-8 text-sm text-zinc-500">
          Can ho tro?{' '}
          <a
            href="https://zalo.me/0816226086"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#F1ECEC] hover:underline"
          >
            Lien he Zalo: 0816226086
          </a>
        </p>
      </div>
    </div>
  );
}

// Not found state component  
function NotFoundState() {
  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-zinc-800 border border-zinc-700 mb-6">
          <ShoppingBag className="w-8 h-8 text-zinc-400" />
        </div>
        
        <h1 className="text-2xl font-bold text-white mb-3">
          Don hang trong
        </h1>
        
        <p className="text-zinc-400 mb-8 leading-relaxed">
          Khong tim thay thong tin don hang. Vui long kiem tra lai duong dan.
        </p>
        
        <Button
          asChild
          className="bg-[#F1ECEC] hover:bg-white text-zinc-900 font-semibold"
        >
          <Link href="/ai-store">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Quay lai cua hang
          </Link>
        </Button>
      </div>
    </div>
  );
}

// Page header with back button
function PageHeader({ orderId }: { orderId: string }) {
  return (
    <div className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-sm sticky top-0 z-10">
      <div className="max-w-2xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link 
            href="/ai-store"
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>AI Store</span>
          </Link>
          <span className="text-zinc-500 text-sm font-mono">#{orderId}</span>
        </div>
      </div>
    </div>
  );
}

// Main client component
export function OrderPageClient({ orderId }: OrderPageClientProps) {
  const pathname = usePathname();
  // Extract actual orderId from URL for static export (placeholder is "_")
  const actualOrderId = orderId === "_" ? pathname.split("/").filter(Boolean).pop() || orderId : orderId;
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch order data
  const fetchOrder = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`/api/store/orders/${actualOrderId}`);
      
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('404: Order not found');
        }
        throw new Error(`Error ${response.status}: Failed to fetch order`);
      }
      
      const data = await response.json() as { data?: Order } | Order;
      // Handle both { data: Order } and Order response formats
      const orderData = 'data' in data && data.data ? data.data : data as Order;
      setOrder(orderData);
    } catch (err) {
      console.error('Failed to fetch order:', err);
      setError(err instanceof Error ? err.message : 'Unknown error occurred');
    } finally {
      setLoading(false);
    }
  }, [actualOrderId]);

  // Initial fetch
  useEffect(() => {
    fetchOrder();
  }, [fetchOrder]);

  // Auto-refresh for paid orders (check if fulfilled every 30s)
  useEffect(() => {
    if (!order || order.status !== 'paid') return;
    
    const intervalId = setInterval(fetchOrder, 30000);
    return () => clearInterval(intervalId);
  }, [order, fetchOrder]);

  // Handle payment confirmed callback
  const handlePaymentConfirmed = useCallback(() => {
    fetchOrder();
  }, [fetchOrder]);

  // Render states
  if (loading) {
    return <LoadingSkeleton />;
  }

  if (error) {
    return <ErrorState error={error} onRetry={fetchOrder} />;
  }

  if (!order) {
    return <NotFoundState />;
  }

  // Render based on order status
  return (
    <div className="min-h-screen bg-zinc-950">
      <PageHeader orderId={actualOrderId} />
      
      <main className="py-8 px-4">
        <div className="max-w-2xl mx-auto">
          {order.status === 'pending' && order.qrUrl && order.bankInfo ? (
            // Show PaymentQR for pending orders
            <PaymentQR
              orderId={order.id}
              amount={order.amount}
              qrUrl={order.qrUrl}
              bankInfo={order.bankInfo}
              onPaymentConfirmed={handlePaymentConfirmed}
            />
          ) : (
            // Show OrderStatus for paid/fulfilled/cancelled orders
            <OrderStatus order={order} />
          )}
        </div>
      </main>
    </div>
  );
}
