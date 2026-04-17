# Task: POLISH-002 - Umami Analytics Integration

## Metadata
- Status: pending
- Estimate: 20m
- Phase: 5
- Depends on: SETUP-004

## Description
Tích hợp Umami Analytics (self-hosted, privacy-first).

## Files to Modify
- `app/layout.tsx` (MODIFY) - thêm Umami script
- `lib/analytics.ts` (CREATE) - tracking helper functions
- `.env.example` (MODIFY) - thêm Umami env vars

## Requirements

### 1. Umami Script
```tsx
// app/layout.tsx
<Script
  src={process.env.NEXT_PUBLIC_UMAMI_URL + '/script.js'}
  data-website-id={process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID}
  strategy="lazyOnload"
/>
```

### 2. Custom Events to Track
```ts
// lib/analytics.ts
export function trackEvent(eventName: string, data?: Record<string, string>) {
  if (typeof window !== 'undefined' && window.umami) {
    window.umami.track(eventName, data)
  }
}

// Events to track:
// - cta_click: { location: "hero" | "pricing" | "footer", action: "demo" | "contact" }
// - pricing_view: { plan: "basic" | "pro" | "enterprise" }
// - contact_submit: { source: "contact_page" | "demo_page" }
// - blog_read: { slug: string }
// - zalo_click: {}
```

### 3. Track CTA Clicks
Add `onClick={trackEvent('cta_click', { location: 'hero' })}` to all CTA buttons.

### 4. Environment Variables
```
NEXT_PUBLIC_UMAMI_URL=https://umami.yourdomain.com
NEXT_PUBLIC_UMAMI_WEBSITE_ID=your-website-id
```

## Verification
```bash
bun run build
# Script loads correctly
# Events fire on CTA clicks (check Umami dashboard)
```

## Notes
- Umami phải đã được self-host sẵn
- Nếu chưa có Umami instance → skip, thêm sau
- KHÔNG dùng Google Analytics (privacy concern cho brand selling "data safety")
