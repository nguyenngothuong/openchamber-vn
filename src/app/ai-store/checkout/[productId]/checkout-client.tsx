'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ChevronRight, ShieldCheck, AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';
import { CheckoutForm } from '@/components/ai-store/CheckoutForm';
import { PaymentQR } from '@/components/ai-store/PaymentQR';
import type { Product } from '@/lib/ai-store/products';

interface FormData {
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  customerNote?: string;
}

interface OrderResponse {
  orderId: string;
  amount: number;
  qrUrl: string;
  bankInfo: {
    id: string;
    accountNo: string;
    accountName: string;
  };
}

interface CheckoutClientProps {
  product: Product;
}

const formatVND = (amount: number): string => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(amount);
};

export function CheckoutClient({ product }: CheckoutClientProps) {
  const router = useRouter();
  const [step, setStep] = useState<'form' | 'payment'>('form');
  const [orderData, setOrderData] = useState<OrderResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = useCallback(
    async (formData: FormData) => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch('/api/store/orders', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            productId: product.id,
            ...formData,
          }),
        });

        if (!response.ok) {
          const errorData = (await response.json().catch(() => ({}))) as { message?: string };
          throw new Error(errorData.message || 'Có lỗi xảy ra, vui lòng thử lại');
        }

        const responseData = (await response.json()) as { success: boolean; data: OrderResponse };
        const data = responseData.data;
        // Redirect to order page (preserves state via URL)
        router.push(`/ai-store/order/${data.orderId}`);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Có lỗi xảy ra, vui lòng thử lại');
      } finally {
        setIsLoading(false);
      }
    },
    [product.id]
  );

  const handlePaymentConfirmed = useCallback(() => {
    if (orderData) {
      router.push(`/ai-store/order/${orderData.orderId}`);
    }
  }, [router, orderData]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Breadcrumb - Hidden on mobile, shown on tablet+ */}
      <nav className="mb-6 hidden sm:block">
        <ol className="flex items-center gap-2 text-sm text-zinc-400">
          <li>
            <Link href="/ai-store" className="hover:text-white transition-colors">
              AI Store
            </Link>
          </li>
          <ChevronRight className="w-4 h-4" />
          <li>
            <span className="text-zinc-500">Checkout</span>
          </li>
          <ChevronRight className="w-4 h-4" />
          <li>
            <span className="text-white">
              {product.name} {product.package}
            </span>
          </li>
        </ol>
      </nav>

      {/* Back Link */}
      <Link
        href="/ai-store"
        className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Quay lại AI Store
      </Link>

      {/* Page Title */}
      <h1 className="text-2xl md:text-3xl font-bold text-white mb-8">
        {step === 'form' ? 'Thông tin đặt hàng' : 'Thanh toán'}
      </h1>

      {/* Error Alert */}
      {error && (
        <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400">
          {error}
        </div>
      )}

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Order Summary - Shows FIRST on mobile (order-first), LAST on desktop (lg:order-last) */}
        <div className="lg:col-span-1 order-first lg:order-last">
          <div className="lg:sticky lg:top-8">
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Chi tiết đơn hàng</h2>

              {/* Product Info */}
              <div className="space-y-3 pb-4 border-b border-zinc-800">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Sản phẩm</span>
                  <span className="text-white font-medium">{product.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Gói</span>
                  <span className="text-white">{product.package}</span>
                </div>
              </div>

              {/* Total */}
              <div className="pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-zinc-400">Tổng cộng</span>
                  <span className="text-2xl font-bold text-[#F1ECEC]">
                    {formatVND(product.price)}
                  </span>
                </div>
              </div>

              {/* Important Notes for Claude */}
              <div className="mt-6 pt-4 border-t border-zinc-800 space-y-4">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-yellow-500" />
                  Lưu ý quan trọng
                </h3>
                
                {/* How it works */}
                <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
                  <p className="text-xs text-blue-300">
                    <span className="font-medium">Cách hoạt động:</span> Bạn nhận link gift, ấn vào là nâng cấp xong. Yêu cầu nick đang ở <span className="font-semibold text-blue-200">Free plan</span> hoặc plan thấp hơn gói định mua.
                  </p>
                </div>

                {/* Warranty */}
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-zinc-300">
                      <span className="font-medium text-green-400">CÓ bảo hành:</span> Lỗi thanh toán, gói bị thu về Free
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-zinc-300">
                      <span className="font-medium text-red-400">KHÔNG bảo hành:</span> Tài khoản bị ban (chính sách chung tất cả shop VN)
                    </p>
                  </div>
                </div>

                {/* Tips to avoid ban */}
                <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                  <p className="text-xs text-yellow-300 font-medium mb-1">Để tránh bị ban:</p>
                  <ul className="text-xs text-yellow-200/80 space-y-1 list-disc list-inside">
                    <li>KHÔNG share tài khoản với người khác</li>
                    <li>KHÔNG dùng VPN khiến IP nhảy lung tung</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Form or Payment QR - Shows SECOND on mobile, FIRST on desktop */}
        <div className="lg:col-span-2 order-last lg:order-first">
          {step === 'form' ? (
            <CheckoutForm product={product} onSubmit={handleFormSubmit} isLoading={isLoading} />
          ) : orderData ? (
            <PaymentQR
              orderId={orderData.orderId}
              amount={orderData.amount}
              qrUrl={orderData.qrUrl}
              bankInfo={orderData.bankInfo}
              onPaymentConfirmed={handlePaymentConfirmed}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}
