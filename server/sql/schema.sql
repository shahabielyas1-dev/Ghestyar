-- Ghestyar — table schemas, reconstructed 2026-12-06 from
-- information_schema.columns exported from the live Supabase project.
-- This file documents the live schema; it was NOT used to create the tables.
-- Constraints marked (inferred) come from constraint/index names seen in
-- pg_class and from upsert conflict targets used in code.

-- Wallet store: one row per user, whole app state as a single JSONB payload.
CREATE TABLE public.ghestyar_wallets (
  user_id   uuid  NOT NULL,               -- (inferred) PRIMARY KEY
  revision  bigint NOT NULL DEFAULT 1,
  payload   jsonb NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Web Push subscriptions (written only by the service_role Edge Function).
CREATE TABLE public.ghestyar_push_subscriptions (
  id              uuid NOT NULL DEFAULT gen_random_uuid(),  -- (inferred) PRIMARY KEY
  user_id         uuid NOT NULL,
  endpoint        text NOT NULL,          -- (inferred) UNIQUE (…_endpoint_key)
  p256dh          text NOT NULL,
  auth_key        text NOT NULL,
  timezone        text NOT NULL DEFAULT 'Asia/Tehran',
  lead_days       integer NOT NULL DEFAULT 3,
  include_overdue boolean NOT NULL DEFAULT true,
  enabled         boolean NOT NULL DEFAULT true,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now()
);

-- "Snooze today" suppressions from notification actions.
CREATE TABLE public.ghestyar_push_snoozes (
  user_id        uuid NOT NULL,
  installment_id text NOT NULL,
  suppressed_day date NOT NULL
  -- (inferred) PRIMARY KEY (user_id, installment_id) — upsert conflict target
);

-- One row per subscription per local day: push-send deduplication log.
CREATE TABLE public.ghestyar_push_deliveries (
  subscription_id uuid NOT NULL,
  local_day       date NOT NULL,
  sent_at         timestamptz
  -- (inferred) PRIMARY KEY (subscription_id, local_day)
);

-- RLS: enabled on all four tables. See rls_policies.sql.
