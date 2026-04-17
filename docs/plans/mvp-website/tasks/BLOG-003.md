# Task: BLOG-003 - Blog Post Page /blog/[slug]

## Metadata
- Status: pending
- Estimate: 35m
- Phase: 4
- Depends on: BLOG-001

## Description
Trang hiển thị blog post từ MDX content.

## Files to Modify
- `app/blog/[slug]/page.tsx` (CREATE)

## Requirements

### Layout
```
┌──────────────────────────────────┐
│ Breadcrumb: Blog > Tên bài       │
│                                  │
│ [Tags] AI · Doanh nghiệp        │
│                                  │
│ # Tiêu đề bài viết              │
│                                  │
│ 📅 17/03/2026 · ⏱ 5 phút đọc    │
│ ✍️ Diginno                       │
│                                  │
│ ─────────────────────────────    │
│                                  │
│ MDX Content renders here...      │
│ - Headings with anchor links     │
│ - Code blocks with syntax hl     │
│ - Images responsive              │
│ - Callout boxes                  │
│                                  │
│ ─────────────────────────────    │
│                                  │
│ CTA: "Bạn muốn triển khai       │
│  OpenChamber? Liên hệ ngay"     │
│                                  │
│ Related posts (if any)           │
└──────────────────────────────────┘
```

### Technical
- `generateStaticParams` → pre-render all posts at build time
- `generateMetadata` → dynamic title/description/OG from frontmatter
- max-width: 720px cho content (readable line length)
- Typography: @tailwindcss/typography plugin cho prose styles
- Code blocks: shiki for syntax highlighting

### SEO per post
```ts
export async function generateMetadata({ params }) {
  const post = await getPostBySlug(params.slug)
  return {
    title: `${post.title} | OpenChamber.vn Blog`,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
    },
  }
}
```

## Verification
```bash
bun run build
# Need at least 1 test post in content/blog/ to verify
```
