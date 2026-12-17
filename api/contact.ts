// Vercel Serverless Function: POST /api/contact -> Telegram
// Env: TG_BOT_TOKEN, TG_CHAT_ID (set in Vercel only; never hard-code them).
// Optional: GOOGLE_SAFE_BROWSING_KEY. If it is unset, link checks stay on this server.
const hits = new Map<string, number[]>();

export const MIN_FILL_MS = 3000;
export const RATE_LIMIT = 5;
export const RATE_WINDOW_MS = 10 * 60_000;

const RU_BY_WARNING = '⚠️ Номер РФ/РБ — будь осторожен';
const MESSENGER_WARNING = '⚠️ Просят перейти в мессенджер';
const LINK_WARNING = '⚠️ Подозрительная ссылка — не открывай';
const SB_WARNING = '⛔ Вредоносная ссылка (Google Safe Browsing)';
export const SB_TIMEOUT_MS = 2000;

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
const BARE_HOST = `(?<!@)\\b(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.)+(?:${LINK_TLDS.join('|')})`;
const MESSENGER_RE = /whats?\s*app|ватсап|вотсап|вацап|viber|вайбер|telegram|телеграм/i;
const ZW_RE = /[\u200B-\u200D\uFEFF\u2060]/g;
const SHORTENERS = [
  'bit.ly', 'tinyurl.com', 't.co', 'cutt.ly', 'is.gd', 'goo.gl', 'rb.gy', 'shorturl.at',
  'tiny.cc', 'ow.ly', 'buff.ly', 'rebrand.ly', 't.ly', 'adf.ly', 'v.gd', 'clck.ru',
  'vk.cc', 'bit.do', 'short.gy', 's.id', 'lnkd.in', 'db.tt', 'qr.ae', 'cur.lv',
  'ity.im', 'soo.gd', 'clicky.me', 'bc.vc',
];
const ABUSE_TLDS = new Set([
  'xyz', 'top', 'click', 'icu', 'zip', 'mov', 'ru', 'su',
  'buzz', 'tk', 'ml', 'ga', 'cf', 'gq', 'pw', 'vip', 'xxx',
  'rest', 'monster', 'quest', 'sbs', 'cfd', 'lol', 'cyou', 'bid', 'win', 'cam',
]);
const BAD_EXT = new Set(['exe', 'apk', 'scr', 'zip', 'rar', 'js', 'bat', 'msi']);
const BRANDS = ['paypal', 'google', 'meta', 'facebook', 'instagram', 'apple', 'monobank', 'privat'];
const OFFICIAL: Record<string, string[]> = {
  paypal: ['paypal.com'],
  google: ['google.com', 'google.pl', 'google.com.ua', 'google.co.uk', 'google.de', 'youtube.com', 'gmail.com', 'googleapis.com', 'gstatic.com'],
  meta: ['meta.com', 'facebook.com', 'instagram.com', 'whatsapp.com'],
  facebook: ['facebook.com', 'fb.com', 'fb.me'],
  instagram: ['instagram.com'],
  apple: ['apple.com', 'icloud.com'],
  monobank: ['monobank.ua'],
  privat: ['privatbank.ua', 'privat24.ua'],
};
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

type LinkSpan = { start: number; end: number; raw: string };

function cleanText(value: unknown): string {
  return asText(value).replace(ZW_RE, '').slice(0, 20000);
}

/** URLs and bare domains. An email (name@domain) is not a link. Zero-width characters are ignored. */
export function extractLinks(value: unknown): string[] {
  return extractSpans(cleanText(value)).map((s) => s.raw);
}

export function hasLink(value: unknown): boolean {
  return extractLinks(value).length > 0;
}

function extractSpans(s: string): LinkSpan[] {
  const spans: LinkSpan[] = [];
  const add = (re: RegExp) => {
    re.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = re.exec(s))) {
      let raw = m[0];
      let start = m.index;
      const trimmed = raw.replace(/[.,;:!?)]+$/g, '');
      if (!trimmed) continue;
      raw = trimmed;
      spans.push({ start, end: start + raw.length, raw });
      if (m.index === re.lastIndex) re.lastIndex += 1;
    }
  };
  add(/https?:\/\/[^\s<>"'`]+/gi);
  add(/\bwww\.[^\s<>"'`]+/gi);
  add(new RegExp(`${BARE_HOST}(?:\\/[^\\s<>"'\\\`]*)?`, 'gi'));
  const shortenerAlt = SHORTENERS.map((h) => h.replace(/\./g, '\\.')).join('|');
  add(new RegExp(`\\b(?:${shortenerAlt})(?:\\/[^\\s<>"'\\\`]*)?`, 'gi'));
  spans.sort((a, b) => a.start - b.start || b.end - a.end);
  const kept: LinkSpan[] = [];
  let lastEnd = -1;
  for (const span of spans) {
    if (span.start < lastEnd) continue;
    kept.push(span);
    lastEnd = span.end;
  }
  return kept;
}

function withScheme(raw: string): string {
  if (/^https?:\/\//i.test(raw)) return raw;
  return `http://${raw}`;
}

function hostOf(url: string): string {
  try { return new URL(url).hostname.toLowerCase().replace(/\.$/, ''); }
  catch { return ''; }
}

function bareHost(host: string): string {
  return host.replace(/^www\./, '');
}

function isIpHost(host: string): boolean {
  const h = host.replace(/^\[|\]$/g, '');
  if (/^(?:\d{1,3}\.){3}\d{1,3}$/.test(h)) return true;
  if (h.includes(':')) return true;
  if (/^0x[0-9a-f]+$/i.test(h)) return true;
  if (/^\d{8,10}$/.test(h)) return true;
  return false;
}

function isShortener(host: string): boolean {
  const h = bareHost(host);
  return SHORTENERS.some((s) => h === s || h.endsWith(`.${s}`));
}

function badExtension(pathname: string): string {
  const base = pathname.split('/').pop() || '';
  const m = base.toLowerCase().match(/\.([a-z0-9]{2,4})$/);
  return m && BAD_EXT.has(m[1]) ? m[1] : '';
}

function abuseTld(host: string): string {
  const label = bareHost(host).split('.').filter(Boolean).pop() || '';
  return ABUSE_TLDS.has(label) ? label : '';
}

function labelHasBrand(label: string, brand: string): boolean {
  if (label === brand) return true;
  return label.split(/[-_]/).includes(brand);
}

function lookalike(host: string): string {
  const h = bareHost(host);
  for (const brand of BRANDS) {
    const labels = h.split('.').filter(Boolean);
    if (!labels.some((label) => labelHasBrand(label, brand))) continue;
    const official = OFFICIAL[brand] || [];
    if (official.some((d) => h === d || h.endsWith(`.${d}`))) continue;
    return brand;
  }
  return '';
}

export type LinkCheck = { raw: string; normalized: string; reasons: string[] };

/** Heuristics only. No network. */
export function checkLink(raw: string): LinkCheck {
  const normalized = withScheme(raw);
  let host = '';
  let path = '/';
  let userinfo = false;
  try {
    const u = new URL(normalized);
    host = u.hostname.toLowerCase().replace(/\.$/, '');
    path = u.pathname || '/';
    userinfo = Boolean(u.username || u.password);
  } catch { /* keep the raw text; heuristics below still see length and @ */ }
  const reasons: string[] = [];
  if (isIpHost(host)) reasons.push('IP-адрес');
  if (host.includes('xn--')) reasons.push('punycode');
  if (isShortener(host)) reasons.push('сокращатель ссылок');
  if (userinfo) reasons.push('@ в адресе');
  if (raw.length > 180 || host.length > 80) reasons.push('слишком длинная ссылка');
  const encoded = (raw.match(/%[0-9a-f]{2}/gi) || []).length;
  const labels = bareHost(host).split('.').filter(Boolean).length;
  if (encoded >= 4 || raw.includes('\\') || labels >= 6) reasons.push('запутанный адрес');
  const ext = badExtension(path);
  if (ext) reasons.push(`файл .${ext}`);
  const brand = lookalike(host);
  if (brand) reasons.push(`похоже на ${brand}`);
  const tld = abuseTld(host);
  if (tld) reasons.push(`домен .${tld}`);
  return { raw, normalized, reasons };
}

/** hxxp and example[.]com so Telegram does not make the link clickable. */
export function defang(raw: string): string {
  return raw.replace(/https/gi, 'hxxps').replace(/http/gi, 'hxxp').replace(/\./g, '[.]');
}

type Prepared = LinkSpan & LinkCheck & { sb: boolean };

function prepare(text: string): Prepared[] {
  return extractSpans(text).map((span) => ({ ...span, ...checkLink(span.raw), sb: false }));
}

async function safeBrowsingHits(urls: string[], key: string, doFetch: typeof fetch): Promise<Set<string>> {
  const hits = new Set<string>();
  if (!key || !urls.length) return hits;
  try {
    const r = await doFetch(`https://safebrowsing.googleapis.com/v4/threatMatches:find?key=${encodeURIComponent(key)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        client: { clientId: 'pavelroman-contact', clientVersion: '1.0' },
        threatInfo: {
          threatTypes: ['MALWARE', 'SOCIAL_ENGINEERING', 'UNWANTED_SOFTWARE', 'POTENTIALLY_HARMFUL_APPLICATION'],
          platformTypes: ['ANY_PLATFORM'],
          threatEntryTypes: ['URL'],
          threatEntries: urls.slice(0, 20).map((url) => ({ url })),
        },
      }),
      signal: AbortSignal.timeout(SB_TIMEOUT_MS),
    });
    if (!r.ok) return hits;
    const data = await r.json().catch(() => ({})) as { matches?: { threat?: { url?: string } }[] };
    const matches = Array.isArray(data?.matches) ? data.matches : [];
    if (!matches.length) return hits;
    for (const url of urls) {
      const host = bareHost(hostOf(url));
      const flagged = matches.some((m) => {
        const found = m?.threat?.url || '';
        if (!found) return true;
        const their = bareHost(hostOf(found));
        return Boolean(host) && host === their;
      });
      if (flagged) hits.add(url);
    }
  } catch { /* timeout or network: never block the lead */ }
  return hits;
}

export async function screenText(input: string, env: NodeJS.ProcessEnv = process.env, doFetch: typeof fetch = fetch): Promise<{ text: string; warnings: string[] }> {
  const text = input.replace(ZW_RE, '');
  const links = prepare(text);
  if (!links.length) return { text, warnings: [] };
  const key = env.GOOGLE_SAFE_BROWSING_KEY || '';
  if (key) {
    const hits = await safeBrowsingHits(links.map((l) => l.normalized), key, doFetch);
    for (const link of links) link.sb = hits.has(link.normalized);
  }
  const warnings: string[] = [];
  let out = text;
  for (const link of [...links].sort((a, b) => b.start - a.start)) {
    if (!link.reasons.length && !link.sb) continue;
    out = out.slice(0, link.start) + defang(link.raw) + out.slice(link.end);
    if (link.sb) warnings.unshift(SB_WARNING);
    if (link.reasons.length) warnings.unshift(`${LINK_WARNING}: ${link.reasons.join(', ')}`);
  }
  return { text: out, warnings };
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

export function formatLead(d: { name: string; contact: string; message: string; lang: string; linkWarnings?: string[] }): string {
  const lines = [
    `🆕 Заявка с pavelroman.com [${d.lang}]`,
    '',
    `👤 ${d.name}`,
    `📞 ${d.contact}`,
  ];
  if (isRuOrByPhone(d.contact)) lines.push(RU_BY_WARNING);
  lines.push('', d.message);
  if (asksMessenger(d.message)) lines.push(MESSENGER_WARNING);
  for (const warning of d.linkWarnings || []) lines.push(warning);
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
  let shownName = name;
  let shownMessage = message;
  let linkWarnings: string[] = [];
  try {
    const [n, m] = await Promise.all([screenText(name), screenText(message)]);
    shownName = n.text;
    shownMessage = m.text;
    linkWarnings = [...n.warnings, ...m.warnings];
  } catch { /* a broken check must not swallow the lead */ }
  const text = formatLead({ name: shownName, contact, message: shownMessage, lang, linkWarnings });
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
