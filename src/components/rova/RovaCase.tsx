import { CONTACTS, type Lang } from '../../i18n';
import { ROVA_CASE } from '../../rova/copy';
import { DEMO_CHANNELS, DEMO_FUNNEL, DEMO_KPIS, ROVA_PITCH } from '../../rova/pitch';
import { WORK_UI } from '../../work';

function Buttons({ lang, play, discuss }: { lang: Lang; play: string; discuss: string }) {
  return (
    <div className="mt-8 flex w-full flex-row flex-nowrap items-center gap-2 sm:gap-3">
      <a href={`/${lang}/demo/rova-daily-cup/`} className="inline-flex shrink-0 whitespace-nowrap rounded-full bg-[#ece6dc] px-2.5 py-2.5 text-sm text-[#14120f] transition-colors hover:bg-white sm:px-5">{play}</a>
      <a href={`/${lang}/#contact`} className="inline-flex shrink-0 whitespace-nowrap rounded-full border border-white/20 px-2.5 py-2.5 text-sm text-white transition-colors hover:border-white/50 sm:px-5">{discuss}</a>
    </div>
  );
}

export function RovaCase({
  lang, index, total, nextHref, nextTitle, nextThumb,
}: {
  lang: Lang; index: number; total: number; nextHref: string; nextTitle: string; nextThumb: string;
}) {
  const p = ROVA_PITCH[lang];
  const c = ROVA_CASE[lang];
  const ui = WORK_UI[lang];
  const name = lang === 'pl' || lang === 'en' ? 'Roman Pavel' : 'Роман Павел';
  return (
    <main className="px-6 pt-8 md:px-16 md:pt-12">
      <header className="flex items-center justify-between text-sm">
        <a href={`/${lang}/#works`} className="text-stone-400 transition-colors hover:text-white">← {ui.all}</a>
        <a href={`/${lang}/`} className="text-white">{name}</a>
      </header>

      <section className="mt-14 md:mt-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#D98A3C]">0{index} / 0{total}</p>
        <p className="mt-4 text-[11px] uppercase tracking-[0.22em] text-stone-500">{c.eyebrow}</p>
        <h1 className="mt-5 max-w-4xl text-[2.15rem] font-normal leading-[1.05] tracking-[-0.03em] text-white md:text-6xl md:leading-[0.98]">{p.title}</h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-stone-300 md:text-lg">{p.sub}</p>
        <Buttons lang={lang} play={c.play} discuss={c.discuss} />
        <img src="/img/cases/rova-hero.jpg" alt={p.heroAlt} width={1600} height={900} className="mt-10 block h-auto w-full rounded-[18px] ring-1 ring-white/10" />
        <ul className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-3">
          {p.pills.map((pill) => (
            <li key={pill} className="rounded-full border border-white/15 px-4 py-2 text-center text-[12px] uppercase tracking-[0.14em] text-stone-300">{pill}</li>
          ))}
        </ul>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone-500">{c.concept}</p>
      </section>

      <section className="mt-28 md:mt-40">
        <img src="/img/cases/rova-pos.jpg" alt={p.posAlt} width={1600} height={900} className="block h-auto w-full rounded-[18px] ring-1 ring-white/10" />
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone-400">{p.posCap}</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-[18px] bg-[#1a1614] px-6 py-7 ring-1 ring-white/10">
            <h2 className="text-lg font-normal text-white">{p.failH}</h2>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-stone-400">
              {p.fail.map((line) => <li key={line}>{line}</li>)}
            </ul>
          </div>
          <div className="rounded-[18px] bg-[#1d1814] px-6 py-7 ring-1 ring-[#D98A3C]/30">
            <h2 className="text-lg font-normal text-white">{p.worksH}</h2>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-stone-300">
              {p.works.map((line) => <li key={line}>{line}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="mt-28 md:mt-40">
        <h2 className="max-w-xl text-2xl font-normal tracking-tight text-white md:text-3xl">{p.stepsH}</h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {p.steps.map((step, i) => (
            <li key={step.t} className="rounded-[18px] bg-[#171512] px-5 py-6 ring-1 ring-white/10">
              <p className="font-mono text-[11px] tracking-[0.18em] text-[#D98A3C]">0{i + 1}</p>
              <h3 className="mt-4 font-normal tracking-tight text-white">{step.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-400">{step.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-28 rounded-[18px] bg-[#14110f] p-6 ring-1 ring-white/10 md:mt-40 md:p-8" aria-label={p.dashKicker}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-normal text-white md:text-2xl">{p.dashTitle}</h2>
          <span className="rounded-full border border-[#D98A3C]/50 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-[#E2B06A]">{p.dashKicker}</span>
        </div>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone-500">{p.dashNote}</p>
        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-stone-500">{p.funnelH}</p>
            <ul className="mt-4 space-y-4">
              {DEMO_FUNNEL.map((row) => (
                <li key={row.id}>
                  <div className="flex justify-between text-sm text-stone-300"><span>{p.labels[row.id]}</span><span className="tabular-nums text-stone-500">{row.n}</span></div>
                  <div className="mt-2 h-1.5 rounded-full bg-white/10"><div className="h-full rounded-full bg-[#D98A3C]" style={{ width: `${row.w}%` }} /></div>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-stone-500">{p.channelsH}</p>
            <ul className="mt-4 space-y-4">
              {DEMO_CHANNELS.map((row) => (
                <li key={row.id}>
                  <div className="flex justify-between text-sm text-stone-300"><span>{p.labels[row.id]}</span><span className="tabular-nums text-stone-500">{row.n}</span></div>
                  <div className="mt-2 h-1.5 rounded-full bg-white/10"><div className="h-full rounded-full bg-[#E2B06A]" style={{ width: `${row.w}%` }} /></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-10 text-[11px] uppercase tracking-[0.18em] text-stone-500">{p.kpiH}</p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {DEMO_KPIS.map((row) => (
            <li key={row.id} className="rounded-2xl bg-black/25 px-4 py-4 ring-1 ring-white/10">
              <p className="text-xl tabular-nums text-white">{row.n}</p>
              <p className="mt-1 text-xs leading-snug text-stone-400">{p.labels[row.id]}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="rova-chat" className="mt-28 grid gap-10 md:mt-40 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 className="text-2xl font-normal tracking-tight text-white md:text-3xl">{c.chatH}</h2>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-stone-500">{c.chatLead}</p>
          <h3 className="mt-8 text-[11px] uppercase tracking-[0.18em] text-[#D98A3C]">{p.ownH}</h3>
          <ul className="mt-4 space-y-3">
            {p.own.map((line) => <li key={line} className="text-sm leading-relaxed text-stone-300">{line}</li>)}
          </ul>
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

      <section className="mt-28 md:mt-40">
        <h2 className="text-2xl font-normal tracking-tight text-white md:text-3xl">{p.deliverH}</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {p.deliver.map((item, i) => (
            <li key={item.t} className="rounded-[16px] bg-[#1d1b18] px-6 py-7 ring-1 ring-white/[0.06]">
              <span className="font-mono text-[11px] tracking-[0.18em] text-[#D98A3C]">0{i + 1}</span>
              <h3 className="mt-4 font-normal tracking-tight text-white">{item.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-400">{item.d}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-28 rounded-[22px] bg-[#1a1612] px-6 py-10 ring-1 ring-white/10 md:mt-40 md:px-10 md:py-14">
        <h2 className="max-w-xl text-3xl font-normal tracking-[-0.03em] text-white md:text-5xl">{p.closeH}</h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone-400">{p.close}</p>
        <Buttons lang={lang} play={c.play} discuss={c.discuss} />
        <a href={CONTACTS.telegram} target="_blank" rel="noopener" className="link-line mt-4 inline-block pb-1 text-sm text-stone-400 hover:text-white">{c.telegram}</a>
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
