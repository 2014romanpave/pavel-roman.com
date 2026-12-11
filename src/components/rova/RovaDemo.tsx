import { useEffect } from 'react';
import { LANGS, LANG_LABEL, type Lang } from '../../i18n';
import { ROVA_GAME } from '../../rova/copy';
import { RovaApp } from './RovaApp';

const NAME: Record<Lang, string> = { ua: 'Роман Павел', ru: 'Роман Павел', pl: 'Roman Pavel', en: 'Roman Pavel' };

export function RovaDemo({ lang }: { lang: Lang }) {
  const copy = ROVA_GAME[lang];
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);
  return (
    <div className="flex h-[100dvh] flex-col bg-[#100e0c] text-[#F5EFE6] md:items-center md:justify-center md:py-6">
      <h1 className="sr-only">{copy.title}</h1>
      <header className="flex h-11 shrink-0 items-center justify-between gap-3 px-4 md:mb-3 md:h-auto md:w-[min(400px,calc((100dvh-6rem)*390/844))] md:px-1">
        <a href={`/${lang}/work/rova-daily-cup/`} className="text-[11px] uppercase tracking-[0.16em] text-[#B7A89A] hover:text-white">{copy.caseBack}</a>
        <a href={`/${lang}/`} className="text-sm text-[#F5EFE6]">{NAME[lang]}</a>
        <nav className="flex gap-2 text-[11px] tracking-[0.14em]" aria-label="language">
          {LANGS.map((l) => (
            <a key={l} href={`/${l}/demo/rova-daily-cup/`} hrefLang={l === 'ua' ? 'uk' : l} className={l === lang ? 'text-white' : 'text-[#8C7B6C] hover:text-[#F5EFE6]'} aria-current={l === lang ? 'true' : undefined}>{LANG_LABEL[l]}</a>
          ))}
        </nav>
      </header>
      <div className="min-h-0 w-full flex-1 md:w-[min(400px,calc((100dvh-6rem)*390/844))] md:flex-none md:aspect-[390/844] md:overflow-hidden md:rounded-[46px] md:shadow-[0_40px_120px_-30px_rgba(0,0,0,.85)] md:ring-1 md:ring-white/15">
        <RovaApp lang={lang} />
      </div>
    </div>
  );
}
