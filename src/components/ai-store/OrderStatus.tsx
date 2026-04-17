'use client';

import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  CheckCircle2,
  Clock,
  XCircle,
  PartyPopper,
  Mail,
  Phone,
  ArrowLeft,
} from 'lucide-react';
import Link from 'next/link';

interface OrderStatusProps {
  order: {
    id: string;
    product: {
      name: string;
      package: string;
      price: number;
    };
    customerName: string;
    customerEmail: string;
    amount: number;
    status: 'pending' | 'paid' | 'fulfilled' | 'cancelled';
    createdAt: string;
    paidAt?: string;
  };
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('vi-VN', {
    style: 'decimal',
  }).format(amount) + ' VND';
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

const statusConfig = {
  pending: {
    icon: Clock,
    title: 'Chờ thanh toán',
    emoji: '⏳',
    badgeVariant: 'secondary' as const,
    bgGradient: 'from-yellow-500/10 to-orange-500/10',
    iconColor: 'text-yellow-500',
  },
  paid: {
    icon: CheckCircle2,
    title: 'Thanh toán thành công!',
    emoji: '✅',
    badgeVariant: 'default' as const,
    bgGradient: 'from-green-500/10 to-emerald-500/10',
    iconColor: 'text-green-500',
  },
  fulfilled: {
    icon: PartyPopper,
    title: 'Đơn hàng hoàn tất!',
    emoji: '🎉',
    badgeVariant: 'default' as const,
    bgGradient: 'from-purple-500/10 to-pink-500/10',
    iconColor: 'text-purple-500',
  },
  cancelled: {
    icon: XCircle,
    title: 'Đơn hàng đã hủy',
    emoji: '❌',
    badgeVariant: 'destructive' as const,
    bgGradient: 'from-red-500/10 to-rose-500/10',
    iconColor: 'text-red-500',
  },
};

export function OrderStatus({ order }: OrderStatusProps) {
  const config = statusConfig[order.status];
  const StatusIcon = config.icon;

  return (
    <Card className="max-w-lg mx-auto border-zinc-800 bg-zinc-900/50 backdrop-blur">
      {/* Status Header */}
      <CardHeader className="text-center pb-0">
        <div
          className={`mx-auto w-20 h-20 rounded-full bg-gradient-to-br ${config.bgGradient} flex items-center justify-center mb-4`}
        >
          <StatusIcon className={`w-10 h-10 ${config.iconColor}`} />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">
          {config.emoji} {config.title}
        </h2>
        <Badge variant={config.badgeVariant} className="mx-auto">
          {order.status.toUpperCase()}
        </Badge>
      </CardHeader>

      <CardContent className="space-y-6 px-4 sm:px-6">
        {/* Order Info */}
        <div className="bg-zinc-800/50 rounded-lg p-3 sm:p-4 space-y-3">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-2">
            <span className="text-zinc-400 text-sm">Mã đơn hàng</span>
            <span className="text-white font-mono font-medium text-sm sm:text-base break-all sm:break-normal">{order.id}</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-2">
            <span className="text-zinc-400 text-sm">Sản phẩm</span>
            <span className="text-white font-medium text-sm sm:text-base sm:text-right">
              {order.product.name} ({order.product.package})
            </span>
          </div>
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-2">
            <span className="text-zinc-400 text-sm">Số tiền</span>
            <span className="text-white font-semibold">
              {formatCurrency(order.amount)}
            </span>
          </div>
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-2">
            <span className="text-zinc-400 text-sm">Thời gian</span>
            <span className="text-white text-sm">
              {formatDate(order.paidAt || order.createdAt)}
            </span>
          </div>
        </div>

        {/* Customer Email */}
        <div className="flex items-center gap-3 p-3 bg-zinc-800/30 rounded-lg border border-zinc-700/50">
          <Mail className="w-5 h-5 text-zinc-400 shrink-0" />
          <div>
            <p className="text-zinc-400 text-xs">Email nhận gift link</p>
            <p className="text-white font-medium">{order.customerEmail}</p>
          </div>
        </div>

        {/* Status-specific message */}
        <div className="border-t border-zinc-800 pt-6">
          <StatusMessage status={order.status} orderId={order.id} />
        </div>

        {/* Contact Info */}
        <div className="flex items-center justify-center gap-2 text-sm text-zinc-400">
          <Phone className="w-4 h-4" />
          <span>Liên hệ Zalo:</span>
          <a
            href="https://zalo.me/0816226086"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#F1ECEC] hover:underline font-medium"
          >
            0816226086
          </a>
        </div>
      </CardContent>
    </Card>
  );
}

function StatusMessage({
  status,
  orderId,
}: {
  status: OrderStatusProps['order']['status'];
  orderId: string;
}) {
  switch (status) {
    case 'paid':
      return (
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-2 text-yellow-500">
            <Clock className="w-5 h-5 animate-pulse" />
            <span className="font-medium">Đang xử lý...</span>
          </div>
          <p className="text-zinc-400 text-sm">
            Chúng tôi sẽ gửi gift link đến email của bạn trong vòng{' '}
            <span className="text-white font-medium">15-30 phút</span>.
          </p>
          <p className="text-zinc-500 text-xs">
            Nếu có thắc mắc, vui lòng liên hệ Zalo.
          </p>
        </div>
      );

    case 'fulfilled':
      return (
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-2 text-green-500">
            <CheckCircle2 className="w-5 h-5" />
            <span className="font-medium">Gift link đã được gửi!</span>
          </div>
          <p className="text-zinc-400 text-sm">
            Vui lòng kiểm tra hộp thư email của bạn{' '}
            <span className="text-zinc-300">(kể cả thư mục spam)</span>.
          </p>
        </div>
      );

    case 'pending':
      return (
        <div className="text-center space-y-4">
          <p className="text-zinc-400 text-sm">
            Vui lòng hoàn tất thanh toán để nhận gift link.
          </p>
          <Button asChild variant="outline" className="gap-2">
            <Link href={`/ai-store/checkout/${orderId}`}>
              <ArrowLeft className="w-4 h-4" />
              Quay lại thanh toán
            </Link>
          </Button>
        </div>
      );

    case 'cancelled':
      return (
        <div className="text-center space-y-4">
          <p className="text-zinc-400 text-sm">
            Đơn hàng này đã bị hủy. Nếu bạn muốn mua lại, vui lòng tạo đơn hàng
            mới.
          </p>
          <Button asChild className="gap-2 bg-[#F1ECEC] text-zinc-900 hover:bg-[#F1ECEC]/90">
            <Link href="/ai-store">
              <ArrowLeft className="w-4 h-4" />
              Quay lại cửa hàng
            </Link>
          </Button>
        </div>
      );

    default:
      return null;
  }
}
