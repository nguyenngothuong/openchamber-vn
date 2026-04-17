# Plan: MVP Website openchamber.vn

## Overview
Website dịch vụ triển khai OpenChamber cho doanh nghiệp SME Việt Nam.
Đối tượng: CEO/chủ doanh nghiệp low-tech, muốn team dùng AI nhưng không biết setup.

## Decisions
| Quyết định | Kết quả |
|------------|---------|
| Stack | Next.js 16 (App Router) + Tailwind v4 + shadcn/ui + MDX |
| Base code | Clone từ `opencode-iovn-website` → refactor content + style |
| Repo | `github.com/nguyenngothuong/openchamber-vn` (tách riêng) |
| Local path | `/Users/nguyenngothuong/Documents/diginno/openchamber-vn` |
| Target | CEO/chủ SME low-tech VN |
| Dịch vụ | Setup + Training |
| CMS | MDX files trong repo |
| Tone | Chuyên nghiệp + dễ hiểu, không jargon kỹ thuật |
| Language | Tiếng Việt only |
| Analytics | Umami self-hosted |
| Deploy | Vercel |
| Domain | openchamber.vn |

## Sitemap
```
openchamber.vn/
├── /                    # Landing page (Hero + Features + So sánh + CTA)
├── /dich-vu             # Chi tiết dịch vụ & quy trình triển khai
├── /bang-gia            # Pricing packages (3 gói)
├── /ve-chung-toi        # Về Diginno / team
├── /blog/               # Blog listing (MDX)
│   └── /blog/[slug]     # Blog post
├── /lien-he             # Contact form + Zalo/Messenger CTA
└── /dat-lich-demo       # Booking demo (Calendly embed hoặc form)
```

## Tasks Overview

| ID | Title | Status | Phase | Estimate | Notes |
|----|-------|--------|-------|----------|-------|
| SETUP-001 | Init Next.js project + Tailwind v4 + shadcn/ui | ✅ done | 1 | 0m | Đã có từ base code |
| SETUP-002 | Đổi brand color + theme tokens cho OpenChamber | 🔄 adapt | 1 | 20m | Sửa globals.css |
| SETUP-003 | Update Layout shell (Nav links + Footer + content) | 🔄 adapt | 1 | 30m | Sửa Header/Footer links |
| SETUP-004 | Deploy Vercel + config domain openchamber.vn | ⏳ pending | 1 | 20m | Đổi từ Cloudflare → Vercel |
| LP-001 | Hero section - đổi content OpenChamber | 🔄 adapt | 2 | 30m | Có sẵn component, sửa text |
| LP-002 | Pain Points section ("Bạn đang gặp vấn đề này?") | ⏳ new | 2 | 20m | Tạo mới |
| LP-003 | Solution/Features section | 🔄 adapt | 2 | 20m | Có sẵn Features.tsx, sửa content |
| LP-004 | Comparison Table (ChatGPT vs Cursor vs OpenChamber) | ⏳ new | 2 | 30m | Tạo mới |
| LP-005 | How It Works (4 bước quy trình) | ⏳ new | 2 | 25m | Tạo mới |
| LP-006 | FAQ section | 🔄 adapt | 2 | 15m | Có sẵn FAQ component |
| LP-007 | Final CTA section + Zalo button | 🔄 adapt | 2 | 15m | Có sẵn FinalCTA.tsx |
| LP-008 | Assemble landing page + responsive QA | ⏳ pending | 2 | 20m | Gắn các sections vào page.tsx |
| PAGE-001 | Trang /dich-vu (chi tiết dịch vụ + quy trình) | ⏳ new | 3 | 30m | Dùng template docs/about |
| PAGE-002 | Trang /bang-gia (3 pricing cards) | 🔄 adapt | 3 | 20m | Có sẵn PricingTabs.tsx |
| PAGE-003 | Trang /ve-chung-toi | 🔄 adapt | 3 | 20m | Có sẵn /ve-chung-toi |
| PAGE-004 | Trang /dat-lich-demo (form hoặc Calendly embed) | ⏳ new | 3 | 25m | Tạo mới |
| BLOG-001 | MDX infrastructure | ✅ done | 4 | 0m | Đã có từ base code |
| BLOG-002 | Blog listing page /blog + BlogCard component | 🔄 adapt | 4 | 15m | Có sẵn, sửa config |
| BLOG-003 | Blog post page /blog/[slug] + MDX components | ✅ done | 4 | 0m | Đã có từ base code |
| BLOG-004 | Viết 2 bài blog seed (MDX content) | ⏳ new | 4 | 45m | Viết content mới |
| CONTACT-001 | Trang /lien-he + form → Lark Base API | ⏳ new | 4 | 40m | Tạo mới + tích hợp API |
| SEO-001 | Metadata + OG images + sitemap.xml + robots.txt | 🔄 adapt | 4 | 20m | Có sẵn, update content |
| SEO-002 | JSON-LD schema (Organization, Service, FAQ) | 🔄 adapt | 4 | 15m | Có sẵn JsonLd components |
| POLISH-001 | Animations (framer-motion) + micro-interactions | 🔄 adapt | 5 | 25m | Có sẵn, tweak cho phù hợp |
| POLISH-002 | Umami Analytics integration | ⏳ pending | 5 | 20m | Thay Cloudflare analytics |
| POLISH-003 | Performance audit (Lighthouse) + fixes | ⏳ pending | 5 | 30m | |
| POLISH-004 | Mobile responsive QA toàn bộ pages | ⏳ pending | 5 | 30m | |

## Execution Order

```yaml
execution_order:
  # === PHASE 1: Refactor Base Code (Ngày 1) ===
  - phase: 1
    name: "Theme + Brand"
    tasks: ["SETUP-002"]
    parallel: false
    
  - phase: 2
    name: "Layout + Deploy"
    tasks: ["SETUP-003", "SETUP-004"]
    parallel: true
    
  # === PHASE 2: Landing Page (Ngày 2-3) ===
  - phase: 3
    name: "Landing Sections"
    tasks: ["LP-001", "LP-002", "LP-003", "LP-004", "LP-005", "LP-006", "LP-007"]
    parallel: true    # Nhiều sections độc lập
    
  - phase: 4
    name: "Assemble Landing Page"
    tasks: ["LP-008"]
    parallel: false
    
  # === PHASE 3: Service Pages (Ngày 4-5) ===
  - phase: 5
    name: "Service Pages"
    tasks: ["PAGE-001", "PAGE-002", "PAGE-003", "PAGE-004"]
    parallel: true
    
  # === PHASE 4: Blog + Contact + SEO (Ngày 6-8) ===
  - phase: 6
    name: "Blog + SEO"
    tasks: ["BLOG-002", "BLOG-004", "SEO-001", "SEO-002"]
    parallel: true
    
  - phase: 7
    name: "Contact Form"
    tasks: ["CONTACT-001"]
    parallel: false
    
  # === PHASE 5: Polish + Launch (Ngày 9-10) ===
  - phase: 8
    name: "Polish"
    tasks: ["POLISH-001", "POLISH-002"]
    parallel: true
    
  - phase: 9
    name: "QA + Launch"
    tasks: ["POLISH-003", "POLISH-004"]
    parallel: true
```

## Timeline
| Ngày | Phase | Tasks | Ước tính |
|------|-------|-------|----------|
| Ngày 1 | 1-2 | SETUP-002 → SETUP-004 | ~1h |
| Ngày 2-3 | 3-4 | LP-001 → LP-008 | ~3h |
| Ngày 4-5 | 5 | PAGE-001 → PAGE-004 | ~1.5h |
| Ngày 6-8 | 6-7 | BLOG-002 → CONTACT-001 | ~2h |
| Ngày 9-10 | 8-9 | POLISH-001 → POLISH-004 | ~2h |

**Tổng ước tính: ~9.5 giờ (~2 tuần, mỗi ngày ~1h)**
**Tiết kiệm so với plan cũ: ~5 giờ (35% faster)**
