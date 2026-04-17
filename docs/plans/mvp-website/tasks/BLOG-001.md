# Task: BLOG-001 - MDX Infrastructure

## Metadata
- Status: pending
- Estimate: 40m
- Phase: 4
- Depends on: SETUP-001

## Description
Setup hạ tầng blog dùng MDX files. Bài viết commit vào repo, zero CMS cost.

## Files to Modify
- `lib/mdx.ts` (CREATE) - MDX utilities (read, parse, list)
- `lib/types.ts` (CREATE) - Blog post types
- `content/blog/.gitkeep` (CREATE) - blog content directory
- `components/blog/MDXComponents.tsx` (CREATE) - custom MDX components

## Requirements

### 1. Blog Post Type
```ts
interface BlogPost {
  slug: string
  title: string
  description: string
  date: string          // "2026-03-15"
  author: string
  image?: string        // OG image
  tags: string[]
  published: boolean
  content: string       // MDX content
}

// Frontmatter format:
// ---
// title: "OpenChamber là gì?"
// description: "Hướng dẫn cho người không biết kỹ thuật"
// date: "2026-03-17"
// author: "Diginno"
// tags: ["openchamber", "ai", "doanh nghiệp"]
// published: true
// ---
```

### 2. lib/mdx.ts Functions
```ts
// Lấy tất cả blog posts (sorted by date desc)
export async function getAllPosts(): Promise<BlogPost[]>

// Lấy 1 post by slug
export async function getPostBySlug(slug: string): Promise<BlogPost | null>

// Lấy all slugs (for generateStaticParams)
export async function getAllSlugs(): Promise<string[]>
```

### 3. MDX Components
Custom components cho MDX content:
- Headings (h2, h3) → có anchor links
- Code blocks → syntax highlighting (shiki hoặc highlight.js)
- Images → next/image wrapper
- Callout → info/warning/tip boxes
- YouTube embed

### 4. Dependencies
```bash
bun add next-mdx-remote gray-matter reading-time
bun add -d shiki  # syntax highlighting cho code blocks
```

### 5. Content directory
```
content/
└── blog/
    └── .gitkeep
```

## Verification
```bash
bun run build
# No TypeScript errors
# MDX utilities work correctly
```

## Notes
- Dùng `gray-matter` để parse frontmatter
- `reading-time` để estimate reading time
- Static generation: generateStaticParams cho [slug]
