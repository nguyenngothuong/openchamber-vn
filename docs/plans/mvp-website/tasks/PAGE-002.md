# Task: PAGE-002 - Trang /bang-gia (3 pricing cards)

## Metadata
- Status: in-progress
- Estimate: 40m
- Phase: 3
- Depends on: SETUP-003

## Description
Trang bảng giá với 3 gói dịch vụ. Pricing transparent, dễ hiểu.

## Files to Modify
- `app/bang-gia/page.tsx` (CREATE)
- `components/pricing/PricingCard.tsx` (CREATE)
- `components/pricing/PricingComparison.tsx` (CREATE)

## Requirements

### 3 Pricing Packages

#### Gói Cơ Bản - "Khởi đầu"
```
Price: "Liên hệ báo giá"  (hoặc X triệu nếu muốn public)
Phù hợp: Team 1-5 người, muốn thử AI
Bao gồm:
  ✅ Cài đặt OpenChamber trên 1 máy tính
  ✅ Cấu hình 1 AI provider
  ✅ Tạo tài khoản team
  ✅ Đào tạo 1 buổi (2 giờ)
  ✅ Hỗ trợ 1 tháng qua Zalo
  ❌ AI Agents tùy chỉnh
  ❌ Tích hợp Lark/CRM
CTA: "Bắt đầu ngay"
```

#### Gói Nâng Cao - "Chuyên nghiệp" ⭐ POPULAR
```
Price: "Liên hệ báo giá"
Phù hợp: Team 5-20 người, muốn AI theo nghiệp vụ
Bao gồm:
  ✅ Tất cả Gói Cơ Bản
  ✅ Setup trên server (cả team dùng chung)
  ✅ Tạo 5 AI Agents tùy chỉnh
  ✅ Viết skills/commands riêng
  ✅ Kết nối Lark/Zalo/CRM
  ✅ Đào tạo 3 buổi
  ✅ Hỗ trợ 3 tháng
  ❌ Managed hosting
CTA: "Tư vấn ngay" (highlighted)
```

#### Gói Doanh Nghiệp - "Toàn diện"
```
Price: "Liên hệ"
Phù hợp: Team 20+ người, cần managed service
Bao gồm:
  ✅ Tất cả Gói Nâng Cao
  ✅ Managed hosting trên server riêng
  ✅ AI Agents không giới hạn
  ✅ Cập nhật phiên bản tự động
  ✅ Hỗ trợ ưu tiên (SLA 4h)
  ✅ Training on-demand
  ✅ Tùy chỉnh giao diện (branding)
CTA: "Liên hệ tư vấn"
```

### Layout
```
Desktop: 3 cards cạnh nhau
┌──────────┐  ┌──────────┐  ┌──────────┐
│ Cơ Bản   │  │ Nâng Cao │  │ Doanh    │
│          │  │ ⭐ POPULAR│  │ Nghiệp   │
│ Liên hệ  │  │ Liên hệ  │  │ Liên hệ  │
│          │  │          │  │          │
│ ✅ ...   │  │ ✅ ...   │  │ ✅ ...   │
│ ❌ ...   │  │ ✅ ...   │  │ ✅ ...   │
│          │  │          │  │          │
│ [CTA]    │  │ [CTA]    │  │ [CTA]    │
└──────────┘  └──────────┘  └──────────┘
              ↑ highlighted

Mobile: stacked vertical
```

### Additional
- Dưới pricing cards: FAQ về pricing
  - "Có phí ẩn không?" → Không
  - "Phí API AI là gì?" → Giải thích đơn giản
  - "Có thể nâng cấp gói không?" → Có

### SEO
```ts
export const metadata = {
  title: "Bảng giá dịch vụ OpenChamber | Từ setup cơ bản đến managed service",
  description: "3 gói dịch vụ triển khai OpenChamber: Cơ Bản, Nâng Cao, Doanh Nghiệp. Tiết kiệm đến 80% so với Cursor/ChatGPT Teams.",
}
```

## Verification
```bash
bun run build
# /bang-gia render 3 pricing cards
# Popular card highlighted
# Responsive
```
