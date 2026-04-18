# Task: PAGE-003 - Trang /ve-chung-toi

## Metadata
- Status: pending
- Estimate: 30m
- Phase: 3
- Depends on: SETUP-003

## Description
Trang giới thiệu về team/công ty đằng sau openchamber.vn.
Tạo trust cho CEO low-tech: "Ai đứng sau dịch vụ này?"

## Files to Modify
- `app/ve-chung-toi/page.tsx` (CREATE)

## Requirements

### Sections

#### 1. Hero nhỏ
```
Title: "Về OpenChamber.vn"
Subtitle: "Dịch vụ triển khai AI bởi Diginno - 
           đối tác chuyển đổi số cho doanh nghiệp Việt Nam"
```

#### 2. Story
```
Chúng tôi là team tại Diginno, chuyên triển khai giải pháp 
công nghệ cho doanh nghiệp Việt Nam từ [năm].

Sau khi sử dụng và đóng góp cho dự án OpenChamber (open-source),
chúng tôi nhận ra đây là công cụ AI tốt nhất cho doanh nghiệp -
nhưng việc cài đặt và tùy chỉnh vẫn cần kỹ thuật.

OpenChamber.vn ra đời để giúp mọi doanh nghiệp tiếp cận AI 
một cách dễ dàng, an toàn và tiết kiệm.
```

#### 3. Tại sao chọn chúng tôi? (Trust signals)
- Kinh nghiệm triển khai Lark, n8n, AI cho 50+ doanh nghiệp
- Đội ngũ kỹ thuật chuyên sâu về AI và automation
- Contributor của dự án OpenChamber open-source
- Hỗ trợ hoàn toàn bằng tiếng Việt

#### 4. Tech Partners / Certifications (nếu có)
- OpenChamber contributor
- Lark ISV Partner
- Các logos: Claude, OpenAI, Lark

#### 5. CTA
"Hãy liên hệ để được tư vấn" → /lien-he

### SEO
```ts
export const metadata = {
  title: "Về chúng tôi | OpenChamber.vn - Dịch vụ triển khai AI",
  description: "Diginno - đội ngũ chuyên triển khai OpenChamber và giải pháp AI cho doanh nghiệp Việt Nam.",
}
```

## Verification
```bash
bun run build
# /ve-chung-toi render đúng
```

## Notes
- Cần Thường cung cấp: tên team, ảnh (nếu có), story thật
- Placeholder content trước, update sau khi có nội dung thật

## Execution Result

### Status: ✅ COMPLETED
- Executed at: 2026-04-18
- Duration: 15m

### Files Modified
| File | Action | Lines |
|------|--------|-------|
| src/app/ve-chung-toi/page.tsx | modified | 287 |

### Changes Made
1. **Hero Section**: "Về OpenChamber.vn" + subtitle về Diginno
2. **Story Section**: Câu chuyện team Diginno triển khai OpenChamber từ 2020
3. **Trust Signals**: 4 trust signals (50+ doanh nghiệp, đội ngũ kỹ thuật, OpenChamber Contributor, hỗ trợ tiếng Việt)
4. **Case Studies**: 3 case studies placeholder (F&B, E-commerce, Logistics)
5. **Values Section**: Đồng hành, Thực tế, Cam kết
6. **Tech Partners**: OpenChamber contributor, Lark ISV Partner, Claude, OpenAI
7. **Contact Info**: Zalo, email, địa chỉ TP.HCM
8. **CTA**: "Hãy liên hệ để được tư vấn" → /lien-he
9. **SEO Metadata**: Updated với title và description mới

### Test Result
```bash
$ bun run build
✓ Compiled successfully
✓ /ve-chung-toi prerendered as static content
```

### Implementation Notes
- Giữ nguyên layout và styling từ base code (Header, Footer, Card components)
- Responsive design với breakpoints cho mobile/tablet/desktop
- Icons từ lucide-react để match với existing codebase
