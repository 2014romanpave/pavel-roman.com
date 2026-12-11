import { CONTACTS, type Lang } from '../../i18n';
import { ROVA_CASE } from '../../rova/copy';
import { WORK_UI } from '../../work';
import { RovaApp } from './RovaApp';

const SOURCES = [
  { id: 'cup' as const, n: '420', w: 100 },
  { id: 'counter' as const, n: '260', w: 62 },
  { id: 'stories' as const, n: '180', w: 43 },
  { id: 'friend' as const, n: '90', w: 21 },
];
const FUNNEL = [
  { id: 'open' as const, n: '950' },
  { id: 'start' as const, n: '770' },
  { id: 'finish' as const, n: '590' },
  { id: 'optin' as const, n: '410' },
  { id: 'redeem' as const, n: '190' },
];

function Ctas({ lang, play, discuss, telegram }: { lang: Lang; play: string; discuss: string; telegram: string }) {
  return (
    <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-3">
      <a href={`/${lang}/demo/rova-daily-cup/`} className="inline-flex rounded-full bg-[#ece6dc] px-5 py-2.5 text-sm text-[#14120f] transition-colors hover:bg-white">{play}</a>
      <a href={`/${lang}/#contact`} className="link-line pb-1 text-sm text-stone-200">{discuss}</a>
      <a href={CONTACTS.telegram} target="_blank" rel="noopener" className="link-line pb-1 text-sm text-stone-400 hover:text-white">{telegram}</a>
    </div>
  );
}

function Phone({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <figure className="w-[78%] shrink-0 snap-center md:w-auto">
      <div className="rounded-[28px] bg-[#0c0b0a] p-[6px] shadow-[0_30px_70px_-28px_rgba(0,0,0,.9)] ring-1 ring-white/10" inert>
        <div className="aspect-[390/844] overflow-hidden rounded-[22px] bg-[#16110F]">
          {children}
        </div>
      </div>
      <figcaption className="mt-3 text-center text-[11px] uppercase tracking-[0.18em] text-stone-500">{label}</figcaption>
    </figure>
  );
}

export function RovaCase({
  lang, index, total, nextHref, nextTitle, nextThumb,
}: {
  lang: Lang; index: number; total: number; nextHref: string; nextTitle: string; nextThumb: string;
}) {
  const c = ROVA_CASE[lang];
  const ui = WORK_UI[lang];
  const name = lang === 'pl' || lang === 'en' ? 'Roman Pavel' : 'Роман Павел';
  return (
    <main className="px-6 pt-8 md:px-16 md:pt-12">
      <header className="flex items-center justify-between text-sm">
        <a href={`/${lang}/#works`} className="text-stone-400 transition-colors hover:text-white">← {ui.all}</a>
        <a href={`/${lang}/`} className="text-white">{name}</a>
      </header>

      <section className="mt-14 max-w-3xl md:mt-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#D98A3C]">0{index} / 0{total}</p>
        <p className="mt-4 text-[11px] uppercase tracking-[0.22em] text-stone-500">{c.eyebrow}</p>
        <h1 className="mt-5 text-[2.1rem] font-normal leading-[1.05] tracking-[-0.03em] text-white md:text-6xl md:leading-[0.98]">{c.title}</h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-stone-300 md:text-lg">{c.subtitle}</p>
        <Ctas lang={lang} play={c.play} discuss={c.discuss} telegram={c.telegram} />
        <p className="mt-6 max-w-xl text-sm leading-relaxed text-stone-500">{c.concept}</p>
      </section>

      <img src="/img/cases/rova-daily-cup.webp" alt={c.heroAlt} width={1280} height={720} className="mt-14 block h-auto w-full rounded-[18px] ring-1 ring-white/10 md:mt-20" />

      <section className="mt-28 grid gap-10 md:mt-40 md:grid-cols-12">
        <h2 className="text-2xl font-normal tracking-tight text-white md:col-span-4 md:text-3xl">{c.challengeH}</h2>
        <div className="md:col-span-8">
          <p className="max-w-xl text-sm leading-relaxed text-stone-300">{c.challenge}</p>
          <p className="mt-8 text-[11px] uppercase tracking-[0.22em] text-stone-500">{c.goalL}</p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone-300">{c.goal}</p>
        </div>
      </section>

      <section className="mt-28 grid gap-10 md:mt-40 md:grid-cols-12">
        <h2 className="text-2xl font-normal tracking-tight text-white md:col-span-4 md:text-3xl">{c.whoH}</h2>
        <div className="grid gap-10 sm:grid-cols-2 md:col-span-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-stone-500">{c.clientL}</p>
            <p className="mt-3 text-sm leading-relaxed text-stone-300">{c.client}</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-stone-500">{c.playerL}</p>
            <p className="mt-3 text-sm leading-relaxed text-stone-300">{c.player}</p>
          </div>
        </div>
      </section>

      <section className="mt-28 grid gap-10 md:mt-40 md:grid-cols-12">
        <h2 className="text-2xl font-normal tracking-tight text-white md:col-span-4 md:text-3xl">{c.ideaH}</h2>
        <div className="md:col-span-8">
          <p className="max-w-xl text-sm leading-relaxed text-stone-300">{c.idea}</p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone-400">{c.attempts}</p>
        </div>
      </section>

      <section className="mt-28 grid gap-10 md:mt-40 md:grid-cols-12">
        <h2 className="text-2xl font-normal tracking-tight text-white md:col-span-4 md:text-3xl">{c.howH}</h2>
        <ol className="divide-y divide-white/[0.07] md:col-span-8">
          {c.how.map((step, i) => (
            <li key={step.t} className="grid grid-cols-[auto_1fr] gap-5 py-5">
              <span className="pt-1 font-mono text-[11px] tracking-[0.18em] text-[#D98A3C]">0{i + 1}</span>
              <div>
                <h3 className="font-normal tracking-tight text-white">{step.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-400">{step.d}</p>
                {step.code && <p className="mt-2 break-all font-mono text-[12px] text-stone-300">{step.code}</p>}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-28 md:mt-40">
        <div className="grid gap-10 md:grid-cols-12">
          <h2 className="text-2xl font-normal tracking-tight text-white md:col-span-4 md:text-3xl">{c.screensH}</h2>
          <p className="text-sm leading-relaxed text-stone-400 md:col-span-8">{c.screensSub}</p>
        </div>
        <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:overflow-visible">
          <Phone label={c.shots[0]}><RovaApp lang={lang} still="start" /></Phone>
          <Phone label={c.shots[1]}><RovaApp lang={lang} still="play" /></Phone>
          <Phone label={c.shots[2]}><RovaApp lang={lang} still="reward" /></Phone>
        </div>
        <div className="mt-8">
          <a href={`/${lang}/demo/rova-daily-cup/`} className="inline-flex rounded-full bg-[#ece6dc] px-5 py-2.5 text-sm text-[#14120f] transition-colors hover:bg-white">{c.play}</a>
        </div>
      </section>

      <section className="mt-28 grid gap-10 md:mt-40 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 className="text-2xl font-normal tracking-tight text-white md:text-3xl">{c.botH}</h2>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-stone-500">{c.botLead}</p>
        </div>
        <div className="space-y-3 rounded-[18px] bg-[#1a1614] p-4 ring-1 ring-white/10 md:col-span-8 md:p-8">
          {c.bot.map((m, i) => (
            <div key={i} className={m.from === 'guest' ? 'ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-white/10 px-4 py-3 text-sm text-stone-200' : 'max-w-[88%] rounded-2xl rounded-bl-md bg-[#2a2420] px-4 py-3 text-sm leading-relaxed text-stone-200'}>
              <p>{m.text}</p>
              {m.cta && <span className="mt-3 inline-flex rounded-full bg-[#D98A3C] px-3 py-1 text-xs font-medium text-[#1A120C]">{m.cta}</span>}
            </div>
          ))}
        </div>
      </section>

      <section id="rova-chat" className="mt-28 grid gap-10 md:mt-40 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 className="text-2xl font-normal tracking-tight text-white md:text-3xl">{c.chatH}</h2>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-stone-500">{c.chatLead}</p>
        </div>
        <div className="md:col-span-8">
          <div className="overflow-hidden rounded-[22px] bg-[#0e1621] ring-1 ring-white/10">
            <div className="flex items-center gap-3 bg-[#17212b] px-4 py-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#D98A3C] text-sm font-semibold text-[#1A120C]" aria-hidden>R</span>
              <div>
                <p className="text-sm text-white">{c.chatName}</p>
                <p className="text-xs text-[#7d8b99]">{c.chatStatus}</p>
              </div>
            </div>
            <ol className="space-y-5 px-4 py-5 md:px-6">
              {c.chat.map((m) => (
                <li key={m.k}>
                  <p className="mb-2 text-[11px] uppercase tracking-[0.16em] text-[#8aa0b4]">{m.k}</p>
                  <div className="max-w-[34rem] rounded-2xl rounded-tl-md bg-[#182533] px-3.5 py-2.5 text-sm leading-relaxed text-[#e8eef4]">
                    <p className="whitespace-pre-line">{m.text}</p>
                    {m.cta && <span className="mt-3 flex items-center justify-center rounded-lg bg-[#2b5278] px-3 py-2 text-center text-sm text-white">{m.cta}</span>}
                    <p className="mt-1.5 text-right text-[10px] text-[#7d8b99]">{m.time}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="mt-28 grid gap-10 md:mt-40 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 className="text-2xl font-normal tracking-tight text-white md:text-3xl">{c.guardH}</h2>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-stone-500">{c.guard}</p>
        </div>
        <ul className="space-y-4 md:col-span-8">
          {c.guardItems.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-relaxed text-stone-300"><span className="text-[#D98A3C]">—</span>{item}</li>
          ))}
        </ul>
      </section>

      <section className="mt-28 md:mt-40">
        <h2 className="text-2xl font-normal tracking-tight text-white md:text-3xl">{c.valueH}</h2>
        <div className="mt-8 grid gap-px overflow-hidden rounded-[18px] bg-white/[0.08] ring-1 ring-white/[0.08] sm:grid-cols-2 lg:grid-cols-3">
          {c.value.map((v) => (
            <div key={v.t} className="bg-[#12110f] px-6 py-8">
              <h3 className="font-normal tracking-tight text-white">{v.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-stone-400">{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-28 grid gap-10 md:mt-40 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 className="text-2xl font-normal tracking-tight text-white md:text-3xl">{c.kpiH}</h2>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-stone-500">{c.kpiNote}</p>
        </div>
        <dl className="divide-y divide-white/[0.07] md:col-span-8">
          {c.kpis.map((k) => (
            <div key={k.t} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
              <dt className="text-sm text-white">{k.t}</dt>
              <dd className="text-sm leading-relaxed text-stone-400">{k.d}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-10 rounded-[18px] bg-[#171512] p-6 ring-1 ring-white/10 md:p-8" aria-label={c.dashBadge}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-normal text-white">{c.dashTitle}</h2>
          <span className="rounded-full border border-[#D98A3C]/50 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#E2B06A]">{c.dashBadge}</span>
        </div>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone-500">{c.dashNote}</p>
        <div className="mt-8 grid gap-10 md:grid-cols-2">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-stone-500">{c.dashSources}</p>
            <ul className="mt-4 space-y-4">
              {SOURCES.map((s) => (
                <li key={s.id}>
                  <div className="flex justify-between text-sm text-stone-300"><span>{c.sources[s.id]}</span><span className="tabular-nums text-stone-500">{s.n}</span></div>
                  <div className="mt-2 h-1.5 rounded-full bg-white/10"><div className="h-full rounded-full bg-[#D98A3C]" style={{ width: `${s.w}%` }} /></div>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-stone-500">{c.dashFunnel}</p>
            <ul className="mt-4 divide-y divide-white/[0.06]">
              {FUNNEL.map((f) => (
                <li key={f.id} className="flex items-baseline justify-between gap-4 py-3 text-sm">
                  <span className="text-stone-300">{c.funnel[f.id]}</span>
                  <span className="font-mono tabular-nums text-stone-400">{f.n}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mt-28 grid gap-10 md:mt-40 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 className="text-2xl font-normal tracking-tight text-white md:text-3xl">{c.whyH}</h2>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-stone-500">{c.whyLead}</p>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 md:col-span-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#D98A3C]">{c.prosH}</p>
            <ul className="mt-4 space-y-3">
              {c.pros.map((p) => <li key={p} className="text-sm leading-relaxed text-stone-300">{p}</li>)}
            </ul>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-stone-500">{c.limitsH}</p>
            <ul className="mt-4 space-y-3">
              {c.limits.map((p) => <li key={p} className="text-sm leading-relaxed text-stone-400">{p}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="mt-28 md:mt-40">
        <h2 className="text-2xl font-normal tracking-tight text-white md:text-3xl">{c.kitH}</h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone-500">{c.kitLead}</p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {c.kit.map((k, i) => (
            <li key={k.t} className="rounded-[16px] bg-[#1d1b18] px-6 py-7 ring-1 ring-white/[0.06]">
              <span className="font-mono text-[11px] tracking-[0.18em] text-[#D98A3C]">0{i + 1}</span>
              <h3 className="mt-4 font-normal tracking-tight text-white">{k.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-400">{k.d}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-28 grid gap-10 md:mt-40 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 className="text-2xl font-normal tracking-tight text-white md:text-3xl">{c.scopeH}</h2>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-stone-500">{c.scopeLead}</p>
        </div>
        <div className="md:col-span-8">
          <ol className="space-y-3">
            {c.scope.map((item, i) => (
              <li key={item} className="grid grid-cols-[auto_1fr] gap-4 text-sm leading-relaxed text-stone-300">
                <span className="font-mono text-[11px] tracking-[0.16em] text-[#D98A3C]">0{i + 1}</span>
                {item}
              </li>
            ))}
          </ol>
          <p className="mt-8 text-[11px] uppercase tracking-[0.22em] text-stone-500">{c.timeH}</p>
          <dl className="mt-4 space-y-4">
            {c.times.map((t) => (
              <div key={t.t}>
                <dt className="text-white">{t.t}</dt>
                <dd className="mt-1 text-sm text-stone-400">{t.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mt-28 flex flex-col items-start justify-between gap-8 border-t border-white/10 pt-12 md:mt-40 md:flex-row md:items-end">
        <div className="max-w-xl">
          <h2 className="text-3xl font-normal tracking-[-0.03em] text-white md:text-5xl">{c.closeH}</h2>
          <p className="mt-4 text-sm leading-relaxed text-stone-400">{c.close}</p>
          <Ctas lang={lang} play={c.play} discuss={c.discuss} telegram={c.telegram} />
        </div>
      </section>

      <p className="mt-10 text-sm text-stone-500">{c.creditBefore} <a href={`/${lang}/`} className="link-line pb-1 text-stone-200">{c.creditName}</a></p>

      <a href={nextHref} className="group mb-10 mt-28 flex items-center justify-between gap-6 border-t border-white/[0.07] pt-8 md:mt-40">
        <div>
          <p className="text-[11px] uppercase tracking-[0.25em] text-stone-500">{ui.next}</p>
          <p className="mt-3 text-lg text-white">{nextTitle} <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">→</span></p>
        </div>
        <img src={nextThumb} alt="" width={1440} height={900} loading="lazy" className="aspect-[16/10] w-40 rounded-md object-cover object-top opacity-70 ring-1 ring-white/10 transition-opacity duration-700 group-hover:opacity-100 md:w-64" />
      </a>
    </main>
  );
}
