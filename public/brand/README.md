# Official Takaful ERP brand assets
Owner approved the newly supplied horizontal fuel emblem + Arabic wordmark. Use `logo-official.png` on light surfaces and `logo-official-dark.png` on deep emerald/dark surfaces. Both are transparent 400×170 PNG web derivatives from the owner-uploaded 2172×724 RGBA image; cropped, resized and palette-optimized; dark version adjusts green colors for contrast. The original full-resolution source is not committed; retain it separately and upload as `logo-master.png` when available. Earlier logo-light.png and logo-dark.png are legacy references, not new UI defaults.
## Usage
- Header: on left in RTL, object-fit: contain, preserve aspect ratio, no mirror/crop. Dark variant on dark hero regardless of app theme.
- Splash: centered official logo on white or deep emerald background (choose matching asset); width min(65vw, 280px), auto height; no artificial delay, route once app is ready; accessible name تكافل ERP, respect reduced motion.
- PWA icon: separate square asset to be created and approved; do not stretch horizontal logo.
- Production Next.js URLs: `/brand/logo-official.png` and `/brand/logo-official-dark.png`.
