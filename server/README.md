# Ghestyar — server side (Supabase)

Documentation copies of the live Supabase backend, exported 2026-12-06 for
review and version control. Nothing here deploys automatically; the live
project remains the source of truth.

## Layout

- `sql/schema.sql` — the four `ghestyar_%` tables (reconstructed from
  `information_schema`).
- `sql/save_ghestyar_wallet.sql` — public RPC wrapper used by the app.
- `sql/save_ghestyar_wallet_impl.sql` — `private` implementation:
  SECURITY DEFINER, locked `search_path`, `auth.uid()` ownership,
  optimistic concurrency via `revision` (mismatch raises `SYNC_CONFLICT`).
- `sql/rls_policies.sql` — RLS state: enabled on all four tables;
  `ghestyar_wallets` has a single SELECT-own-row policy, so clients can
  never write directly — all writes go through the RPC. The push tables
  have no policies, so only `service_role` can access them.
- `edge-functions/ghestyar-push-subscribe/index.ts` — subscription
  management (public-key / subscribe / unsubscribe / status / snooze).
  Verifies the user JWT server-side, allowlists origins and push-service
  hosts, and rejects endpoints owned by another user.
- `edge-functions/ghestyar-push-send/index.ts` — cron-invoked sender
  (folder name assumed; confirm against the dashboard). Guarded by a
  timing-safe cron-secret check, sends only 09:00–12:00 in each
  subscription's timezone, deduplicates per day through
  `ghestyar_push_deliveries`, honours snoozes, pushes counts only, and
  deletes endpoints that return 404/410.

## Required environment (Supabase secrets — never commit values)

- `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`
- `GHESTYAR_VAPID_PUBLIC_KEY`, `GHESTYAR_VAPID_PRIVATE_KEY`,
  `GHESTYAR_VAPID_SUBJECT`
- `GHESTYAR_CRON_SECRET` (sender only)

## Completeness

All known backend pieces were exported and reviewed on 2026-12-06:
schema, RPC + implementation, RLS state, and both Edge Functions.
Security audit result: no issues found — RLS is enabled everywhere,
client writes go only through the locked-down RPC, and both functions
keep secrets in env and validate their callers.
