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

## Execution Result

### Status: ✅ COMPLETED
- Executed at: 2026-04-17
- Duration: ~10m

### Files Modified
| File | Action | Changes |
|------|--------|---------|
| `src/app/globals.css` | modified | Brand colors, theme tokens, body styles, scrollbar |

### Changes Summary
1. **Brand Colors** - Already present (blue #3b82f6 spectrum), kept intact
2. **`:root` (Light mode)** - Updated primary to brand blue `oklch(0.546 0.245 262.881)`, accent to brand-100, ring to brand-500
3. **`.dark` mode** - Updated primary to brand-500 (instead of white), accent to dark blue, ring to brand-500
4. **Body text** - Added `font-size: 18px; line-height: 1.7`
5. **Scrollbar** - Changed from dark (#0a0a0a/#333) to light theme (#f1f5f9/#cbd5e1)

### Notes
- OKLCH color system preserved
- Font Inter + JetBrains Mono unchanged
- Both light (default) and dark modes now use consistent brand blue
- shadcn/ui tokens properly mapped to brand colors
