import type { Lang } from './translations';

interface UI {
  hero: string; current: string; details: string; back: string; selected: string;
  soundOn: string; soundOff: string; overview: string; decisions: string; stack: string;
  screenshot: string; branding: string; proof: string;
  notFound: string; notFoundText: string; home: string;
  engineering: Record<string, { title: string; text: string }[]>;
}
export const UI: Record<Lang, UI> = {
  en: {
    hero: 'I build Android apps and the systems behind them.', current: 'Currently at Tarmoqda',
    details: 'View details', back: 'All projects', selected: 'Selected work',
    soundOn: 'Mute sound', soundOff: 'Enable sound', overview: 'Architecture overview',
    decisions: 'Engineering approach', stack: 'Technology stack', screenshot: 'Application screenshot',
    branding: 'Project branding', proof: 'Applied in real projects',
    notFound: 'Page not found', notFoundText: 'This address does not match a portfolio page.', home: 'Back to home',
    engineering: {
      'mediasniffer-pro': [
        { title: 'Browser to desktop', text: 'A Manifest V3 extension discovers media in page elements and network activity. Native Messaging connects it to an Electron companion through shared TypeScript contracts and runtime validation.' },
        { title: 'Persistent local workflows', text: 'SQLite stores desktop jobs independently of browser tabs. Direct HTTP recovery checks source validators; yt-dlp and FFmpeg handle supported extraction and processing workflows locally.' },
        { title: 'Explicit boundaries', text: 'Site sessions require per-origin consent and are temporary. Private jobs skip persisted history. Protected sources are rejected, and preview distribution is clearly separated from full platform certification.' },
      ],
      tarmoqda: [
        { title: 'Shared mobile logic', text: 'Kotlin Multiplatform shares business logic across supported platforms. My work connects application state, authentication, networking, and reusable mobile components.' },
        { title: 'API collaboration', text: 'I work with backend engineers on request/response contracts and integration issues, keeping mobile behavior aligned with the wider product.' },
        { title: 'Engineering oversight', text: 'AI-assisted agents support implementation, analysis, and refactoring. Architecture and final implementation remain engineering responsibilities.' },
      ],
      cardlens: [
        { title: 'On-device recognition', text: 'CameraX handles capture and ML Kit reads text locally. A review step lets users correct extracted fields before saving a contact, rather than treating OCR output as final.' },
        { title: 'Local data, reactive screens', text: 'Room persists contacts and follow-ups. Coroutines and Flow feed ViewModel state into Compose screens, with explicit user actions and Koin dependency injection.' },
        { title: 'From a scan to a follow-up', text: 'WorkManager schedules reminder notifications, while contact status and completion tracking support the next conversation. CSV export lets users take their contact data with them.' },
      ],
      pic2pdf: [
        { title: 'On-device conversion', text: 'Image-to-PDF conversion runs offline. Users can create documents without uploading images to an online conversion service.' },
        { title: 'A complete local workflow', text: 'The application combines a mobile interface, PDF generation, and local file management, and is published on Google Play.' },
      ],
      mydoners: [
        { title: 'Connected operations', text: 'React customer/admin interfaces, an Android kitchen display, and a Telegram courier bot connect to the ordering backend.' },
        { title: 'Real-time order flow', text: 'The Bun/Express/TypeScript backend uses PostgreSQL, Redis, and Socket.io to support orders, history, and real-time status across the system.' },
        { title: 'Beyond the application', text: 'My contribution extends to Docker, Nginx, VPS deployment, CI deployment, and database backups.' },
      ],
    },
  },
  uz: {
    hero: 'Android ilovalari va ularni qo‘llab-quvvatlovchi tizimlarni yarataman.', current: 'Hozir Tarmoqda’da',
    details: 'Batafsil', back: 'Barcha loyihalar', selected: 'Tanlangan loyihalar',
    soundOn: 'Ovozni o‘chirish', soundOff: 'Ovozni yoqish', overview: 'Arxitektura ko‘rinishi',
    decisions: 'Muhandislik yondashuvi', stack: 'Texnologiyalar', screenshot: 'Ilova skrinshoti',
    branding: 'Loyiha brendi', proof: 'Amaliy loyihalarda qo‘llanishi',
    notFound: 'Sahifa topilmadi', notFoundText: 'Bu manzilga mos portfolio sahifasi mavjud emas.', home: 'Bosh sahifaga',
    engineering: {
      'mediasniffer-pro': [
        { title: 'Brauzerdan desktop dasturga', text: 'Manifest V3 kengaytmasi sahifa elementlari va tarmoq faolligidan media fayllarni aniqlaydi. Native Messaging uni umumiy TypeScript shartnomalari va ishlash vaqtidagi tekshiruvlar orqali Electron dasturiga ulaydi.' },
        { title: 'Saqlanadigan lokal jarayonlar', text: 'SQLite desktop vazifalarini brauzer varaqlaridan mustaqil saqlaydi. To‘g‘ridan-to‘g‘ri HTTP yuklamalarini davom ettirishda manba validatorlari tekshiriladi; yt-dlp va FFmpeg mos yuklash hamda qayta ishlash jarayonlarini lokal bajaradi.' },
        { title: 'Aniq chegaralar', text: 'Sayt sessiyalari har bir origin uchun alohida rozilikni talab qiladi va vaqtinchalik saqlanadi. Maxfiy vazifalar doimiy tarixga yozilmaydi. Himoyalangan manbalar rad etiladi; dastlabki tarqatish platformalarning to‘liq sertifikatlanishini anglatmaydi.' },
      ],
      tarmoqda: [
        { title: 'Umumiy mobil mantiq', text: 'Kotlin Multiplatform biznes mantiqini qo‘llab-quvvatlanadigan platformalar o‘rtasida ulashadi. Ishim ilova holati, autentifikatsiya, tarmoq va qayta ishlatiladigan mobil komponentlarni qamrab oladi.' },
        { title: 'API bo‘yicha hamkorlik', text: 'Backend muhandislari bilan so‘rov/javob shartnomalari va integratsiya muammolari ustida ishlab, mobil ilovani umumiy mahsulotga moslashtiraman.' },
        { title: 'Muhandislik nazorati', text: 'AI agentlari ishlab chiqish, tahlil va refaktoringga yordam beradi. Arxitektura va yakuniy yechim uchun muhandislik mas’uliyati saqlanadi.' },
      ],
      cardlens: [
        { title: 'Matnni qurilmada tanish', text: 'CameraX suratga olishni boshqaradi, ML Kit esa matnni lokal taniydi. Foydalanuvchi OCR natijasini yakuniy deb qabul qilmasdan, kontaktni saqlashdan oldin maydonlarni tekshirishi va tuzatishi mumkin.' },
        { title: 'Lokal ma’lumotlar va reaktiv ekranlar', text: 'Room kontaktlar va eslatmalarni saqlaydi. Coroutines va Flow orqali ViewModel holati Compose ekranlariga uzatiladi; foydalanuvchi amallari aniq ajratilgan, bog‘liqliklar Koin bilan boshqariladi.' },
        { title: 'Skanerdan keyingi muloqotgacha', text: 'WorkManager eslatma bildirishnomalarini rejalashtiradi, kontakt holati va bajarilgan eslatmalar esa keyingi muloqotni kuzatishga yordam beradi. CSV eksporti kontakt ma’lumotlarini boshqa joyda ishlatish imkonini beradi.' },
      ],
      pic2pdf: [
        { title: 'Qurilmada konvertatsiya', text: 'Rasmlarni PDF’ga aylantirish oflayn bajariladi. Foydalanuvchi rasmlarni onlayn xizmatga yuklamasdan hujjat yaratishi mumkin.' },
        { title: 'To‘liq lokal jarayon', text: 'Ilova mobil interfeys, PDF yaratish va lokal fayllarni boshqarishni birlashtiradi. Google Play’da nashr qilingan.' },
      ],
      mydoners: [
        { title: 'Bog‘langan jarayonlar', text: 'React mijoz va administrator interfeyslari, Android oshxona ekrani va Telegram kuryer boti buyurtma backendiga ulanadi.' },
        { title: 'Real vaqtdagi buyurtmalar', text: 'Bun/Express/TypeScript backendi PostgreSQL, Redis va Socket.io orqali buyurtmalar, tarix va real vaqtdagi holatlarni qo‘llab-quvvatlaydi.' },
        { title: 'Ilovadan tashqarida', text: 'Hissam Docker, Nginx, VPS’ga joylashtirish, CI orqali joylashtirish va ma’lumotlar bazasini zaxiralashni ham qamrab oladi.' },
      ],
    },
  },
  ru: {
    hero: 'Создаю Android-приложения и системы, на которых они работают.', current: 'Сейчас в Tarmoqda',
    details: 'Подробнее', back: 'Все проекты', selected: 'Избранные проекты',
    soundOn: 'Выключить звук', soundOff: 'Включить звук', overview: 'Обзор архитектуры',
    decisions: 'Инженерный подход', stack: 'Технологии', screenshot: 'Скриншот приложения',
    branding: 'Брендинг проекта', proof: 'Применение в реальных проектах',
    notFound: 'Страница не найдена', notFoundText: 'По этому адресу нет страницы портфолио.', home: 'На главную',
    engineering: {
      'mediasniffer-pro': [
        { title: 'От браузера к desktop', text: 'Расширение Manifest V3 обнаруживает медиа в элементах страницы и сетевой активности. Native Messaging связывает его с Electron-приложением через общие TypeScript-контракты и проверку данных во время выполнения.' },
        { title: 'Сохраняемые локальные процессы', text: 'SQLite хранит desktop-задачи независимо от вкладок браузера. Возобновление прямых HTTP-загрузок проверяет валидаторы источника; yt-dlp и FFmpeg выполняют поддерживаемое извлечение и обработку локально.' },
        { title: 'Явные ограничения', text: 'Доступ к сессии требует согласия для каждого origin и предоставляется временно. Приватные задачи не сохраняются в истории. Защищённые источники отклоняются, а предварительное распространение не означает полной сертификации платформ.' },
      ],
      tarmoqda: [
        { title: 'Общая мобильная логика', text: 'Kotlin Multiplatform позволяет использовать общую бизнес-логику на поддерживаемых платформах. Моя работа охватывает состояние приложения, аутентификацию, сеть и переиспользуемые мобильные компоненты.' },
        { title: 'Совместная работа над API', text: 'Работаю с backend-инженерами над контрактами запросов и ответов и проблемами интеграции, согласуя мобильное приложение с продуктом в целом.' },
        { title: 'Инженерный контроль', text: 'AI-агенты помогают в реализации, анализе и рефакторинге. Ответственность за архитектуру и итоговую реализацию остаётся у инженера.' },
      ],
      cardlens: [
        { title: 'Распознавание на устройстве', text: 'CameraX отвечает за съёмку, а ML Kit распознаёт текст локально. Перед сохранением пользователь проверяет и исправляет поля, не полагаясь безоговорочно на результат OCR.' },
        { title: 'Локальные данные и реактивный интерфейс', text: 'Room хранит контакты и напоминания. Coroutines и Flow передают состояние ViewModel в Compose-экраны; действия пользователя выделены явно, а зависимости управляются через Koin.' },
        { title: 'От визитки к следующему разговору', text: 'WorkManager планирует уведомления, а статусы контактов и отметки о выполнении помогают отслеживать повторную связь. Экспорт в CSV позволяет использовать данные контактов за пределами приложения.' },
      ],
      pic2pdf: [
        { title: 'Конвертация на устройстве', text: 'Преобразование изображений в PDF работает офлайн. Пользователи создают документы без загрузки изображений в онлайн-сервис.' },
        { title: 'Полный локальный процесс', text: 'Приложение объединяет мобильный интерфейс, генерацию PDF и управление локальными файлами. Опубликовано в Google Play.' },
      ],
      mydoners: [
        { title: 'Связанные процессы', text: 'React-интерфейсы клиентов и администраторов, Android-экран кухни и Telegram-бот курьеров подключены к backend заказов.' },
        { title: 'Заказы в реальном времени', text: 'Backend на Bun/Express/TypeScript использует PostgreSQL, Redis и Socket.io для заказов, истории и статусов в реальном времени.' },
        { title: 'За пределами приложения', text: 'Мой вклад также включает Docker, Nginx, развёртывание на VPS, CI-деплой и резервное копирование базы данных.' },
      ],
    },
  },
};
