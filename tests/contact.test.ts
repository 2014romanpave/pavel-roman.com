import { after, before, beforeEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import handler, { MIN_FILL_MS, asksMessenger, checkLink, hasLink, isRuOrByPhone, resetHits, sourceAllowed, tooFast } from '../api/contact.ts';

const ENV_KEYS = ['TG_BOT_TOKEN', 'TG_CHAT_ID', 'GOOGLE_SAFE_BROWSING_KEY'] as const;
const saved = Object.fromEntries(ENV_KEYS.map((k) => [k, process.env[k]]));
const TOKEN = 'test-token';
const CHAT = 'test-chat';
const SB_KEY = 'test-sb-key';

const RU_BY = '⚠️ Номер РФ/РБ — будь осторожен';
const MESSENGER = '⚠️ Просят перейти в мессенджер';
const LINK_WARN = '⚠️ Подозрительная ссылка — не открывай';
const SB_WARN = '⛔ Вредоносная ссылка (Google Safe Browsing)';

let texts: string[];
type SbMode = 'off' | 'threat' | 'timeout' | 'error';

function installFetch(mode: SbMode = 'off') {
  globalThis.fetch = (async (url: URL | RequestInfo, opts?: RequestInit) => {
    const u = String(url);
    if (u.startsWith('https://safebrowsing.googleapis.com/')) {
      if (mode === 'off') throw new Error('safe browsing was called without a test mode');
      if (!u.includes(`key=${SB_KEY}`)) throw new Error('safe browsing key mismatch');
      if (mode === 'timeout') {
        await new Promise((resolve, reject) => {
          const timer = setTimeout(resolve, 10_000);
          const abort = () => {
            clearTimeout(timer);
            const err = new Error('aborted');
            err.name = 'AbortError';
            reject(err);
          };
          if (opts?.signal?.aborted) abort();
          else opts?.signal?.addEventListener('abort', abort, { once: true });
        });
      }
      if (mode === 'error') throw new Error('safe browsing down');
      if (mode === 'threat') {
        return {
          ok: true,
          json: async () => ({ matches: [{ threatType: 'SOCIAL_ENGINEERING', threat: { url: 'https://myshop.com/' } }] }),
        };
      }
      return { ok: true, json: async () => ({}) };
    }
    const telegram = u.startsWith('https://api.telegram.org/bot') && u.endsWith('/sendMessage') && u.includes(TOKEN);
    if (!telegram) throw new Error('telegram request did not use the test credentials');
    const raw = opts?.body;
    const body = JSON.parse(typeof raw === 'string' ? raw : '{}') as { chat_id?: string; text?: string };
    if (body.chat_id !== CHAT) throw new Error('telegram request did not use the test chat');
    texts.push(body.text || '');
    return { ok: true, json: async () => ({ ok: true }) };
  }) as typeof fetch;
}

before(() => {
  process.env.TG_BOT_TOKEN = TOKEN;
  process.env.TG_CHAT_ID = CHAT;
  delete process.env.GOOGLE_SAFE_BROWSING_KEY;
});

after(() => {
  for (const k of ENV_KEYS) {
    if (saved[k] === undefined) delete process.env[k];
    else process.env[k] = saved[k];
  }
});

beforeEach(() => {
  resetHits();
  texts = [];
  installFetch();
});

let seq = 0;
type MockRes = {
  statusCode: number;
  body: unknown;
  status: (code: number) => MockRes;
  json: (payload: unknown) => MockRes;
};
function res(): MockRes {
  const out: MockRes = {
    statusCode: 0,
    body: null,
    status(code) { out.statusCode = code; return out; },
    json(payload) { out.body = payload; return out; },
  };
  return out;
}
function req(body: unknown, ip?: string, headers: Record<string, string> = {}) {
  seq += 1;
  return {
    method: 'POST',
    body,
    headers: { 'x-forwarded-for': ip || `203.0.113.${(seq % 200) + 1}`, ...headers },
    socket: {},
  };
}
const slow = () => Date.now() - 10_000;

async function posted(body: Record<string, unknown>, headers?: Record<string, string>, ip?: string) {
  texts = [];
  const out = res();
  await handler(req(body, ip, headers), out);
  return out;
}

function sent() {
  assert.equal(texts.length, 1);
  return texts[0];
}

const scam = {
  name: 'Любомир Олійник',
  contact: '+79009035026',
  message: 'Если не отвечу отпишите в ватсапп +79009035026',
  lang: 'ua',
  shown: slow(),
};

describe('contact endpoint', { concurrency: false }, () => {
  test('the 17 Dec Russian WhatsApp lead is delivered with both warnings', async () => {
    const out = await posted(scam, { origin: 'https://pavelroman.com', referer: 'https://pavelroman.com/ua/' });
    assert.equal(out.statusCode, 200);
    assert.deepEqual(out.body, { ok: true });
    const text = sent();
    assert.match(text, /Любомир Олійник/);
    assert.match(text, /\+79009035026/);
    assert.match(text, /ватсапп/);
    assert.match(text, /\[ua\]/);
    assert.ok(text.includes(RU_BY));
    assert.ok(text.includes(MESSENGER));
    assert.equal(text.includes('Іноземний номер'), false);
    assert.equal(text.includes('Подозрительная'), false);
    assert.equal(text.includes('Вредоносная'), false);
  });

  test('a Belarus number is delivered with only the RU/BY warning', async () => {
    const out = await posted({
      name: 'Ірина Коваль',
      contact: '+375 29 123 45 67',
      message: 'Потрібен сайт для стоматології у Мінську. Запис зараз тільки по телефону.',
      lang: 'ua',
      shown: slow(),
    });
    assert.equal(out.statusCode, 200);
    const text = sent();
    assert.match(text, /Ірина Коваль/);
    assert.match(text, /стоматології/);
    assert.ok(text.includes(RU_BY));
    assert.equal(text.includes(MESSENGER), false);
  });

  test('a messenger handoff on a Polish number is delivered with only that warning', async () => {
    const out = await posted({
      name: 'Anna Kowalska',
      contact: '+48 600 100 200',
      message: 'Proszę napisać na WhatsApp +48 600 100 200',
      lang: 'pl',
      shown: slow(),
    });
    assert.equal(out.statusCode, 200);
    const text = sent();
    assert.equal(text.includes(RU_BY), false);
    assert.ok(text.includes(MESSENGER));
  });

  test('mentioning Telegram without a phone number in the message is not a handoff', async () => {
    assert.equal(asksMessenger('Напишіть у Telegram, будь ласка.'), false);
    assert.equal(asksMessenger('I found you on Telegram.'), false);
    assert.equal(asksMessenger('Можна у Viber.'), false);
    assert.equal(asksMessenger('Подзвоніть +380 67 123 45 67'), false);
    assert.equal(asksMessenger('ватсапп +7 900 903 50 26'), true);
    assert.equal(asksMessenger('вотсап 89009035026'), true);
    assert.equal(asksMessenger('Viber +375291234567'), true);
  });

  test('a normal site in the message is delivered with no link warning', async () => {
    const out = await posted({
      name: 'Олена Коваль',
      contact: '+380 67 123 45 67',
      message: 'Зараз сайт myshop.com, потрібен редизайн. Також www.hiberchat.com і https://awtonapraw.pl',
      lang: 'ua',
      shown: slow(),
    });
    assert.equal(out.statusCode, 200);
    const text = sent();
    assert.match(text, /myshop\.com/);
    assert.match(text, /www\.hiberchat\.com/);
    assert.match(text, /https:\/\/awtonapraw\.pl/);
    assert.equal(text.includes('[.]'), false);
    assert.equal(text.includes('hxxp'), false);
    assert.equal(text.includes(LINK_WARN), false);
    assert.equal(text.includes(SB_WARN), false);
    assert.equal(text.includes(RU_BY), false);
  });

  test('shorteners, IP hosts, punycode and executable links are delivered defanged', async () => {
    const cases = [
      { message: 'Ось bit.ly/offer для прикладу', gone: 'bit.ly', kept: 'bit[.]ly/offer', reason: 'сокращатель' },
      { message: 'Зайдіть http://8.8.8.8/login', gone: 'http://8.8.8.8', kept: 'hxxp://8[.]8[.]8[.]8/login', reason: 'IP-адрес' },
      { message: 'Домен https://xn--80ak6aa92e.com/a', gone: 'https://xn--80ak6aa92e.com', kept: 'hxxps://xn--80ak6aa92e[.]com/a', reason: 'punycode' },
      { message: 'Файл http://files.example/setup.exe', gone: 'http://files.example/setup.exe', kept: 'hxxp://files[.]example/setup[.]exe', reason: 'файл .exe' },
    ];
    for (const c of cases) {
      const out = await posted({
        name: 'Олена Коваль',
        contact: '+48 600 100 200',
        message: c.message,
        lang: 'ua',
        shown: slow(),
      });
      assert.equal(out.statusCode, 200, c.message);
      const text = sent();
      assert.equal(text.includes(c.kept), true, c.message);
      assert.equal(text.includes(c.gone), false, c.message);
      assert.equal(text.includes(`${LINK_WARN}:`), true, c.message);
      assert.equal(text.includes(c.reason), true, c.message);
      assert.equal(text.includes(SB_WARN), false, c.message);
    }
  });

  test('other risky links are flagged and official or ordinary domains are not', () => {
    assert.equal(checkLink('paypal.com').reasons.length, 0);
    assert.equal(checkLink('https://google.com/search').reasons.length, 0);
    assert.equal(checkLink('monobank.ua').reasons.length, 0);
    assert.ok(checkLink('paypal-login.xyz').reasons.some((r) => r.includes('paypal')));
    assert.ok(checkLink('paypal-login.xyz').reasons.some((r) => r.includes('.xyz')));
    assert.ok(checkLink('https://user:pass@evil.com').reasons.some((r) => r.includes('@')));
    assert.ok(checkLink('https://shop.example.ru/page').reasons.some((r) => r.includes('.ru')));
    assert.ok(checkLink(`http://${'a'.repeat(90)}.com/${'b'.repeat(100)}`).reasons.some((r) => r.includes('длинн')));
    assert.equal(hasLink('anna@gmail.com'), false);
  });

  test('a zero-width character does not hide a shortener', async () => {
    const out = await posted({
      name: 'Олена Коваль',
      contact: '+48 600 100 200',
      message: 'bit\u200b.ly/offer',
      lang: 'ua',
      shown: slow(),
    });
    assert.equal(out.statusCode, 200);
    const text = sent();
    assert.equal(text.includes('bit[.]ly/offer'), true);
    assert.equal(text.includes('bit.ly'), false);
    assert.equal(text.includes('\u200b'), false);
  });

  test('Safe Browsing threat defangs the link; a timeout or error still delivers it', async () => {
    const lead = {
      name: 'Олена Коваль',
      contact: '+380 67 123 45 67',
      message: 'Наш сайт https://myshop.com зараз.',
      lang: 'ua',
      shown: slow(),
    };
    process.env.GOOGLE_SAFE_BROWSING_KEY = SB_KEY;
    try {
      installFetch('threat');
      const threat = await posted(lead);
      assert.equal(threat.statusCode, 200);
      const threatText = sent();
      assert.equal(threatText.includes(SB_WARN), true);
      assert.equal(threatText.includes('hxxps://myshop[.]com'), true);
      assert.equal(threatText.includes('https://myshop.com'), false);
      assert.equal(threatText.includes(SB_KEY), false);

      installFetch('timeout');
      const timed = await posted(lead);
      assert.equal(timed.statusCode, 200);
      const timedText = sent();
      assert.match(timedText, /https:\/\/myshop\.com/);
      assert.equal(timedText.includes(SB_WARN), false);
      assert.equal(timedText.includes(LINK_WARN), false);

      installFetch('error');
      const broken = await posted(lead);
      assert.equal(broken.statusCode, 200);
      const brokenText = sent();
      assert.match(brokenText, /https:\/\/myshop\.com/);
      assert.equal(brokenText.includes(SB_WARN), false);
    } finally {
      delete process.env.GOOGLE_SAFE_BROWSING_KEY;
      installFetch();
    }
  });

  test('ordinary sentences and email addresses are not treated as links', () => {
    const safe = [
      'Dzień dobry. Proszę o termin, np. w sobotę, godz. 15.',
      'ul. Głogowska 12, m.in. koloryzacja. dr. Anna.',
      'sp. z o.o.',
      'Anna K. Nowak',
      'test@roman.com',
      'anna.kowalska@gmail.com',
      '2014romanpavel@gmail.com',
      'Потрібен сайт для автосервісу. Зараз запис тільки по телефону.',
      'Добрий день. Мене звати Олена.',
      'I need a website for a garage in Austin. Budget is flexible.',
      'in the U.S. tomorrow',
      'P.S. dziękuję',
      '<about me>',
    ];
    for (const text of safe) assert.equal(hasLink(text), false, text);
    assert.equal(hasLink('https://hiberchat.com'), true);
    assert.equal(hasLink('wa.me/7900'), true);
    assert.equal(hasLink('hiberchat.com'), true);
  });

  test('an email in the name is delivered', async () => {
    const out = await posted({
      name: 'test@roman.com',
      contact: '+48 696 992 756',
      message: 'Тестова заявка. Потрібен лендинг для сервісу.',
      lang: 'ua',
      shown: slow(),
    });
    assert.equal(out.statusCode, 200);
    const text = sent();
    assert.match(text, /test@roman\.com/);
    assert.match(text, /лендинг/);
    assert.equal(text.includes(RU_BY), false);
    assert.equal(text.includes(MESSENGER), false);
  });

  test('a fill faster than 3 seconds, or with no stamp, is dropped', async () => {
    const now = 1_800_000_000_000;
    assert.equal(tooFast(now - (MIN_FILL_MS - 1), now), true);
    assert.equal(tooFast(now - MIN_FILL_MS, now), false);
    assert.equal(tooFast(undefined, now), true);
    assert.equal(tooFast('', now), true);
    assert.equal(tooFast('nope', now), true);
    assert.equal(tooFast(1_700_000_000, now), true);
    assert.equal(tooFast(String(now - 10_000), now), false);

    const base = {
      name: 'Олена Коваль',
      contact: '+380 67 123 45 67',
      message: 'Потрібен сайт для автосервісу.',
      lang: 'ua',
    };
    for (const shown of [Date.now(), Date.now() - 500, undefined, '', 'soon', 1_700_000_000]) {
      const body: Record<string, unknown> = { ...base };
      if (shown !== undefined) body.shown = shown;
      const out = await posted(body);
      assert.equal(out.statusCode, 200, String(shown));
      assert.deepEqual(out.body, { ok: true });
      assert.equal(texts.length, 0);
    }
    const ok = await posted({ ...base, shown: String(Date.now() - 10_000) });
    assert.equal(ok.statusCode, 200);
    assert.equal(texts.length, 1);
    assert.equal(texts[0].includes(RU_BY), false);
  });

  test('a foreign Origin or Referer is rejected and nothing is sent', async () => {
    assert.equal(sourceAllowed({}), true);
    assert.equal(sourceAllowed(undefined), true);
    const allowed = [
      { origin: 'https://pavelroman.com' },
      { origin: 'https://www.pavelroman.com' },
      { Origin: 'HTTPS://PavelRoman.com/ua/' },
      { referer: 'https://pavelroman.com/ua/' },
      { referer: 'https://www.pavelroman.com/pl/?x=1#contact' },
      { origin: 'https://pavelroman.com.' },
      { origin: 'https://pavel-roman-git-cursor-contact-spam.vercel.app' },
      { origin: 'http://localhost:5173' },
      { origin: 'http://127.0.0.1:5173' },
      { referer: 'http://[::1]:3000/ua/' },
    ];
    for (const headers of allowed) {
      assert.equal(sourceAllowed(headers), true, JSON.stringify(headers));
      const out = await posted({ ...scam, message: 'Потрібен сайт для сервісу.' }, headers);
      assert.equal(out.statusCode, 200, JSON.stringify(headers));
      assert.equal(texts.length, 1);
    }
    const blocked = [
      { origin: 'https://evil.example' },
      { origin: 'https://pavelroman.com.evil.com' },
      { origin: 'https://notpavelroman.com' },
      { origin: 'https://vercel.app' },
      { origin: 'https://evilvercel.app' },
      { origin: 'null' },
      { referer: 'https://spam.example/form' },
      { origin: 'https://pavelroman.com', referer: 'https://evil.example/ua/' },
    ];
    for (const headers of blocked) {
      assert.equal(sourceAllowed(headers), false, JSON.stringify(headers));
      const out = await posted(scam, headers);
      assert.equal(out.statusCode, 403, JSON.stringify(headers));
      assert.equal(texts.length, 0);
    }
  });

  test('a missing Origin and Referer is still delivered when the other checks pass', async () => {
    const out = await posted(scam);
    assert.equal(out.statusCode, 200);
    assert.equal(texts.length, 1);
  });

  test('a normal Ukrainian lead with a description is delivered without warnings', async () => {
    const out = await posted({
      name: 'Олена Коваль',
      contact: '+380 67 123 45 67',
      message: 'Потрібен сайт для автосервісу у Львові. Зараз клієнти тільки з рекомендацій.',
      lang: 'ua',
      shown: slow(),
    }, { origin: 'https://pavelroman.com', referer: 'https://pavelroman.com/ua/' });
    assert.equal(out.statusCode, 200);
    const text = sent();
    assert.match(text, /Олена Коваль/);
    assert.match(text, /\+380 67 123 45 67/);
    assert.match(text, /автосервісу у Львові/);
    assert.match(text, /\[ua\]/);
    assert.equal(text.includes(RU_BY), false);
    assert.equal(text.includes(MESSENGER), false);
    assert.equal(text.includes('Іноземний'), false);
  });

  test('a normal Polish lead with a description is delivered without warnings', async () => {
    const out = await posted({
      name: 'Anna Kowalska',
      contact: '+48 600 100 200',
      message: 'Dzień dobry. Potrzebuję strony dla warsztatu samochodowego, np. z cennikiem. Proszę o kontakt w przyszłym tygodniu.',
      lang: 'pl',
      shown: slow(),
    }, { origin: 'https://www.pavelroman.com', referer: 'https://www.pavelroman.com/pl/' });
    assert.equal(out.statusCode, 200);
    const text = sent();
    assert.match(text, /Anna Kowalska/);
    assert.match(text, /warsztatu samochodowego/);
    assert.match(text, /\[pl\]/);
    assert.equal(text.includes(RU_BY), false);
    assert.equal(text.includes(MESSENGER), false);
    assert.equal(isRuOrByPhone('+48 600 100 200'), false);
    assert.equal(isRuOrByPhone('600 100 200'), false);
  });

  test('a normal English lead with a description is delivered without warnings', async () => {
    const out = await posted({
      name: 'Jane Miller',
      contact: '+1 415 555 0134',
      message: 'I found you on Telegram. I need a website and Google Ads for a local garage in Austin.',
      lang: 'en',
      shown: slow(),
    }, { origin: 'https://pavel-roman-preview.vercel.app' });
    assert.equal(out.statusCode, 200);
    const text = sent();
    assert.match(text, /Jane Miller/);
    assert.match(text, /local garage in Austin/);
    assert.match(text, /\[en\]/);
    assert.equal(text.includes(RU_BY), false);
    assert.equal(text.includes(MESSENGER), false);
    assert.equal(text.includes('Іноземний'), false);
    assert.equal(isRuOrByPhone('+1 415 555 0134'), false);
    assert.equal(isRuOrByPhone('+79009035026'), true);
    assert.equal(isRuOrByPhone('8 (900) 903-50-26'), true);
    assert.equal(isRuOrByPhone('+375291234567'), true);
    assert.equal(isRuOrByPhone('+380 67 123 45 67'), false);
  });

  test('the honeypot swallows the post and sends nothing', async () => {
    const out = await posted({ ...scam, website: 'http://spam.example' }, { origin: 'https://evil.example' });
    assert.equal(out.statusCode, 200);
    assert.deepEqual(out.body, { ok: true });
    assert.equal(texts.length, 0);
  });

  test('the sixth post from one IP in 10 minutes is refused', async () => {
    const ip = '198.51.100.20';
    const lead = {
      name: 'Олена Коваль',
      contact: '+380 67 123 45 67',
      message: 'Потрібен сайт для автосервісу.',
      lang: 'ua',
      shown: slow(),
    };
    for (let i = 0; i < 5; i++) {
      const out = await posted(lead, undefined, ip);
      assert.equal(out.statusCode, 200);
      assert.equal(texts.length, 1);
    }
    const blocked = await posted(lead, undefined, ip);
    assert.equal(blocked.statusCode, 429);
    assert.equal(texts.length, 0);
  });

  test('GET is refused and a missing secret sends nothing', async () => {
    const out = res();
    await handler({ method: 'GET', body: scam, headers: {}, socket: {} }, out);
    assert.equal(out.statusCode, 405);
    assert.equal(texts.length, 0);

    delete process.env.TG_BOT_TOKEN;
    try {
      const missing = await posted({
        name: 'Олена Коваль',
        contact: '+380 67 123 45 67',
        message: 'Потрібен сайт.',
        lang: 'ua',
        shown: slow(),
      });
      assert.equal(missing.statusCode, 500);
      assert.equal(texts.length, 0);
    } finally {
      process.env.TG_BOT_TOKEN = TOKEN;
    }
  });
});
