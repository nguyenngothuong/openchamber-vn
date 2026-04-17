# Task: POLISH-001 - Animations (framer-motion) + micro-interactions

## Metadata
- Status: pending
- Estimate: 40m
- Phase: 5
- Depends on: LP-008

## Description
Thêm animations subtle để landing page feel professional.
KHÔNG quá flashy - đối tượng là CEO, không phải designer.

## Files to Modify
- `components/shared/AnimateOnScroll.tsx` (CREATE) - reusable scroll animation wrapper
- `components/landing/*.tsx` (MODIFY) - thêm animations cho các sections

## Requirements

### 1. AnimateOnScroll Wrapper
```tsx
// Reusable component wrap bất kỳ element nào
// Dùng framer-motion + Intersection Observer
<AnimateOnScroll animation="fadeUp" delay={0.1}>
  <FeatureCard />
</AnimateOnScroll>
```

Animations available:
- `fadeUp`: opacity 0→1, y 20→0
- `fadeIn`: opacity 0→1
- `slideLeft`: opacity 0→1, x -20→0
- `slideRight`: opacity 0→1, x 20→0
- `scale`: scale 0.95→1

### 2. Specific Animations
- Hero: text slide up (staggered), screenshot fade in from right
- Pain Points: cards fade up with stagger (0.1s between each)
- Features: cards fade up with stagger
- Comparison: table fade in
- How It Works: steps appear sequentially
- FAQ: section fade up
- CTA: slide up

### 3. Micro-interactions
- Button hover: slight scale (1.02) + shadow
- Card hover: lift up (y -4px) + shadow increase
- Nav scroll: blur + shadow transition
- Zalo button: gentle pulse animation

### 4. Performance
- `will-change` chỉ khi animating
- `transform` + `opacity` only (GPU-accelerated)
- `prefers-reduced-motion`: skip animations
- No animation on mobile nếu gây lag

## Verification
```bash
bun run build
# Animations smooth, không janky
# No layout shift
# prefers-reduced-motion respected
```
