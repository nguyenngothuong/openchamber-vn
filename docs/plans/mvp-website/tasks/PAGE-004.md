# Task: PAGE-004 - Trang /dat-lich-demo

## Metadata
- Status: completed
- Estimate: 25m
- Phase: 3
- Depends on: SETUP-003

## Description
Trang đặt lịch demo/tư vấn. Chọn 1 trong 2: form đơn giản hoặc Calendly embed.

## Files to Modify
- `app/dat-lich-demo/page.tsx` (CREATE)

## Requirements

### Option A: Form đơn giản (Recommended cho MVP)
```
Title: "Đặt lịch demo miễn phí"
Subtitle: "30 phút tư vấn online, không cam kết"

Form fields:
  - Họ tên *
  - Số điện thoại *
  - Email
  - Tên công ty
  - Số lượng nhân viên (dropdown: 1-5, 5-20, 20-50, 50+)
  - Bạn muốn tìm hiểu về? (checkboxes):
    □ Cài đặt OpenChamber cơ bản
    □ Tạo AI Agents tùy chỉnh
    □ Managed service hàng tháng
    □ Khác
  - Thời gian thuận tiện (dropdown: Sáng, Chiều, Tối)
  - Ghi chú (textarea, optional)

Button: "Đặt lịch ngay"
```

### Option B: Calendly Embed (nếu có Calendly)
```tsx
<iframe 
  src="https://calendly.com/diginno/openchamber-demo" 
  width="100%" 
  height="700"
/>
```

### Layout
```
Desktop: 2 columns
┌─────────────────────────────────────────┐
│ [Form bên trái]    [Info bên phải]      │
│                                         │
│ Họ tên: ________   📞 Hotline:          │
│ SĐT: __________   💬 Zalo:             │
│ Email: ________    📧 Email:            │
│ Công ty: ______    📍 Địa chỉ:          │
│ ...                                     │
│                    "Hoặc gọi trực tiếp  │
│ [Đặt lịch ngay]    cho chúng tôi"      │
└─────────────────────────────────────────┘

Mobile: form full width, info below
```

### Form Submission
- Validate với Zod + react-hook-form
- Submit → API route `/api/contact` → Lark Base
- Show success toast
- Redirect hoặc show confirmation message

### SEO
```ts
export const metadata = {
  title: "Đặt lịch demo OpenChamber miễn phí | OpenChamber.vn",
  description: "30 phút tư vấn online miễn phí. Tìm hiểu cách OpenChamber giúp doanh nghiệp bạn dùng AI hiệu quả.",
}
```

## Verification
```bash
bun run build
# Form render đúng
# Validation hoạt động
# Submit gửi đúng data
```

## Execution Result

### Status: ✅ COMPLETED
- Executed at: 2026-04-18
- Duration: 20m

### Files Modified
| File | Action | Lines |
|------|--------|-------|
| `src/app/dat-lich-demo/page.tsx` | created | 63 |
| `src/components/demo-booking/DatLichDemoForm.tsx` | created | 409 |

### Test Result
```bash
$ bun run build
✓ Compiled successfully in 1426.1ms
✓ /dat-lich-demo route generated
```

### Implementation Notes
- Created Option A: Simple form (MVP approach)
- Hero section with title "Đặt lịch demo miễn phí" and subtitle
- Form fields: Họ tên*, SĐT*, Email, Công ty*, Quy mô team (dropdown), Nhu cầu (checkboxes), Thời gian thuận tiện (dropdown), Ghi chú
- Custom checkbox styling matching design system
- 2-column layout on desktop, full-width on mobile
- Contact info sidebar with phone, Zalo, email, address
- Calendly placeholder comment for future integration
- Validation: fullName, phone (10 digits starting with 0), company (required)
- Success state with confirmation message
- Form submission logs to console (Lark Base integration in CONTACT-001)
- SEO metadata included
