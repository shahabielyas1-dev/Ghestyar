-- Ghestyar — public RPC wrapper (as exported from Supabase, 2026-12-06).
-- The real implementation lives in the private schema:
--   private.save_ghestyar_wallet_impl(expected_revision, incoming_payload)
-- See save_ghestyar_wallet_impl.sql.

CREATE OR REPLACE FUNCTION public.save_ghestyar_wallet(expected_revision bigint, incoming_payload jsonb)
 RETURNS bigint
 LANGUAGE sql
 SET search_path TO ''
AS $function$
  select private.save_ghestyar_wallet_impl(expected_revision,incoming_payload);
$function$
