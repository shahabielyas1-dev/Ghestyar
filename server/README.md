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

## Required environment (Supabase secrets — never commit values)

- `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`
- `GHESTYAR_VAPID_PUBLIC_KEY` (and its private counterpart, used by the
  sender)

## Still missing

- The push **sender** function that reads `ghestyar_push_subscriptions`,
  honours `ghestyar_push_snoozes`, and logs to `ghestyar_push_deliveries`
  (its existence is inferred from the deliveries table). Add its code here
  when exported.
