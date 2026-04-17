# Task: CONTACT-001 - Trang /lien-he + form → Lark Base API

## Metadata
- Status: pending
- Estimate: 40m
- Phase: 4
- Depends on: SETUP-003

## Description
Trang liên hệ với form submission gửi data vào Lark Base (CRM).

## Files to Modify
- `app/lien-he/page.tsx` (CREATE)
- `app/api/contact/route.ts` (CREATE) - API route
- `lib/lark.ts` (CREATE) - Lark Base API client

## Requirements

### Contact Page Layout
```
Desktop: 2 columns
┌─────────────────────────────────────────┐
│ "Liên hệ với chúng tôi"                │
│                                         │
│ [Form]              [Contact Info]      │
│                                         │
│ Họ tên *            📞 0xxx xxx xxx     │
│ Email *             💬 Zalo: 0xxx       │
│ Số điện thoại *     📧 info@...        │
│ Công ty             📍 Địa chỉ (nếu có)│
│ Nội dung tin nhắn * 🕐 Giờ làm việc    │
│                        T2-T6, 9h-18h    │
│ [Gửi tin nhắn]                          │
│                     [Google Maps embed]  │
└─────────────────────────────────────────┘
```

### Form Fields
```ts
const contactSchema = z.object({
  name: z.string().min(2, "Vui lòng nhập họ tên"),
  email: z.string().email("Email không hợp lệ"),
  phone: z.string().min(9, "Số điện thoại không hợp lệ"),
  company: z.string().optional(),
  message: z.string().min(10, "Vui lòng nhập nội dung"),
  source: z.string().default("website"),  // tracking
})
```

### API Route: /api/contact
```ts
// POST /api/contact
// 1. Validate input (Zod)
// 2. Write to Lark Base table
// 3. Send notification to Lark Bot (optional)
// 4. Return success/error
```

### Lark Base Integration
```ts
// lib/lark.ts
// - Get tenant_access_token
// - Create record in Bitable
// Table fields: Họ tên, Email, SĐT, Công ty, Nội dung, Nguồn, Ngày gửi
```

### Error Handling
- Nếu Lark API fail → fallback ghi log + trả success (không để user thấy lỗi)
- Rate limit: max 5 submissions/IP/hour
- Honeypot field cho anti-spam

### SEO
```ts
export const metadata = {
  title: "Liên hệ | OpenChamber.vn",
  description: "Liên hệ tư vấn triển khai OpenChamber cho doanh nghiệp. Hotline, Zalo, Email.",
}
```

## Verification
```bash
bun run build
# Form render đúng
# Submit → API route → return success
# (Lark Base write sẽ test khi có credentials)
```

## Notes
- Env vars cần: LARK_APP_ID, LARK_APP_SECRET, LARK_BASE_APP_TOKEN, LARK_BASE_TABLE_ID
- Nếu chưa có Lark credentials → ghi log thay vì gọi API
