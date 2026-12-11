import type { Lang } from '../i18n';

export type PitchCard = { t: string; d: string };

export type Pitch = {
  title: string;
  sub: string;
  pills: [string, string, string];
  heroAlt: string;
  posAlt: string;
  posCap: string;
  failH: string;
  fail: string[];
  worksH: string;
  works: string[];
  stepsH: string;
  steps: PitchCard[];
  dashKicker: string;
  dashTitle: string;
  dashNote: string;
  funnelH: string;
  channelsH: string;
  kpiH: string;
  labels: {
    scans: string; started: string; finished: string; redeemed: string;
    cup: string; tent: string; stories: string;
    d2: string; d7: string; receipt: string; friends: string; optout: string;
  };
  ownH: string;
  own: string[];
  deliverH: string;
  deliver: PitchCard[];
  closeH: string;
  close: string;
};

const en: Pitch = {
  title: 'Turn every coffee cup into a Telegram CRM channel',
  sub: 'A concept case for the fictional chain ROVA Coffee. One QR, a 30-second game, a coupon in the chat, and a guest the brand can reach again.',
  pills: ['30s gameplay', 'Zero app install', 'Own Telegram CRM base'],
  heroAlt: 'Three phones showing the ROVA Daily Cup start screen, an open-cup game round, and a gold coupon.',
  posAlt: 'A ROVA takeaway cup on a café counter beside a table tent with a QR code.',
  posCap: 'Point a phone at the stand, or tap Play the demo. The QR in this photo opens the game.',
  failH: 'Why classic loyalty fails',
  fail: ['Plastic cards get lost.', 'A separate app never gets installed.', 'A blunt discount cheapens the coffee.'],
  worksH: 'How ROVA Daily Cup works',
  works: ['A QR on the cup, the receipt, and the counter.', 'The game opens in Telegram. Nothing to install.', 'The opt-in base belongs to the brand.'],
  stepsH: 'From the counter to the next visit',
  steps: [
    { t: 'Scan QR', d: 'A deep link startapp tag marks the café, the cup, or the ad.' },
    { t: 'Play 30s', d: 'A short arcade round inside a Telegram Mini App. Nothing to install.' },
    { t: 'Win a QR coupon', d: 'Bronze, Silver, or Gold lands in the chat. The barista scans it once.' },
    { t: 'The bot brings them back', d: 'A nudge six hours before the coupon expires, a weekly Gold draw, and a friend invite.' },
  ],
  dashKicker: 'Demo data · illustrative KPI dashboard',
  dashTitle: 'What a marketing director can measure',
  dashNote: 'Illustrative figures for the layout. Not a campaign, and not a result.',
  funnelH: 'QR scans to a redeemed coupon',
  channelsH: 'Where the scans come from',
  kpiH: 'KPIs on the same board',
  labels: {
    scans: 'QR scans', started: 'Started the game', finished: 'Finished 30s', redeemed: 'Coupon redeemed',
    cup: 'Cup QR', tent: 'Table tent', stories: 'Instagram stories',
    d2: 'Day-2 return', d7: 'Day-7 return', receipt: 'Receipt bonus plays', friends: 'Friend referrals', optout: 'Opt-out rate',
  },
  ownH: 'What the business owns',
  own: [
    'A direct line through the bot, only to guests who opted in.',
    'Server-side checks on attempts, scores, and coupons. The phone does not award the prize.',
    'A receipt code and a coupon each work once.',
  ],
  deliverH: 'What I deliver',
  deliver: [
    { t: 'Game concept and mechanic', d: 'The goal, the path, the prizes, and the rules.' },
    { t: 'Figma UI and 3D assets', d: 'Screens, states, and the cup, ingredients, and medal.' },
    { t: 'Telegram bot and Mini App', d: 'The chat, the 30-second game, and the coupon in the thread.' },
    { t: 'Barista QR redemption', d: 'One scan marks the coupon used.' },
    { t: 'Analytics and anti-abuse', d: 'Sources, the funnel, and checks before a coupon is issued.' },
    { t: 'Launch POS and social kit', d: 'Cup, table tent, counter, and story frames with the same QR.' },
  ],
  closeH: 'Want a promo game for your brand?',
  close: 'Tell me about the campaign. I will suggest a mechanic, a scope, and a timeline.',
};

const ru: Pitch = {
  title: 'Как превратить стаканчик кофе в CRM-канал в Telegram',
  sub: 'Концепт-кейс вымышленной сети ROVA Coffee. Один QR, игра на 30 секунд, купон в чате и гость, которому бренд может написать снова.',
  pills: ['Игра 30 секунд', 'Без установки', 'Своя база в Telegram'],
  heroAlt: 'Три телефона: старт ROVA Daily Cup, раунд с открытым стаканом и золотой купон.',
  posAlt: 'Стакан ROVA на стойке кафе рядом с тейбл-тентом и QR-кодом.',
  posCap: 'Наведите телефон на табличку или нажмите «Играть в демо». QR на этом фото открывает игру.',
  failH: 'Почему обычная лояльность буксует',
  fail: ['Пластиковые карты теряются.', 'Отдельное приложение почти никто не ставит.', 'Прямая скидка удешевляет кофе.'],
  worksH: 'Как устроена ROVA Daily Cup',
  works: ['QR на стаканчике, на чеке и у кассы.', 'Игра открывается в Telegram. Ставить ничего не нужно.', 'База с согласием на сообщения принадлежит бренду.'],
  stepsH: 'От стойки к следующему визиту',
  steps: [
    { t: 'Скан QR', d: 'Диплинк startapp помечает кофейню, стаканчик или рекламу.' },
    { t: 'Игра 30 с', d: 'Короткий раунд в Telegram Mini App. Ставить ничего не нужно.' },
    { t: 'Купон с QR', d: 'Bronze, Silver или Gold сразу в чате. Бариста сканирует его один раз.' },
    { t: 'Бот возвращает', d: 'Напоминание за 6 часов до конца срока, недельный розыгрыш Gold и приглашение друга.' },
  ],
  dashKicker: 'Демо-данные · пример дашборда KPI',
  dashTitle: 'Что может померить маркетинг-директор',
  dashNote: 'Цифры для макета. Это не кампания и не результат.',
  funnelH: 'От скана QR до погашенного купона',
  channelsH: 'Откуда приходят сканы',
  kpiH: 'KPI на той же панели',
  labels: {
    scans: 'Сканы QR', started: 'Начали игру', finished: 'Доиграли 30 с', redeemed: 'Погасили купон',
    cup: 'QR на стаканчике', tent: 'Тейбл-тент', stories: 'Истории в Instagram',
    d2: 'Возврат на 2-й день', d7: 'Возврат на 7-й день', receipt: 'Попытки с чека', friends: 'Приглашения друзей', optout: 'Доля отписок',
  },
  ownH: 'Что остаётся у бизнеса',
  own: [
    'Прямая линия через бота, только к тем, кто согласился на сообщения.',
    'Проверки попыток, очков и купонов на сервере. Приз решает не телефон.',
    'Код с чека и купон срабатывают один раз.',
  ],
  deliverH: 'Что я делаю',
  deliver: [
    { t: 'Концепция и механика', d: 'Цель, путь, призы и правила.' },
    { t: 'UI в Figma и 3D', d: 'Экраны, состояния, стакан, ингредиенты и медаль.' },
    { t: 'Бот и Mini App', d: 'Чат, игра на 30 секунд и купон в переписке.' },
    { t: 'Погашение QR бариста', d: 'Один скан помечает купон использованным.' },
    { t: 'Аналитика и защита', d: 'Источники, воронка и проверки до выдачи купона.' },
    { t: 'POS и соцсети к запуску', d: 'Стаканчик, тейбл-тент, касса и рамки историй с тем же QR.' },
  ],
  closeH: 'Нужна промо-игра для вашего бренда?',
  close: 'Расскажите про акцию. Я предложу механику, объём и сроки.',
};

const ua: Pitch = {
  title: 'Як перетворити стаканчик кави на CRM-канал у Telegram',
  sub: 'Концепт-кейс вигаданої мережі ROVA Coffee. Один QR, гра на 30 секунд, купон у чаті й гість, якому бренд може написати знову.',
  pills: ['Гра 30 секунд', 'Без встановлення', 'Своя база в Telegram'],
  heroAlt: 'Три телефони: старт ROVA Daily Cup, раунд із відкритим стаканом і золотий купон.',
  posAlt: 'Стакан ROVA на стійці кав’ярні поруч із тейбл-тентом і QR-кодом.',
  posCap: 'Наведіть телефон на табличку або натисніть «Грати в демо». QR на цьому фото відкриває гру.',
  failH: 'Чому звична лояльність буксує',
  fail: ['Пластикові картки губляться.', 'Окремий застосунок майже ніхто не ставить.', 'Пряма знижка здешевлює каву.'],
  worksH: 'Як влаштована ROVA Daily Cup',
  works: ['QR на стаканчику, на чеку й біля каси.', 'Гра відкривається в Telegram. Нічого ставити не треба.', 'База зі згодою на повідомлення належить бренду.'],
  stepsH: 'Від стійки до наступного візиту',
  steps: [
    { t: 'Скан QR', d: 'Діплінк startapp позначає кав’ярню, стаканчик або рекламу.' },
    { t: 'Гра 30 с', d: 'Короткий раунд у Telegram Mini App. Нічого ставити не треба.' },
    { t: 'Купон із QR', d: 'Bronze, Silver або Gold одразу в чаті. Бариста сканує його один раз.' },
    { t: 'Бот повертає', d: 'Нагадування за 6 годин до кінця строку, тижневий розіграш Gold і запрошення друга.' },
  ],
  dashKicker: 'Демо-дані · приклад дашборду KPI',
  dashTitle: 'Що може виміряти маркетинг-директор',
  dashNote: 'Цифри для макета. Це не кампанія і не результат.',
  funnelH: 'Від скану QR до погашеного купона',
  channelsH: 'Звідки приходять скани',
  kpiH: 'KPI на тій самій панелі',
  labels: {
    scans: 'Скани QR', started: 'Почали гру', finished: 'Дограли 30 с', redeemed: 'Погасили купон',
    cup: 'QR на стаканчику', tent: 'Тейбл-тент', stories: 'Історії в Instagram',
    d2: 'Повернення на 2-й день', d7: 'Повернення на 7-й день', receipt: 'Спроби з чека', friends: 'Запрошення друзів', optout: 'Частка відписок',
  },
  ownH: 'Що лишається бізнесу',
  own: [
    'Пряма лінія через бота, лише до тих, хто погодився на повідомлення.',
    'Перевірки спроб, балів і купонів на сервері. Приз вирішує не телефон.',
    'Код із чека і купон спрацьовують один раз.',
  ],
  deliverH: 'Що я роблю',
  deliver: [
    { t: 'Концепція і механіка', d: 'Мета, шлях, призи і правила.' },
    { t: 'UI у Figma і 3D', d: 'Екрани, стани, стакан, інгредієнти і медаль.' },
    { t: 'Бот і Mini App', d: 'Чат, гра на 30 секунд і купон у переписці.' },
    { t: 'Погашення QR бариста', d: 'Один скан позначає купон використаним.' },
    { t: 'Аналітика і захист', d: 'Джерела, лійка і перевірки до видачі купона.' },
    { t: 'POS і соцмережі до запуску', d: 'Стаканчик, тейбл-тент, каса і рамки історій із тим самим QR.' },
  ],
  closeH: 'Потрібна промо-гра для вашого бренду?',
  close: 'Розкажіть про акцію. Я запропоную механіку, обсяг і строки.',
};

const pl: Pitch = {
  title: 'Jak zamienić kubek kawy w kanał CRM na Telegramie',
  sub: 'Case koncepcyjny wymyślonej sieci ROVA Coffee. Jeden QR, gra na 30 sekund, kupon na czacie i gość, do którego marka może napisać ponownie.',
  pills: ['Gra 30 sekund', 'Bez instalacji', 'Własna baza na Telegramie'],
  heroAlt: 'Trzy telefony: start ROVA Daily Cup, runda z otwartym kubkiem i złoty kupon.',
  posAlt: 'Kubek ROVA na ladzie kawiarni obok tabliczki z kodem QR.',
  posCap: 'Skieruj telefon na tabliczkę albo stuknij «Zagraj w demo». QR na tym zdjęciu otwiera grę.',
  failH: 'Dlaczego zwykła lojalność staje',
  fail: ['Plastikowe karty giną.', 'Osobnej aplikacji prawie nikt nie instaluje.', 'Zwykły rabat sprawia, że kawa wygląda tanio.'],
  worksH: 'Jak działa ROVA Daily Cup',
  works: ['QR na kubku, na paragonie i przy ladzie.', 'Gra otwiera się w Telegramie. Nic do instalacji.', 'Baza ze zgodą na wiadomości należy do marki.'],
  stepsH: 'Od lady do następnej wizyty',
  steps: [
    { t: 'Skan QR', d: 'Deep link startapp oznacza kawiarnię, kubek albo reklamę.' },
    { t: 'Gra 30 s', d: 'Krótka runda w Telegram Mini App. Nic do instalacji.' },
    { t: 'Kupon z QR', d: 'Bronze, Silver albo Gold od razu na czacie. Barista skanuje go raz.' },
    { t: 'Bot sprowadza z powrotem', d: 'Przypomnienie 6 godzin przed końcem, tygodniowe losowanie Gold i zaproszenie znajomego.' },
  ],
  dashKicker: 'Dane demo · podgląd dashboardu KPI',
  dashTitle: 'Co może zmierzyć dyrektor marketingu',
  dashNote: 'Liczby poglądowe. To nie jest kampania i nie jest wynik.',
  funnelH: 'Od skanu QR do zrealizowanego kuponu',
  channelsH: 'Skąd przychodzą skany',
  kpiH: 'KPI na tym samym panelu',
  labels: {
    scans: 'Skany QR', started: 'Start gry', finished: 'Dokończone 30 s', redeemed: 'Zrealizowany kupon',
    cup: 'QR na kubku', tent: 'Tabliczka', stories: 'Relacje na Instagramie',
    d2: 'Powrót w dniu 2', d7: 'Powrót w dniu 7', receipt: 'Próby z paragonu', friends: 'Polecenia znajomych', optout: 'Udział rezygnacji',
  },
  ownH: 'Co zostaje przy biznesie',
  own: [
    'Bezpośrednia linia przez bota, tylko do gości, którzy zgodzili się na wiadomości.',
    'Kontrola prób, punktów i kuponów na serwerze. Nagrody nie przyznaje telefon.',
    'Kod z paragonu i kupon działają raz.',
  ],
  deliverH: 'Zakres',
  deliver: [
    { t: 'Koncepcja i mechanika', d: 'Cel, ścieżka, nagrody i zasady.' },
    { t: 'UI w Figmie i 3D', d: 'Ekrany, stany, kubek, składniki i medal.' },
    { t: 'Bot i Mini App', d: 'Czat, gra na 30 sekund i kupon w wątku.' },
    { t: 'Realizacja QR dla baristy', d: 'Jeden skan oznacza kupon jako użyty.' },
    { t: 'Analityka i ochrona', d: 'Źródła, lejek i kontrole przed wydaniem kuponu.' },
    { t: 'POS i social na start', d: 'Kubek, tabliczka, lada i ramki relacji z tym samym QR.' },
  ],
  closeH: 'Potrzebujesz gry promo dla swojej marki?',
  close: 'Opowiedz o kampanii. Zaproponuję mechanikę, zakres i termin.',
};

export const ROVA_PITCH: Record<Lang, Pitch> = { en, ru, ua, pl };

export const DEMO_FUNNEL = [
  { id: 'scans' as const, n: '1 280', w: 100 },
  { id: 'started' as const, n: '860', w: 67 },
  { id: 'finished' as const, n: '640', w: 50 },
  { id: 'redeemed' as const, n: '210', w: 16 },
];
export const DEMO_CHANNELS = [
  { id: 'cup' as const, n: '720', w: 100 },
  { id: 'tent' as const, n: '340', w: 47 },
  { id: 'stories' as const, n: '220', w: 31 },
];
export const DEMO_KPIS = [
  { id: 'd2' as const, n: '18%' },
  { id: 'd7' as const, n: '9%' },
  { id: 'receipt' as const, n: '140' },
  { id: 'friends' as const, n: '64' },
  { id: 'optout' as const, n: '4%' },
];
