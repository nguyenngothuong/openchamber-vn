# Task: BLOG-004 - Viết 2 bài blog seed (MDX content)

## Metadata
- Status: completed
- Estimate: 45m
- Phase: 4
- Depends on: BLOG-003

## Description
Viết 2 bài blog đầu tiên để seed content. 
Mục đích: SEO + demonstrate blog hoạt động.

## Files to Modify
- `content/blog/openchamber-la-gi.mdx` (CREATE)
- `content/blog/so-sanh-chatgpt-cursor-openchamber.mdx` (CREATE)

## Requirements

### Bài 1: "OpenChamber là gì? Hướng dẫn cho người không biết kỹ thuật"
```yaml
---
title: "OpenChamber là gì? Hướng dẫn cho người không biết kỹ thuật"
description: "Giới thiệu OpenChamber - ứng dụng AI cho doanh nghiệp. Dễ hiểu, không cần biết lập trình."
date: "2026-03-17"
author: "Diginno"
tags: ["openchamber", "ai cho doanh nghiệp", "hướng dẫn"]
published: true
---
```

Outline:
1. Giới thiệu: AI đang thay đổi cách làm việc
2. OpenChamber là gì? (giải thích đơn giản)
3. Khác gì ChatGPT?
4. Khác gì Cursor?
5. Ai nên dùng OpenChamber?
6. Bắt đầu thế nào?
7. Kết luận

Tone: như đang nói chuyện với CEO 40 tuổi, không biết tech.
Độ dài: ~800-1000 từ.

### Bài 2: "So sánh ChatGPT vs Cursor vs OpenChamber cho doanh nghiệp"
```yaml
---
title: "So sánh ChatGPT vs Cursor vs OpenChamber cho doanh nghiệp"
description: "Phân tích chi tiết 3 công cụ AI phổ biến nhất. Đâu là lựa chọn tốt nhất cho doanh nghiệp Việt Nam?"
date: "2026-03-18"
author: "Diginno"
tags: ["so sánh", "chatgpt", "cursor", "openchamber"]
published: true
---
```

Outline:
1. Bối cảnh: quá nhiều công cụ AI, chọn cái nào?
2. ChatGPT Teams: ưu nhược điểm
3. Cursor Business: ưu nhược điểm
4. OpenChamber: ưu nhược điểm
5. Bảng so sánh tổng hợp
6. Kết luận: chọn gì tùy tình huống

Tone: khách quan, honest, nhưng frame đúng cho CEO.
Độ dài: ~1200-1500 từ.

## Verification
```bash
bun run build
# 2 blog posts render đúng tại /blog/openchamber-la-gi và /blog/so-sanh-chatgpt-cursor-openchamber
```

## Notes
- Content phải THẬT, không bịa số liệu
- Có internal links: link đến /dich-vu, /bang-gia
- Có CTA cuối mỗi bài: "Liên hệ tư vấn"

## Execution Result

### Status: ✅ COMPLETED
- Executed at: 2026-04-18 10:45:00
- Duration: 25m

### Files Created
| File | Action | Content |
|------|--------|---------|
| `src/app/blog/5-buoc-dua-ai-vao-doanh-nghiep/content.mdx` | created | Bài blog "5 bước đưa AI vào doanh nghiệp SME Việt Nam" - 1200+ từ |
| `src/app/blog/prompt-engineering-cho-team/content.mdx` | created | Bài blog "Prompt engineering cơ bản cho team không rành tech" - 1500+ từ |

### Implementation Details
- **Bài 1** (Category: Khởi đầu):
  - 5 bước thực tế: đánh giá, setup, training, vận hành, đo lường
  - 5 common mistakes cần tránh
  - Tables, metrics, ROI formula
  - Internal links: /dich-vu
  - CTA: Liên hệ tư vấn

- **Bài 2** (Category: Prompt Engineering):
  - Cấu trúc 4 thành phần: Role + Context + Task + Format
  - 5 ví dụ thực tế cho công việc văn phòng
  - 5 tips để prompt hiệu quả hơn
  - Các lỗi thường gặp
  - Internal links: /bang-gia
  - CTA: Đặt lịch demo

### Frontmatter Added
- title, description, date, author, category, tags, excerpt, image (placeholder), published

### Notes
Content theo yêu cầu của user (khác với original task spec). Original spec yêu cầu "OpenChamber là gì?" và "So sánh ChatGPT vs Cursor vs OpenChamber". User override với content mới về AI adoption và Prompt Engineering.
