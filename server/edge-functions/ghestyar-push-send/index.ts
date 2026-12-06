// Ghestyar — Supabase Edge Function: push sender (cron-invoked).
// Folder name assumes the deployed function is called ghestyar-push-send;
// rename if the dashboard name differs. Documentation copy only.
// Required env (Supabase secrets, never in code):
//   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY,
//   GHESTYAR_VAPID_PUBLIC_KEY, GHESTYAR_VAPID_PRIVATE_KEY,
//   GHESTYAR_VAPID_SUBJECT (mailto:…), GHESTYAR_CRON_SECRET (>= 32 chars,
//   sent by the scheduler as the x-cron-secret header)
// Behaviour: runs over enabled subscriptions (paged, 100/run page), only
// sends 09:00–12:00 in each subscription's timezone, deduplicates per day
// via ghestyar_push_deliveries, honours ghestyar_push_snoozes, pushes only
// counts ({type, count, overdue}) — never financial details — and deletes
// subscriptions whose endpoints return 404/410.

import { createClient } from 'npm:@supabase/supabase-js@2';
import webpush from 'npm:web-push@3.6.7';

const json = (status: number, value: unknown) =>
  new Response(JSON.stringify(value), {
    status,
    headers: {
      'content-type': 'application/json',
      'cache-control': 'no-store'
    }
  });

function safeEqual(a: string, b: string) {
  if (!a || !b || a.length !== b.length) return false;
  let mismatch = 0;
  for (let i = 0; i < a.length; i++)
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return mismatch === 0;
}

function dateParts(tz: string) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      hourCycle: 'h23'
    }).formatToParts(new Date()).map(x => [x.type, x.value])
  );
  return {
    day: [p.year, p.month, p.day].join('-'),
    hour: Number(p.hour)
  };
}

function diffDays(a: string, b: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(a)) return NaN;
  const da = Date.parse(a + 'T00:00:00Z');
  const db = Date.parse(b + 'T00:00:00Z');
  return (da - db) / 86400000;
}

function dueCount(
  payload: any,
  localDay: string,
  lead: number,
  includeOverdue: boolean,
  snoozed: Set<string>
) {
  let active = 0, overdue = 0;
  for (const o of payload?.obligations || []) {
    if (!Array.isArray(o.installments) ||
        !Array.isArray(o.payments)) continue;

    const sums = new Map<string, number>();
    for (const p of o.payments) {
      if (p.reversedAt ||
          !Number.isSafeInteger(p.amount) ||
          p.amount <= 0) continue;
      sums.set(
        p.installmentId,
        (sums.get(p.installmentId) || 0) + p.amount
      );
    }

    for (const i of o.installments) {
      if (!Number.isSafeInteger(i.amount) ||
          i.amount <= 0 ||
          snoozed.has(i.id)) continue;
      if (i.amount - (sums.get(i.id) || 0) <= 0) continue;
      const days = diffDays(i.due, localDay);
      if (!Number.isFinite(days) ||
          days > lead ||
          (days < 0 && !includeOverdue)) continue;
      active++;
      if (days < 0) overdue++;
    }
  }
  return { active, overdue };
}

Deno.serve(async req => {
  if (req.method !== 'POST')
    return json(405, { error: 'METHOD_NOT_ALLOWED' });

  const cronSecret =
    Deno.env.get('GHESTYAR_CRON_SECRET') || '';

  if (!safeEqual(
    req.headers.get('x-cron-secret') || '',
    cronSecret
  ) || cronSecret.length < 32)
    return json(401, { error: 'UNAUTHORIZED' });

  const url = Deno.env.get('SUPABASE_URL') || '';
  const role =
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
  const vapidPub =
    Deno.env.get('GHESTYAR_VAPID_PUBLIC_KEY') || '';
  const vapidPriv =
    Deno.env.get('GHESTYAR_VAPID_PRIVATE_KEY') || '';
  const subject =
    Deno.env.get('GHESTYAR_VAPID_SUBJECT') || '';

  if (!url || !role || !vapidPub || !vapidPriv ||
      !/^mailto:[^@\s]+@[^@\s]+$/.test(subject))
    return json(503, { error: 'NOT_CONFIGURED' });

  webpush.setVapidDetails(subject, vapidPub, vapidPriv);

  const admin = createClient(url, role, {
    auth: {
      persistSession: false,
      autoRefreshToken: false
    }
  });

  const wallets = new Map<string, any>();
  const snoozes = new Map<string, Set<string>>();
  let considered = 0, sent = 0, errors = 0, expired = 0;

  for (let page = 0; page < 10; page++) {
    const { data: subs, error } = await admin
      .from('ghestyar_push_subscriptions')
      .select('*')
      .eq('enabled', true)
      .order('id', { ascending: true })
      .range(page * 100, (page + 1) * 100 - 1);

    if (error) {
      console.error('subscriptions fetch failed', error.message);
      return json(500, { error: 'DB_QUERY_FAILED' });
    }
    if (!subs?.length) break;

    for (const s of subs) {
      considered++;
      let loc;
      try {
        loc = dateParts(s.timezone);
      } catch {
        errors++;
        continue;
      }

      if (loc.hour < 9 || loc.hour >= 12) continue;

      try {
        let wallet = wallets.get(s.user_id);
        if (!wallet) {
          const { data, error: e } = await admin
            .from('ghestyar_wallets')
            .select('payload')
            .eq('user_id', s.user_id)
            .maybeSingle();
          if (e) throw e;
          wallet = data?.payload || { obligations: [] };
          wallets.set(s.user_id, wallet);
        }

        let snoozed = snoozes.get(s.user_id);
        if (!snoozed) {
          const { data, error: e } = await admin
            .from('ghestyar_push_snoozes')
            .select('installment_id,suppressed_day')
            .eq('user_id', s.user_id)
            .gte('suppressed_day', loc.day);
          if (e) throw e;
          snoozed = new Set(
            (data || []).map(x => x.installment_id)
          );
          snoozes.set(s.user_id, snoozed);
        }

        const counts = dueCount(
          wallet,
          loc.day,
          s.lead_days,
          s.include_overdue,
          snoozed
        );
        if (counts.active === 0) continue;

        const { error: lockError } = await admin
          .from('ghestyar_push_deliveries')
          .insert({
            subscription_id: s.id,
            local_day: loc.day
          });

        if (lockError) {
          if (lockError.code === '23505') continue;
          throw lockError;
        }

        try {
          await webpush.sendNotification(
            {
              endpoint: s.endpoint,
              keys: {
                p256dh: s.p256dh,
                auth: s.auth_key
              }
            },
            JSON.stringify({
              type: 'ghestyar-reminder',
              count: counts.active,
              overdue: counts.overdue
            }),
            {
              TTL: 21600,
              urgency: 'normal',
              contentEncoding: 'aes128gcm'
            }
          );

          sent++;
          await admin
            .from('ghestyar_push_deliveries')
            .update({
              sent_at: new Date().toISOString()
            })
            .eq('subscription_id', s.id)
            .eq('local_day', loc.day);
        } catch (pushErr: any) {
          const code = Number(pushErr?.statusCode || 0);

          if (code === 404 || code === 410) {
            await admin
              .from('ghestyar_push_subscriptions')
              .delete()
              .eq('id', s.id);
            expired++;
          } else {
            errors++;
            console.error(
              'push delivery failed status:',
              code || 'unknown'
            );
            await admin
              .from('ghestyar_push_deliveries')
              .delete()
              .eq('subscription_id', s.id)
              .eq('local_day', loc.day);
          }
        }
      } catch (e) {
        errors++;
        console.error('push processing failed:', String(e));
      }
    }

    if (subs.length < 100) break;
  }

  return json(200, {
    ok: true,
    considered,
    sent,
    errors,
    expired
  });
});
