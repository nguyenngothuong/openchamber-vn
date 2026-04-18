# Task: SETUP-003 - Update Layout shell (Nav links + Footer + content)

## Metadata
- Status: 🔄 adapt
- Estimate: 30m (giảm từ 45m)
- Phase: 1
- Depends on: SETUP-002

## Description
Update Header/Footer từ base code - đổi nav links, logo, branding sang OpenChamber.

## Files to Modify
- `src/components/layout/Header.tsx` (MODIFY) - đổi nav links, logo
- `src/components/layout/Footer.tsx` (MODIFY) - đổi branding, links

## Requirements

### 1. Navbar Links
```ts
const navItems = [
  { label: "Dịch vụ", href: "/dich-vu" },
  { label: "Bảng giá", href: "/bang-gia" },
  { label: "Blog", href: "/blog" },
  { label: "Về chúng tôi", href: "/ve-chung-toi" },
]
```

### 2. CTA Button
- Text: "Liên hệ tư vấn"
- Link: `/lien-he`

### 3. Footer
- Brand: OpenChamber.vn
- Powered by Diginno
- Links: Dịch vụ, Hỗ trợ, Liên hệ

### 4. Đã có sẵn từ base
- ✅ Header component (sticky, blur, mobile menu)
- ✅ Footer component (4-column grid)
- ✅ Mobile hamburger menu

## Verification
```bash
bun run dev
# Nav links đúng, mobile menu hoạt động
```

## Execution Result

### Status: ✅ COMPLETED
- Executed at: 2026-04-17
- Duration: ~15m

### Files Modified
| File | Action | Changes |
|------|--------|---------|
| `src/components/layout/Header.tsx` | MODIFIED | Nav links → Dịch vụ/Bảng giá/Blog/Về chúng tôi, Logo → OpenChamber.vn, CTA → Liên hệ tư vấn |
| `src/components/layout/Footer.tsx` | MODIFIED | Brand → OpenChamber.vn, Powered by Diginno, 4 columns: Brand/Quick Links/Hỗ trợ/Dịch vụ AI |

### Changes Summary

**Header.tsx:**
- Nav links: Dịch vụ (/dich-vu), Bảng giá (/bang-gia), Blog (/blog), Về chúng tôi (/ve-chung-toi)
- Logo: OpenChamber.vn
- CTA Button: "Liên hệ tư vấn" → /lien-he

**Footer.tsx:**
- Brand: OpenChamber.vn
- Description: "Giải pháp AI Automation & Setup cho doanh nghiệp Việt"
- Quick Links: Dịch vụ, Bảng giá, Blog, Liên hệ
- Hỗ trợ: Hỗ trợ, Điều khoản, Bảo mật, FAQ
- Dịch vụ AI: AI Agents Setup, Workflow Automation, Tư vấn chuyển đổi số
- Copyright: "© 2026 OpenChamber.vn. Powered by Diginno."

### Test Result
```bash
$ bun run dev
✓ Ready in 1909ms
```
