/* ═══════════════════════════════════════════════════════════════════════
   elvladislavo — copy in PL / EN / RU
   ───────────────────────────────────────────────────────────────────────
   Every visible string, keyed by data-i18n / data-i18n-html /
   data-i18n-alt in the markup. EN is the fallback for a missing key.
   META holds the per-language <title>, description and OG locale.
   ═══════════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  var COPY = {
    en: {
      'a11y.skip': 'Skip to content', 'a11y.loading': 'Loading', 'a11y.menu': 'Menu',

      'nav.work': 'Work', 'nav.services': 'Services',
      'nav.pricing': 'Pricing', 'nav.contact': 'Contact',

      'hero.eyebrow': 'Independent website studio',
      'hero.title': 'Websites for <em>sensible</em> money.',
      'hero.lede': 'I handle the site from design to launch, so you only pay for the work on it.',
      'hero.cta1': 'Describe your project', 'hero.cta2': 'See pricing',
      'hero.m1k': 'Based in', 'hero.m1v': 'Poland',
      'hero.m2k': 'I speak', 'hero.m3k': 'Status', 'hero.m3v': 'Open for projects',
      'hero.scroll': 'Scroll',

      'work.label': 'Selected work',
      'work.title': 'Two real sites. <em>Click them.</em>',
      'work.lede': 'Both sites are live with their clients. The links go straight to them.',
      'work.cat': 'Website', 'work.visit': 'Visit website',
      'work.cursor': 'VIEW ↗',
      'work.alt1': 'Kameralny Barbershop — website screenshot, linking to kameralnybarbershop.pl',
      'work.alt2': 'Zhyvitsa — website screenshot, linking to zhyvitsa.pl',
      'work.p1': 'The barbershop has been cutting in Piątkowo, Poznań, since 2017, previously as Bishop. The site walks people from the old name to the new one and hands booking to Booksy.',
      'work.p2': 'A floristry studio from Warsaw: bouquets, workshops and decorations. Orders come in by phone and email, and Instagram is the gallery.',

      'svc.label': 'Services',
      'svc.title': 'Five ways to <em>start</em>.',
      'svc.note': "Every project is quoted individually. Pick the closest starting point — I'll shape the rest around your case.",
      'svc.n1': 'Business websites', 'svc.d1': 'A few pages: offer, about, contact. You edit the content yourself.',
      'svc.n2': 'Landing pages',     'svc.d2': 'One page for one offer. The whole case and the form in a single scroll.',
      'svc.n3': 'Custom websites',   'svc.d3': 'Your own layout, typeface and motion, chosen for one brand.',
      'svc.n4': 'WooCommerce shops',   'svc.d4': 'I set up the catalogue, the cart and the payments on WordPress.',
      'svc.d4b': 'You run the shop yourself afterwards: add and edit products, handle orders, change content, set up payments and shipping — all from the WordPress dashboard.',
      'svc.n5': 'Redesigns',         'svc.d5': 'Content and URLs stay. I change the look, the mobile version and the load time.',

      'tag.pages': 'Multi-page structure', 'tag.cms': 'Editable content',
      'tag.seo': 'Technical SEO base', 'tag.forms': 'Contact forms', 'tag.resp': 'Responsive design',
      'tag.single': 'Single-page flow', 'tag.cta': 'Clear call to action', 'tag.speed': 'Fast loading',
      'tag.analytics': 'Analytics-ready', 'tag.art': 'Custom visual direction', 'tag.motion': 'Considered motion',
      'tag.hand': 'Hand-written code', 'tag.a11y': 'Accessibility basics', 'tag.cat': 'Product catalogue',
      'tag.cart': 'Shopping cart', 'tag.checkout': 'Checkout', 'tag.pay': 'Payment integration',
      'tag.ship': 'Shipping configuration', 'tag.prod': 'Product management', 'tag.perf': 'Performance optimisation',
      'tag.audit': 'Structure review', 'tag.rebuild': 'Visual rebuild', 'tag.mobile': 'Mobile repair',
      'tag.redir': 'Clean redirects',

      'app.label': 'Scope of work',
      'app.title': 'What you get',
      'app.h1': 'Design',      'app.p1': 'I set the visual direction from scratch',
      'app.h2': 'Code',        'app.p2': 'Semantic HTML and orderly CSS',
      'app.h3': 'SEO',         'app.p3': 'I sort out titles, structure and sitemap',
      'app.h4': 'Performance', 'app.p4': 'I optimise images and code size',
      'app.h5': 'Mobile',      'app.p5': 'I start from the mobile layout',
      'app.h6': 'Launch',      'app.p6': 'Files and access stay with you',

      'incl.title': 'Standard where the project calls for it',
      'incl.1': 'Responsive design', 'incl.2': 'Semantic HTML', 'incl.3': 'Heading hierarchy',
      'incl.4': 'SEO titles', 'incl.5': 'Meta descriptions', 'incl.6': 'Canonical URLs',
      'incl.7': 'Open Graph', 'incl.8': 'Image alt text', 'incl.9': 'Optimised images',
      'incl.10': 'webp and avif formats', 'incl.11': 'Lazy loading', 'incl.12': 'Accessibility basics',
      'incl.13': 'Mobile navigation', 'incl.14': 'Favicon', 'incl.15': '404 page',
      'incl.16': 'robots.txt', 'incl.17': 'sitemap.xml', 'incl.18': 'Search Console ready',
      'incl.19': 'Analytics-ready', 'incl.20': 'Schema.org / JSON-LD', 'incl.21': 'Clean redirects',
      'incl.22': 'Security basics', 'incl.23': 'Form validation', 'incl.24': 'Spam protection',
      'incl.25': 'Core Web Vitals',
      'incl.badge': 'Worth saying plainly',
      'incl.body': 'Hosting, domain costs, premium plugins or themes, payment-provider fees and third-party services are not automatically included unless we agree otherwise.',
      'incl.seo': 'SEO here means a strong technical foundation — correct structure, speed and crawlability. Nobody honest can guarantee rankings.',

      'pr.label': 'Pricing',
      'pr.title': 'Starting points, <em>not</em> packages.',
      'pr.n1': 'Landing page', 'pr.n2': 'Business websites',
      'pr.n3': 'WooCommerce shops', 'pr.n4': 'Custom websites', 'pr.n5': 'Redesigns',
      'pr.from': 'from',
      'pr.stat': 'I quote after a conversation. <em>You get the range before we start.</em>',
      'pr.fine': 'Prices are approximate quotes. The final cost depends on the available timeframe, complexity, required functionality, integrations, amount of content and amount of work required.',

      'pc.label': 'Process',
      'pc.title': 'Three steps.',
      'pc.h1': 'Tell me what you need', 'pc.p1': 'You describe the project, I ask about the goal and the budget.',
      'pc.h2': 'Design & build',        'pc.p2': 'I present the layout first, then I write the code.',
      'pc.h3': 'Polish & launch',       'pc.p3': 'I test, fix and move it to your hosting.',

      'ct.label': 'Contact',
      'ct.title': "Have an idea? <em>Let's make it real.</em>",
      'ct.name': 'Name', 'ct.email': 'Email', 'ct.need': 'What do you need?',
      'ct.pick': 'Choose one', 'ct.other': 'Something else', 'ct.msg': 'Message', 'ct.send': 'Send',
      'ct.direct': 'Prefer email?', 'ct.langs': 'Service languages',
      'ct.reply': 'Reply time', 'ct.replyv': 'Usually within one working day.',
      'ct.start': 'Start a project',

      'foot.privacy': 'Privacy Policy', 'foot.made': 'Independent website studio',
      'foot.top': 'Back to top',

      'err.name': 'Please add your name.',
      'err.email': 'Please enter a valid email address.',
      'err.need': 'Pick one option.',
      'err.msg': 'Tell me a little about the project.',
      'form.bad': "Something's missing — check the highlighted fields.",
      'form.sending': 'Preparing your message…',
      'form.ok': 'Your message is ready in your email app — hit send and it’s on its way.',
      'form.fail': 'That didn’t go through. Email hello@elvladislavo.com directly and I’ll pick it up.'
    },

    pl: {
      'a11y.skip': 'Przejdź do treści', 'a11y.loading': 'Ładowanie', 'a11y.menu': 'Menu',

      'nav.work': 'Realizacje', 'nav.services': 'Usługi',
      'nav.pricing': 'Cennik', 'nav.contact': 'Kontakt',

      'hero.eyebrow': 'Niezależne studio stron internetowych',
      'hero.title': 'Strony internetowe za <em>rozsądne</em> pieniądze.',
      'hero.lede': 'Zajmuję się stroną od projektu po wdrożenie, więc płacisz tylko za pracę nad nią.',
      'hero.cta1': 'Opisz projekt', 'hero.cta2': 'Zobacz ceny',
      'hero.m1k': 'Lokalizacja', 'hero.m1v': 'Polska',
      'hero.m2k': 'Rozmawiam w', 'hero.m3k': 'Status', 'hero.m3v': 'Przyjmuję projekty',
      'hero.scroll': 'Przewiń',

      'work.label': 'Wybrane realizacje',
      'work.title': 'Dwie prawdziwe strony. <em>Kliknij.</em>',
      'work.lede': 'Obie strony pracują u klientów. Linki prowadzą prosto do nich.',
      'work.cat': 'Strona internetowa', 'work.visit': 'Zobacz stronę',
      'work.cursor': 'ZOBACZ ↗',
      'work.alt1': 'Kameralny Barbershop — zrzut strony internetowej, prowadzi do kameralnybarbershop.pl',
      'work.alt2': 'Zhyvitsa — zrzut strony internetowej, prowadzi do zhyvitsa.pl',
      'work.p1': 'Barbershop tnie na poznańskim Piątkowie od 2017 roku, wcześniej jako Bishop. Strona przeprowadza klientów ze starej nazwy na nową, a rezerwację oddaje do Booksy.',
      'work.p2': 'Pracownia florystyczna z Warszawy: bukiety, warsztaty i dekoracje. Zamówienia przyjmuje telefonicznie i mailowo, a galerią jest Instagram.',

      'svc.label': 'Usługi',
      'svc.title': 'Pięć sposobów, żeby <em>zacząć</em>.',
      'svc.note': 'Każdy projekt wyceniam indywidualnie. Wybierz najbliższy punkt wyjścia — resztę dopasuję do Twojego przypadku.',
      'svc.n1': 'Strony dla firm',  'svc.d1': 'Kilka podstron: oferta, o firmie, kontakt. Treści zmieniasz samodzielnie.',
      'svc.n2': 'Landing page',     'svc.d2': 'Jedna strona pod jedną ofertę. Cała treść i formularz w jednym przewinięciu.',
      'svc.n3': 'Strony autorskie', 'svc.d3': 'Własny układ, krój pisma i animacje, dobrane pod jedną markę.',
      'svc.n4': 'Sklepy WooCommerce', 'svc.d4': 'Katalog, koszyk i płatności uruchamiam na WordPressie.',
      'svc.d4b': 'Sklep prowadzisz potem samodzielnie: dodajesz i edytujesz produkty, obsługujesz zamówienia, zmieniasz treści, ustawiasz płatności i wysyłkę — wszystko z panelu WordPressa.',
      'svc.n5': 'Redesign',         'svc.d5': 'Treści i adresy zostają. Zmieniam wygląd, wersję mobilną i czas ładowania.',

      'tag.pages': 'Struktura wielostronicowa', 'tag.cms': 'Edytowalne treści',
      'tag.seo': 'Techniczna baza SEO', 'tag.forms': 'Formularze kontaktowe', 'tag.resp': 'Responsywny design',
      'tag.single': 'Jedna strona', 'tag.cta': 'Jasne wezwanie do działania', 'tag.speed': 'Szybkie ładowanie',
      'tag.analytics': 'Gotowe pod analitykę', 'tag.art': 'Autorski kierunek wizualny', 'tag.motion': 'Przemyślana animacja',
      'tag.hand': 'Kod pisany ręcznie', 'tag.a11y': 'Podstawy dostępności', 'tag.cat': 'Katalog produktów',
      'tag.cart': 'Koszyk', 'tag.checkout': 'Proces zakupowy', 'tag.pay': 'Integracja płatności',
      'tag.ship': 'Konfiguracja wysyłki', 'tag.prod': 'Zarządzanie produktami', 'tag.perf': 'Optymalizacja wydajności',
      'tag.audit': 'Przegląd struktury', 'tag.rebuild': 'Przebudowa wizualna', 'tag.mobile': 'Naprawa wersji mobilnej',
      'tag.redir': 'Czyste przekierowania',

      'app.label': 'Zakres prac',
      'app.title': 'Co dostajesz',
      'app.h1': 'Design',     'app.p1': 'Kierunek wizualny ustalam od zera',
      'app.h2': 'Kod',        'app.p2': 'Semantyczny HTML i uporządkowany CSS',
      'app.h3': 'SEO',        'app.p3': 'Porządkuję tytuły, strukturę i mapę strony',
      'app.h4': 'Wydajność',  'app.p4': 'Optymalizuję obrazy i rozmiar kodu',
      'app.h5': 'Mobile',     'app.p5': 'Projektowanie zaczynam od wersji mobilnej',
      'app.h6': 'Wdrożenie',  'app.p6': 'Pliki i dostępy zostają u Ciebie',

      'incl.title': 'Standard tam, gdzie projekt tego wymaga',
      'incl.1': 'Responsywny design', 'incl.2': 'Semantyczny HTML', 'incl.3': 'Hierarchia nagłówków',
      'incl.4': 'Tytuły SEO', 'incl.5': 'Meta description', 'incl.6': 'Adresy kanoniczne',
      'incl.7': 'Open Graph', 'incl.8': 'Atrybuty alt', 'incl.9': 'Zoptymalizowane obrazy',
      'incl.10': 'Formaty webp i avif', 'incl.11': 'Lazy loading', 'incl.12': 'Podstawy dostępności',
      'incl.13': 'Nawigacja mobilna', 'incl.14': 'Favicon', 'incl.15': 'Strona 404',
      'incl.16': 'robots.txt', 'incl.17': 'sitemap.xml', 'incl.18': 'Gotowe pod Search Console',
      'incl.19': 'Gotowe pod analitykę', 'incl.20': 'Schema.org / JSON-LD', 'incl.21': 'Czyste przekierowania',
      'incl.22': 'Podstawy bezpieczeństwa', 'incl.23': 'Walidacja formularzy', 'incl.24': 'Ochrona przed spamem',
      'incl.25': 'Core Web Vitals',
      'incl.badge': 'Warto powiedzieć wprost',
      'incl.body': 'Hosting, koszty domeny, płatne wtyczki i motywy, prowizje operatorów płatności oraz usługi zewnętrzne nie są automatycznie wliczone, chyba że ustalimy inaczej.',
      'incl.seo': 'SEO oznacza tu mocny fundament techniczny — poprawną strukturę, szybkość i indeksowalność. Nikt uczciwy nie zagwarantuje pozycji w wynikach.',

      'pr.label': 'Cennik',
      'pr.title': 'Punkty wyjścia, <em>nie</em> pakiety.',
      'pr.n1': 'Landing page', 'pr.n2': 'Strony dla firm',
      'pr.n3': 'Sklepy WooCommerce', 'pr.n4': 'Strony autorskie', 'pr.n5': 'Redesign',
      'pr.from': 'od',
      'pr.stat': 'Wyceniam po rozmowie. <em>Widełki podaję przed startem.</em>',
      'pr.fine': 'Podane ceny są orientacyjne. Końcowa cena zależy od dostępnego czasu, złożoności projektu, wymaganych funkcji, integracji, ilości treści oraz zakresu prac.',

      'pc.label': 'Proces',
      'pc.title': 'Trzy kroki.',
      'pc.h1': 'Opowiedz, czego potrzebujesz', 'pc.p1': 'Opisujesz projekt, ja pytam o cel i budżet.',
      'pc.h2': 'Projekt i budowa',             'pc.p2': 'Najpierw przedstawiam układ, potem piszę kod.',
      'pc.h3': 'Dopracowanie i publikacja',    'pc.p3': 'Testuję, poprawiam i przenoszę na Twój hosting.',

      'ct.label': 'Kontakt',
      'ct.title': 'Masz pomysł? <em>Zróbmy z niego coś konkretnego.</em>',
      'ct.name': 'Imię', 'ct.email': 'E-mail', 'ct.need': 'Czego potrzebujesz?',
      'ct.pick': 'Wybierz', 'ct.other': 'Coś innego', 'ct.msg': 'Wiadomość', 'ct.send': 'Wyślij',
      'ct.direct': 'Wolisz mail?', 'ct.langs': 'Języki obsługi',
      'ct.reply': 'Czas odpowiedzi', 'ct.replyv': 'Zwykle w ciągu jednego dnia roboczego.',
      'ct.start': 'Zacznijmy projekt',

      'foot.privacy': 'Polityka prywatności', 'foot.made': 'Niezależne studio stron internetowych',
      'foot.top': 'Do góry',

      'err.name': 'Podaj imię.',
      'err.email': 'Podaj poprawny adres e-mail.',
      'err.need': 'Wybierz jedną opcję.',
      'err.msg': 'Napisz kilka słów o projekcie.',
      'form.bad': 'Czegoś brakuje — sprawdź zaznaczone pola.',
      'form.sending': 'Przygotowuję wiadomość…',
      'form.ok': 'Wiadomość czeka w Twoim programie pocztowym — wyślij ją i gotowe.',
      'form.fail': 'Nie udało się wysłać. Napisz bezpośrednio na hello@elvladislavo.com.'
    },
    ru: {
      'a11y.skip': 'Перейти к содержимому', 'a11y.loading': 'Загрузка', 'a11y.menu': 'Меню',

      'nav.work': 'Работы', 'nav.services': 'Услуги',
      'nav.pricing': 'Цены', 'nav.contact': 'Контакты',

      'hero.eyebrow': 'Независимая студия веб-разработки',
      'hero.title': 'Сайты за <em>разумные</em> деньги.',
      'hero.lede': 'Я веду сайт от дизайна до запуска, поэтому вы платите только за работу над ним.',
      'hero.cta1': 'Описать проект', 'hero.cta2': 'Посмотреть цены',
      'hero.m1k': 'Где', 'hero.m1v': 'Польша',
      'hero.m2k': 'Говорю на', 'hero.m3k': 'Статус', 'hero.m3v': 'Беру проекты',
      'hero.scroll': 'Листайте',

      'work.label': 'Избранные работы',
      'work.title': 'Два настоящих сайта. <em>Кликните.</em>',
      'work.lede': 'Оба сайта работают у клиентов. Ссылки ведут прямо на них.',
      'work.cat': 'Сайт', 'work.visit': 'Открыть сайт',
      'work.cursor': 'СМОТРЕТЬ ↗',
      'work.alt1': 'Kameralny Barbershop — скриншот сайта, ссылка на kameralnybarbershop.pl',
      'work.alt2': 'Zhyvitsa — скриншот сайта, ссылка на zhyvitsa.pl',
      'work.p1': 'Барбершоп стрижёт в познанском Пёнткове с 2017 года, раньше под названием Bishop. Сайт переводит клиентов со старого названия на новое, а запись отдаёт в Booksy.',
      'work.p2': 'Флористическая мастерская из Варшавы: букеты, мастер-классы и декор. Заказы принимают по телефону и почте, а галерея — это Instagram.',

      'svc.label': 'Услуги',
      'svc.title': 'Пять способов <em>начать</em>.',
      'svc.note': 'Каждый проект оценивается отдельно. Выберите ближайшую отправную точку — остальное я подстрою под вашу задачу.',
      'svc.n1': 'Сайты для бизнеса', 'svc.d1': 'Несколько страниц: предложение, о компании, контакты. Контент вы редактируете сами.',
      'svc.n2': 'Лендинги',          'svc.d2': 'Одна страница под одно предложение. Вся суть и форма — в одной прокрутке.',
      'svc.n3': 'Индивидуальные сайты', 'svc.d3': 'Своя сетка, шрифт и анимация, подобранные под один бренд.',
      'svc.n4': 'Магазины на WooCommerce', 'svc.d4': 'Настраиваю каталог, корзину и оплату на WordPress.',
      'svc.d4b': 'Потом вы ведёте магазин сами: добавляете и редактируете товары, обрабатываете заказы, меняете контент, настраиваете оплату и доставку — всё из панели WordPress.',
      'svc.n5': 'Редизайн',          'svc.d5': 'Контент и адреса страниц остаются. Я меняю внешний вид, мобильную версию и скорость загрузки.',

      'tag.pages': 'Многостраничная структура', 'tag.cms': 'Редактируемый контент',
      'tag.seo': 'Техническая база SEO', 'tag.forms': 'Формы обратной связи', 'tag.resp': 'Адаптивный дизайн',
      'tag.single': 'Одностраничный сценарий', 'tag.cta': 'Понятный призыв к действию', 'tag.speed': 'Быстрая загрузка',
      'tag.analytics': 'Готовность к аналитике', 'tag.art': 'Собственный визуальный стиль', 'tag.motion': 'Продуманная анимация',
      'tag.hand': 'Код, написанный вручную', 'tag.a11y': 'Базовая доступность', 'tag.cat': 'Каталог товаров',
      'tag.cart': 'Корзина', 'tag.checkout': 'Оформление заказа', 'tag.pay': 'Подключение оплаты',
      'tag.ship': 'Настройка доставки', 'tag.prod': 'Управление товарами', 'tag.perf': 'Оптимизация скорости',
      'tag.audit': 'Аудит структуры', 'tag.rebuild': 'Новый внешний вид', 'tag.mobile': 'Исправление мобильной версии',
      'tag.redir': 'Корректные редиректы',

      'app.label': 'Объём работ',
      'app.title': 'Что вы получаете',
      'app.h1': 'Дизайн',      'app.p1': 'Задаю визуальное направление с нуля',
      'app.h2': 'Код',         'app.p2': 'Семантичный HTML и аккуратный CSS',
      'app.h3': 'SEO',         'app.p3': 'Привожу в порядок заголовки, структуру и карту сайта',
      'app.h4': 'Скорость',    'app.p4': 'Оптимизирую изображения и объём кода',
      'app.h5': 'Мобильные',   'app.p5': 'Начинаю с мобильной версии',
      'app.h6': 'Запуск',      'app.p6': 'Файлы и доступы остаются у вас',

      'incl.title': 'Стандарт там, где он нужен проекту',
      'incl.1': 'Адаптивный дизайн', 'incl.2': 'Семантичный HTML', 'incl.3': 'Иерархия заголовков',
      'incl.4': 'SEO-заголовки', 'incl.5': 'Мета-описания', 'incl.6': 'Канонические URL',
      'incl.7': 'Open Graph', 'incl.8': 'Alt-тексты изображений', 'incl.9': 'Оптимизированные изображения',
      'incl.10': 'Форматы webp и avif', 'incl.11': 'Ленивая загрузка', 'incl.12': 'Базовая доступность',
      'incl.13': 'Мобильная навигация', 'incl.14': 'Favicon', 'incl.15': 'Страница 404',
      'incl.16': 'robots.txt', 'incl.17': 'sitemap.xml', 'incl.18': 'Готовность к Search Console',
      'incl.19': 'Готовность к аналитике', 'incl.20': 'Schema.org / JSON-LD', 'incl.21': 'Корректные редиректы',
      'incl.22': 'Базовая безопасность', 'incl.23': 'Валидация форм', 'incl.24': 'Защита от спама',
      'incl.25': 'Core Web Vitals',
      'incl.badge': 'Скажу прямо',
      'incl.body': 'Хостинг, домен, платные плагины и темы, комиссии платёжных систем и сторонние сервисы не входят в стоимость автоматически, если мы не договорились иначе.',
      'incl.seo': 'SEO здесь — это крепкая техническая основа: правильная структура, скорость и индексируемость. Честно гарантировать позиции в выдаче не может никто.',

      'pr.label': 'Цены',
      'pr.title': 'Отправные точки, <em>а не</em> пакеты.',
      'pr.n1': 'Лендинг', 'pr.n2': 'Сайты для бизнеса',
      'pr.n3': 'Магазины на WooCommerce', 'pr.n4': 'Индивидуальные сайты', 'pr.n5': 'Редизайн',
      'pr.from': 'от',
      'pr.stat': 'Оцениваю после разговора. <em>Вилку цены называю до старта.</em>',
      'pr.fine': 'Цены ориентировочные. Итоговая стоимость зависит от сроков, сложности, нужного функционала, интеграций, объёма контента и объёма работ.',

      'pc.label': 'Процесс',
      'pc.title': 'Три шага.',
      'pc.h1': 'Расскажите, что нужно', 'pc.p1': 'Вы описываете проект, я спрашиваю о цели и бюджете.',
      'pc.h2': 'Дизайн и разработка',    'pc.p2': 'Сначала показываю макет, потом пишу код.',
      'pc.h3': 'Доводка и запуск',       'pc.p3': 'Тестирую, исправляю и переношу на ваш хостинг.',

      'ct.label': 'Контакты',
      'ct.title': 'Есть идея? <em>Давайте воплотим её.</em>',
      'ct.name': 'Имя', 'ct.email': 'Email', 'ct.need': 'Что вам нужно?',
      'ct.pick': 'Выберите вариант', 'ct.other': 'Другое', 'ct.msg': 'Сообщение', 'ct.send': 'Отправить',
      'ct.direct': 'Удобнее по почте?', 'ct.langs': 'Языки общения',
      'ct.reply': 'Время ответа', 'ct.replyv': 'Обычно в течение одного рабочего дня.',
      'ct.start': 'Начать проект',

      'foot.privacy': 'Политика конфиденциальности', 'foot.made': 'Независимая студия веб-разработки',
      'foot.top': 'Наверх',

      'err.name': 'Укажите имя.',
      'err.email': 'Введите корректный адрес электронной почты.',
      'err.need': 'Выберите один вариант.',
      'err.msg': 'Напишите пару слов о проекте.',
      'form.bad': 'Чего-то не хватает — проверьте отмеченные поля.',
      'form.sending': 'Готовлю сообщение…',
      'form.ok': 'Сообщение ждёт в вашем почтовом приложении — нажмите «Отправить», и готово.',
      'form.fail': 'Не удалось отправить. Напишите напрямую на hello@elvladislavo.com — я отвечу.'
    }
  };

  /* The scrolling bands. Proper nouns (WordPress, WooCommerce, Core Web
     Vitals) are the same in both languages; everything else is translated,
     so a Polish visitor never sees an English term drift past. */
  var META = {
    en: {
      title: 'elvladislavo — websites for sensible money',
      desc: "Independent website studio. Websites for companies, landing pages and WooCommerce shops. I design and write the code myself, with no agency in between.",
      locale: 'en_GB', alt: 'pl_PL'
    },
    pl: {
      title: 'elvladislavo — strony internetowe za rozsądne pieniądze',
      desc: 'Niezależne studio stron internetowych. Strony dla firm, landing page i sklepy WooCommerce. Projektuję i piszę kod sam, bez agencji po drodze.',
      locale: 'pl_PL', alt: 'en_GB'
    },
    ru: {
      title: 'elvladislavo — сайты за разумные деньги',
      desc: 'Независимая студия веб-разработки. Сайты для бизнеса, лендинги и магазины на WooCommerce. Дизайн и код делаю сам, без агентства посередине.',
      locale: 'ru_RU', alt: 'en_GB'
    }
  };

  window.ELV_I18N = { COPY: COPY, META: META };
})();
