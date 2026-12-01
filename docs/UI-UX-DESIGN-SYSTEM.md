# Super UI/UX Design System — تكافل
## Direction
Use Bravo references for interaction architecture only; own Takaful brand, fuel motifs, no Bravo logo, purple, wallet account numbers or personal screenshots in production. Arabic Cairo (self-host verified licensed font), fallback Noto Sans Arabic/system. RTL root lang=ar dir=rtl; numbers/code LTR via bdi, logical CSS, mirror directional icons only. Avoid fixed narrow shell on desktop.
## Tokens
| Semantic | Light | Dark |
|---|---|---|
| canvas | #F8FAFC | #0B1714 |
| surface | #FFFFFF | #132620 |
| surface-muted | #ECFDF5 | #1B3028 |
| text | #10251E | #F1F5F2 |
| text-muted | #475569 | #B4C8BF |
| brand | #064E3B | #6EE7B7 |
| action | #047857 | #34D399 |
| on-action | #FFFFFF | #022C22 |
| accent | #F59E0B | #FBBF24 |
| on-accent | #022C22 | #022C22 |
| danger | #B91C1C | #FCA5A5 |
| border | #CBD5E1 | #38534A |
Validate WCAG 2.2 AA contrast (4.5:1 normal, 3:1 large/UI); colors alone never signal status. Palette proposed; measure rendered combinations.
Spacing 4/8/12/16/20/24/32/48; radius 8/12/16/24/full; card 16–20 padding; Arabic text 14–16 base, 20 title, 28–32 KPI, line-height 1.6. Tap >=44x44. Use low shadows, no excess gradients. Motion 150–220ms, reduce-motion support.
## Brand assets
public/brand/logo-light.png for light surfaces; logo-dark.png for deep surfaces; transparent PNG, same geometry, dark green lettering light variant, light mint/white on dark variant, orange drop retained. Select via actual surface/theme, including dark hero in light mode. Alt تكافل ERP; reserve dimensions, no stretching. Source screenshot is raster, master vector/PSD must be approved for final exports. Do not copy reference app screenshots into repo.
## Shell
Mobile 320–767: safe-area sticky bottom nav RTL: الرئيسية، الخدمات، المعاملات، المحطات، المزيد. Three columns service tiles at >=360, two at smaller or enlarged text; no horizontal page overflow. Tablet 768–1023 two-column content, desktop >=1024 sidebar and dashboard grid. Preserve route state, focus, scroll. Home: green curved header + station switcher + KPI card gross sales explicitly period, eye toggle, code; quick pills قراءة عداد / توريد بنكي / alerts; 6 tiles; actionable alerts (no auto carousel), recent activity. Other pages must not repeat huge hero.
## Screens
- /sign-up owner name/email/company/station/password; consent to versioned policy; verification, onboarding wizard tanks/nozzles/opening stock/price/cash; staff join invite.
- /home: switch station, period selector, cash vs revenue separate, stale data timestamp, accessible hide/show values (not security).
- /services: grouped grid for readings, stock, delivery, expenses, deposits, closing, pricing, reports; show role-authorized actions.
- /shifts/[id]: status, nozzle list, previous/current, quantity, price snapshot, split payment, review, submit; manager approve; closing variance.
- /stations/[id]/tanks: book liters, measured liters, capacity, threshold, variance, freshness, history; aggregate weighted capacity not average percentages.
- /transactions: type/station/date/status filter, cursor list, detail, receipt, approval/reversal history.
- /more: identity, team, stations, prices, appearance (system/light/dark), privacy, terms, support, logout.
## Component inventory
AppShell, BottomNav, DesktopSidebar, StationSwitcher, HeroMetric, BalanceVisibility, QuickAction, ServiceTile, AlertCard, TankGauge, StatusChip, MoneyField, DecimalField, ShiftStepper, PaymentSplit, TransactionRow, FilterBar, ReceiptUploader, ApprovalSheet, ConfirmDialog, ErrorSummary, EmptyState, Skeleton, OfflineBanner, Toast.
Each feature owns view + use case; primitive UI reusable with typed props, documented states and Storybook stories. No emoji as core icons; consistent line icons, visible label; destructive confirmation explicit.
## Interaction contract
Every async view: loading, empty, success, stale, offline, error, forbidden; every mutation: idle, invalid, submitting, committed, failed/unknown, conflict. Preserve draft on error; distinguish pending from confirmed. Focus first error; label inputs, live region announcements, focus trap and restore for sheets/dialogs; keyboard and zoom 200%. Never hide financial validation behind toast only. Date/SDG/liters locale consistent; show exact decimals and time zone. No automatic submission on theme/scope changes. Test 320/360/390/768/1024/1440, real Android low bandwidth, keyboard, dark/high contrast and RTL.
