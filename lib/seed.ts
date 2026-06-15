import { initDb, getDb } from "./db";

const CASES = [
  {
    name: "WiFi-Pay / BusLink",
    desc: "Платная Wi-Fi инфраструктура для автобусов Астаны. 23 роутера MikroTik, WireGuard, captive portal, FreedomPay + Kaspi.",
    tag: "Инфраструктура + платежи",
    stats: ["989 390 ₸ выручки", "1 182 оплаты", "23 автобуса"],
    href: "/wifipay",
    featured: true,
    sort_order: 0,
  },
  {
    name: "ARCMET — arcmet.kz",
    desc: "E-commerce для поставщика строительных материалов. Каталог 90+ позиций, корзина, заказы, Excel-импорт, полная админка.",
    tag: "E-commerce + mini CRM",
    stats: ["90+ позиций", "Excel-импорт", "Полная CRM"],
    href: "/ecommerce",
    featured: false,
    sort_order: 1,
  },
  {
    name: "ADM Mebel",
    desc: "Мебельная витрина с mini CRM. Prisma, управление контентом и заказами из админки.",
    tag: "E-commerce + CRM",
    stats: ["Prisma ORM", "Управление заказами", "Каталог"],
    href: "/ecommerce",
    featured: false,
    sort_order: 2,
  },
  {
    name: "Voice of Mentors — voiceofmentors.kz",
    desc: "Медиаплатформа для менторов. Next.js, SSR, полное SEO: динамические метатеги, JSON-LD, sitemap. Статьи в топе Google.",
    tag: "Контентная платформа + SEO",
    stats: ["1-е место в Google", "SSR", "JSON-LD разметка"],
    href: "/seo",
    featured: false,
    sort_order: 3,
  },
  {
    name: "Aquatech-service.kz",
    desc: "Корпоративный сайт с каталогом строительных материалов. SEO, Яндекс.Метрика. 539 просмотров, 61 переход из поисковых систем.",
    tag: "Корп. сайт + каталог",
    stats: ["539 просмотров", "61 переход из поиска"],
    href: "/landing",
    featured: false,
    sort_order: 4,
  },
  {
    name: "Profit Senim — profitsenim.kz",
    desc: "Корпоративный сайт для сервисной компании. SEO оптимизация, индексируется в Google с первого дня.",
    tag: "Корп. сайт + SEO",
    stats: ["Индексируется в Google", "SEO с первого дня"],
    href: "/landing",
    featured: false,
    sort_order: 5,
  },
  {
    name: "Vashe Nebo",
    desc: "Лендинг для компании по натяжным потолкам. Презентация услуг, портфолио работ, контакты и быстрые заявки.",
    tag: "Лендинг",
    stats: ["Mobile first", "Быстрые заявки"],
    href: "/landing",
    featured: false,
    sort_order: 6,
  },
  {
    name: "QAZ ZHIHAZ",
    desc: "Сайт мебельного центра. Категории, отзывы, видео-кейсы, контакты. Яндекс.Метрика.",
    tag: "Корп. сайт + аналитика",
    stats: ["Видео-кейсы", "Яндекс.Метрика"],
    href: "/landing",
    featured: false,
    sort_order: 7,
  },
  {
    name: "PersonalCloud",
    desc: "Личное облако на базе Nextcloud. Установка на ПК клиента, Cloudflare tunnel, лаунчер для управления.",
    tag: "Собственный продукт",
    stats: ["Cloudflare tunnel", "Автозапуск", "100% конфиденциально"],
    href: "/personalcloud",
    featured: false,
    sort_order: 8,
  },
];

const BLOG_STUBS = [
  {
    title: "Как выбрать разработчика сайта в Казахстане",
    slug: "kak-vybrat-razrabotchika-sajta-v-kazakhstane",
    excerpt:
      "На что смотреть при выборе веб-разработчика: портфолио, стек, реальные кейсы и красные флаги. Практический чеклист для бизнеса.",
    content:
      "# Как выбрать разработчика сайта в Казахстане\n\nЗдесь будет статья о том, на что обращать внимание при выборе разработчика.\n\n## Что важно проверить\n\n- Реальное портфолио с живыми ссылками\n- Технический стек\n- Опыт SEO-оптимизации\n- Сроки и условия поддержки\n",
    published: false,
  },
  {
    title: "Как подключить Kaspi Pay к своему сайту",
    slug: "kak-podklyuchit-kaspi-pay-k-saitu",
    excerpt:
      "Пошаговое руководство по интеграции Kaspi Pay: получение API-ключей, настройка webhook, тестовый режим и запуск в продакшен.",
    content:
      "# Как подключить Kaspi Pay к своему сайту\n\nЗдесь будет статья о подключении Kaspi Pay.\n\n## Шаги интеграции\n\n1. Регистрация в Kaspi Business\n2. Получение API-ключей\n3. Настройка callback URL\n4. Тестирование оплаты\n",
    published: false,
  },
  {
    title: "SEO для малого бизнеса в Казахстане — с чего начать",
    slug: "seo-dlya-malogo-biznesa-v-kazakhstane",
    excerpt:
      "Базовый чеклист SEO для малого бизнеса: title и description, Google Search Console, ключевые слова и первые шаги к позициям в Google.",
    content:
      "# SEO для малого бизнеса в Казахстане\n\nЗдесь будет статья о базовом SEO для малого бизнеса.\n\n## Первые шаги\n\n- Настройка Google Search Console\n- Заполнение title и description\n- Создание sitemap.xml\n- Работа с ключевыми словами\n",
    published: false,
  },
  {
    title: "Nextcloud vs Google Drive — зачем бизнесу своё облако",
    slug: "nextcloud-vs-google-drive",
    excerpt:
      "Сравниваем Nextcloud и Google Drive по конфиденциальности, стоимости и функциям. Когда стоит поднять собственное облако.",
    content:
      "# Nextcloud vs Google Drive\n\nЗдесь будет сравнение Nextcloud и Google Drive.\n\n## Ключевые отличия\n\n- Конфиденциальность данных\n- Стоимость хранения\n- Управление доступом\n- Интеграции\n",
    published: false,
  },
  {
    title: "Как попасть в топ Google без бюджета на рекламу",
    slug: "kak-popast-v-top-google-bez-reklamy",
    excerpt:
      "Органическое SEO работает: правильная структура сайта, технические метатеги, JSON-LD и регулярные статьи — реальный пример voiceofmentors.kz.",
    content:
      "# Как попасть в топ Google без бюджета на рекламу\n\nЗдесь будет статья о бесплатном продвижении в Google.\n\n## Что даёт результат\n\n- Технический SEO: title, description, H1\n- JSON-LD структурированные данные\n- SSR для индексации\n- Регулярный контент в блоге\n",
    published: false,
  },
];

async function seed() {
  await initDb();
  const db = getDb();

  // Seed cases
  const existingCases = await db.execute("SELECT COUNT(*) as cnt FROM cases");
  if (Number(existingCases.rows[0].cnt) > 0) {
    console.log("Cases already seeded, skipping.");
  } else {
    for (const c of CASES) {
      await db.execute({
        sql: "INSERT INTO cases (name, desc, tag, stats, href, featured, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)",
        args: [c.name, c.desc, c.tag, JSON.stringify(c.stats), c.href, c.featured ? 1 : 0, c.sort_order],
      });
    }
    console.log(`Seeded ${CASES.length} cases.`);
  }

  // Seed blog stubs
  const existingPosts = await db.execute("SELECT COUNT(*) as cnt FROM blog_posts");
  if (Number(existingPosts.rows[0].cnt) > 0) {
    console.log("Blog posts already seeded, skipping.");
  } else {
    for (const p of BLOG_STUBS) {
      await db.execute({
        sql: "INSERT INTO blog_posts (title, slug, excerpt, content, published) VALUES (?, ?, ?, ?, ?)",
        args: [p.title, p.slug, p.excerpt, p.content, p.published ? 1 : 0],
      });
    }
    console.log(`Seeded ${BLOG_STUBS.length} blog stubs.`);
  }
}

seed().catch(console.error);
