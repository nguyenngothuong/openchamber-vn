# Task: SETUP-002 - Đổi brand color + theme tokens cho OpenChamber

## Metadata
- Status: 🔄 adapt
- Estimate: 20m (giảm từ 30m)
- Phase: 1
- Depends on: SETUP-001

## Description
Adapt `globals.css` từ base code - đổi brand color từ `#F1ECEC`/dark theme sang theme OpenChamber (light/professional).

## Files to Modify
- `src/app/globals.css` (MODIFY) - đổi brand colors
- `src/lib/utils.ts` (COPY) - đã có sẵn `cn()` helper

## Requirements

### 1. Brand Colors
Đổi từ brand cũ (warm off-white #F1ECEC trên dark bg) sang:

```css
/* OpenChamber brand */
--color-brand-50: #eff6ff;
--color-brand-100: #dbeafe;
--color-brand-500: #3b82f6;     /* Primary blue */
--color-brand-600: #2563eb;     /* Hover */
--color-brand-700: #1d4ed8;
--color-brand-900: #1e3a5f;
```

### 2. Theme
- Chuyển từ dark-only sang light mode chính (hoặc giữ dark + light toggle)
- Body text: 18px, line-height 1.7
- Max-width content: 1200px

### 3. Đã có sẵn từ base
- ✅ Font Inter + JetBrains Mono
- ✅ OKLCH color system
- ✅ CSS custom properties
- ✅ `cn()` helper
- ✅ shad/ui token set

## Verification
```bash
bun run dev
# Mở localhost:3000 → thấy brand color mới
```
