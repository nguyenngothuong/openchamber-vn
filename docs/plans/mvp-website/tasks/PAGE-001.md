# Task: PAGE-001 - Trang /dich-vu (chi tiết dịch vụ + quy trình)

## Metadata
- Status: completed
- Estimate: 45m
- Phase: 3
- Depends on: SETUP-003

## Description
Trang chi tiết dịch vụ: mô tả rõ mình làm gì, làm thế nào, kết quả ra sao.

## Files to Modify
- `app/dich-vu/page.tsx` (CREATE)
- `components/services/ServiceCard.tsx` (CREATE)
- `components/services/ProcessTimeline.tsx` (CREATE)

## Requirements

### Sections

#### 1. Hero nhỏ
```
Title: "Dịch vụ triển khai OpenChamber"
Subtitle: "Từ tư vấn đến đào tạo, chúng tôi đồng hành cùng bạn."
```

#### 2. Dịch vụ chính (3 cards)

**Dịch vụ 1: Cài đặt & Cấu hình**
- Setup OpenChamber trên máy tính/server
- Cấu hình AI provider (Claude, OpenAI, Gemini)
- Tạo tài khoản cho team
- Kết nối tools hiện có (Lark, Zalo, Email)
- Thời gian: 1-2 ngày

**Dịch vụ 2: Tạo AI Agents tùy chỉnh**
- Phân tích nghiệp vụ từng phòng ban
- Tạo AI agents chuyên biệt (Sales, HR, Marketing, Kế toán...)
- Viết skills và commands riêng
- Tích hợp dữ liệu nội bộ
- Thời gian: 3-5 ngày

**Dịch vụ 3: Đào tạo & Hỗ trợ**
- Đào tạo tại chỗ hoặc online
- Tài liệu hướng dẫn bằng tiếng Việt
- Hỗ trợ sau triển khai qua Zalo/Lark
- Cập nhật phiên bản mới
- Thời gian: liên tục

#### 3. Quy trình chi tiết (Timeline mở rộng từ LP-005)
6 bước cụ thể hơn:
1. Khảo sát nhu cầu (miễn phí, 30 phút)
2. Đề xuất giải pháp + báo giá
3. Cài đặt hệ thống
4. Tùy chỉnh AI agents
5. Đào tạo team
6. Bàn giao + hỗ trợ

#### 4. CTA
"Liên hệ tư vấn miễn phí" → /lien-he

### SEO
```ts
export const metadata = {
  title: "Dịch vụ triển khai OpenChamber cho doanh nghiệp | OpenChamber.vn",
  description: "Cài đặt, tùy chỉnh AI agents, đào tạo team sử dụng OpenChamber. Triển khai trong 3-7 ngày, hỗ trợ sau bàn giao.",
}
```

## Verification
```bash
bun run build
# /dich-vu render đúng
# 3 service cards + timeline
```

## Execution Result

### Status: ✅ COMPLETED
- Executed at: 2026-04-17
- Duration: ~30m

### Files Modified
| File | Action | Lines |
|------|--------|-------|
| src/app/dich-vu/page.tsx | created | ~260 |
| src/components/services/ServiceCard.tsx | created | ~120 |
| src/components/services/ProcessTimeline.tsx | created | ~240 |

### Test Result
```bash
$ bun run build
✓ Compiled successfully in 1413.4ms
✓ Generating static pages (63/63) in 574.3ms
○  /dich-vu  (Static)  prerendered as static content
```

### Implementation Notes
- **Hero**: Small hero section with badge, title "Dịch vụ triển khai OpenChamber", subtitle
- **3 Service Cards**: Cài đặt & Cấu hình, Tạo AI Agents tùy chỉnh (highlighted as "Phổ biến nhất"), Đào tạo & Hỗ trợ
  - Each card: icon, title, subtitle, description, feature list, time, CTA button
  - Uses iconName pattern to avoid server/client component prop issues
- **Process Timeline**: 6 bước chi tiết (ProcessTimeline component)
  - Desktop: vertical timeline with detailed cards
  - Tablet: 2-column grid
  - Mobile: compact vertical timeline
  - Each step: icon, title, description, time badge, cost badge
- **Summary Table**: Timeline & chi phí overview table with status badges
- **CTA**: FinalCTA component reused từ existing code
- **SEO**: Metadata with title, description, canonical URL, OG tags
- **Responsive**: All sections responsive (desktop/tablet/mobile breakpoints)
- **Design**: Matches existing dark theme (#0a0a0a, #111, #F1ECEC accent)
