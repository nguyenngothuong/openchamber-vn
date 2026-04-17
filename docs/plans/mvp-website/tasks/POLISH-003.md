# Task: POLISH-003 - Performance Audit (Lighthouse) + Fixes

## Metadata
- Status: pending
- Estimate: 30m
- Phase: 5
- Depends on: tất cả tasks trước

## Description
Chạy Lighthouse audit, fix issues để đạt score > 90 trên cả 4 metrics.

## Files to Modify
- Tùy theo issues phát hiện

## Requirements

### Target Scores
- Performance: > 90
- Accessibility: > 95
- Best Practices: > 95
- SEO: > 95

### Common Issues to Check & Fix
1. **Images**: next/image với width/height, lazy load, format webp/avif
2. **Fonts**: preload, font-display: swap
3. **CLS**: explicit dimensions cho all images/embeds
4. **LCP**: Hero image/content loads fast
5. **FID/INP**: No heavy JS on main thread
6. **Accessibility**: alt text, aria labels, color contrast, focus indicators
7. **Bundle size**: check with `bun run build` output

### Audit Steps
```bash
# 1. Build production
bun run build

# 2. Start production server
bun run start

# 3. Run Lighthouse (Chrome DevTools hoặc CLI)
bunx lighthouse https://localhost:3000 --output html --output-path ./lighthouse-report.html

# 4. Fix issues
# 5. Re-run until > 90
```

## Verification
```bash
# Lighthouse scores > 90 on all 4 metrics
# No console errors
# No accessibility warnings
```
