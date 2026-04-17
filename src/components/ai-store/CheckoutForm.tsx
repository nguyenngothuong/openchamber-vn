'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';
import { useState } from 'react';

interface CheckoutFormProps {
  product: {
    id: string;
    name: string;
    package: string;
    price: number;
  };
  onSubmit: (data: FormData) => Promise<void>;
  isLoading?: boolean;
}

interface FormData {
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  customerNote?: string;
}

interface FormErrors {
  customerName?: string;
  customerPhone?: string;
  customerEmail?: string;
}

const formatVND = (amount: number): string => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(amount);
};

const validatePhone = (phone: string): boolean => {
  // Vietnam phone: 10 digits, starts with 0
  return /^0\d{9}$/.test(phone);
};

const validateEmail = (email: string): boolean => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export function CheckoutForm({ product, onSubmit, isLoading = false }: CheckoutFormProps) {
  const [formData, setFormData] = useState<FormData>({
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    customerNote: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validateField = (name: keyof FormData, value: string): string | undefined => {
    switch (name) {
      case 'customerName':
        if (!value.trim()) return 'Vui lòng nhập họ tên';
        if (value.trim().length < 2) return 'Họ tên phải có ít nhất 2 ký tự';
        return undefined;
      case 'customerPhone':
        if (!value.trim()) return 'Vui lòng nhập số điện thoại';
        if (!validatePhone(value.trim())) return 'Số điện thoại không hợp lệ (10 số, bắt đầu bằng 0)';
        return undefined;
      case 'customerEmail':
        if (!value.trim()) return 'Vui lòng nhập email';
        if (!validateEmail(value.trim())) return 'Email không hợp lệ';
        return undefined;
      default:
        return undefined;
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error when user starts typing
    if (touched[name]) {
      const error = validateField(name as keyof FormData, value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name as keyof FormData, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {
      customerName: validateField('customerName', formData.customerName),
      customerPhone: validateField('customerPhone', formData.customerPhone),
      customerEmail: validateField('customerEmail', formData.customerEmail),
    };

    setErrors(newErrors);
    setTouched({
      customerName: true,
      customerPhone: true,
      customerEmail: true,
    });

    return !Object.values(newErrors).some(Boolean);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    await onSubmit({
      customerName: formData.customerName.trim(),
      customerPhone: formData.customerPhone.trim(),
      customerEmail: formData.customerEmail.trim(),
      customerNote: formData.customerNote?.trim() || undefined,
    });
  };

  return (
    <Card className="w-full max-w-md mx-auto bg-zinc-900/50 border-zinc-800 p-4 sm:p-6">
      {/* Product Info - Hidden on mobile since Order Summary is shown first */}
      <div className="mb-6 pb-6 border-b border-zinc-800 hidden sm:block">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-lg font-semibold text-white">{product.name}</h3>
            <p className="text-sm text-zinc-400">{product.package}</p>
          </div>
        </div>
        <div className="mt-4">
          <p className="text-2xl font-bold text-[#F1ECEC]">{formatVND(product.price)}</p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name Field */}
        <div>
          <label htmlFor="customerName" className="block text-sm font-medium text-zinc-300 mb-1.5">
            Họ tên <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            id="customerName"
            name="customerName"
            value={formData.customerName}
            onChange={handleChange}
            onBlur={handleBlur}
            disabled={isLoading}
            placeholder="Nguyen Van A"
            className={cn(
              'w-full px-3 py-2 rounded-md bg-zinc-800 border text-white placeholder-zinc-500',
              'focus:outline-none focus:ring-2 focus:ring-[#F1ECEC]/50 focus:border-[#F1ECEC]',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              'transition-colors',
              errors.customerName && touched.customerName
                ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500'
                : 'border-zinc-700'
            )}
          />
          {errors.customerName && touched.customerName && (
            <p className="mt-1 text-sm text-red-400">{errors.customerName}</p>
          )}
        </div>

        {/* Phone Field */}
        <div>
          <label htmlFor="customerPhone" className="block text-sm font-medium text-zinc-300 mb-1.5">
            Số điện thoại <span className="text-red-400">*</span>
          </label>
          <input
            type="tel"
            id="customerPhone"
            name="customerPhone"
            value={formData.customerPhone}
            onChange={handleChange}
            onBlur={handleBlur}
            disabled={isLoading}
            placeholder="0912345678"
            className={cn(
              'w-full px-3 py-2 rounded-md bg-zinc-800 border text-white placeholder-zinc-500',
              'focus:outline-none focus:ring-2 focus:ring-[#F1ECEC]/50 focus:border-[#F1ECEC]',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              'transition-colors',
              errors.customerPhone && touched.customerPhone
                ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500'
                : 'border-zinc-700'
            )}
          />
          {errors.customerPhone && touched.customerPhone && (
            <p className="mt-1 text-sm text-red-400">{errors.customerPhone}</p>
          )}
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="customerEmail" className="block text-sm font-medium text-zinc-300 mb-1.5">
            Email nhận tài khoản <span className="text-red-400">*</span>
          </label>
          <input
            type="email"
            id="customerEmail"
            name="customerEmail"
            value={formData.customerEmail}
            onChange={handleChange}
            onBlur={handleBlur}
            disabled={isLoading}
            placeholder="Email bạn dùng để nhận gift link / tài khoản"
            className={cn(
              'w-full px-3 py-2 rounded-md bg-zinc-800 border text-white placeholder-zinc-500',
              'focus:outline-none focus:ring-2 focus:ring-[#F1ECEC]/50 focus:border-[#F1ECEC]',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              'transition-colors',
              errors.customerEmail && touched.customerEmail
                ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500'
                : 'border-zinc-700'
            )}
          />
          {errors.customerEmail && touched.customerEmail && (
            <p className="mt-1 text-sm text-red-400">{errors.customerEmail}</p>
          )}
        </div>

        {/* Note Field */}
        <div>
          <label htmlFor="customerNote" className="block text-sm font-medium text-zinc-300 mb-1.5">
            Ghi chú
          </label>
          <textarea
            id="customerNote"
            name="customerNote"
            value={formData.customerNote}
            onChange={handleChange}
            onBlur={handleBlur}
            disabled={isLoading}
            placeholder="Ghi chú thêm (nếu có)"
            rows={3}
            className={cn(
              'w-full px-3 py-2 rounded-md bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500',
              'focus:outline-none focus:ring-2 focus:ring-[#F1ECEC]/50 focus:border-[#F1ECEC]',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              'transition-colors resize-none'
            )}
          />
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full h-12 sm:h-11 bg-[#F1ECEC] text-zinc-900 hover:bg-[#F1ECEC]/90 font-semibold mt-6 text-base sm:text-sm"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Đang xử lý...
            </>
          ) : (
            'Tiếp tục thanh toán'
          )}
        </Button>
      </form>
    </Card>
  );
}
