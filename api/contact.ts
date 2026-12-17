// Vercel Serverless Function: POST /api/contact -> Telegram
// Env: TG_BOT_TOKEN, TG_CHAT_ID (set in Vercel only; never hard-code them)
const hits = new Map<string, number[]>();

export const MIN_FILL_MS = 3000;
export const RATE_LIMIT = 5;
export const RATE_WINDOW_MS = 10 * 60_000;

const RU_BY_WARNING = '⚠️ Номер РФ/РБ — будь осторожен';
const MESSENGER_WARNING = '⚠️ Просят перейти в мессенджер';

// "in" is omitted on purpose: Polish "m.in." (między innymi) would look like a domain.
const LINK_TLDS = [
  'com', 'net', 'org', 'io', 'pl', 'ua', 'ru', 'eu', 'info', 'biz', 'co', 'me', 'app', 'dev', 'xyz',
  'online', 'site', 'shop', 'link', 'pro', 'top', 'club', 'live', 'store', 'tech', 'ai', 'cc', 'tv',
  'gg', 'ly', 'gl', 'to', 'page', 'click', 'buzz', 'icu', 'vip', 'pw', 'tk', 'ml', 'ga', 'cf', 'gq',
  'su', 'xxx', 'zip', 'mov', 'de', 'uk', 'fr', 'it', 'es', 'nl', 'cz', 'sk', 'by', 'us', 'be', 'ch',
  'at', 'se', 'no', 'pt', 'ro', 'hu', 'lt', 'lv', 'ee', 'md', 'website', 'space', 'world', 'today',
  'email', 'blog', 'news', 'cloud', 'host', 'web', 'work', 'life', 'fun', 'rest', 'monster', 'quest',
  'sbs', 'cfd', 'lol', 'cyou', 'cam', 'bid', 'win',
];
const LINK_RE = new RegExp(
  [
    'https?:\\/\\/',
    'www\\.',
    't\\.me\\/',
    'wa\\.me\\/',
    '<a\\b',
    `(?<!@)\\b(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.)+(?:${LINK_TLDS.join('|')})\\b`,
  ].join('|'),
  'i',
);
const MESSENGER_RE = /whats?\s*app|ватсап|вотсап|вацап|viber|вайбер|telegram|телеграм/i;
const SITE_HOSTS = new Set(['pavelroman.com', 'www.pavelroman.com', 'localhost', '127.0.0.1', '[::1]']);

export function resetHits() {
  hits.clear();
}

function asText(v: unknown): string {
  if (typeof v === 'string') return v;
  if (typeof v === 'number' || typeof v === 'boolean') return String(v);
  if (Array.isArray(v)) return v.map(asText).join('\n');
  return '';
}

const clip = (v: unknown, n: number) => asText(v).trim().slice(0, n);

/** URL, HTML link, or bare domain. An email (name@domain) is not a link. */
export function hasLink(value: unknown): boolean {
  const s = asText(value).replace(/[\u200B-\u200D\uFEFF\u2060]/g, '');
  if (!s) return false;
  return LINK_RE.test(s.slice(0, 20000));
}

function phoneDigits(contact: unknown): string {
  let d = asText(contact).replace(/\D/g, '');
  if (d.startsWith('00')) d = d.slice(2);
  return d;
}

/** Russian +7 (11 digits, or trunk prefix 8) or Belarusian +375 (12 digits). Other countries are not flagged. */
export function isRuOrByPhone(contact: unknown): boolean {
  const d = phoneDigits(contact);
  if (d.startsWith('375') && d.length === 12) return true;
  if ((d.startsWith('7') || d.startsWith('8')) && d.length === 11) return true;
  return false;
}

function hasPhoneNumber(text: string): boolean {
  const re = /\+?\d[\d\s().-]{5,}\d/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(text))) {
    if (match[0].replace(/\D/g, '').length >= 7) return true;
    if (match.index === re.lastIndex) re.lastIndex += 1;
  }
  return false;
}

/** Messenger name and a phone number in the same message. The lead is still delivered. */
export function asksMessenger(message: unknown): boolean {
  const s = asText(message).replace(/[\u200B-\u200D\uFEFF\u2060]/g, '');
  if (!MESSENGER_RE.test(s)) return false;
  return hasPhoneNumber(s);
}

/** Missing stamp, or the post arrived less than 3s after the form was shown. */
export function tooFast(shown: unknown, now = Date.now()): boolean {
  const raw = Array.isArray(shown) ? shown[0] : shown;
  const t = typeof raw === 'string' ? Number(raw.trim()) : raw;
  if (typeof t !== 'number' || !Number.isFinite(t) || t < 1e12) return true;
  return now - t < MIN_FILL_MS;
}

function headerValue(headers: Record<string, unknown> | undefined, name: string): string {
  if (!headers) return '';
  const want = name.toLowerCase();
  for (const key of Object.keys(headers)) {
    if (key.toLowerCase() !== want) continue;
    const v = headers[key];
    const raw = Array.isArray(v) ? v[0] : v;
    return typeof raw === 'string' ? raw.trim() : '';
  }
  return '';
}

function hostAllowed(value: string): boolean {
  let url: URL;
  try { url = new URL(value); } catch { return false; }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return false;
  const host = url.hostname.toLowerCase().replace(/\.$/, '');
  if (SITE_HOSTS.has(host)) return true;
  return host.endsWith('.vercel.app') && host.split('.').length >= 3;
}

/**
 * Reject a present Origin or Referer whose host is not this site, a Vercel preview, or localhost.
 * If both headers are missing, allow the post. Other checks still apply.
 */
export function sourceAllowed(headers?: Record<string, unknown> | null): boolean {
  const bag = headers ?? undefined;
  const origin = headerValue(bag, 'origin');
  const referer = headerValue(bag, 'referer');
  if (origin && !hostAllowed(origin)) return false;
  if (referer && !hostAllowed(referer)) return false;
  return true;
}

export function formatLead(d: { name: string; contact: string; message: string; lang: string }): string {
  const lines = [
    `🆕 Заявка с pavelroman.com [${d.lang}]`,
    '',
    `👤 ${d.name}`,
    `📞 ${d.contact}`,
  ];
  if (isRuOrByPhone(d.contact)) lines.push(RU_BY_WARNING);
  lines.push('', d.message);
  if (asksMessenger(d.message)) lines.push(MESSENGER_WARNING);
  return lines.join('\n');
}

function clientIp(req: { headers?: Record<string, unknown>; socket?: { remoteAddress?: string } }): string {
  const fwd = headerValue(req.headers, 'x-forwarded-for');
  const ip = (fwd || req.socket?.remoteAddress || 'unknown').split(',')[0].trim();
  return ip || 'unknown';
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body || '{}'); } catch { body = {}; }
  }
  body = body || {};

  // honeypot: bots fill hidden "website" -> pretend success, send nothing
  if (asText(body.website).trim()) return res.status(200).json({ ok: true });
  if (!sourceAllowed(req.headers)) return res.status(403).json({ ok: false });

  const ip = clientIp(req);
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) return res.status(429).json({ ok: false });

  const remember = () => hits.set(ip, [...recent, now]);

  // A link is never a real lead. Reply ok and send nothing.
  if (hasLink(body.name) || hasLink(body.message)) {
    remember();
    return res.status(200).json({ ok: true });
  }

  const name = clip(body.name, 100);
  const contact = clip(body.contact, 150);
  const message = clip(body.message, 2000);
  const lang = clip(body.lang, 5);
  if (!name || !contact) {
    remember();
    return res.status(400).json({ ok: false });
  }
  if (tooFast(body.shown, now)) {
    remember();
    return res.status(200).json({ ok: true });
  }

  const token = process.env.TG_BOT_TOKEN;
  const chatId = process.env.TG_CHAT_ID;
  if (!token || !chatId) return res.status(500).json({ ok: false, error: 'not configured' });

  remember();
  const text = formatLead({ name, contact, message, lang });
  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
    });
    return res.status(r.ok ? 200 : 502).json({ ok: r.ok });
  } catch {
    return res.status(502).json({ ok: false });
  }
}
