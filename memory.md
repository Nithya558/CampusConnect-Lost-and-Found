# Project memory

## Product intent & audience

- **CampusConnect – Lost & Found Portal**: client-side web app for college students to report lost belongings and help others find missing items.
- Fully functional: submit lost/found reports, browse, search/filter, view stats, remove reports.
- No authentication, no backend — all data persists in browser `localStorage`, seeded with realistic sample demonstration data on first load.
- Stack: Vite + React + TypeScript, Tailwind CSS, lucide-react icons. No additional UI/icon packages unless essential.

## Brand personality & voice

- Professional, trustworthy, campus-community oriented — helpful and clear rather than playful.
- Success/error messaging is friendly and actionable (inline form errors, toast confirmations, confirmation dialogs).

## Visual design & UX direction

- Clean, modern SaaS-style interface; white background with navy blue and purple accents; professional typography.
- Cards with rounded corners and subtle shadows for item listings.
- Desktop layout uses a sidebar navigation (navy) with active-state highlighting; mobile uses a slide-in menu.
- Pages: Dashboard (stat cards: total lost, found, total reports, recovery rate; recent items; "how it works"), Browse Items (All/Lost/Found tabs with counts, newest first), Report Lost, Report Found, Search (keyword + category/status filters, reset, live result count).
- Forms validate required fields (item name, category, description, location, date, name, email), email format, and disallow future dates; inline errors appear under fields; browser autofill bypassed so validation always runs; success toast then redirect to Browse.
- Item cards show description, location, date (rendered exactly as selected, no timezone shifting), and clickable email/phone contact; each has Remove with a confirmation dialog naming the specific report (Cancel / "Remove report"), then a removal toast.
- Destructive actions (removal) always require explicit confirmation; confirmation dialogs apply consistently across Browse and Search.
- Responsive across desktop and mobile; current route kept in the URL so refresh preserves location.
- Reusable components: shared report form for lost/found, layout shell, confirmation dialog, UI primitives.

## Decisions, constraints & rationale

- localStorage chosen explicitly by the user over any backend — fully client-side by design.
- All sample contact details use clearly fictional names (e.g. "Alex Demo") with `@campusconnect.example` emails (`.example` reserved for demo use) — no real-looking addresses in seed data.
- Type-checked and production build verified passing.
- Uses `@/` path alias for module imports and lucide-react for icons/logo; no extra UI libraries installed (per global instructions).
- New reports appear immediately in lists after submission; dates persist as chosen by the user; reports persist across reloads.
- Seed data: eight realistic sample reports so the app looks populated on first open.
- Prioritize preserving existing design and working features; changes are additive.

## Open questions & assumptions

- Assume single-user, single-browser usage (localStorage means no cross-device or cross-user sharing).
- Report deletion is available to anyone (no auth), acceptable for a demo/portal context.
- Contact details (email/phone) entered manually per report; no user identity ties reports together.
- Note: existing browsers with old seed data keep showing previous sample contacts until storage is cleared — no auto-migration of seed data.
- Unresolved: whether sample data should be user-clearable/resettable, and whether item images/photos will be added later.