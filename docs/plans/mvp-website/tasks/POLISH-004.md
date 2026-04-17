# Task: POLISH-004 - Mobile Responsive QA toàn bộ pages

## Metadata
- Status: pending
- Estimate: 30m
- Phase: 5
- Depends on: tất cả tasks trước

## Description
QA responsive trên tất cả pages và breakpoints.

## Files to Modify
- Tùy theo issues phát hiện

## Requirements

### Devices to Test
| Device | Width | Priority |
|--------|-------|----------|
| iPhone SE | 375px | High |
| iPhone 14 | 390px | High |
| iPad | 768px | Medium |
| iPad Pro | 1024px | Medium |
| Laptop | 1280px | High |
| Desktop | 1440px | High |
| Wide | 1920px | Low |

### QA Checklist per Page

#### Trang chủ /
- [ ] Hero: text readable, screenshot không bị crop
- [ ] Pain Points: cards stack properly
- [ ] Features: grid responsive (3→2→1)
- [ ] Comparison: table → cards on mobile
- [ ] How It Works: horizontal → vertical timeline
- [ ] FAQ: accordion full width
- [ ] CTA: buttons full width on mobile

#### /dich-vu
- [ ] Service cards responsive
- [ ] Timeline responsive

#### /bang-gia
- [ ] Pricing cards stack on mobile
- [ ] Popular card still highlighted

#### /blog
- [ ] Blog cards grid responsive
- [ ] Blog post: max-width content readable

#### /lien-he
- [ ] Form full width on mobile
- [ ] Contact info below form

#### /dat-lich-demo
- [ ] Form usable on mobile
- [ ] Dropdowns work on iOS/Android

#### Navigation
- [ ] Hamburger menu works
- [ ] Sheet closes on link click
- [ ] Sticky nav doesn't cover content

#### General
- [ ] No horizontal scroll on any page
- [ ] Touch targets ≥ 44px
- [ ] Text readable without zoom
- [ ] Zalo button doesn't block content

## Verification
```bash
# Test on real devices or Chrome DevTools device emulation
# All checkboxes pass
```
