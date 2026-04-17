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
