// Ghestyar — Supabase Edge Function: ghestyar-push-subscribe
// Source of truth copy for review/version control. Deploy from the Supabase
// dashboard or CLI; this file is not deployed automatically from the repo.
// Required env (set in Supabase, never in code):
//   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, GHESTYAR_VAPID_PUBLIC_KEY
// Tables used: ghestyar_wallets, ghestyar_push_subscriptions, ghestyar_push_snoozes

import { createClient } from 'npm:@supabase/supabase-js@2';

const allowedOrigins = new Set([
  'https://ghestyar.elysub.ir',
  'https://shahabielyas1-dev.github.io',
  'http://localhost:8000',
  'http://localhost:5173',
  'http://127.0.0.1:8000'
]);

function headers(req: Request) {
  const origin = req.headers.get('origin');
  return {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin':
      origin && allowedOrigins.has(origin)
        ? origin
        : 'https://shahabielyas1-dev.github.io',
    'Access-Control-Allow-Headers':
      'authorization,apikey,content-type,x-client-info',
    'Access-Control-Allow-Methods': 'POST,OPTIONS',
    'Vary': 'Origin',
    'Cache-Control': 'no-store'
  };
}

function result(req: Request, status: number, obj: unknown) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: headers(req)
  });
}

function validEndpoint(value: unknown) {
  if (typeof value !== 'string' ||
      value.length < 25 || value.length > 2048) return false;
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.port ||
        url.username || url.password || url.hash) return false;
    const host = url.hostname.toLowerCase();
    return host === 'fcm.googleapis.com' ||
      host === 'updates.push.services.mozilla.com' ||
      host === 'web.push.apple.com' ||
      host.endsWith('.push.apple.com') ||
      host.endsWith('.notify.windows.com');
  } catch { return false; }
}

function validB64(s: unknown, min: number, max: number) {
  return typeof s === 'string' &&
    s.length >= min && s.length <= max &&
    /^[A-Za-z0-9_-]+$/.test(s);
}

function validTZ(s: unknown) {
  if (typeof s !== 'string' ||
      s.length < 3 || s.length > 100) return false;
  try {
    new Intl.DateTimeFormat('en-US', {timeZone: s})
      .format(new Date());
    return true;
  } catch { return false; }
}

function localDay(tz: string) {
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit'
  });
  const x = Object.fromEntries(
    fmt.formatToParts(new Date()).map(p => [p.type, p.value])
  );
  return x.year + '-' + x.month + '-' + x.day;
}

Deno.serve(async req => {
  if (req.method === 'OPTIONS')
    return new Response(null, {status: 204, headers: headers(req)});
  if (req.method !== 'POST')
    return result(req, 405, {error: 'METHOD_NOT_ALLOWED'});

  const origin = req.headers.get('origin');
  if (origin && !allowedOrigins.has(origin))
    return result(req, 403, {error: 'ORIGIN_NOT_ALLOWED'});

  const jwt = req.headers.get('authorization')
    ?.match(/^Bearer (.+)$/i)?.[1];
  if (!jwt) return result(req, 401, {error: 'LOGIN_REQUIRED'});

  const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
  if (!supabaseUrl || !serviceKey)
    return result(req, 503, {error: 'SERVER_NOT_CONFIGURED'});

  const admin = createClient(supabaseUrl, serviceKey, {
    auth: {persistSession: false, autoRefreshToken: false}
  });
  const {data: auth, error: authError} = await admin.auth.getUser(jwt);
  if (authError || !auth?.user?.id)
    return result(req, 401, {error: 'INVALID_SESSION'});

  const userId = auth.user.id;
  let body: any;
  try { body = await req.json(); }
  catch { return result(req, 400, {error: 'INVALID_JSON'}); }

  const action = body?.action;
  try {
    if (action === 'public-key') {
      const key = Deno.env.get('GHESTYAR_VAPID_PUBLIC_KEY') || '';
      if (!validB64(key, 80, 128))
        return result(req, 503, {error: 'VAPID_NOT_CONFIGURED'});
      return result(req, 200, {publicKey: key});
    }

    if (action === 'subscribe') {
      const s = body.subscription;
      if (!validEndpoint(s?.endpoint) ||
          !validB64(s?.keys?.p256dh, 40, 256) ||
          !validB64(s?.keys?.auth, 10, 256) ||
          !validTZ(body.timezone) ||
          ![0,1,3,7].includes(body.leadDays) ||
          typeof body.overdue !== 'boolean')
        return result(req, 400, {error: 'INVALID_SUBSCRIPTION'});

      const {data: existing, error: findError} = await admin
        .from('ghestyar_push_subscriptions')
        .select('user_id').eq('endpoint', s.endpoint).maybeSingle();
      if (findError) throw findError;
      if (existing && existing.user_id !== userId)
        return result(req, 409, {error: 'ENDPOINT_BELONGS_TO_ANOTHER_USER'});

      const record = {
        user_id: userId,
        endpoint: s.endpoint,
        p256dh: s.keys.p256dh,
        auth_key: s.keys.auth,
        timezone: body.timezone,
        lead_days: body.leadDays,
        include_overdue: body.overdue,
        enabled: true,
        updated_at: new Date().toISOString()
      };
      const {error} = await admin.from('ghestyar_push_subscriptions')
        .upsert(record, {onConflict: 'endpoint'});
      if (error) throw error;
      return result(req, 200, {ok: true, enabled: true});
    }

    if (action === 'unsubscribe') {
      if (!validEndpoint(body.endpoint))
        return result(req, 400, {error: 'INVALID_ENDPOINT'});
      const {error} = await admin.from('ghestyar_push_subscriptions')
        .delete().eq('endpoint', body.endpoint).eq('user_id', userId);
      if (error) throw error;
      return result(req, 200, {ok: true, enabled: false});
    }

    if (action === 'status') {
      if (!validEndpoint(body.endpoint))
        return result(req, 200, {enabled: false});
      const {data, error} = await admin
        .from('ghestyar_push_subscriptions')
        .select('enabled')
        .eq('endpoint', body.endpoint).eq('user_id', userId)
        .maybeSingle();
      if (error) throw error;
      return result(req, 200, {enabled: data?.enabled === true});
    }

    if (action === 'snooze') {
      if (typeof body.installmentId !== 'string' ||
          !/^[A-Za-z0-9_-]{1,110}$/.test(body.installmentId))
        return result(req, 400, {error: 'INVALID_INSTALLMENT'});
      const {data: wallet, error: walletErr} = await admin
        .from('ghestyar_wallets').select('payload')
        .eq('user_id', userId).maybeSingle();
      if (walletErr) throw walletErr;
      const exists = (wallet?.payload?.obligations || [])
        .some((o: any) => Array.isArray(o.installments) &&
          o.installments.some((i: any) => i.id === body.installmentId));
      if (!exists)
        return result(req, 404, {error: 'INSTALLMENT_NOT_FOUND'});
      const zone = validTZ(body.timezone)
        ? body.timezone : 'Asia/Tehran';
      const {error} = await admin.from('ghestyar_push_snoozes')
        .upsert({
          user_id: userId,
          installment_id: body.installmentId,
          suppressed_day: localDay(zone)
        }, {onConflict: 'user_id,installment_id'});
      if (error) throw error;
      return result(req, 200, {ok: true});
    }

    return result(req, 400, {error: 'UNKNOWN_ACTION'});
  } catch (e) {
    console.error('push-subscribe error:',
  e instanceof Error ? e.stack : JSON.stringify(e));
    return result(req, 500, {error: 'SERVER_ERROR'});
  }
});
