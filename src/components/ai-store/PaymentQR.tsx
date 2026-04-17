'use client';

import { useCallback, useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Copy, Loader2, QrCode } from 'lucide-react';

interface PaymentQRProps {
  orderId: string;
  amount: number;
  qrUrl: string;
  bankInfo: {
    id: string;
    accountNo: string;
    accountName: string;
  };
  onPaymentConfirmed?: () => void;
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  }, [text]);

  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-zinc-800 hover:bg-zinc-700 transition-colors text-sm font-mono group"
      title={`Copy ${label}`}
    >
      <span className="text-white">{text}</span>
      {copied ? (
        <Check className="w-3.5 h-3.5 text-green-400" />
      ) : (
        <Copy className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-colors" />
      )}
    </button>
  );
}

export function PaymentQR({
  orderId,
  amount,
  qrUrl,
  bankInfo,
  onPaymentConfirmed,
}: PaymentQRProps) {
  // Early return if required props are missing
  if (!bankInfo || !orderId) {
    return null;
  }

  const [isPolling, setIsPolling] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  const formattedAmount = new Intl.NumberFormat('vi-VN').format(amount);
  const transferContent = orderId;

  // Show toast notification
  const showToast = useCallback((message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 2000);
  }, []);

  // Poll for payment status
  useEffect(() => {
    if (!isPolling) return;

    const checkPaymentStatus = async () => {
      try {
        const response = await fetch(`/api/store/orders/${orderId}`);
        if (response.ok) {
          const responseData = (await response.json()) as { success: boolean; data: { status: string } };
          const data = responseData.data;
          if (data.status === 'paid') {
            setIsPolling(false);
            onPaymentConfirmed?.();
          }
        }
      } catch (err) {
        console.error('Failed to check payment status:', err);
      }
    };

    const intervalId = setInterval(checkPaymentStatus, 5000);

    return () => clearInterval(intervalId);
  }, [orderId, isPolling, onPaymentConfirmed]);

  // Copy handler with toast
  const handleCopy = useCallback(
    async (text: string, label: string) => {
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Đã copy ${label}`);
      } catch (err) {
        console.error('Failed to copy:', err);
      }
    },
    [showToast]
  );

  return (
    <Card className="w-full max-w-md mx-auto bg-zinc-900 border-zinc-800">
      <CardHeader className="text-center pb-4">
        <CardTitle className="text-xl text-white flex items-center justify-center gap-2">
          <QrCode className="w-5 h-5" />
          Thanh toán chuyển khoản
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* QR Code */}
        <div className="flex justify-center">
          <div className="bg-white p-3 rounded-lg">
            <img
              src={qrUrl}
              alt="QR Code thanh toán"
              className="w-48 h-48 sm:w-56 sm:h-56 object-contain"
            />
          </div>
        </div>

        {/* Instructions */}
        <div className="text-center text-sm text-zinc-400">
          <p>Quét mã QR hoặc chuyển khoản thủ công</p>
        </div>

        {/* Bank Info */}
        <div className="bg-zinc-800/50 rounded-lg p-3 sm:p-4 space-y-3 border border-zinc-700">
          <h3 className="text-sm font-medium text-zinc-300 mb-3">
            Thông tin chuyển khoản
          </h3>

          {/* Bank Name */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-2">
            <span className="text-sm text-zinc-400">Ngân hàng</span>
            <span className="text-sm font-medium text-white">
              {bankInfo?.id === 'MBBANK' ? 'MB Bank' : (bankInfo?.id || '')}
            </span>
          </div>

          {/* Account Number */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-2">
            <span className="text-sm text-zinc-400">Số tài khoản</span>
            <button
              onClick={() => handleCopy(bankInfo?.accountNo || '', 'số tài khoản')}
              className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-center gap-1.5 px-2 py-1.5 sm:py-1 rounded-md bg-zinc-700 hover:bg-zinc-600 transition-colors text-sm font-mono group"
            >
              <span className="text-white">{bankInfo?.accountNo || ''}</span>
              <Copy className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-colors flex-shrink-0" />
            </button>
          </div>

          {/* Account Name */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-2">
            <span className="text-sm text-zinc-400">Chủ tài khoản</span>
            <span className="text-sm font-medium text-white break-all sm:break-normal sm:text-right">
              {bankInfo?.accountName || ''}
            </span>
          </div>

          {/* Amount */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-2">
            <span className="text-sm text-zinc-400">Số tiền</span>
            <button
              onClick={() => handleCopy(amount.toString(), 'số tiền')}
              className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-center gap-1.5 px-2 py-1.5 sm:py-1 rounded-md bg-zinc-700 hover:bg-zinc-600 transition-colors text-sm font-mono group"
            >
              <span className="text-[#F1ECEC] font-semibold">
                {formattedAmount} VND
              </span>
              <Copy className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-colors flex-shrink-0" />
            </button>
          </div>

          {/* Transfer Content - Highlighted */}
          <div className="mt-4 pt-3 border-t border-zinc-600">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-zinc-400">Nội dung CK</span>
              <Badge className="bg-yellow-600/20 text-yellow-400 border-yellow-600/50">
                Quan trọng
              </Badge>
            </div>
            <button
              onClick={() => handleCopy(transferContent, 'nội dung')}
              className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-md bg-yellow-600/20 border border-yellow-600/50 hover:bg-yellow-600/30 transition-colors group"
            >
              <span className="text-yellow-400 font-mono font-semibold text-base">
                {transferContent}
              </span>
              <Copy className="w-4 h-4 text-yellow-400/70 group-hover:text-yellow-400 transition-colors" />
            </button>
            <p className="text-xs text-yellow-400/70 mt-2 text-center">
              Vui lòng ghi đúng nội dung chuyển khoản
            </p>
          </div>
        </div>

        {/* Status */}
        <div className="flex items-center justify-center gap-2 py-3 bg-zinc-800/30 rounded-lg">
          <Loader2 className="w-4 h-4 text-[#F1ECEC] animate-spin" />
          <span className="text-sm text-zinc-300">Đang chờ thanh toán...</span>
        </div>

        {/* Toast Notification */}
        {toast && (
          <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
            <div className="bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 animate-in fade-in slide-in-from-bottom-2">
              <Check className="w-4 h-4" />
              <span className="text-sm">{toast}</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
