# Task: BLOG-002 - Blog Listing Page + BlogCard Component

## Metadata
- Status: pending
- Estimate: 30m
- Phase: 4
- Depends on: BLOG-001

## Description
Trang listing blog /blog với grid of BlogCards.

## Files to Modify
- `app/blog/page.tsx` (CREATE)
- `components/blog/BlogCard.tsx` (CREATE)
- `components/blog/BlogList.tsx` (CREATE)

## Requirements

### Blog Listing Page
```
Title: "Blog"
Subtitle: "Kiến thức về AI cho doanh nghiệp"

Grid of BlogCards (3 columns desktop, 2 tablet, 1 mobile)
```

### BlogCard Component
```
┌─────────────────────┐
│ [Image placeholder]  │
│                     │
│ Tag: AI, Doanh nghiệp│
│                     │
│ Title (h3, bold)    │
│ Description (2 lines)│
│                     │
│ 17/03/2026 · 5 phút │
└─────────────────────┘
```

- Click card → navigate to `/blog/[slug]`
- Image: OG image hoặc default placeholder
- Tags: badge components
- Date + reading time: muted text
- Hover: lift shadow

### SEO
```ts
export const metadata = {
  title: "Blog | OpenChamber.vn - Kiến thức AI cho doanh nghiệp",
  description: "Bài viết, hướng dẫn, và tin tức về AI, OpenChamber, và chuyển đổi số cho doanh nghiệp Việt Nam.",
}
```

## Verification
```bash
bun run build
# /blog renders correctly (even with 0 posts → show "Chưa có bài viết")
```
