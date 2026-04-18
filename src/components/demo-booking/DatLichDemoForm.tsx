'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Loader2, Phone, Mail, MapPin, MessageCircle, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

interface FormData {
  fullName: string;
  phone: string;
  email: string;
  company: string;
  teamSize: string;
  needs: string[];
  preferredTime: string;
  notes: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  company?: string;
}

const TEAM_SIZES = [
  { value: '1-5', label: '1-5 người' },
  { value: '6-20', label: '6-20 người' },
  { value: '21-50', label: '21-50 người' },
  { value: '50+', label: '50+ người' },
];

const NEEDS_OPTIONS = [
  { value: 'setup', label: 'Cài đặt OpenChamber cơ bản' },
  { value: 'agents', label: 'Tạo AI Agents tùy chỉnh' },
  { value: 'managed', label: 'Managed service hàng tháng' },
  { value: 'other', label: 'Khác' },
];

const TIME_OPTIONS = [
  { value: 'morning', label: 'Sáng (8h - 12h)' },
  { value: 'afternoon', label: 'Chiều (14h - 18h)' },
  { value: 'evening', label: 'Tối (18h - 21h)' },
];

export function DatLichDemoForm() {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    phone: '',
    email: '',
    company: '',
    teamSize: '',
    needs: [],
    preferredTime: '',
    notes: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validatePhone = (phone: string): boolean => {
    return /^0\d{9}$/.test(phone);
  };

  const validateField = (name: keyof FormErrors, value: string): string | undefined => {
    switch (name) {
      case 'fullName':
        if (!value.trim()) return 'Vui lòng nhập họ tên';
        if (value.trim().length < 2) return 'Họ tên phải có ít nhất 2 ký tự';
        return undefined;
      case 'phone':
        if (!value.trim()) return 'Vui lòng nhập số điện thoại';
        if (!validatePhone(value.trim())) return 'Số điện thoại không hợp lệ (10 số, bắt đầu bằng 0)';
        return undefined;
      case 'company':
        if (!value.trim()) return 'Vui lòng nhập tên công ty';
        return undefined;
      default:
        return undefined;
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (touched[name]) {
      const error = validateField(name as keyof FormErrors, value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleCheckboxChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      needs: prev.needs.includes(value)
        ? prev.needs.filter((n) => n !== value)
        : [...prev.needs, value],
    }));
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name as keyof FormErrors, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {
      fullName: validateField('fullName', formData.fullName),
      phone: validateField('phone', formData.phone),
      company: validateField('company', formData.company),
    };

    setErrors(newErrors);
    setTouched({
      fullName: true,
      phone: true,
      company: true,
      email: true,
    });

    return !Object.values(newErrors).some(Boolean);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate API call - actual Lark Base integration will be done in CONTACT-001
    console.log('Form submitted:', formData);

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4">
        <Card className="max-w-lg w-full bg-zinc-900/50 border-zinc-800 p-8 text-center">
          <div className="flex justify-center mb-6">
            <CheckCircle2 className="w-16 h-16 text-green-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-4">
            Đặt lịch thành công!
          </h2>
          <p className="text-gray-400 mb-6">
            Cảm ơn bạn đã đăng ký. Chúng tôi sẽ liên hệ trong vòng 24 giờ để xác nhận lịch hẹn demo.
          </p>
          <Button
            onClick={() => {
              setIsSubmitted(false);
              setFormData({
                fullName: '',
                phone: '',
                email: '',
                company: '',
                teamSize: '',
                needs: [],
                preferredTime: '',
                notes: '',
              });
            }}
            className="bg-[#F1ECEC] text-zinc-900 hover:bg-[#F1ECEC]/90"
          >
            Đặt lịch khác
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
      {/* Form */}
      <Card className="bg-zinc-900/50 border-zinc-800 p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Full Name */}
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-zinc-300 mb-1.5">
              Họ tên <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={isSubmitting}
              placeholder="Nguyen Van A"
              className={cn(
                'w-full px-3 py-2.5 rounded-md bg-zinc-800 border text-white placeholder-zinc-500',
                'focus:outline-none focus:ring-2 focus:ring-[#F1ECEC]/50 focus:border-[#F1ECEC]',
                'disabled:opacity-50 disabled:cursor-not-allowed',
                'transition-colors',
                errors.fullName && touched.fullName
                  ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500'
                  : 'border-zinc-700'
              )}
            />
            {errors.fullName && touched.fullName && (
              <p className="mt-1 text-sm text-red-400">{errors.fullName}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-zinc-300 mb-1.5">
              Số điện thoại <span className="text-red-400">*</span>
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={isSubmitting}
              placeholder="0912345678"
              className={cn(
                'w-full px-3 py-2.5 rounded-md bg-zinc-800 border text-white placeholder-zinc-500',
                'focus:outline-none focus:ring-2 focus:ring-[#F1ECEC]/50 focus:border-[#F1ECEC]',
                'disabled:opacity-50 disabled:cursor-not-allowed',
                'transition-colors',
                errors.phone && touched.phone
                  ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500'
                  : 'border-zinc-700'
              )}
            />
            {errors.phone && touched.phone && (
              <p className="mt-1 text-sm text-red-400">{errors.phone}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-zinc-300 mb-1.5">
              Email công ty
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              disabled={isSubmitting}
              placeholder="contact@company.com"
              className="w-full px-3 py-2.5 rounded-md bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#F1ECEC]/50 focus:border-[#F1ECEC] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            />
          </div>

          {/* Company */}
          <div>
            <label htmlFor="company" className="block text-sm font-medium text-zinc-300 mb-1.5">
              Công ty <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={isSubmitting}
              placeholder="Tên công ty của bạn"
              className={cn(
                'w-full px-3 py-2.5 rounded-md bg-zinc-800 border text-white placeholder-zinc-500',
                'focus:outline-none focus:ring-2 focus:ring-[#F1ECEC]/50 focus:border-[#F1ECEC]',
                'disabled:opacity-50 disabled:cursor-not-allowed',
                'transition-colors',
                errors.company && touched.company
                  ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500'
                  : 'border-zinc-700'
              )}
            />
            {errors.company && touched.company && (
              <p className="mt-1 text-sm text-red-400">{errors.company}</p>
            )}
          </div>

          {/* Team Size */}
          <div>
            <label htmlFor="teamSize" className="block text-sm font-medium text-zinc-300 mb-1.5">
              Quy mô team
            </label>
            <select
              id="teamSize"
              name="teamSize"
              value={formData.teamSize}
              onChange={handleChange}
              disabled={isSubmitting}
              className="w-full px-3 py-2.5 rounded-md bg-zinc-800 border border-zinc-700 text-white focus:outline-none focus:ring-2 focus:ring-[#F1ECEC]/50 focus:border-[#F1ECEC] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <option value="">Chọn quy mô team</option>
              {TEAM_SIZES.map((size) => (
                <option key={size.value} value={size.value}>
                  {size.label}
                </option>
              ))}
            </select>
          </div>

          {/* Needs (Checkboxes) */}
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-3">
              Bạn muốn tìm hiểu về?
            </label>
            <div className="space-y-3">
              {NEEDS_OPTIONS.map((option) => (
                <label
                  key={option.value}
                  className="flex items-center gap-3 cursor-pointer group"
                >
                  <div className="relative flex items-center">
                    <input
                      type="checkbox"
                      checked={formData.needs.includes(option.value)}
                      onChange={() => handleCheckboxChange(option.value)}
                      disabled={isSubmitting}
                      className="peer w-5 h-5 rounded border border-zinc-600 bg-zinc-800 appearance-none cursor-pointer checked:bg-[#F1ECEC] checked:border-[#F1ECEC] focus:outline-none focus:ring-2 focus:ring-[#F1ECEC]/50 focus:ring-offset-0 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    />
                    <svg
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 text-zinc-900 opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-zinc-300 group-hover:text-white transition-colors">
                    {option.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Preferred Time */}
          <div>
            <label htmlFor="preferredTime" className="block text-sm font-medium text-zinc-300 mb-1.5">
              Thời gian thuận tiện
            </label>
            <select
              id="preferredTime"
              name="preferredTime"
              value={formData.preferredTime}
              onChange={handleChange}
              disabled={isSubmitting}
              className="w-full px-3 py-2.5 rounded-md bg-zinc-800 border border-zinc-700 text-white focus:outline-none focus:ring-2 focus:ring-[#F1ECEC]/50 focus:border-[#F1ECEC] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <option value="">Chọn thời gian</option>
              {TIME_OPTIONS.map((time) => (
                <option key={time.value} value={time.value}>
                  {time.label}
                </option>
              ))}
            </select>
          </div>

          {/* Notes */}
          <div>
            <label htmlFor="notes" className="block text-sm font-medium text-zinc-300 mb-1.5">
              Ghi chú thêm
            </label>
            <textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              disabled={isSubmitting}
              placeholder="Mô tả thêm nhu cầu hoặc câu hỏi của bạn..."
              rows={3}
              className="w-full px-3 py-2.5 rounded-md bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#F1ECEC]/50 focus:border-[#F1ECEC] disabled:opacity-50 disabled:cursor-not-allowed transition-colors resize-none"
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-12 bg-[#F1ECEC] text-zinc-900 hover:bg-[#F1ECEC]/90 font-semibold text-base"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Đang xử lý...
              </>
            ) : (
              'Đặt lịch ngay'
            )}
          </Button>
        </form>
      </Card>

      {/* Info Sidebar */}
      <div className="space-y-6">
        {/* Contact Info */}
        <Card className="bg-zinc-900/50 border-zinc-800 p-6">
          <h3 className="text-lg font-semibold text-white mb-6">
            Thông tin liên hệ
          </h3>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-lg bg-[#F1ECEC]/10">
                <Phone className="w-5 h-5 text-[#F1ECEC]" />
              </div>
              <div>
                <p className="text-sm text-zinc-400">Hotline</p>
                <p className="text-white font-medium">0901 234 567</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2 rounded-lg bg-[#F1ECEC]/10">
                <MessageCircle className="w-5 h-5 text-[#F1ECEC]" />
              </div>
              <div>
                <p className="text-sm text-zinc-400">Zalo</p>
                <p className="text-white font-medium">@openchamber</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2 rounded-lg bg-[#F1ECEC]/10">
                <Mail className="w-5 h-5 text-[#F1ECEC]" />
              </div>
              <div>
                <p className="text-sm text-zinc-400">Email</p>
                <p className="text-white font-medium">contact@openchamber.vn</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2 rounded-lg bg-[#F1ECEC]/10">
                <MapPin className="w-5 h-5 text-[#F1ECEC]" />
              </div>
              <div>
                <p className="text-sm text-zinc-400">Địa chỉ</p>
                <p className="text-white font-medium">TP. Hồ Chí Minh, Việt Nam</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Call to Action */}
        <Card className="bg-gradient-to-br from-[#F1ECEC]/10 to-[#F1ECEC]/5 border-[#F1ECEC]/20 p-6">
          <h3 className="text-lg font-semibold text-white mb-3">
            Hoặc gọi trực tiếp cho chúng tôi
          </h3>
          <p className="text-zinc-400 text-sm mb-4">
            Nếu bạn cần tư vấn ngay, hãy gọi trực tiếp cho đội ngũ của OpenChamber.
            Chúng tôi sẵn sàng hỗ trợ bạn.
          </p>
          <Button
            variant="outline"
            className="w-full border-[#F1ECEC] text-[#F1ECEC] hover:bg-[#F1ECEC]/10"
            asChild
          >
            <a href="tel:0901234567">
              <Phone className="w-4 h-4 mr-2" />
              Gọi ngay
            </a>
          </Button>
        </Card>

        {/* Calendly Embed Placeholder */}
        <Card className="bg-zinc-900/50 border-zinc-800 p-6">
          <h3 className="text-lg font-semibold text-white mb-3">
            Hoặc đặt lịch qua Calendly
          </h3>
          <p className="text-zinc-400 text-sm mb-4">
            Chọn thời gian phù hợp với bạn trong lịch của chúng tôi.
          </p>
          <div className="border border-dashed border-zinc-700 rounded-lg p-8 text-center">
            <p className="text-zinc-500 text-sm">
              [Calendly widget placeholder - CONTACT-001]
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
