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

## Card-first visual contract — mandatory (owner feedback)
Supersedes any prior list-first interpretation. Bravo reference: generous pale rounded rectangular tiles, centrally placed icon in upper half, label in lower half, distinct card boundaries and white gutters. Takaful keeps emerald/orange identity, not Bravo purple. Financial and operational **data** must be cards too, not merely service shortcuts.
- Mobile canvas white/light, horizontal padding 16px, gutters 10–12px; cards radius 22–26px, pale neutral-green fill, minimal border/shadow. Dark surfaces retain clearly distinct tonal cards. Service tiles at 360px+ 3 equal columns, min-height 112px (grow for text); icon 30–36px, label 13–15px centered. Two columns for KPI cards with clear amount/unit/label; wide full-width hero and larger tank/station cards; use CSS grid minmax(0,1fr) and wrap.
- Home: large emerald hero showing revenue + period and eye control, pills beneath, 2×2 metric cards (cash, digital collections, expenses, liters), 3-column operation cards. No table or row-only summary.
- Services: uniform three-column tiles with icons and labels (12 modules grouped as needed); no menu list as primary navigation.
- Transactions: individual full-width rounded cards with category icon/title, amount prominent, date/station/status in subordinate metadata, and details affordance; no flat list separated only by dividers. Tablet/desktop 2–3 columns as space permits; tables only optional dense desktop/audit/export view.
- Stations: each station a distinct card with name, status, gross sales, fuel levels and details; tanks individual full-width cards on phone with progress, book/measured volumes and discrepancy; never color alone. Pump/nozzle cards display meter, fuel, state, action.
- More: profile hero and grouped square tiles for settings, employees, pricing, support, appearance and policies. Forms may retain labeled vertical inputs; audit detail can use aligned key/value pairs within a card. Do not force 3 columns for long labels/amounts.
- Components: MetricCard, ServiceTile, TransactionCard (replaces TransactionRow as default), StationCard, TankCard, NozzleCard, SettingsTile, CardGrid. A card is a semantic article or single button as applicable; avoid nested interactive elements; focus visible, 44px target, no clipping at 200% zoom.
- Acceptance: compare the supplied Bravo references at 360/390px widths: equal tile rhythm, rounded pale backgrounds, centered icons, clear gaps; financial metrics, station, tanks and transactions demonstrably card-based; no flat rows as default. Verify 320/768/1440, light/dark, empty/loading/error/long labels and RTL. Prototype in design/preview/ is synthetic visual reference, not production implementation.

## Premium mobile visual fidelity — revision 3 (owner feedback)
This revision supersedes the earlier home ordering and tile density rules. Use the supplied Bravo screenshots as the visual quality benchmark, not merely a generic card layout. Maintain Takaful identity and original icon assets.
- White canvas in light mode; dark emerald only for the top header/hero and selected accents. Neutral near-white service tile fill (#F4F5F4), not saturated green cards; dark equivalent #172923.
- Home sequence: compact identity/station header, spacious balance hero with subtle fuel pattern and eye icon, three quick action pills, six service tiles (3 columns), actionable banner, then financial summary cards and recent transaction cards. Never put four KPI cards before service shortcuts by default.
- At 390px: page padding 17–18px; 11px gutters; service cards about 111px wide and 120–140px tall, 22px radius, no heavy outline or shadows. Icon upper center (38px plus restrained contrasting brand accent); label centered lower area, 14–15px medium, not bold. No emoji, repeated icon backgrounds, or decorative colored badges on every tile.
- Use calm Arabic typography and visual hierarchy: title 20px medium, main balance 30–42px semibold; labels regular/medium; whitespace 24–28px between sections. Bottom navigation white/light with 5 equal tabs and a clearly distinct active icon.
- Financial data remains in cards, but not every metric belongs above the fold. Progressive disclosure: primary work actions first, operational summaries next, full details on dedicated screens. More may use grouped tiles for features; legal/help details can use accessible settings groups.
- Design review must compare actual rendered mobile screenshots (360/390px, light/dark) against reference for hierarchy, icon quality, spacing, legibility, overflow, and tap targets. A functional HTML preview is not evidence of visual approval. Require product owner visual sign-off before production coding. Replace preview's simplified SVG glyphs with a consistent professionally drawn two-tone icon set after brand review. Keep all existing accounting, accessibility and security requirements.
- Preview uses premium.css as the visual layer; production consolidate semantic tokens and components rather than stacking style overrides. Final licensed Arabic font, icon assets and master logo still require review.

## RTL placement lock — owner correction
Preserve the approved V3 visual design. On Arabic mobile and tablet the physical bottom navigation order **from right to left** is Home (الرئيسية), Services (الخدمات), Transactions (المعاملات), Stations (المحطات), More (المزيد). Home must be far right and More far left. Keep DOM and focus order in this same logical sequence; use explicit dir="rtl" and flex-direction:row; do not reverse the array or use row-reverse (double reversal). The header identity, welcome message, company name and station selection are right aligned, with the avatar on the right. The complete Takaful PNG wordmark is at the far left of the header content, with intrinsic 320:131 aspect ratio, object-fit:contain and no cropping or mirroring. Verify physical positions and image bounds at 320/360/390px in both themes. No other V3 visuals or card ordering should change for this correction.
