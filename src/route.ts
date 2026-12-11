import { LANGS, type Lang } from './i18n';
import { workBySlug, type WorkKey } from './work';

export function parseRoute(pathname: string): { lang: Lang; work?: WorkKey; demo: boolean } {
  const parts = pathname.split('/').filter(Boolean);
  if (parts[0] === 'demo' && parts[1] === 'rova-daily-cup') return { lang: 'en', demo: true };
  const lang: Lang = (LANGS as readonly string[]).includes(parts[0] ?? '') ? (parts[0] as Lang) : 'ua';
  const demo = parts[1] === 'demo' && parts[2] === 'rova-daily-cup';
  const work = parts[1] === 'work' ? workBySlug(parts[2] ?? '')?.key : undefined;
  return { lang, work, demo };
}
