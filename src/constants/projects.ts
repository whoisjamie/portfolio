import type { Lang } from "./translations";

interface ProjectContent {
  description: string;
  role: string;
  contribution: string;
  features: string[];
}
export interface Project {
  id: string;
  name: string;
  stack: string[];
  status: "active" | "published" | "wip" | "live" | "livePublished";
  year?: number;
  visual: { src: string; kind: 'branding' | 'screenshot' | 'icon' };
  architecture?: string[];
  github?: string;
  demo?: string;
  play?: string;
  telegram?: string;
  content: Record<Lang, ProjectContent>;
}

// Add only confirmed dates, screenshots, and public links. Private repositories
// and unknown URLs intentionally have no link, rather than a placeholder.
export const PROJECTS: Project[] = [
  {
    id: "tarmoqda", name: "Tarmoqda", status: "livePublished",
    visual: { src: '/screenshots/tarmoqda/language.png', kind: 'screenshot' },
    architecture: ['KMP / Compose Multiplatform', 'Ktor / REST APIs', 'Koin / Room'],
    demo: 'https://tarmoqda.uz/',
    // Publication is owner-confirmed and supported by their saved store capture.
    play: 'https://play.google.com/store/apps/details?id=uz.tarmoqda.app&pcampaignid=web_share',
    // Verified against the local TarmoqdaKMP dependency catalog.
    stack: ["Kotlin", "Kotlin Multiplatform", "Compose Multiplatform", "Ktor", "Koin", "Room", "REST APIs"],
    content: {
      en: {
        description: "A mobile-first employment and recruitment platform connecting job seekers and employers in Uzbekistan.",
        role: "Software Engineer · Tarmoqda LLC",
        contribution: "Develop the KMP mobile application, integrate backend APIs, and collaborate across mobile, frontend, and backend on shared product requirements.",
        features: ["Job discovery and candidate experience", "Recruitment and employer workflows", "API integration and authentication", "Multilingual product experience"],
      },
      uz: {
        description: "O‘zbekistondagi ish izlovchilar va ish beruvchilarni bog‘lovchi, mobil foydalanishga yo‘naltirilgan bandlik va ishga yollash platformasi.",
        role: "Dasturiy ta’minot muhandisi · Tarmoqda LLC",
        contribution: "KMP mobil ilovasini ishlab chiqish, backend API’larini integratsiya qilish va umumiy mahsulot talablari bo‘yicha mobil, frontend hamda backend bilan hamkorlik qilish.",
        features: ["Ish qidirish va nomzod interfeysi", "Ishga yollash va ish beruvchi jarayonlari", "API integratsiyasi va autentifikatsiya", "Ko‘p tilli mahsulot"],
      },
      ru: {
        description: "Платформа занятости и подбора персонала с фокусом на мобильные устройства, соединяющая соискателей и работодателей в Узбекистане.",
        role: "Инженер-программист · Tarmoqda LLC",
        contribution: "Разрабатываю мобильное KMP-приложение, интегрирую backend API и сотрудничаю с мобильной, frontend- и backend-командами по задачам продукта.",
        features: ["Поиск работы и интерфейс кандидата", "Подбор персонала и процессы работодателя", "Интеграция API и аутентификация", "Многоязычный интерфейс"],
      },
    },
  },
  {
    id: "cardlens", name: "CardLens", status: "published", year: 2026,
    visual: { src: '/screenshots/cardlens/home.png', kind: 'screenshot' },
    architecture: ['Kotlin / Jetpack Compose / MVI', 'CameraX / ML Kit OCR', 'Room / Flow / WorkManager'],
    play: 'https://play.google.com/store/apps/details?id=com.neopulsar.cardlens&pcampaignid=web_share',
    // Verified against the current Android implementation, not its older cloud-sync proposal.
    stack: ['Kotlin', 'Jetpack Compose', 'CameraX', 'ML Kit', 'Room', 'Coroutines / Flow', 'Koin', 'WorkManager', 'DataStore', 'Material 3'],
    content: {
      en: {
        description: 'A native Android business-card scanner that turns card photos into organized contacts and follow-up reminders, with on-device text recognition and local storage.',
        role: 'Android Developer',
        contribution: 'Built the scan-to-contact workflow, from camera capture and gallery import to editable OCR results, searchable contact profiles, reminder scheduling, and CSV export. Developed the Kotlin and Jetpack Compose application and published it on Google Play.',
        features: ['Camera capture and gallery import with on-device OCR', 'Review and edit extracted contact details before saving', 'Search contacts, filter by status, and keep meeting notes', 'Schedule follow-ups and track their completion', 'Local contact storage and CSV export', 'English and Uzbek interfaces'],
      },
      uz: {
        description: 'Vizitka rasmlarini tartiblangan kontaktlar va qayta bog‘lanish eslatmalariga aylantiruvchi Android ilovasi. Matnni qurilmada taniydi va ma’lumotlarni lokal saqlaydi.',
        role: 'Android dasturchi',
        contribution: 'Kamera va galereyadan rasm olish, tanilgan matnni tahrirlash, kontaktlarni qidirish, eslatmalarni rejalashtirish hamda CSV eksportini o‘z ichiga olgan jarayonni ishlab chiqdim. Kotlin va Jetpack Compose asosidagi ilovani yaratib, Google Play’da nashr qildim.',
        features: ['Kamera yoki galereyadan vizitka rasmini olib, qurilmada matnni tanish', 'Saqlashdan oldin kontakt ma’lumotlarini tekshirish va tahrirlash', 'Kontaktlarni qidirish, holat bo‘yicha filtrlash va uchrashuv qaydlarini saqlash', 'Qayta bog‘lanish eslatmalarini rejalashtirish va bajarilganini belgilash', 'Kontaktlarni lokal saqlash va CSV formatida eksport qilish', 'Inglizcha va o‘zbekcha interfeys'],
      },
      ru: {
        description: 'Нативное Android-приложение, которое превращает фотографии визиток в упорядоченные контакты и напоминания о повторной связи. Распознавание текста и хранение данных выполняются на устройстве.',
        role: 'Android-разработчик',
        contribution: 'Разработал полный процесс от съёмки или импорта визитки до редактирования распознанных данных, поиска контактов, планирования напоминаний и экспорта в CSV. Создал приложение на Kotlin и Jetpack Compose и опубликовал его в Google Play.',
        features: ['Съёмка камерой и импорт из галереи с распознаванием текста на устройстве', 'Проверка и редактирование данных контакта перед сохранением', 'Поиск контактов, фильтрация по статусу и заметки о встречах', 'Планирование повторной связи и отметка выполненных напоминаний', 'Локальное хранение контактов и экспорт в CSV', 'Интерфейс на английском и узбекском языках'],
      },
    },
  },
  {
    id: "pic2pdf", name: "Pic2PDF", status: "published",
    visual: { src: '/projects/pic2pdf-icon.png', kind: 'icon' },
    stack: ["Android", "PDF"],
    // Exact app ID is linked in the user-supplied resume.
    play: "https://play.google.com/store/apps/details?id=com.neopulsar.pic2pdf",
    content: {
      en: {
        description: "An Android application that converts images into PDF documents entirely offline, without relying on online conversion services.",
        role: "Android Developer",
        contribution: "Designed and developed the application, including its mobile interface, local file management, and PDF generation. Released on Google Play.",
        features: ["Image-to-PDF conversion", "Fully offline operation", "Local file management", "Published on Google Play"],
      },
      uz: {
        description: "Rasmlarni onlayn xizmatlarsiz, to‘liq oflayn rejimda PDF hujjatlarga aylantiruvchi Android ilovasi.",
        role: "Android dasturchi",
        contribution: "Mobil interfeys, lokal fayllarni boshqarish va PDF yaratish imkoniyatlarini loyihalab, ilovani ishlab chiqdim. Google Play’da nashr qildim.",
        features: ["Rasmlarni PDF’ga aylantirish", "To‘liq oflayn ishlash", "Lokal fayllarni boshqarish", "Google Play’da nashr qilingan"],
      },
      ru: {
        description: "Android-приложение для преобразования изображений в PDF полностью без интернета и онлайн-сервисов конвертации.",
        role: "Android-разработчик",
        contribution: "Спроектировал и разработал приложение: мобильный интерфейс, управление локальными файлами и генерацию PDF. Опубликовал в Google Play.",
        features: ["Преобразование изображений в PDF", "Полностью офлайн", "Управление локальными файлами", "Опубликовано в Google Play"],
      },
    },
  },
  {
    id: "mydoners", name: "MyDoners", status: "live", year: 2026,
    visual: { src: '/screenshots/mydoners/menu.jpg', kind: 'screenshot' },
    architecture: ['React / Android KDS / Telegram', 'Bun / Express / Socket.io', 'PostgreSQL / Redis'],
    telegram: 'https://t.me/mydoner_bot',
    stack: ["Kotlin", "Jetpack Compose", "React", "Telegram SDK", "Bun", "Express", "TypeScript", "PostgreSQL", "Redis", "Socket.io", "Docker", "Nginx"],
    content: {
      en: {
        description: "An integrated restaurant ordering and operations platform connecting customers, administrators, kitchen staff, couriers, and backend services.",
        role: "Software Engineer · Full-stack & Android",
        contribution: "Work across customer/admin interfaces, an Android Kitchen Display System, a Telegram courier bot, and the ordering backend, including deployment infrastructure.",
        features: ["Customer ordering and administration", "Android Kitchen Display System", "Courier Telegram bot and delivery records", "Real-time order status and history", "Authentication, customer and address data"],
      },
      uz: {
        description: "Mijozlar, administratorlar, oshxona xodimlari, kuryerlar va backend xizmatlarini birlashtiruvchi restoran buyurtma va boshqaruv platformasi.",
        role: "Dasturiy ta’minot muhandisi · Full-stack va Android",
        contribution: "Mijoz va administrator interfeyslari, Android oshxona ekrani, Telegram kuryer boti, buyurtma backendi hamda server infratuzilmasi ustida ishlayman.",
        features: ["Mijoz buyurtmalari va boshqaruv", "Android oshxona ekrani", "Telegram kuryer boti va yetkazib berish yozuvlari", "Real vaqtdagi buyurtma holati va tarixi", "Autentifikatsiya, mijoz va manzil ma’lumotlari"],
      },
      ru: {
        description: "Единая платформа заказов и управления рестораном, объединяющая клиентов, администраторов, кухню, курьеров и backend-сервисы.",
        role: "Инженер-программист · Full-stack и Android",
        contribution: "Работаю над интерфейсами клиентов и администраторов, Android-системой для кухни, Telegram-ботом курьеров, backend заказов и инфраструктурой развёртывания.",
        features: ["Клиентские заказы и администрирование", "Android-система отображения заказов на кухне", "Telegram-бот курьеров и учёт доставок", "Статусы в реальном времени и история заказов", "Аутентификация, данные клиентов и адресов"],
      },
    },
  },
  {
    id: 'mediasniffer-pro', name: 'MediaSniffer Pro', status: 'active', year: 2026,
    visual: { src: '/projects/mediasniffer-icon.svg', kind: 'branding' },
    architecture: ['Manifest V3 / TypeScript', 'Native Messaging / Electron', 'SQLite / yt-dlp / FFmpeg'],
    demo: 'https://mediasniffer.jamshiddev.uz/',
    stack: ['TypeScript', 'Electron', 'Manifest V3', 'Native Messaging', 'Node.js', 'SQLite', 'Zod', 'yt-dlp', 'FFmpeg', 'Vite', 'Vitest'],
    content: {
      en: {
        description: 'A browser extension and local desktop download manager for discovering media, choosing tracks, and managing downloads and processing on your own computer.',
        role: 'Software Engineer · Browser extension & desktop',
        contribution: 'Built the extension, Electron companion, shared TypeScript contracts, and setup website. Connected browser media discovery to persistent desktop jobs and local media engines. Distributed as an independent preview with unsigned desktop builds; broader platform and site compatibility validation is ongoing.',
        features: ['Media discovery from page elements and browser network activity', 'Source inspection, video/audio track selection, and playlist queues', 'Persistent desktop jobs, queue controls, and recovery for supported direct downloads', 'Local audio extraction, conversion, trimming, and supported live recording', 'Per-site session consent, private jobs, and history controls', 'For media users are authorized to save; DRM and access-control bypass are unsupported'],
      },
      uz: {
        description: 'Media fayllarni aniqlash, video va audio treklarni tanlash, yuklab olish hamda qayta ishlashni o‘z kompyuteringizda boshqarish uchun brauzer kengaytmasi va desktop dastur.',
        role: 'Dasturiy ta’minot muhandisi · Brauzer kengaytmasi va desktop',
        contribution: 'Brauzer kengaytmasi, Electron yordamchi dasturi, umumiy TypeScript shartnomalari va o‘rnatish saytini yaratdim. Brauzerdagi media aniqlashni saqlanadigan desktop vazifalari va lokal media vositalariga uladim. Loyiha mustaqil dastlabki versiya sifatida, raqamli imzosiz desktop paketlari bilan tarqatiladi; platformalar va saytlar bilan moslikni tekshirish davom etmoqda.',
        features: ['Sahifa elementlari va brauzer tarmoq faolligidan media fayllarni aniqlash', 'Manbani tekshirish, video/audio treklarni tanlash va pleylist navbatlari', 'Saqlanadigan desktop vazifalari, navbat boshqaruvi va mos to‘g‘ridan-to‘g‘ri yuklamalarni davom ettirish', 'Audioni ajratish, formatni o‘zgartirish, kesish va mos jonli efirlarni lokal yozib olish', 'Har bir sayt uchun sessiyaga ruxsat, maxfiy vazifalar va tarix boshqaruvi', 'Faqat saqlashga ruxsat berilgan media uchun; DRM va kirish cheklovlarini chetlab o‘tish qo‘llab-quvvatlanmaydi'],
      },
      ru: {
        description: 'Расширение браузера и локальный менеджер загрузок для поиска медиа, выбора дорожек, скачивания и обработки файлов на собственном компьютере.',
        role: 'Инженер-программист · Расширение браузера и desktop',
        contribution: 'Разработал расширение, приложение-компаньон на Electron, общие TypeScript-контракты и сайт с инструкциями по установке. Связал обнаружение медиа в браузере с сохраняемыми desktop-задачами и локальными инструментами обработки. Проект распространяется независимо как предварительная версия с неподписанными desktop-сборками; проверка совместимости с платформами и сайтами продолжается.',
        features: ['Обнаружение медиа в элементах страницы и сетевой активности браузера', 'Анализ источника, выбор видео- и аудиодорожек, очереди плейлистов', 'Сохранение desktop-задач, управление очередью и возобновление поддерживаемых прямых загрузок', 'Локальное извлечение аудио, конвертация, обрезка и запись поддерживаемых трансляций', 'Разрешение доступа к сессии отдельно для каждого сайта, приватные задачи и управление историей', 'Только для медиа, которые разрешено сохранять; обход DRM и ограничений доступа не поддерживается'],
      },
    },
  },
];
