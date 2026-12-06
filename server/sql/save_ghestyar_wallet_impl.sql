-- Ghestyar — wallet save implementation (as exported from Supabase, 2026-12-06).
-- SECURITY DEFINER, locked search_path, optimistic-concurrency via revision.
-- Called only through public.save_ghestyar_wallet (see save_ghestyar_wallet.sql).

CREATE OR REPLACE FUNCTION private.save_ghestyar_wallet_impl(expected_revision bigint, incoming_payload jsonb)
 RETURNS bigint
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  caller uuid := (select auth.uid());
  next_revision bigint;
begin
  if caller is null then
    raise exception 'NOT_AUTHENTICATED' using errcode = '28000';
  end if;
  if expected_revision is null or expected_revision < 0
    or incoming_payload is null
    or pg_catalog.jsonb_typeof(incoming_payload) <> 'object'
    or incoming_payload ->> 'version' <> '1'
    or pg_catalog.jsonb_typeof(incoming_payload -> 'obligations') <> 'array'
    or pg_catalog.octet_length(incoming_payload::text) > 2000000
  then
    raise exception 'INVALID_WALLET_PAYLOAD' using errcode = '22023';
  end if;

  if expected_revision = 0 then
    insert into public.ghestyar_wallets(user_id,revision,payload,updated_at)
    values(caller,1,incoming_payload,pg_catalog.now())
    on conflict (user_id) do nothing
    returning revision into next_revision;
  else
    update public.ghestyar_wallets
      set revision=revision+1, payload=incoming_payload, updated_at=pg_catalog.now()
      where user_id=caller and revision=expected_revision
      returning revision into next_revision;
  end if;

  if next_revision is null then
    raise exception 'SYNC_CONFLICT' using errcode='P0001';
  end if;
  return next_revision;
end;
$function$
