import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { parseRoute } from './route';
import './index.css';

const { lang, work, demo } = parseRoute(location.pathname);
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
// tab-hidden title tease
const AWAY: Record<string, string> = { ua: 'Повертайтеся ✦', ru: 'Возвращайтесь ✦', pl: 'Wróć do nas ✦', en: 'Come back ✦' };
let realTitle = document.title;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { realTitle = document.title; document.title = AWAY[lang] ?? AWAY.en; } else document.title = realTitle;
});
const el = document.getElementById('root')!;
const app = <StrictMode><App lang={lang} work={work} demo={demo} /></StrictMode>;
if (el.dataset.ssr === '1') hydrateRoot(el, app); else createRoot(el).render(app);
import { startFavGlitch } from './favGlitch'
startFavGlitch()
// Vercel Web Analytics + Speed Insights (client-only; Analytics in its own root to avoid hydration mismatch)
import { Analytics } from '@vercel/analytics/react';
{ const a = document.createElement('div'); document.body.appendChild(a); createRoot(a).render(<Analytics />); }
import('@vercel/speed-insights').then((m) => m.injectSpeedInsights());
