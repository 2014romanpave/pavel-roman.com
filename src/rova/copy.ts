import type { Lang } from '../i18n';

export type TierName = 'bronze' | 'silver' | 'gold';

export type RovaGameCopy = {
  miniApp: string;
  title: string;
  tagline: string;
  brand: string;
  free: string;
  play: string;
  how: string;
  quick: string;
  time: string;
  score: string;
  pts: string;
  bronze: string;
  silver: string;
  gold: string;
  pause: string;
  mute: string;
  unmute: string;
  resume: string;
  paused: string;
  back: string;
  close: string;
  rewardKicker: string;
  rewardName: Record<TierName, string>;
  rewardLine: Record<TierName, string>;
  couponLine: string;
  qr: string;
  valid: string;
  demoCoupon: string;
  codeLabel: string;
  save: string;
  saved: string;
  again: string;
  discuss: string;
  telegram: string;
  aria: string;
  caseBack: string;
};

export type FlowStep = { t: string; d: string; code?: string };
export type Bubble = { from: 'bot' | 'guest'; text: string; cta?: string };
export type ChatNote = { k: string; time: string; text: string; cta?: string };
export type Pair = { t: string; d: string };

export type RovaCaseCopy = {
  eyebrow: string;
  title: string;
  subtitle: string;
  play: string;
  discuss: string;
  telegram: string;
  concept: string;
  heroAlt: string;
  challengeH: string;
  challenge: string;
  goalL: string;
  goal: string;
  whoH: string;
  clientL: string;
  client: string;
  playerL: string;
  player: string;
  ideaH: string;
  idea: string;
  attempts: string;
  howH: string;
  how: FlowStep[];
  screensH: string;
  screensSub: string;
  shots: [string, string, string];
  botH: string;
  botLead: string;
  bot: Bubble[];
  chatH: string;
  chatLead: string;
  chatName: string;
  chatStatus: string;
  chat: ChatNote[];
  guardH: string;
  guard: string;
  guardItems: string[];
  valueH: string;
  value: Pair[];
  kpiH: string;
  kpiNote: string;
  kpis: Pair[];
  dashTitle: string;
  dashBadge: string;
  dashNote: string;
  dashSources: string;
  dashFunnel: string;
  sources: Record<'cup' | 'counter' | 'stories' | 'friend', string>;
  funnel: Record<'open' | 'start' | 'finish' | 'optin' | 'redeem', string>;
  whyH: string;
  whyLead: string;
  prosH: string;
  pros: string[];
  limitsH: string;
  limits: string[];
  kitH: string;
  kitLead: string;
  kit: Pair[];
  scopeH: string;
  scopeLead: string;
  scope: string[];
  timeH: string;
  times: Pair[];
  closeH: string;
  close: string;
  creditBefore: string;
  creditName: string;
};

const enGame: RovaGameCopy = {
  miniApp: 'Telegram Mini App',
  title: 'ROVA Daily Cup',
  tagline: 'Fuel your day. One cup at a time.',
  brand: 'ROVA Coffee',
  free: '1 Free Play Today',
  play: 'Play 30s',
  how: 'Drag the cup, or use arrow keys. Catch beans, milk and ice. Dodge the burnt bean.',
  quick: 'Quick play. Big rewards.',
  time: 'Time',
  score: 'Score',
  pts: 'pts',
  bronze: 'Bronze',
  silver: 'Silver',
  gold: 'Gold',
  pause: 'Pause',
  mute: 'Mute sound',
  unmute: 'Unmute sound',
  resume: 'Resume',
  paused: 'Paused',
  back: 'Back',
  close: 'Close',
  rewardKicker: 'Reward unlocked',
  rewardName: { bronze: 'Bronze reward', silver: 'Silver reward', gold: 'Gold reward' },
  rewardLine: {
    bronze: 'A start. The next cup can go further.',
    silver: 'Strong round. Silver is on the counter.',
    gold: 'Excellent play. Here is your reward.',
  },
  couponLine: 'Off\nnext latte',
  qr: 'Demo QR for barista scan',
  valid: 'Valid 48h',
  demoCoupon: 'Interactive demo · not a real coupon',
  codeLabel: 'Demo code',
  save: 'Save Coupon to Chat',
  saved: 'Saved to chat — demo only',
  again: 'Play again',
  discuss: 'Discuss a project',
  telegram: 'Message on Telegram',
  aria: 'ROVA Daily Cup. Drag the cup, or press the arrow keys, A or D. Catch ingredients and avoid the burnt bean.',
  caseBack: 'Case',
};

const ruGame: RovaGameCopy = {
  miniApp: 'Telegram Mini App',
  title: 'ROVA Daily Cup',
  tagline: 'Одна чашка. Один день.',
  brand: 'ROVA Coffee',
  free: '1 бесплатная попытка сегодня',
  play: 'Играть 30 с',
  how: 'Ведите стакан пальцем или стрелками. Ловите зёрна, молоко и лёд. Пережаренное зерно — мимо.',
  quick: 'Короткая игра. Приз сразу.',
  time: 'Время',
  score: 'Счёт',
  pts: 'очк.',
  bronze: 'Bronze',
  silver: 'Silver',
  gold: 'Gold',
  pause: 'Пауза',
  mute: 'Выключить звук',
  unmute: 'Включить звук',
  resume: 'Дальше',
  paused: 'Пауза',
  back: 'Назад',
  close: 'Закрыть',
  rewardKicker: 'Награда открыта',
  rewardName: { bronze: 'Награда Bronze', silver: 'Награда Silver', gold: 'Награда Gold' },
  rewardLine: {
    bronze: 'Хорошее начало. Следующий стакан может быть выше.',
    silver: 'Уверенный раунд. Silver уже на стойке.',
    gold: 'Отличная игра. Вот ваш купон.',
  },
  couponLine: 'На следующий\nлатте',
  qr: 'Демо-QR для бариста',
  valid: 'Действует 48 ч',
  demoCoupon: 'Интерактивное демо · не настоящий купон',
  codeLabel: 'Демо-код',
  save: 'Сохранить купон в чат',
  saved: 'Сохранено в чат — только демо',
  again: 'Играть снова',
  discuss: 'Обсудить проект',
  telegram: 'Написать в Telegram',
  aria: 'ROVA Daily Cup. Ведите стакан пальцем или стрелками, клавишами A и D. Ловите ингредиенты и избегайте пережаренного зерна.',
  caseBack: 'Кейс',
};

const uaGame: RovaGameCopy = {
  miniApp: 'Telegram Mini App',
  title: 'ROVA Daily Cup',
  tagline: 'Одна чашка. Один день.',
  brand: 'ROVA Coffee',
  free: '1 безкоштовна спроба сьогодні',
  play: 'Грати 30 с',
  how: 'Ведіть стакан пальцем або стрілками. Ловіть зерна, молоко й лід. Підгоріле зерно — повз.',
  quick: 'Коротка гра. Приз одразу.',
  time: 'Час',
  score: 'Рахунок',
  pts: 'б.',
  bronze: 'Bronze',
  silver: 'Silver',
  gold: 'Gold',
  pause: 'Пауза',
  mute: 'Вимкнути звук',
  unmute: 'Увімкнути звук',
  resume: 'Далі',
  paused: 'Пауза',
  back: 'Назад',
  close: 'Закрити',
  rewardKicker: 'Нагороду відкрито',
  rewardName: { bronze: 'Нагорода Bronze', silver: 'Нагорода Silver', gold: 'Нагорода Gold' },
  rewardLine: {
    bronze: 'Гарний старт. Наступний стакан може бути вищим.',
    silver: 'Впевнений раунд. Silver уже на стійці.',
    gold: 'Чудова гра. Ось ваш купон.',
  },
  couponLine: 'На наступний\nлате',
  qr: 'Демо-QR для бариста',
  valid: 'Діє 48 год',
  demoCoupon: 'Інтерактивне демо · не справжній купон',
  codeLabel: 'Демо-код',
  save: 'Зберегти купон у чат',
  saved: 'Збережено в чат — лише демо',
  again: 'Грати ще',
  discuss: 'Обговорити проєкт',
  telegram: 'Написати в Telegram',
  aria: 'ROVA Daily Cup. Ведіть стакан пальцем або стрілками, клавішами A і D. Ловіть інгредієнти й уникайте підгорілого зерна.',
  caseBack: 'Кейс',
};

const plGame: RovaGameCopy = {
  miniApp: 'Telegram Mini App',
  title: 'ROVA Daily Cup',
  tagline: 'Jedna filiżanka. Jeden dzień.',
  brand: 'ROVA Coffee',
  free: '1 darmowa próba dziś',
  play: 'Graj 30 s',
  how: 'Prowadź kubek palcem albo strzałkami. Łap ziarna, mleko i lód. Przypalone ziarno omijaj.',
  quick: 'Krótka gra. Nagroda od razu.',
  time: 'Czas',
  score: 'Wynik',
  pts: 'pkt',
  bronze: 'Bronze',
  silver: 'Silver',
  gold: 'Gold',
  pause: 'Pauza',
  mute: 'Wycisz',
  unmute: 'Włącz dźwięk',
  resume: 'Wznów',
  paused: 'Pauza',
  back: 'Wróć',
  close: 'Zamknij',
  rewardKicker: 'Nagroda odblokowana',
  rewardName: { bronze: 'Nagroda Bronze', silver: 'Nagroda Silver', gold: 'Nagroda Gold' },
  rewardLine: {
    bronze: 'Dobry początek. Następny kubek może pójść wyżej.',
    silver: 'Mocna runda. Silver czeka na ladzie.',
    gold: 'Świetna gra. Oto kupon.',
  },
  couponLine: 'Na następne\nlatte',
  qr: 'Demo QR dla baristy',
  valid: 'Ważny 48 h',
  demoCoupon: 'Interaktywne demo · to nie jest prawdziwy kupon',
  codeLabel: 'Kod demo',
  save: 'Zapisz kupon na czacie',
  saved: 'Zapisano na czacie — tylko demo',
  again: 'Zagraj jeszcze raz',
  discuss: 'Omów projekt',
  telegram: 'Napisz na Telegramie',
  aria: 'ROVA Daily Cup. Prowadź kubek palcem albo strzałkami, klawiszami A i D. Łap składniki i omijaj przypalone ziarno.',
  caseBack: 'Case',
};

export const ROVA_GAME: Record<Lang, RovaGameCopy> = { en: enGame, ru: ruGame, ua: uaGame, pl: plGame };

const enCase: RovaCaseCopy = {
  eyebrow: 'Concept case · Telegram Mini App promo game',
  title: 'ROVA Daily Cup: a promo game inside Telegram that brings coffee guests back',
  subtitle: 'A playable brand mini-game for a fictional specialty coffee chain. Scan a QR on the cup, play for 30 seconds, win a coupon, and leave with a reason to come back tomorrow.',
  play: 'Play the demo',
  discuss: 'Discuss a project',
  telegram: 'Message on Telegram',
  concept: 'Fictional brand. Nothing here is a campaign result. The dashboard figures are demo data.',
  heroAlt: 'Three phones showing the ROVA Daily Cup mini app: the start screen, gameplay with falling ingredients, and a gold reward coupon.',
  challengeH: 'The challenge',
  challenge: 'The same guests buy coffee every week, and after they leave the brand has no direct way to reach them. A paper card ends up in a wallet and stays there. A separate app is one download too many. A blunt discount makes the coffee look cheaper than it is.',
  goalL: 'The goal',
  goal: 'Turn one purchase into a conversation in Telegram, and give the guest a reason to come back in the next few days.',
  whoH: 'Who it is for',
  clientL: 'The client',
  client: 'Marketing and brand managers of coffee chains, cafés and FMCG brands. They own traffic, repeat visits and the loyalty base. Sometimes it is a trade-marketing manager, when the campaign also lives at partner counters.',
  playerL: 'The players',
  player: 'City guests aged 18–40. They buy coffee on the way to work or study, open Telegram every day, and will spend half a minute on a short game if a small reward is waiting.',
  ideaH: 'The idea',
  idea: 'ROVA Daily Cup turns the takeaway cup into a 30-second game. The guest catches beans, milk and ice, and dodges a burnt bean. The round ends on Bronze, Silver or Gold, and each tier unlocks a coupon for the next visit. Once a week, everyone who reached Gold enters a draw for a larger prize, merch or a coffee pass. The draw is among people who qualified. It is not a prize for the fastest finger.',
  attempts: 'One free play a day. Another play comes from a code on the receipt, from a friend who actually plays, or from a channel follow if the client wants that lever.',
  howH: 'How it works',
  how: [
    { t: 'Scan', d: 'A QR on the cup, the receipt, a table tent or the counter opens the game straight away. Each entrance carries its own source tag.', code: 't.me/RovaCupBot/game?startapp=cup_downtown' },
    { t: 'Play', d: 'One free attempt a day. Thirty seconds, one hand, in the queue or on the commute.' },
    { t: 'Win', d: 'An instant coupon with a QR code. The same coupon is dropped into the bot chat, so it is easy to find later.' },
    { t: 'Redeem', d: 'The barista scans the code, or types it on a simple redemption page. The coupon works once.' },
    { t: 'Come back', d: 'The next day the bot can say the free attempt is waiting. The day before the coupon lapses, it can say so. Only people who opted in receive these notes, and /stop ends them.' },
    { t: 'Share', d: 'An invite link carries a referral code. It counts after the friend finishes a game, and then both people get an extra attempt.' },
  ],
  screensH: 'Inside the game',
  screensSub: 'Welcome, a 30-second round, and a coupon. These are the same screens as the playable demo. A production Mini App would add a short three-step intro and a clear opt-in switch. The demo keeps the how-to on the start screen so a guest can play at once.',
  shots: ['Start', '30-second round', 'Gold coupon'],
  botH: 'The bot behind the game',
  botLead: 'The Mini App is the game. The bot is the relationship: a short hello, the coupon in the chat, a reminder, and a clear way to stop.',
  bot: [
    { from: 'bot', text: 'Build your cup in 30 seconds and get a reward.', cta: 'Play' },
    { from: 'bot', text: 'Your coupon is ready. Show this code to the barista. Valid for 48 hours.' },
    { from: 'bot', text: 'Your free attempt is already waiting.' },
    { from: 'bot', text: 'Your coupon expires tomorrow.' },
    { from: 'bot', text: 'From 14:00 to 17:00, double stamps. The client sets hours like these.' },
    { from: 'bot', text: 'This week’s draw is in. Every Gold round that qualified was included.' },
    { from: 'guest', text: '/stop' },
    { from: 'bot', text: 'Messages stop. The game stays available whenever you want it.' },
  ],
  chatH: 'In the chat',
  chatLead: 'The bot keeps the thread after the game: a hello from the cup, the coupon in the chat, and a reminder before it expires.',
  chatName: 'ROVA Coffee',
  chatStatus: 'bot',
  chat: [
    { k: 'After the QR on the cup', time: '14:02', text: 'You scanned a ROVA cup. Build it in 30 seconds and take a coupon for your next visit.', cta: '▶ Play ROVA Daily Cup' },
    { k: 'Right after the round', time: '14:03', text: 'Gold tier. 25% off your next latte, valid 48 hours.\nDemo code ROVA-GLD-7041\nShow the QR in the shop.' },
    { k: '6 hours before it expires', time: '20:02', text: 'Your 25% latte coupon expires tonight. Show the QR at any ROVA bar.' },
  ],
  guardH: 'Counted on the server',
  guard: 'Attempts, scores and coupons live on the server. The phone sends a result. The server decides whether that result can become a coupon.',
  guardItems: [
    'Telegram initData is checked on the server, so a request cannot pretend to be someone else.',
    'One free attempt per account per day. An extra attempt needs a unique receipt code, and each code works once.',
    'Session length, a score ceiling and how often the account plays are checked before a coupon is issued.',
    'A cap on coupons per account per day and per week. The client chooses how long a coupon stays valid.',
    'Redemption is single-use. When the barista confirms the code, it is marked used.',
    'A referral counts only after the invited person finishes a game.',
  ],
  valueH: 'What the business gets',
  value: [
    { t: 'A base it can write to', d: 'Guests who opted in live in Telegram. The brand can reach them without waiting on a social feed.' },
    { t: 'A reason to return', d: 'A daily attempt, a coupon with an expiry, and a quiet-hour offer give the next visit a job.' },
    { t: 'A fuller ticket', d: 'A size upgrade, a syrup, or a dessert with the coffee is a reward that also sells.' },
    { t: 'Sharing, built in', d: 'A referral link and a result worth forwarding. The cup and the QR are already in the guest’s hand.' },
    { t: 'A funnel by entrance', d: 'Cup, counter, stories, ads, a friend. Each source has its own tag.' },
    { t: 'A picture for CRM', d: 'Which rewards get used, when people play, and who comes back.' },
  ],
  kpiH: 'KPIs to track',
  kpiNote: 'These are measures to put in place. They are not the results of a campaign.',
  kpis: [
    { t: 'Scans by source', d: 'Tags in start and startapp. Events: bot_start, miniapp_open.' },
    { t: 'Open to play', d: 'Share of opens that start a game. Events: miniapp_open, game_start.' },
    { t: 'Finished sessions', d: 'Share of games that reach the coupon. Event: game_finish.' },
    { t: 'Opt-in', d: 'Share of players who agree to messages. Event: optin_yes.' },
    { t: 'Coupons redeemed', d: 'Share of coupons a barista confirms. Event: coupon_redeemed.' },
    { t: 'Return on day 2 and day 7', d: 'Players who start another game. Same user id, a later game_start.' },
    { t: 'Attempts from a receipt', d: 'Extra plays tied to a purchase. Event: receipt_code_used.' },
    { t: 'Referrals', d: 'Invites sent, and the share of players who arrive with a ref code.' },
    { t: 'Bot blocks', d: 'People who stop the bot. Event: my_chat_member.' },
  ],
  dashTitle: 'Funnel preview',
  dashBadge: 'Demo data',
  dashNote: 'Illustrative numbers for the layout. Not a campaign, and not a result.',
  dashSources: 'Opens by source',
  dashFunnel: 'Through the game',
  sources: { cup: 'Cup sleeve', counter: 'Counter', stories: 'Stories', friend: 'Friend' },
  funnel: { open: 'QR opens', start: 'Games started', finish: 'Finished', optin: 'Opted in', redeem: 'Redeemed' },
  whyH: 'Why a Telegram Mini App',
  whyLead: 'The game is a web page that opens inside Telegram. Nobody installs a second app, and the bot can still write first.',
  prosH: 'What it gives the campaign',
  pros: [
    'No install. The QR opens the game in Telegram, with no store and no password.',
    'The bot can reach the guest: a new attempt, a coupon about to lapse, a quiet-hour offer.',
    'One tap. Telegram already knows who opened the Mini App.',
    'A link is easy to forward into a chat or a story.',
    'Deep links carry the source and a referral code, in a payload of up to 64 characters.',
    'If the campaign later sells coffee or merch, physical goods can be paid through external providers inside Telegram.',
  ],
  limitsH: 'Limits, said plainly',
  limits: [
    'Telegram is not equally popular in every country. The same link should open in the browser for guests who do not have it. This demo is that web version.',
    'Messages reach people who started the bot and did not block it. Spam gets the bot blocked.',
    'Promo rules, raffle rules and local law on prize draws need the client’s lawyer before a launch.',
    'A Mini App has to be tested on iOS and Android, on small screens and large ones.',
    'Without the server checks above, scores can be invented. The checks are part of the build, not an extra.',
  ],
  kitH: 'Launch kit',
  kitLead: 'The QR has to sit where the coffee is bought, and again where the story is told.',
  kit: [
    { t: 'Cup sleeve', d: 'The QR travels with the drink.' },
    { t: 'Cup sticker', d: 'A small mark on the lid or the cup, for shops that skip sleeves.' },
    { t: 'Table tent', d: 'On the table, for guests who sit down.' },
    { t: 'Counter poster', d: 'At the till, where the queue is already looking.' },
    { t: 'Banners', d: 'For the site and for paid placements.' },
    { t: 'Story frames', d: 'Templates the brand can post with the same QR.' },
  ],
  scopeH: 'What I deliver',
  scopeLead: 'Concept, interface, bot, game, redemption and the pieces around the QR. Scope and timing are agreed after a short brief.',
  scope: [
    'Strategy and mechanic: the goal, the path, prizes, attempts and the rules.',
    'UX and UI in Figma: bot and Mini App screens, including a win, a miss, an expired coupon and no attempts left, for light and dark Telegram themes.',
    'Bot script: /start, the menu, the coupon message, reminders, referrals and /stop.',
    'Mini App: the game front end, and server logic for attempts, prizes and coupons.',
    'A dashboard: players, sources, coupons issued and redeemed, and an export.',
    'A redemption page for the barista.',
    'Launch kit: sleeve, sticker, table tent, poster, banners and story templates.',
    'The first days after launch: test, release, and a watch on the funnel.',
  ],
  timeH: 'Timing, for the conversation',
  times: [
    { t: 'About 1–2 weeks', d: 'A simple format: a wheel or a quiz, coupons, and a basic bot.' },
    { t: 'About 3–5 weeks', d: 'A custom game with referrals, a dashboard and a launch kit.' },
  ],
  closeH: 'Need a promo game for your brand?',
  close: 'Tell me about the campaign. I will suggest a mechanic, a scope and a timeline.',
  creditBefore: 'Design & development by',
  creditName: 'Roman Pavel',
};

const ruCase: RovaCaseCopy = {
  eyebrow: 'Концепт-кейс · промо-игра в Telegram Mini App',
  title: 'ROVA Daily Cup: промо-игра в Telegram, которая возвращает гостей за кофе',
  subtitle: 'Играбельная мини-игра для вымышленной сети спешелти-кофеен. Гость сканирует QR на стаканчике, играет 30 секунд, забирает купон и уходит с поводом вернуться завтра.',
  play: 'Играть в демо',
  discuss: 'Обсудить проект',
  telegram: 'Написать в Telegram',
  concept: 'Вымышленный бренд. Здесь нет результатов кампании. Цифры на панели — демо-данные.',
  heroAlt: 'Три телефона с мини-приложением ROVA Daily Cup: стартовый экран, игра с падающими ингредиентами и золотой купон.',
  challengeH: 'Задача',
  challenge: 'Одни и те же гости берут кофе каждую неделю, а после визита бренду некуда им написать. Бумажная карта оседает в кошельке. Отдельное приложение почти никто не ставит. Прямая скидка делает кофе дешевле, чем он есть.',
  goalL: 'Цель',
  goal: 'Превратить одну покупку в разговор в Telegram и дать гостю повод вернуться в ближайшие дни.',
  whoH: 'Для кого',
  clientL: 'Кто заказывает',
  client: 'Маркетинг- и бренд-менеджеры сетей кофеен, кафе и FMCG-брендов. На них трафик, повторные визиты и база лояльности. Если акция живёт ещё и у партнёров, к ним присоединяется trade-marketing.',
  playerL: 'Кто играет',
  player: 'Городские гости 18–40 лет. Берут кофе по дороге на работу или учёбу, открывают Telegram каждый день и готовы потратить полминуты, если в конце ждёт небольшой приз.',
  ideaH: 'Идея',
  idea: 'ROVA Daily Cup превращает стаканчик с собой в игру на 30 секунд. Гость ловит зёрна, молоко и лёд и уворачивается от пережаренного зерна. Раунд заканчивается на Bronze, Silver или Gold, и каждый уровень открывает купон на следующий визит. Раз в неделю все, кто взял Gold, попадают в розыгрыш: мерч или абонемент на кофе. Приз получают те, кто выполнил условие, а не самый быстрый палец.',
  attempts: 'Одна бесплатная попытка в день. Ещё одна — за код с чека, за друга, который действительно сыграл, или за подписку на канал, если клиенту нужен этот рычаг.',
  howH: 'Как это устроено',
  how: [
    { t: 'Скан', d: 'QR на стаканчике, чеке, тейбл-тенте или у кассы сразу открывает игру. У каждого входа своя метка источника.', code: 't.me/RovaCupBot/game?startapp=cup_downtown' },
    { t: 'Игра', d: 'Одна бесплатная попытка в день. Тридцать секунд, одна рука, в очереди или по дороге.' },
    { t: 'Выигрыш', d: 'Купон с QR появляется сразу. Тот же купон падает в чат бота, чтобы его было легко найти позже.' },
    { t: 'Погашение', d: 'Бариста сканирует код или вводит его на простой странице. Купон срабатывает один раз.' },
    { t: 'Возврат', d: 'На следующий день бот может написать, что попытка уже ждёт. За день до конца срока — что купон скоро сгорит. Такие сообщения получают только те, кто согласился. Команда /stop их останавливает.' },
    { t: 'Друг', d: 'В ссылке-приглашении лежит реферальный код. Он засчитывается, когда друг доигрывает. Тогда попытку получают оба.' },
  ],
  screensH: 'Внутри игры',
  screensSub: 'Приветствие, раунд на 30 секунд и купон. Это те же экраны, что в играбельном демо. В боевом Mini App к ним добавляются короткое введение из трёх шагов и понятный переключатель согласия на сообщения. В демо правила лежат на стартовом экране, чтобы гость мог сыграть сразу.',
  shots: ['Старт', 'Раунд на 30 секунд', 'Купон Gold'],
  botH: 'Бот за игрой',
  botLead: 'Mini App — это игра. Бот — это отношения: короткое приветствие, купон в чате, напоминание и понятный способ остановить рассылку.',
  bot: [
    { from: 'bot', text: 'Соберите стакан за 30 секунд и получите приз.', cta: 'Играть' },
    { from: 'bot', text: 'Купон готов. Покажите код бариста. Действует 48 часов.' },
    { from: 'bot', text: 'Бесплатная попытка уже ждёт.' },
    { from: 'bot', text: 'Завтра купон сгорит.' },
    { from: 'bot', text: 'С 14:00 до 17:00 двойные штампы. Такие часы задаёт клиент.' },
    { from: 'bot', text: 'Розыгрыш недели состоялся. В нём был каждый Gold, который прошёл условие.' },
    { from: 'guest', text: '/stop' },
    { from: 'bot', text: 'Сообщения остановлены. Игра по-прежнему открывается, когда захотите.' },
  ],
  chatH: 'В чате',
  chatLead: 'Бот держит переписку после игры: приветствие со стаканчика, купон в чате и напоминание до конца срока.',
  chatName: 'ROVA Coffee',
  chatStatus: 'бот',
  chat: [
    { k: 'После QR на стаканчике', time: '14:02', text: 'Вы отсканировали стакан ROVA. Соберите его за 30 секунд и заберите купон на следующий визит.', cta: '▶ Играть в ROVA Daily Cup' },
    { k: 'Сразу после раунда', time: '14:03', text: 'Уровень Gold. −25% на следующий латте, действует 48 часов.\nДемо-код ROVA-GLD-7041\nПокажите QR в кофейне.' },
    { k: 'За 6 часов до конца срока', time: '20:02', text: 'Ваш купон −25% на латте сгорает сегодня вечером. Покажите QR в любой кофейне ROVA.' },
  ],
  guardH: 'Считает сервер',
  guard: 'Попытки, очки и купоны живут на сервере. Телефон присылает результат. Сервер решает, может ли этот результат стать купоном.',
  guardItems: [
    'Подпись Telegram initData проверяется на сервере: запрос нельзя выдать за чужой аккаунт.',
    'Одна бесплатная попытка на аккаунт в день. Дополнительная требует уникальный код с чека, и каждый код одноразовый.',
    'Перед выдачей купона сервер смотрит длину сессии, потолок очков и частоту игр.',
    'Лимит купонов на аккаунт в день и в неделю. Срок действия купона задаёт клиент.',
    'Погашение одноразовое. Когда бариста подтверждает код, он помечается использованным.',
    'Реферал засчитывается только после того, как приглашённый доиграл.',
  ],
  valueH: 'Что получает бизнес',
  value: [
    { t: 'Своя база', d: 'Гости, которые согласились на сообщения, остаются в Telegram. Бренд пишет им напрямую и не ждёт охвата ленты.' },
    { t: 'Повод вернуться', d: 'Ежедневная попытка, купон со сроком и предложение в тихие часы дают следующему визиту причину.' },
    { t: 'Полнее чек', d: 'Апгрейд размера, сироп или десерт к кофе — приз, который заодно продаёт.' },
    { t: 'Сарафан внутри механики', d: 'Реферальная ссылка и результат, которым хочется поделиться. Стакан и QR уже в руке у гостя.' },
    { t: 'Воронка по входам', d: 'Стаканчик, касса, истории, реклама, друг. У каждого источника своя метка.' },
    { t: 'Картина для CRM', d: 'Какие призы забирают, в какие часы играют и кто возвращается.' },
  ],
  kpiH: 'KPI, которые стоит считать',
  kpiNote: 'Это то, что нужно измерять. Это не результаты кампании.',
  kpis: [
    { t: 'Переходы по источникам', d: 'Метки в start и startapp. События: bot_start, miniapp_open.' },
    { t: 'От открытия к игре', d: 'Доля открывших, кто начал игру. События: miniapp_open, game_start.' },
    { t: 'Доигранные сессии', d: 'Доля игр, которые доходят до купона. Событие: game_finish.' },
    { t: 'Согласие', d: 'Доля игроков, которые разрешили сообщения. Событие: optin_yes.' },
    { t: 'Погашенные купоны', d: 'Доля купонов, которые подтвердил бариста. Событие: coupon_redeemed.' },
    { t: 'Возврат на 2-й и 7-й день', d: 'Игроки, которые начали ещё одну игру. Тот же user id, более поздний game_start.' },
    { t: 'Попытки с чека', d: 'Дополнительные игры, привязанные к покупке. Событие: receipt_code_used.' },
    { t: 'Рефералы', d: 'Отправленные приглашения и доля игроков, которые пришли с ref-кодом.' },
    { t: 'Блокировки бота', d: 'Кто остановил бота. Событие: my_chat_member.' },
  ],
  dashTitle: 'Пример воронки',
  dashBadge: 'Демо-данные',
  dashNote: 'Цифры для макета. Это не кампания и не результат.',
  dashSources: 'Открытия по источникам',
  dashFunnel: 'Сквозь игру',
  sources: { cup: 'Стаканчик', counter: 'Касса', stories: 'Истории', friend: 'Друг' },
  funnel: { open: 'Открытия по QR', start: 'Начали игру', finish: 'Доиграли', optin: 'Дали согласие', redeem: 'Погасили купон' },
  whyH: 'Почему Telegram Mini App',
  whyLead: 'Игра — это веб-страница, которая открывается внутри Telegram. Второе приложение ставить не нужно, а бот по-прежнему может написать первым.',
  prosH: 'Что это даёт акции',
  pros: [
    'Никакой установки. QR открывает игру в Telegram, без магазина приложений и без пароля.',
    'Бот сам дотягивается до гостя: новая попытка, купон, который скоро сгорит, предложение в тихие часы.',
    'Один тап. Telegram уже знает, кто открыл Mini App.',
    'Ссылку легко переслать в чат или в историю.',
    'Диплинк несёт источник и реферальный код: в payload до 64 символов.',
    'Если акция позже продаёт кофе или мерч, физические товары можно оплатить через внешних провайдеров внутри Telegram.',
  ],
  limitsH: 'Ограничения, прямо',
  limits: [
    'Telegram популярен не в каждой стране одинаково. Та же ссылка должна открываться в браузере для тех, у кого его нет. Это демо как раз веб-версия.',
    'Сообщения доходят до тех, кто запустил бота и не заблокировал его. Спам заканчивается блокировкой.',
    'Правила акций, розыгрышей и местный закон о призах стоит отдать юристу клиента до запуска.',
    'Mini App нужно проверять на iOS и Android, на маленьких и больших экранах.',
    'Без серверных проверок выше очки можно придумать. Проверки входят в сборку, это не доплата сбоку.',
  ],
  kitH: 'Набор к запуску',
  kitLead: 'QR стоит там, где кофе покупают, и ещё раз там, где о нём рассказывают.',
  kit: [
    { t: 'Манжета на стакан', d: 'QR уезжает вместе с напитком.' },
    { t: 'Наклейка', d: 'Маленькая метка на крышке или стакане, если манжету не используют.' },
    { t: 'Тейбл-тент', d: 'На столе, для тех, кто садится.' },
    { t: 'Постер у кассы', d: 'Там, куда очередь и так смотрит.' },
    { t: 'Баннеры', d: 'Для сайта и для платных размещений.' },
    { t: 'Рамки для историй', d: 'Шаблоны, которые бренд публикует с тем же QR.' },
  ],
  scopeH: 'Что я делаю',
  scopeLead: 'Механика, интерфейс, бот, игра, погашение и всё, что держит QR. Объём и сроки фиксируем после короткого брифа.',
  scope: [
    'Стратегия и механика: цель, путь, призы, попытки и правила.',
    'UX и UI в Figma: экраны бота и Mini App, включая выигрыш, промах, истёкший купон и закончившиеся попытки, для светлой и тёмной темы Telegram.',
    'Сценарий бота: /start, меню, сообщение с купоном, напоминания, рефералы и /stop.',
    'Mini App: фронтенд игры и серверная логика попыток, призов и купонов.',
    'Дашборд: игроки, источники, выданные и погашенные купоны, выгрузка.',
    'Страница погашения для бариста.',
    'Набор к запуску: манжета, наклейка, тейбл-тент, постер, баннеры и шаблоны историй.',
    'Первые дни после запуска: тест, публикация и наблюдение за воронкой.',
  ],
  timeH: 'Сроки, чтобы обсудить',
  times: [
    { t: 'Около 1–2 недель', d: 'Простой формат: колесо или квиз, купоны и базовый бот.' },
    { t: 'Около 3–5 недель', d: 'Своя игра с рефералами, дашбордом и набором к запуску.' },
  ],
  closeH: 'Нужна промо-игра для вашего бренда?',
  close: 'Расскажите про акцию. Я предложу механику, объём и сроки.',
  creditBefore: 'Дизайн и разработка —',
  creditName: 'Роман Павел',
};

const uaCase: RovaCaseCopy = {
  eyebrow: 'Концепт-кейс · промо-гра в Telegram Mini App',
  title: 'ROVA Daily Cup: промо-гра в Telegram, яка повертає гостей по каву',
  subtitle: 'Грабельна міні-гра для вигаданої мережі спешелті-кав’ярень. Гість сканує QR на стаканчику, грає 30 секунд, забирає купон і йде з приводом повернутися завтра.',
  play: 'Грати в демо',
  discuss: 'Обговорити проєкт',
  telegram: 'Написати в Telegram',
  concept: 'Вигаданий бренд. Тут немає результатів кампанії. Цифри на панелі — демо-дані.',
  heroAlt: 'Три телефони з мінізастосунком ROVA Daily Cup: стартовий екран, гра з інгредієнтами, що падають, і золотий купон.',
  challengeH: 'Задача',
  challenge: 'Ті самі гості беруть каву щотижня, а після візиту бренду нікуди їм написати. Паперова картка осідає в гаманці. Окремий застосунок майже ніхто не ставить. Пряма знижка робить каву дешевшою, ніж вона є.',
  goalL: 'Мета',
  goal: 'Перетворити одну покупку на розмову в Telegram і дати гостю привід повернутися в найближчі дні.',
  whoH: 'Для кого',
  clientL: 'Хто замовляє',
  client: 'Маркетинг- і бренд-менеджери мереж кав’ярень, кафе та FMCG-брендів. На них трафік, повторні візити і база лояльності. Якщо акція живе ще й у партнерів, долучається trade-marketing.',
  playerL: 'Хто грає',
  player: 'Міські гості 18–40 років. Беруть каву дорогою на роботу чи навчання, відкривають Telegram щодня і готові витратити пів хвилини, якщо наприкінці чекає невеликий приз.',
  ideaH: 'Ідея',
  idea: 'ROVA Daily Cup перетворює стаканчик із собою на гру на 30 секунд. Гість ловить зерна, молоко й лід і уникає підгорілого зерна. Раунд закінчується на Bronze, Silver або Gold, і кожен рівень відкриває купон на наступний візит. Раз на тиждень усі, хто взяв Gold, потрапляють у розіграш: мерч або абонемент на каву. Приз отримують ті, хто виконав умову, а не найшвидший палець.',
  attempts: 'Одна безкоштовна спроба на день. Ще одна — за код із чека, за друга, який справді зіграв, або за підписку на канал, якщо клієнту потрібен цей важіль.',
  howH: 'Як це влаштовано',
  how: [
    { t: 'Скан', d: 'QR на стаканчику, чеку, тейбл-тенті або біля каси одразу відкриває гру. У кожного входу своя мітка джерела.', code: 't.me/RovaCupBot/game?startapp=cup_downtown' },
    { t: 'Гра', d: 'Одна безкоштовна спроба на день. Тридцять секунд, одна рука, в черзі або в дорозі.' },
    { t: 'Виграш', d: 'Купон із QR з’являється одразу. Той самий купон падає в чат бота, щоб його було легко знайти пізніше.' },
    { t: 'Погашення', d: 'Бариста сканує код або вводить його на простій сторінці. Купон спрацьовує один раз.' },
    { t: 'Повернення', d: 'Наступного дня бот може написати, що спроба вже чекає. За день до кінця строку — що купон от-от згорить. Такі повідомлення отримують лише ті, хто погодився. Команда /stop їх зупиняє.' },
    { t: 'Друг', d: 'У посиланні-запрошенні лежить реферальний код. Він зараховується, коли друг дограє. Тоді спробу отримують обоє.' },
  ],
  screensH: 'Усередині гри',
  screensSub: 'Вітання, раунд на 30 секунд і купон. Це ті самі екрани, що в грабельному демо. У бойовому Mini App до них додаються коротке введення з трьох кроків і зрозумілий перемикач згоди на повідомлення. У демо правила лежать на старті, щоб гість міг зіграти одразу.',
  shots: ['Старт', 'Раунд на 30 секунд', 'Купон Gold'],
  botH: 'Бот за грою',
  botLead: 'Mini App — це гра. Бот — це стосунки: коротке вітання, купон у чаті, нагадування і зрозумілий спосіб зупинити розсилку.',
  bot: [
    { from: 'bot', text: 'Зберіть стакан за 30 секунд і отримайте приз.', cta: 'Грати' },
    { from: 'bot', text: 'Купон готовий. Покажіть код бариста. Діє 48 годин.' },
    { from: 'bot', text: 'Безкоштовна спроба вже чекає.' },
    { from: 'bot', text: 'Завтра купон згорить.' },
    { from: 'bot', text: 'З 14:00 до 17:00 подвійні штампи. Такі години задає клієнт.' },
    { from: 'bot', text: 'Розіграш тижня відбувся. У ньому був кожен Gold, який пройшов умову.' },
    { from: 'guest', text: '/stop' },
    { from: 'bot', text: 'Повідомлення зупинено. Гра й далі відкривається, коли захочете.' },
  ],
  chatH: 'У чаті',
  chatLead: 'Бот тримає переписку після гри: вітання зі стаканчика, купон у чаті й нагадування до кінця строку.',
  chatName: 'ROVA Coffee',
  chatStatus: 'бот',
  chat: [
    { k: 'Після QR на стаканчику', time: '14:02', text: 'Ви відсканували стакан ROVA. Зберіть його за 30 секунд і заберіть купон на наступний візит.', cta: '▶ Грати в ROVA Daily Cup' },
    { k: 'Одразу після раунду', time: '14:03', text: 'Рівень Gold. −25% на наступний лате, діє 48 годин.\nДемо-код ROVA-GLD-7041\nПокажіть QR у кав’ярні.' },
    { k: 'За 6 годин до кінця строку', time: '20:02', text: 'Ваш купон −25% на лате згорає сьогодні ввечері. Покажіть QR у будь-якій кав’ярні ROVA.' },
  ],
  guardH: 'Рахує сервер',
  guard: 'Спроби, бали й купони живуть на сервері. Телефон надсилає результат. Сервер вирішує, чи може цей результат стати купоном.',
  guardItems: [
    'Підпис Telegram initData перевіряється на сервері: запит не можна видати за чужий акаунт.',
    'Одна безкоштовна спроба на акаунт на день. Додаткова потребує унікальний код із чека, і кожен код одноразовий.',
    'Перед видачею купона сервер дивиться довжину сесії, стелю балів і частоту ігор.',
    'Ліміт купонів на акаунт на день і на тиждень. Строк дії купона задає клієнт.',
    'Погашення одноразове. Коли бариста підтверджує код, його позначено використаним.',
    'Реферал зараховується лише після того, як запрошений дограв.',
  ],
  valueH: 'Що отримує бізнес',
  value: [
    { t: 'Своя база', d: 'Гості, які погодилися на повідомлення, лишаються в Telegram. Бренд пише їм напряму і не чекає охоплення стрічки.' },
    { t: 'Привід повернутися', d: 'Щоденна спроба, купон зі строком і пропозиція в тихі години дають наступному візиту причину.' },
    { t: 'Повніший чек', d: 'Апгрейд розміру, сироп або десерт до кави — приз, який заодно продає.' },
    { t: 'Сарафан усередині механіки', d: 'Реферальне посилання і результат, яким хочеться поділитися. Стакан і QR уже в руці гостя.' },
    { t: 'Лійка за входами', d: 'Стаканчик, каса, історії, реклама, друг. У кожного джерела своя мітка.' },
    { t: 'Картина для CRM', d: 'Які призи забирають, у які години грають і хто повертається.' },
  ],
  kpiH: 'KPI, які варто рахувати',
  kpiNote: 'Це те, що треба міряти. Це не результати кампанії.',
  kpis: [
    { t: 'Переходи за джерелами', d: 'Мітки в start і startapp. Події: bot_start, miniapp_open.' },
    { t: 'Від відкриття до гри', d: 'Частка тих, хто відкрив і почав гру. Події: miniapp_open, game_start.' },
    { t: 'Дограні сесії', d: 'Частка ігор, які доходять до купона. Подія: game_finish.' },
    { t: 'Згода', d: 'Частка гравців, які дозволили повідомлення. Подія: optin_yes.' },
    { t: 'Погашені купони', d: 'Частка купонів, які підтвердив бариста. Подія: coupon_redeemed.' },
    { t: 'Повернення на 2-й і 7-й день', d: 'Гравці, які почали ще одну гру. Той самий user id, пізніший game_start.' },
    { t: 'Спроби з чека', d: 'Додаткові ігри, прив’язані до покупки. Подія: receipt_code_used.' },
    { t: 'Реферали', d: 'Надіслані запрошення і частка гравців, які прийшли з ref-кодом.' },
    { t: 'Блокування бота', d: 'Хто зупинив бота. Подія: my_chat_member.' },
  ],
  dashTitle: 'Приклад лійки',
  dashBadge: 'Демо-дані',
  dashNote: 'Цифри для макета. Це не кампанія і не результат.',
  dashSources: 'Відкриття за джерелами',
  dashFunnel: 'Крізь гру',
  sources: { cup: 'Стаканчик', counter: 'Каса', stories: 'Історії', friend: 'Друг' },
  funnel: { open: 'Відкриття з QR', start: 'Почали гру', finish: 'Дограли', optin: 'Дали згоду', redeem: 'Погасили купон' },
  whyH: 'Чому Telegram Mini App',
  whyLead: 'Гра — це вебсторінка, яка відкривається всередині Telegram. Другий застосунок ставити не треба, а бот і далі може написати першим.',
  prosH: 'Що це дає акції',
  pros: [
    'Жодної установки. QR відкриває гру в Telegram, без магазину застосунків і без пароля.',
    'Бот сам дотягується до гостя: нова спроба, купон, який от-от згорить, пропозиція в тихі години.',
    'Один дотик. Telegram уже знає, хто відкрив Mini App.',
    'Посилання легко переслати в чат або в історію.',
    'Діплінк несе джерело і реферальний код: у payload до 64 символів.',
    'Якщо акція згодом продає каву чи мерч, фізичні товари можна оплатити через зовнішніх провайдерів усередині Telegram.',
  ],
  limitsH: 'Обмеження, прямо',
  limits: [
    'Telegram популярний не в кожній країні однаково. Те саме посилання має відкриватися в браузері для тих, у кого його немає. Це демо і є вебверсія.',
    'Повідомлення доходять до тих, хто запустив бота і не заблокував його. Спам закінчується блокуванням.',
    'Правила акцій, розіграшів і місцевий закон про призи варто віддати юристу клієнта до запуску.',
    'Mini App треба перевіряти на iOS і Android, на малих і великих екранах.',
    'Без серверних перевірок вище бали можна вигадати. Перевірки входять у збірку, це не доплата збоку.',
  ],
  kitH: 'Набір до запуску',
  kitLead: 'QR стоїть там, де каву купують, і ще раз там, де про неї розповідають.',
  kit: [
    { t: 'Манжета на стакан', d: 'QR їде разом із напоєм.' },
    { t: 'Наліпка', d: 'Маленька мітка на кришці або стакані, якщо манжету не використовують.' },
    { t: 'Тейбл-тент', d: 'На столі, для тих, хто сідає.' },
    { t: 'Постер біля каси', d: 'Там, куди черга і так дивиться.' },
    { t: 'Банери', d: 'Для сайту і для платних розміщень.' },
    { t: 'Рамки для історій', d: 'Шаблони, які бренд публікує з тим самим QR.' },
  ],
  scopeH: 'Що я роблю',
  scopeLead: 'Механіка, інтерфейс, бот, гра, погашення і все, що тримає QR. Обсяг і строки фіксуємо після короткого брифу.',
  scope: [
    'Стратегія і механіка: мета, шлях, призи, спроби і правила.',
    'UX і UI у Figma: екрани бота і Mini App, включно з виграшем, промахом, простроченим купоном і спробами, що закінчилися, для світлої і темної теми Telegram.',
    'Сценарій бота: /start, меню, повідомлення з купоном, нагадування, реферали і /stop.',
    'Mini App: фронтенд гри і серверна логіка спроб, призів і купонів.',
    'Дашборд: гравці, джерела, видані й погашені купони, вивантаження.',
    'Сторінка погашення для бариста.',
    'Набір до запуску: манжета, наліпка, тейбл-тент, постер, банери і шаблони історій.',
    'Перші дні після запуску: тест, публікація і нагляд за лійкою.',
  ],
  timeH: 'Строки, щоб обговорити',
  times: [
    { t: 'Близько 1–2 тижнів', d: 'Простий формат: колесо або квіз, купони і базовий бот.' },
    { t: 'Близько 3–5 тижнів', d: 'Своя гра з рефералами, дашбордом і набором до запуску.' },
  ],
  closeH: 'Потрібна промо-гра для вашого бренду?',
  close: 'Розкажіть про акцію. Я запропоную механіку, обсяг і строки.',
  creditBefore: 'Дизайн і розробка —',
  creditName: 'Роман Павел',
};

const plCase: RovaCaseCopy = {
  eyebrow: 'Case koncepcyjny · gra promo w Telegram Mini App',
  title: 'ROVA Daily Cup: gra promo w Telegramie, która sprowadza gości z powrotem na kawę',
  subtitle: 'Grywalna minigra dla wymyślonej sieci kawiarni specialty. Gość skanuje QR na kubku, gra 30 sekund, odbiera kupon i wychodzi z powodem, żeby wrócić jutro.',
  play: 'Zagraj w demo',
  discuss: 'Omów projekt',
  telegram: 'Napisz na Telegramie',
  concept: 'Marka jest wymyślona. Nie ma tu wyników kampanii. Liczby na panelu to dane demo.',
  heroAlt: 'Trzy telefony z mini-aplikacją ROVA Daily Cup: ekran startu, rozgrywka ze spadającymi składnikami i złoty kupon.',
  challengeH: 'Zadanie',
  challenge: 'Ci sami goście kupują kawę co tydzień, a po wizycie marka nie ma do nich bezpośredniej drogi. Papierowa kartka ląduje w portfelu. Osobnej aplikacji prawie nikt nie instaluje. Zwykły rabat sprawia, że kawa wygląda taniej, niż jest.',
  goalL: 'Cel',
  goal: 'Zamienić jeden zakup w rozmowę na Telegramie i dać gościowi powód, żeby wrócił w najbliższych dniach.',
  whoH: 'Dla kogo',
  clientL: 'Kto zamawia',
  client: 'Menedżerowie marketingu i marki w sieciach kawiarni, kawiarniach i markach FMCG. Odpowiadają za ruch, powroty i bazę lojalności. Gdy akcja stoi też u partnerów, dochodzi trade marketing.',
  playerL: 'Kto gra',
  player: 'Miejscy goście w wieku 18–40 lat. Biorą kawę w drodze do pracy albo na uczelnię, otwierają Telegram codziennie i poświęcą pół minuty, jeśli na końcu czeka mała nagroda.',
  ideaH: 'Pomysł',
  idea: 'ROVA Daily Cup zamienia kubek na wynos w grę na 30 sekund. Gość łapie ziarna, mleko i lód, a omija przypalone ziarno. Runda kończy się na Bronze, Silver albo Gold, a każdy poziom otwiera kupon na następną wizytę. Raz w tygodniu każdy, kto zdobył Gold, wchodzi do losowania: merch albo karnet na kawę. Nagrodę dostają osoby, które spełniły warunek, a nie najszybszy palec.',
  attempts: 'Jedna darmowa próba dziennie. Kolejna pochodzi z kodu na paragonie, od znajomego, który naprawdę zagra, albo z obserwowania kanału, jeśli klient chce takiej dźwigni.',
  howH: 'Jak to działa',
  how: [
    { t: 'Skan', d: 'QR na kubku, paragonie, tabliczce na stół albo przy ladzie otwiera grę od razu. Każde wejście niesie własną metkę źródła.', code: 't.me/RovaCupBot/game?startapp=cup_downtown' },
    { t: 'Gra', d: 'Jedna darmowa próba dziennie. Trzydzieści sekund, jedna ręka, w kolejce albo w drodze.' },
    { t: 'Wygrana', d: 'Kupon z kodem QR pojawia się od razu. Ten sam kupon wpada na czat bota, żeby łatwo było go później znaleźć.' },
    { t: 'Realizacja', d: 'Barista skanuje kod albo wpisuje go na prostej stronie. Kupon działa raz.' },
    { t: 'Powrót', d: 'Następnego dnia bot może napisać, że próba już czeka. Dzień przed końcem terminu — że kupon zaraz wygaśnie. Takie wiadomości dostają tylko osoby, które się zgodziły. Komenda /stop je zatrzymuje.' },
    { t: 'Znajomy', d: 'W linku z zaproszeniem jest kod polecający. Liczy się, gdy znajomy dokończy grę. Wtedy dodatkową próbę dostają oboje.' },
  ],
  screensH: 'W środku gry',
  screensSub: 'Powitanie, runda na 30 sekund i kupon. To te same ekrany co w grywalnym demo. W produkcyjnym Mini App dochodzi krótkie wprowadzenie w trzech krokach i wyraźny przełącznik zgody na wiadomości. W demo zasada jest na starcie, żeby gość mógł zagrać od razu.',
  shots: ['Start', 'Runda na 30 sekund', 'Kupon Gold'],
  botH: 'Bot za grą',
  botLead: 'Mini App to gra. Bot to relacja: krótkie powitanie, kupon na czacie, przypomnienie i jasny sposób, żeby zatrzymać wiadomości.',
  bot: [
    { from: 'bot', text: 'Złóż kubek w 30 sekund i odbierz nagrodę.', cta: 'Graj' },
    { from: 'bot', text: 'Kupon jest gotowy. Pokaż kod bariście. Ważny przez 48 godzin.' },
    { from: 'bot', text: 'Darmowa próba już czeka.' },
    { from: 'bot', text: 'Jutro kupon wygasa.' },
    { from: 'bot', text: 'Od 14:00 do 17:00 podwójne pieczątki. Takie godziny ustala klient.' },
    { from: 'bot', text: 'Losowanie tygodnia jest rozstrzygnięte. Wszedł do niego każdy Gold, który spełnił warunek.' },
    { from: 'guest', text: '/stop' },
    { from: 'bot', text: 'Wiadomości stoją. Gra dalej się otwiera, kiedy tylko chcesz.' },
  ],
  chatH: 'Na czacie',
  chatLead: 'Bot zostaje w wątku po grze: powitanie z kubka, kupon na czacie i przypomnienie przed końcem terminu.',
  chatName: 'ROVA Coffee',
  chatStatus: 'bot',
  chat: [
    { k: 'Po zeskanowaniu QR na kubku', time: '14:02', text: 'Zeskanowano kubek ROVA. Złóż go w 30 sekund i odbierz kupon na następną wizytę.', cta: '▶ Graj w ROVA Daily Cup' },
    { k: 'Zaraz po rundzie', time: '14:03', text: 'Poziom Gold. −25% na następne latte, ważny przez 48 godzin.\nKod demo ROVA-GLD-7041\nPokaż QR w kawiarni.' },
    { k: '6 godzin przed końcem', time: '20:02', text: 'Twój kupon −25% na latte wygasa dziś wieczorem. Pokaż QR w dowolnej kawiarni ROVA.' },
  ],
  guardH: 'Liczy serwer',
  guard: 'Próby, punkty i kupony żyją na serwerze. Telefon wysyła wynik. Serwer decyduje, czy z tego wyniku może powstać kupon.',
  guardItems: [
    'Podpis Telegram initData jest sprawdzany na serwerze: prośby nie da się podszyć pod cudze konto.',
    'Jedna darmowa próba na konto dziennie. Dodatkowa wymaga unikalnego kodu z paragonu, a każdy kod działa raz.',
    'Przed wydaniem kuponu serwer patrzy na długość sesji, sufit punktów i częstotliwość gier.',
    'Limit kuponów na konto na dzień i na tydzień. Termin ważności kuponu ustala klient.',
    'Realizacja jest jednorazowa. Gdy barista potwierdzi kod, zostaje oznaczony jako użyty.',
    'Polecenie liczy się dopiero wtedy, gdy zaproszona osoba dokończy grę.',
  ],
  valueH: 'Co dostaje biznes',
  value: [
    { t: 'Własna baza', d: 'Goście, którzy zgodzili się na wiadomości, zostają na Telegramie. Marka pisze do nich wprost i nie czeka na zasięg w kanale.' },
    { t: 'Powód, żeby wrócić', d: 'Codzienna próba, kupon z terminem i oferta w cichych godzinach dają następnej wizycie zadanie.' },
    { t: 'Pełniejszy paragon', d: 'Większy rozmiar, syrop albo deser do kawy to nagroda, która przy okazji sprzedaje.' },
    { t: 'Polecenia w mechanice', d: 'Link polecający i wynik, który chce się przesłać dalej. Kubek i QR już są w ręku gościa.' },
    { t: 'Lejek według wejść', d: 'Kubek, lada, relacje, reklama, znajomy. Każde źródło ma własną metkę.' },
    { t: 'Obraz dla CRM', d: 'Które nagrody schodzą, o której godzinie ludzie grają i kto wraca.' },
  ],
  kpiH: 'KPI, które warto liczyć',
  kpiNote: 'To miary do wdrożenia. To nie są wyniki kampanii.',
  kpis: [
    { t: 'Wejścia według źródła', d: 'Metki w start i startapp. Zdarzenia: bot_start, miniapp_open.' },
    { t: 'Od otwarcia do gry', d: 'Udział osób, które otworzyły i zaczęły grę. Zdarzenia: miniapp_open, game_start.' },
    { t: 'Dokończone sesje', d: 'Udział gier, które dochodzą do kuponu. Zdarzenie: game_finish.' },
    { t: 'Zgoda', d: 'Udział graczy, którzy pozwolili na wiadomości. Zdarzenie: optin_yes.' },
    { t: 'Zrealizowane kupony', d: 'Udział kuponów, które potwierdził barista. Zdarzenie: coupon_redeemed.' },
    { t: 'Powrót w dniu 2 i 7', d: 'Gracze, którzy zaczęli kolejną grę. Ten sam user id, późniejszy game_start.' },
    { t: 'Próby z paragonu', d: 'Dodatkowe gry powiązane z zakupem. Zdarzenie: receipt_code_used.' },
    { t: 'Polecenia', d: 'Wysłane zaproszenia i udział graczy, którzy przyszli z kodem ref.' },
    { t: 'Blokady bota', d: 'Kto zatrzymał bota. Zdarzenie: my_chat_member.' },
  ],
  dashTitle: 'Podgląd lejka',
  dashBadge: 'Dane demo',
  dashNote: 'Liczby poglądowe. To nie jest kampania i nie jest wynik.',
  dashSources: 'Otwarcia według źródła',
  dashFunnel: 'Przez grę',
  sources: { cup: 'Kubek', counter: 'Lada', stories: 'Relacje', friend: 'Znajomy' },
  funnel: { open: 'Wejścia z QR', start: 'Rozpoczęte gry', finish: 'Dokończone', optin: 'Zgoda na wiadomości', redeem: 'Zrealizowane kupony' },
  whyH: 'Dlaczego Telegram Mini App',
  whyLead: 'Gra jest stroną, która otwiera się w Telegramie. Nikt nie instaluje drugiej aplikacji, a bot nadal może napisać pierwszy.',
  prosH: 'Co to daje akcji',
  pros: [
    'Bez instalacji. QR otwiera grę w Telegramie, bez sklepu i bez hasła.',
    'Bot sam dociera do gościa: nowa próba, kupon, który zaraz wygaśnie, oferta w cichych godzinach.',
    'Jedno stuknięcie. Telegram już wie, kto otworzył Mini App.',
    'Link łatwo przesłać na czat albo do relacji.',
    'Deep link niesie źródło i kod polecający: w payloadzie do 64 znaków.',
    'Jeśli akcja później sprzedaje kawę albo merch, towary fizyczne da się opłacić przez zewnętrznych dostawców wewnątrz Telegrama.',
  ],
  limitsH: 'Ograniczenia, wprost',
  limits: [
    'Telegram nie jest tak samo popularny w każdym kraju. Ten sam link powinien otwierać się w przeglądarce dla gości, którzy go nie mają. To demo jest właśnie tą wersją webową.',
    'Wiadomości docierają do osób, które uruchomiły bota i go nie zablokowały. Spam kończy się blokadą.',
    'Zasady promocji, loterii i lokalne prawo o nagrodach powinny trafić do prawnika klienta przed startem.',
    'Mini App trzeba sprawdzić na iOS i Androidzie, na małych i dużych ekranach.',
    'Bez kontroli serwera powyżej wynik da się wymyślić. Kontrole są częścią budowy, nie dodatkiem z boku.',
  ],
  kitH: 'Zestaw na start',
  kitLead: 'QR stoi tam, gdzie kawę się kupuje, i jeszcze raz tam, gdzie się o niej opowiada.',
  kit: [
    { t: 'Opaska na kubek', d: 'QR jedzie razem z napojem.' },
    { t: 'Naklejka', d: 'Mały znak na wieczku albo kubku, gdy kawiarnia nie używa opasek.' },
    { t: 'Tabliczka na stół', d: 'Na blacie, dla gości, którzy siadają.' },
    { t: 'Plakat przy ladzie', d: 'Tam, gdzie kolejka i tak patrzy.' },
    { t: 'Banery', d: 'Na stronę i do płatnych placementów.' },
    { t: 'Ramki do relacji', d: 'Szablony, które marka publikuje z tym samym QR.' },
  ],
  scopeH: 'Zakres',
  scopeLead: 'Mechanika, interfejs, bot, gra, realizacja kuponu i wszystko, co trzyma QR. Zakres i termin ustalamy po krótkim briefie.',
  scope: [
    'Strategia i mechanika: cel, ścieżka, nagrody, próby i zasady.',
    'UX i UI w Figmie: ekrany bota i Mini App, w tym wygrana, pudło, wygasły kupon i brak prób, w jasnym i ciemnym motywie Telegrama.',
    'Scenariusz bota: /start, menu, wiadomość z kuponem, przypomnienia, polecenia i /stop.',
    'Mini App: front gry oraz logika serwera dla prób, nagród i kuponów.',
    'Dashboard: gracze, źródła, kupony wydane i zrealizowane oraz eksport.',
    'Strona realizacji dla baristy.',
    'Zestaw na start: opaska, naklejka, tabliczka, plakat, banery i szablony relacji.',
    'Pierwsze dni po starcie: test, publikacja i obserwacja lejka.',
  ],
  timeH: 'Terminy do rozmowy',
  times: [
    { t: 'Około 1–2 tygodni', d: 'Prosty format: koło albo quiz, kupony i podstawowy bot.' },
    { t: 'Około 3–5 tygodni', d: 'Własna gra z poleceniami, dashboardem i zestawem na start.' },
  ],
  closeH: 'Potrzebujesz gry promo dla swojej marki?',
  close: 'Opowiedz o kampanii. Zaproponuję mechanikę, zakres i termin.',
  creditBefore: 'Projekt i wdrożenie —',
  creditName: 'Roman Pavel',
};

export const ROVA_CASE: Record<Lang, RovaCaseCopy> = { en: enCase, ru: ruCase, ua: uaCase, pl: plCase };

export const rovaCard: Record<Lang, { title: string; tag: string; task: string; did: string[]; result: string[] }> = {
  en: {
    title: 'ROVA Daily Cup',
    tag: 'Concept case · Telegram Mini App',
    task: 'A fictional specialty coffee chain gets a 30-second promo game inside Telegram: scan a QR, play, win a coupon, come back tomorrow. Playable demo, no campaign results.',
    did: ['Game concept and path', 'Mini App UI', 'Playable 30-second demo', 'Bot flow', 'KPI map with demo data'],
    result: ['Concept case for a fictional brand', 'Playable demo in the browser', 'KPIs defined, with demo data labeled as such'],
  },
  ru: {
    title: 'ROVA Daily Cup',
    tag: 'Концепт-кейс · Telegram Mini App',
    task: 'Вымышленная сеть спешелти-кофеен получает промо-игру на 30 секунд внутри Telegram: QR, игра, купон, повод вернуться завтра. Есть играбельное демо, результатов кампании нет.',
    did: ['Механика и путь гостя', 'Интерфейс Mini App', 'Играбельное демо на 30 секунд', 'Сценарий бота', 'Карта KPI с демо-данными'],
    result: ['Концепт-кейс для вымышленного бренда', 'Играбельное демо в браузере', 'KPI описаны, демо-данные подписаны'],
  },
  ua: {
    title: 'ROVA Daily Cup',
    tag: 'Концепт-кейс · Telegram Mini App',
    task: 'Вигадана мережа спешелті-кав’ярень отримує промо-гру на 30 секунд у Telegram: QR, гра, купон, привід повернутися завтра. Є грабельне демо, результатів кампанії немає.',
    did: ['Механіка і шлях гостя', 'Інтерфейс Mini App', 'Грабельне демо на 30 секунд', 'Сценарій бота', 'Карта KPI з демо-даними'],
    result: ['Концепт-кейс для вигаданого бренду', 'Грабельне демо в браузері', 'KPI описані, демо-дані підписані'],
  },
  pl: {
    title: 'ROVA Daily Cup',
    tag: 'Case koncepcyjny · Telegram Mini App',
    task: 'Wymyślona sieć kawiarni specialty dostaje grę promo na 30 sekund w Telegramie: QR, gra, kupon, powód, żeby wrócić jutro. Jest grywalne demo, nie ma wyników kampanii.',
    did: ['Mechanika i ścieżka gościa', 'Interfejs Mini App', 'Grywalne demo na 30 sekund', 'Scenariusz bota', 'Mapa KPI z danymi demo'],
    result: ['Case koncepcyjny dla wymyślonej marki', 'Grywalne demo w przeglądarce', 'KPI opisane, dane demo podpisane'],
  },
};

export const rovaMeta: Record<Lang, { title: string; desc: string }> = {
  en: {
    title: 'ROVA Daily Cup — playable promo game demo — Roman Pavel',
    desc: 'Play a 30-second coffee promo game in the browser. Concept case for a fictional brand, ROVA Coffee. No real prizes.',
  },
  ru: {
    title: 'ROVA Daily Cup — играбельное демо промо-игры — Роман Павел',
    desc: 'Промо-игра про кофе на 30 секунд в браузере. Концепт-кейс вымышленного бренда ROVA Coffee. Настоящих призов нет.',
  },
  ua: {
    title: 'ROVA Daily Cup — грабельне демо промо-гри — Роман Павел',
    desc: 'Промо-гра про каву на 30 секунд у браузері. Концепт-кейс вигаданого бренду ROVA Coffee. Справжніх призів немає.',
  },
  pl: {
    title: 'ROVA Daily Cup — grywalne demo gry promo — Roman Pavel',
    desc: 'Promo-gra o kawie na 30 sekund w przeglądarce. Case koncepcyjny wymyślonej marki ROVA Coffee. Bez prawdziwych nagród.',
  },
};
