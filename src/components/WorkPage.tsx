import { DICT, type Lang } from '../i18n';
import { WORKS, WORK_UI, caseText, type CaseText, type Work, type WorkKey } from '../work';
import { MintCase } from './MintCase';
import { RovaCase } from './rova/RovaCase';

const Label = ({ children }: { children: React.ReactNode }) => <p className="text-[11px] uppercase tracking-[0.25em] text-stone-500">{children}</p>;

export function Browser({ host, children, className = '' }: { host?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-[10px] overflow-hidden ring-1 ring-white/10 shadow-[0_30px_80px_-20px_rgba(0,0,0,.85)] bg-[#0f0e0d] ${className}`}>
      <div className="flex items-center gap-1.5 px-4 h-8 bg-[#262320] border-b border-white/[0.05]">
        <i className="w-2 h-2 rounded-full bg-white/15" /><i className="w-2 h-2 rounded-full bg-white/15" /><i className="w-2 h-2 rounded-full bg-white/15" />
        <span className="mx-auto text-[10px] text-stone-500 font-mono">{host}</span>
      </div>
      {children}
    </div>
  );
}
const Phone = ({ src }: { src: string }) => (
  <div className="rounded-[26px] p-[5px] bg-[#0c0b0a] ring-1 ring-white/10 shadow-[0_30px_60px_-10px_rgba(0,0,0,.9)]">
    <img src={src} alt="" width={390} height={844} loading="lazy" className="block w-full rounded-[21px] aspect-[390/844] object-cover object-top" />
  </div>
);

function StoryCase({ lang, index, total, text, work, nextHref, nextTitle, nextThumb }: {
  lang: Lang; index: number; total: number; text: CaseText; work: Work;
  nextHref: string; nextTitle: string; nextThumb: string;
}) {
  const p = text.premium!;
  const ui = WORK_UI[lang];
  const name = lang === 'pl' || lang === 'en' ? 'Roman Pavel' : 'Роман Павел';
  const n = (k: number) => String(k).padStart(2, '0');
  return (
    <main className="px-6 md:px-16 pt-8 md:pt-12">
      <header className="flex items-center justify-between text-sm">
        <a href={`/${lang}/#works`} className="text-stone-400 hover:text-white transition-colors">← {ui.all}</a>
        <a href={`/${lang}/`} className="text-white">{name}</a>
      </header>

      <section className="mt-16 md:mt-24 max-w-3xl fade-up">
        <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-stone-500">{text.title} · {n(index)} / {n(total)}</p>
        <h1 className="mt-6 text-[2.15rem] leading-[1.08] md:text-6xl md:leading-[0.98] font-normal tracking-[-0.03em] text-white">{p.hook}</h1>
        <p className="mt-8 text-lg md:text-xl text-stone-300 max-w-xl leading-snug">{p.lead}</p>
        <p className="mt-4 text-sm text-stone-500 max-w-lg leading-relaxed">{p.role}</p>
        <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
          {work.url && <a href={work.url} target="_blank" rel="noopener" className="inline-flex rounded-full bg-[#ece6dc] text-[#14120f] px-5 py-2.5 text-sm hover:bg-white transition-colors">{p.ctaT} ↗</a>}
          <a href={`/${lang}/#contact`} className="text-sm text-stone-200 link-line pb-1 w-fit">{p.ctaC}</a>
        </div>
      </section>

      <section className="mt-24 md:mt-36 grid md:grid-cols-2 gap-10 md:gap-16 max-w-5xl">
        <div>
          <Label>{p.problemL}</Label>
          <p className="mt-3 text-sm leading-relaxed text-stone-300">{p.problem}</p>
        </div>
        <div>
          <Label>{p.solutionL}</Label>
          <p className="mt-3 text-sm leading-relaxed text-stone-300">{p.solution}</p>
        </div>
      </section>

      <section className="mt-24 md:mt-36">
        <Label>{p.featuresL}</Label>
        <div className="mt-8 grid md:grid-cols-3 gap-px bg-white/[0.08] rounded-[18px] overflow-hidden ring-1 ring-white/[0.08]">
          {p.features.map((f, k) => (
            <div key={f.t} className="bg-[#12110f] px-7 py-9 md:px-8 md:py-11">
              <p className="font-mono text-[11px] tracking-[0.22em] text-stone-500">{n(k + 1)}</p>
              <h2 className="mt-6 text-xl text-white font-normal tracking-tight">{f.t}</h2>
              <p className="mt-3 text-sm leading-relaxed text-stone-400">{f.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-xl text-sm leading-relaxed text-stone-500">{p.stack}</p>
      </section>

      {work.full && <section className="mt-20 md:mt-28 rounded-[18px] bg-gradient-to-b from-[#211e1a] to-[#171512] ring-1 ring-white/[0.05] p-4 md:p-16">
        <Browser host={work.host} className="mx-auto max-w-[1180px]">
          <div className="h-[56vw] max-h-[760px] overflow-y-auto custom-scrollbar">
            <img src={work.full} alt={text.title} width={1440} loading="lazy" className="block w-full" />
          </div>
        </Browser>
        <p className="mt-4 text-center text-[11px] text-stone-600">{ui.scroll}</p>
      </section>}

      {work.mobs.length > 0 && <section className="mt-24 md:mt-36">
        <Label>{ui.mobile}</Label>
        <div className="mt-8 grid grid-cols-3 gap-3 md:gap-10 max-w-4xl">
          {work.mobs.map((m) => <Phone key={m} src={m} />)}
        </div>
      </section>}

      {work.shots.length > 0 && <section className="mt-24 md:mt-36">
        <Label>{ui.sections}</Label>
        <div className="mt-8 grid md:grid-cols-2 gap-6 md:gap-10">
          {work.shots.map((s, k) => (
            <Browser key={s} host={work.host} className={k === 0 ? 'md:col-span-2' : ''}>
              <img src={s} alt="" width={1440} height={900} loading="lazy" className="block w-full" />
            </Browser>
          ))}
        </div>
      </section>}

      <section className="mt-24 md:mt-36 grid md:grid-cols-12 gap-10">
        <h2 className="md:col-span-4 text-2xl md:text-3xl font-normal tracking-tight text-white">{p.designL}</h2>
        <div className="md:col-span-8">
          <ol className="divide-y divide-white/[0.07]">
            {p.decisions.map((item, k) => (
              <li key={item.t} className="py-5 flex gap-6">
                <span className="font-mono text-[11px] tracking-[0.18em] text-stone-500 pt-1">{n(k + 1)}</span>
                <div>
                  <h3 className="text-base font-normal tracking-tight text-white">{item.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-300">{item.d}</p>
                </div>
              </li>
            ))}
          </ol>
          {p.note && <p className="mt-6 text-sm leading-relaxed text-stone-500">{p.note}</p>}
        </div>
      </section>

      <section className="mt-24 md:mt-36 max-w-3xl">
        <Label>{p.resultL}</Label>
        <ul className="mt-8 space-y-5">
          {text.result.map((line) => <li key={line} className="text-2xl md:text-4xl font-normal tracking-tight text-white leading-tight">{line}</li>)}
        </ul>
      </section>

      <section className="mt-24 md:mt-32 flex flex-col md:flex-row md:items-end justify-between gap-8 border-t border-white/10 pt-12">
        <h2 className="text-3xl md:text-5xl font-normal tracking-[-0.03em] text-white max-w-lg">{p.close}</h2>
        <div className="flex flex-col items-start gap-4">
          {work.url && <a href={work.url} target="_blank" rel="noopener" className="inline-flex rounded-full bg-[#ece6dc] text-[#14120f] px-5 py-2.5 text-sm hover:bg-white transition-colors">{p.ctaT} ↗</a>}
          <a href={`/${lang}/#contact`} className="text-sm text-stone-300 link-line pb-1">{p.ctaC}</a>
        </div>
      </section>

      <a href={nextHref} className="group mt-28 md:mt-40 mb-10 flex items-center justify-between gap-6 border-t border-white/[0.07] pt-8">
        <div>
          <p className="text-[11px] uppercase tracking-[0.25em] text-stone-500">{ui.next}</p>
          <p className="mt-3 text-lg text-white">{nextTitle} <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">→</span></p>
        </div>
        <img src={nextThumb} alt="" width={1440} height={900} loading="lazy" className="w-40 md:w-64 rounded-md ring-1 ring-white/10 opacity-70 aspect-[16/10] object-cover object-top group-hover:opacity-100 transition-opacity duration-700" />
      </a>
    </main>
  );
}

export function WorkPage({ lang, work }: { lang: Lang; work: WorkKey }) {
  const t = DICT[lang]; const ui = WORK_UI[lang];
  const i = WORKS.findIndex((w) => w.key === work); const w = WORKS[i]; const d = caseText(lang, work);
  const next = WORKS[(i + 1) % WORKS.length]; const nd = caseText(lang, next.key);
  const [cat, place] = d.tag.split(' · ');
  if (work === 'rova') {
    return (
      <RovaCase
        lang={lang}
        index={i + 1}
        total={WORKS.length}
        nextHref={`/${lang}/work/${next.slug}/`}
        nextTitle={nd.title}
        nextThumb={next.thumb}
      />
    );
  }
  if (d.premium && work !== 'mintblister') {
    return (
      <StoryCase
        lang={lang}
        index={i + 1}
        total={WORKS.length}
        text={d}
        work={w}
        nextHref={`/${lang}/work/${next.slug}/`}
        nextTitle={nd.title}
        nextThumb={next.thumb}
      />
    );
  }
  if (d.premium) {
    return (
      <MintCase
        lang={lang}
        index={i + 1}
        total={WORKS.length}
        text={d}
        work={w}
        nextHref={`/${lang}/work/${next.slug}/`}
        nextTitle={nd.title}
        nextThumb={next.thumb}
      />
    );
  }
  return (
    <main className="px-6 md:px-16 pt-8 md:pt-12">
      <header className="flex items-center justify-between text-sm">
        <a href={`/${lang}/#works`} className="text-stone-400 hover:text-white transition-colors">← {ui.all}</a>
        <a href={`/${lang}/`} className="text-white">{lang === 'pl' || lang === 'en' ? 'Roman Pavel' : 'Роман Павел'}</a>
      </header>

      <section className="mt-24 md:mt-36 grid md:grid-cols-12 gap-10 fade-up">
        <div className="md:col-span-5">
          <p className="font-mono text-xs text-stone-600">0{i + 1} / 0{WORKS.length}</p>
          <h1 className="mt-4 text-2xl md:text-3xl font-normal tracking-tight text-stone-100">{d.title}</h1>
          <div className="mt-5 flex flex-wrap gap-2">
            {[cat, place].filter(Boolean).map((x) => <span key={x} className="rounded-full border border-white/10 px-3 py-1 text-[11px] text-stone-400">{x}</span>)}
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            {w.url && <a href={w.url} target="_blank" rel="noopener" className="text-stone-200 link-line pb-1">{t.visit} ↗</a>}
            {w.proto && <a href={w.proto} target="_blank" rel="noopener" className="text-stone-200 link-line pb-1">{ui.proto} ↗</a>}
            {w.behance && <a href={w.behance} target="_blank" rel="noopener" className="text-stone-400 hover:text-white link-line pb-1">Behance ↗</a>}
          </div>
        </div>
        <div className="md:col-span-7 md:pt-8 text-sm leading-relaxed grid sm:grid-cols-2 gap-10">
          <div><Label>{t.taskL}</Label><p className="mt-3 text-stone-300">{d.task}</p></div>
          <div><Label>{t.resultL}</Label><ul className="mt-3 space-y-2 text-stone-300">{d.result.map((x) => <li key={x} className="flex gap-3"><span className="text-stone-600">—</span>{x}</li>)}</ul></div>
          <div className="sm:col-span-2"><Label>{t.didL}</Label><p className="mt-3 text-stone-400">{d.did.join(' · ')}</p></div>
        </div>
      </section>

      {w.full && <section className="mt-20 md:mt-28 rounded-[18px] bg-gradient-to-b from-[#211e1a] to-[#171512] ring-1 ring-white/[0.05] p-4 md:p-16">
        <Browser host={w.host} className="mx-auto max-w-[1180px]">
          <div className="h-[56vw] max-h-[760px] overflow-y-auto custom-scrollbar">
            <img src={w.full} alt={d.title} width={1440} loading="lazy" className="block w-full" />
          </div>
        </Browser>
        <p className="mt-4 text-center text-[11px] text-stone-600">{ui.scroll}</p>
      </section>}

      {w.mobs.length > 0 && <section className="mt-24 md:mt-36">
        <Label>{ui.mobile}</Label>
        <div className="mt-8 grid grid-cols-3 gap-3 md:gap-10 max-w-4xl">
          {w.mobs.map((m) => <Phone key={m} src={m} />)}
        </div>
      </section>}

      {w.shots.length > 0 && <section className="mt-24 md:mt-36">
        <Label>{ui.sections}</Label>
        <div className="mt-8 grid md:grid-cols-2 gap-6 md:gap-10">
          {w.shots.map((s, k) => (
            <Browser key={s} host={w.host} className={k === 0 ? 'md:col-span-2' : ''}>
              <img src={s} alt="" width={1440} height={900} loading="lazy" className="block w-full" />
            </Browser>
          ))}
        </div>
      </section>}

      {w.gallery && <section className="mt-24 md:mt-36">
        <Label>{w.gallery.label[lang]}</Label>
        <div className="mt-8 grid md:grid-cols-2 gap-4 md:gap-6">
          {w.gallery.imgs.map((g, k) => (
            <img key={g} src={g} alt={`${d.title} — ${k + 1}`} loading="lazy" className={`block w-full rounded-[12px] ring-1 ring-white/[0.06] bg-[#1d1b18] ${k === 0 ? 'md:col-span-2' : ''}`} />
          ))}
        </div>
      </section>}

      <a href={`/${lang}/work/${next.slug}/`} className="group mt-28 md:mt-40 mb-10 flex items-center justify-between gap-6 border-t border-white/[0.07] pt-8">
        <div>
          <p className="text-[11px] uppercase tracking-[0.25em] text-stone-500">{ui.next}</p>
          <p className="mt-3 text-lg text-white">{nd.title} <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">→</span></p>
        </div>
        <img src={next.thumb} alt="" width={1440} height={900} loading="lazy" className="w-40 md:w-64 rounded-md ring-1 ring-white/10 opacity-70 aspect-[16/10] object-cover object-top group-hover:opacity-100 transition-opacity duration-700" />
      </a>
    </main>
  );
}
