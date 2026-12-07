# Ghestyar (قسط‌یار)

A Persian (Farsi, RTL) progressive web app focused purely on tracking loan
installments and installment purchases (BNPL), with an installment payment
forecast and optional cloud sync via Supabase.

- Current version: 5.1.1
- Persian release notes and documentation: [README-fa.md](./README-fa.md)

## Project layout

- `index.html` — app shell and markup
- `assets/app.css` — all styles
- `assets/app.js` — main application logic
- `assets/install.js` — PWA installation UX
- `assets/vendor/supabase.min.js` — vendored Supabase JS client (v2.120.0, pinned)
- `ghestyar-config.js` — public Supabase connection settings (publishable key only)
- `reminder-sw.js` — service worker for reminder notifications and Web Push
- `manifest.webmanifest` — PWA manifest
- `server/` — Supabase backend documentation (SQL, RLS, Edge Function); see `server/README.md`

User data is stored locally (localStorage) and, when signed in, synced to
Supabase. Never commit secret or service-role keys.
