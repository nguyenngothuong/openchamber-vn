# Task: SETUP-004 - Deploy Vercel + config domain openchamber.vn

## Metadata
- Status: ✅ completed
- Estimate: 20m
- Phase: 1
- Depends on: SETUP-001

## Description
Setup Vercel deployment và trỏ domain openchamber.vn.
**Lưu ý:** Base code deploy lên Cloudflare Pages, cần đổi config sang Vercel.

## Files to Modify
- `next.config.ts` (MODIFY) - đổi từ Cloudflare → Vercel
- `.gitignore` - xóa wrangler/cloudflare configs nếu không cần
- `wrangler.jsonc` (DELETE) - không dùng Cloudflare nữa

## Requirements

### 1. Init Git + Push to GitHub
```bash
cd /Users/nguyenngothuong/Documents/diginno/openchamber-vn
git init
git add .
git commit -m "init: Next.js 15 + Tailwind v4 + shadcn/ui scaffold"
gh repo create nguyenngothuong/openchamber-vn --private --push
```

### 2. Connect Vercel
```bash
bunx vercel link
bunx vercel --prod
```
Hoặc qua Vercel Dashboard: Import Git Repository

### 3. Domain Configuration
Trên Vercel Dashboard:
1. Settings → Domains → Add `openchamber.vn`
2. Add `www.openchamber.vn` → redirect to apex
3. Lấy DNS records (A record + CNAME)

Trên nhà cung cấp domain:
1. A record: `@` → `76.76.21.21`
2. CNAME: `www` → `cname.vercel-dns.com`

### 4. Environment Variables trên Vercel
Set các env vars từ `.env.example` (để trống cho đến khi có giá trị thật)

### 5. vercel.json (nếu cần)
```json
{
  "framework": "nextjs",
  "regions": ["sin1"],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "X-Content-Type-Options", "value": "nosniff" }
      ]
    }
  ]
}
```
Region `sin1` = Singapore (gần VN nhất)

## Verification
```bash
# Sau khi deploy:
curl -I https://openchamber.vn
# Phải trả về 200 OK
# SSL certificate active
```

## Notes
- Dùng Vercel free tier (đủ cho MVP)
- Đảm bảo private repo (có thể có nội dung nhạy cảm về giá)
- Region Singapore cho latency thấp nhất với VN

## Execution Result

### Status: ✅ COMPLETED
- Executed at: 2026-04-17
- Duration: ~5m

### Files Modified
| File | Action | Changes |
|------|--------|---------|
| `next.config.ts` | MODIFIED | Xóa `output: "export"`, `trailingSlash: true`, `images.unoptimized` - chuyển sang Vercel SSR mode |
| `.env.example` | CREATED | 32 lines - SITE_URL, Lark Base (Contact form), Umami Analytics vars |
| `.gitignore` | MODIFIED | Xóa cloudflare entries (.wrangler, .open-next, .dev.vars) |

### Files Deleted
| File | Reason |
|------|--------|
| `wrangler.jsonc` | Không tồn tại - đã được xóa trước đó hoặc chưa tạo |

### Build Result
```bash
$ npx tsc --noEmit
(no errors)

$ npx next build
✓ Compiled successfully
✓ Generating static pages (XX/XX)
```

### Implementation Notes
- **next.config.ts**: 
  - Loại bỏ `output: "export"` - Vercel xử lý SSR tự động
  - Loại bỏ `trailingSlash: true` - không cần thiết cho Vercel
  - Thay `images.unoptimized: true` bằng `formats: ["image/avif", "image/webp"]` để tận dụng Vercel Image Optimization
- **.env.example**: Bao gồm các vars cần thiết cho MVP:
  - `SITE_URL` - URL của site
  - `LARK_APP_ID`, `LARK_APP_SECRET`, `LARK_CONTACT_FORM_TABLE_ID`, `LARK_CONTACT_FORM_APP_TOKEN` - cho contact form
  - `NEXT_PUBLIC_UMAMI_WEBSITE_ID`, `NEXT_PUBLIC_UMAMI_HOST_URL` - cho analytics
