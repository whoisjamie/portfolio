export type Lang = "en" | "uz" | "ru";
export const TABS = ["Home", "About", "Projects", "Skills", "Contact"] as const;
export type Tab = (typeof TABS)[number];
export const PROMPT = "whoisjamie@portfolio:~$";
export const PROFILE = {
  name: "Jamshidbek Boynazarov",
  brand: "whoisjamie",
  website: "https://jamshiddev.uz",
  email: "jamshidboynazarov0@gmail.com",
  phone: "+998 91 347 10 23",
  phoneHref: "tel:+998913471023",
  photo: "/me3.png",
  coffee: "https://buymeacoffee.com/jamie10x",
};
export const SOCIAL = [
  { label: "GitHub", href: "https://github.com/whoisjamie" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jamshidbek-boynazarov-956227248" },
  { label: "Telegram", href: "https://t.me/mr_jamshidbeek" },
  { label: "Google Developer", href: "https://developers.google.com/profile/u/JamshidbekBoynazarov" },
  { label: "LeetCode", href: "https://leetcode.com/u/jamie10x/" },
];
export const LANG_OPTIONS: { lang: Lang; native: string }[] = [
  { lang: "en", native: "English" }, { lang: "uz", native: "O‘zbekcha" }, { lang: "ru", native: "Русский" },
];

interface Content {
  nav: Record<Tab, string>;
  language: string; navigation: string; skip: string;
  title: string; intro: string; location: string; role: string; education: string;
  since: string; available: string; availability: string; resume: string;
  contactAction: string; projectsAction: string; keyboardHint: string;
  focus: string; building: string; freelanceSince: string;
  terminalLabels: { location: string; education: string; experience: string; focus: string; building: string };
  about: string; aboutParagraphs: string[]; interests: string; interestsText: string;
  experience: string; present: string; softwareEngineer: string; freelance: string;
  tarmoqdaWork: string[]; freelanceWork: string[];
  educationHeading: string; degree: string; university: string; educationText: string;
  architecture: string; principles: { title: string; text: string }[];
  achievements: string; achievementsList: string[];
  languages: string; languageLevels: string[]; learning: string;
  projects: string; projectsIntro: string; contribution: string; features: string;
  source: string; demo: string; play: string; status: { active: string; published: string; wip: string; live: string; livePublished: string };
  skills: string; skillsIntro: string; primary: string; strong: string; working: string;
  android: string; beyond: string;
  expertise: { title: string; text: string; items: string[] }[];
  skillCategories: string[];
  contact: string; contactIntro: string; email: string; phone: string; locationLabel: string;
  preferred: string; profiles: string; coffee: string; contactFooter: string;
  boot: string[]; enter: string; skipBoot: string;
}

export const CONTENT: Record<Lang, Content> = {
  en: {
    nav: { Home: "Home", About: "About", Projects: "Projects", Skills: "Skills", Contact: "Contact" },
    language: "Website language", navigation: "Main navigation", skip: "Skip to content",
    title: "Software Engineer | Android Developer",
    intro: "Android-focused Software Engineer building mobile applications and complete software products. My primary stack is Kotlin, Jetpack Compose, and modern Android architecture, with experience across backend services, web development, and deployment.",
    location: "Namangan, Uzbekistan", role: "Software Engineer · Tarmoqda LLC",
    education: "B.Sc. Computer Engineering", since: "Building software since 2021",
    available: "Open to opportunities",
    availability: "Open to full-time, remote, freelance, and international opportunities. Open to relocation for the right position.",
    resume: "Download resume", contactAction: "Get in touch", projectsAction: "Explore projects",
    keyboardHint: "← → Navigate sections", focus: "Android / Mobile Architecture", building: "Android + Software Products",
    freelanceSince: "Freelance Software Engineer since 2021",
    terminalLabels: { location: "location", education: "education", experience: "experience", focus: "focus", building: "building" },
    about: "About me",
    aboutParagraphs: [
      "My software engineering journey began in 2021 while studying Computer Engineering at Dongseo University. Building practical projects alongside my studies led me toward mobile development, particularly Android.",
      "I enjoy building software that solves real problems: Android applications with clear interfaces, local data, REST APIs, real-time communication, and authentication. I also work on the backend and infrastructure that make those applications complete products.",
      "I prefer simple, maintainable architecture with clear responsibilities, predictable state management, and reliable data flow. I consider the whole system—from mobile and backend to deployment and business requirements—with performance and user experience in mind.",
    ],
    interests: "Away from the editor", interestsText: "Software products and startups, football, and reading books.",
    experience: "Experience", present: "Present", softwareEngineer: "Software Engineer", freelance: "Freelance Software Engineer",
    tarmoqdaWork: [
      "Build and maintain Tarmoqda’s mobile application with Kotlin Multiplatform, sharing business logic across supported platforms.",
      "Collaborate with backend engineers on API contracts, integration issues, authentication, and reliable mobile data flow.",
      "Contribute to frontend features and product integration, coordinating changes across mobile, frontend, and backend teams.",
      "Participate in architecture decisions around application state, networking, data handling, and reusable cross-platform components.",
      "Use AI-assisted development agents for implementation, code analysis, refactoring, and debugging while retaining oversight of architecture and final implementation.",
    ],
    freelanceWork: [
      "Built Android and full-stack software from concept through implementation and deployment, including native mobile applications with Kotlin and Java.",
      "Integrated REST APIs, backend business logic, databases, Telegram bots, and automation systems.",
      "Developed React/Next.js interfaces and Node.js/Express services, using Git/GitHub and AI-assisted tools throughout the engineering workflow.",
    ],
    educationHeading: "Education", degree: "B.Sc. Computer Engineering", university: "Dongseo University · Busan, South Korea",
    educationText: "Studied software engineering, algorithms, databases, mobile development, backend systems, and computer engineering fundamentals while developing practical software projects.",
    architecture: "Architecture / How I build",
    principles: [
      { title: "Clear boundaries", text: "Clean Architecture, repositories, and use cases keep UI, domain logic, and data responsibilities separate." },
      { title: "Predictable state", text: "MVVM/MVI, a single source of truth, and dependency injection make application behavior easier to reason about." },
      { title: "Reliable data", text: "Local persistence, offline-capable flows, and deliberate local/remote synchronization support consistent experiences." },
      { title: "Complete products", text: "Mobile, APIs, databases, real-time communication, and deployment work together around the product’s needs." },
    ],
    achievements: "Selected milestones", achievementsList: ["Earned a bachelor’s degree in Computer Engineering.", "Built and published Pic2PDF on Google Play.", "Worked on product systems including Tarmoqda, MyDoners, and MediaGrid.", "Developed experience across Android, APIs, automation, web applications, and deployment infrastructure."],
    languages: "Languages", languageLevels: ["Uzbek · Native", "English · Advanced", "Russian · Beginner"], learning: "Currently exploring",
    projects: "Featured projects", projectsIntro: "Mobile applications and the systems behind them. Selected work across Android, recruitment, and restaurant operations.",
    contribution: "My contribution", features: "Core features", source: "Source code", demo: "Visit website", play: "View on Google Play",
    status: { active: "Active development", published: "Published", wip: "In progress", live: "Live", livePublished: "Live & Published" },
    skills: "Android expertise", skillsIntro: "Native Android is my primary focus. A broader engineering toolkit helps me build and integrate complete products.",
    primary: "Primary", strong: "Strong", working: "Working knowledge", android: "Native Android", beyond: "Beyond Android",
    expertise: [
      { title: "Native interfaces", text: "Build clear mobile interfaces with Jetpack Compose and XML, grounded in Android SDK and Material Design.", items: ["Kotlin", "Java", "Android SDK", "Jetpack Compose", "XML", "Material Design", "Navigation"] },
      { title: "State & architecture", text: "Keep screen state predictable and responsibilities clear with structured concurrency and modern Android architecture.", items: ["Coroutines", "Flow", "Clean Architecture", "MVVM", "MVI", "Hilt", "Koin"] },
      { title: "Data & background work", text: "Connect APIs with local persistence and offline-capable workflows, with pagination and reliable background tasks.", items: ["REST APIs", "Room", "Retrofit", "DataStore", "WorkManager", "Paging 3", "Firebase"] },
    ],
    skillCategories: ["Cross-platform", "Frontend", "Backend", "Data", "Tools & deployment", "Programming languages"],
    contact: "Let’s build something useful", contactIntro: "For Android and software engineering roles, freelance projects, or technical collaboration, email is the best way to reach me.",
    email: "Email", phone: "Phone", locationLabel: "Location", preferred: "Preferred contact", profiles: "GitHub / Coding profiles",
    coffee: "Buy me a coffee", contactFooter: "Based in Uzbekistan. Open to working internationally.",
    boot: ["Initializing whoisjamie...", "Loading Android stack...", "Loading projects...", "Ready."], enter: "Enter portfolio", skipBoot: "Skip introduction",
  },
  uz: {
    nav: { Home: "Bosh sahifa", About: "Haqimda", Projects: "Loyihalar", Skills: "Ko‘nikmalar", Contact: "Aloqa" },
    language: "Sayt tili", navigation: "Asosiy navigatsiya", skip: "Asosiy mazmunga o‘tish",
    title: "Dasturiy ta’minot muhandisi | Android dasturchi",
    intro: "Android yo‘nalishiga ixtisoslashgan, mobil ilovalar va to‘liq dasturiy mahsulotlar yaratuvchi muhandisman. Asosiy texnologiyalarim — Kotlin, Jetpack Compose va zamonaviy Android arxitekturasi. Backend xizmatlari, veb-dasturlash va tizimlarni serverga joylashtirish bo‘yicha ham tajribam bor.",
    location: "Namangan, O‘zbekiston", role: "Dasturiy ta’minot muhandisi · Tarmoqda LLC",
    education: "Kompyuter injiniringi bakalavri", since: "2021-yildan beri dasturlash",
    available: "Takliflar uchun ochiqman",
    availability: "To‘liq stavka, masofaviy ish, frilans va xalqaro hamkorlik uchun ochiqman. Mos lavozim uchun boshqa joyga ko‘chib o‘tishga tayyorman.",
    resume: "Rezyumeni yuklab olish", contactAction: "Bog‘lanish", projectsAction: "Loyihalarni ko‘rish",
    keyboardHint: "← → Bo‘limlar bo‘ylab o‘tish", focus: "Android / Mobil arxitektura", building: "Android + Dasturiy mahsulotlar",
    freelanceSince: "2021-yildan frilans dasturiy ta’minot muhandisi",
    terminalLabels: { location: "manzil", education: "ta’lim", experience: "tajriba", focus: "yo‘nalish", building: "yarataman" },
    about: "Men haqimda",
    aboutParagraphs: [
      "Dasturiy ta’minot muhandisligidagi yo‘lim 2021-yilda Dongseo universitetida Kompyuter injiniringini o‘rganish davrida boshlangan. O‘qish bilan birga amaliy loyihalar yaratish meni mobil dasturlashga, ayniqsa Android yo‘nalishiga olib keldi.",
      "Haqiqiy muammolarni hal qiluvchi dasturlar yaratishni yoqtiraman: tushunarli interfeys, lokal ma’lumotlar, REST API, real vaqt aloqasi va autentifikatsiyaga ega Android ilovalari. Ilovani to‘liq mahsulotga aylantiradigan backend va infratuzilma ustida ham ishlayman.",
      "Vazifalari aniq ajratilgan, holati bashorat qilinadigan va ma’lumotlar oqimi ishonchli bo‘lgan sodda arxitekturani afzal ko‘raman. Mobil ilova, backend, serverga joylashtirish va biznes talablarini bir butun tizim sifatida ko‘rib, tezkorlik va foydalanuvchi tajribasiga e’tibor beraman.",
    ],
    interests: "Koddan tashqari", interestsText: "Dasturiy mahsulotlar va startaplar, futbol hamda kitob o‘qish.",
    experience: "Ish tajribasi", present: "Hozirgacha", softwareEngineer: "Dasturiy ta’minot muhandisi", freelance: "Frilans dasturiy ta’minot muhandisi",
    tarmoqdaWork: [
      "Kotlin Multiplatform yordamida Tarmoqda mobil ilovasini yaratish va qo‘llab-quvvatlash, biznes mantiqini platformalar o‘rtasida ulashish.",
      "Backend muhandislari bilan API shartnomalari, integratsiya, autentifikatsiya va ishonchli ma’lumot almashinuvi ustida hamkorlik qilish.",
      "Frontend imkoniyatlari va mahsulot integratsiyasiga hissa qo‘shish, mobil, frontend va backend jamoalari o‘rtasidagi o‘zgarishlarni muvofiqlashtirish.",
      "Ilova holati, tarmoq aloqasi, ma’lumotlar va qayta ishlatiladigan platformalararo komponentlar bo‘yicha arxitektura qarorlarida qatnashish.",
      "Dasturlash, kod tahlili, refaktoring va xatolarni tuzatishda AI agentlaridan foydalanish; arxitektura va yakuniy natija ustidan muhandislik nazoratini saqlash.",
    ],
    freelanceWork: [
      "Android va to‘liq dasturiy mahsulotlarni g‘oyadan ishlab chiqish va serverga joylashtirishgacha yaratish, jumladan Kotlin va Java asosidagi mobil ilovalar.",
      "REST API, backend biznes mantiqi, ma’lumotlar bazalari, Telegram botlari va avtomatlashtirish tizimlarini integratsiya qilish.",
      "React/Next.js interfeyslari va Node.js/Express xizmatlarini yaratish, Git/GitHub hamda AI yordamidagi dasturlash vositalaridan foydalanish.",
    ],
    educationHeading: "Ta’lim", degree: "Kompyuter injiniringi bakalavri", university: "Dongseo universiteti · Busan, Janubiy Koreya",
    educationText: "Amaliy loyihalar yaratish bilan birga dasturiy ta’minot muhandisligi, algoritmlar, ma’lumotlar bazalari, mobil dasturlash, backend tizimlari va kompyuter injiniringi asoslarini o‘rgandim.",
    architecture: "Arxitektura / Ishlash uslubim",
    principles: [
      { title: "Aniq chegaralar", text: "Clean Architecture, repository va use case yondashuvlari interfeys, biznes mantiqi va ma’lumotlar mas’uliyatini ajratadi." },
      { title: "Bashorat qilinadigan holat", text: "MVVM/MVI, yagona haqiqat manbai va dependency injection ilovaning ishlashini tushunishni osonlashtiradi." },
      { title: "Ishonchli ma’lumotlar", text: "Lokal saqlash, oflayn ishlash va lokal/masofaviy sinxronlash barqaror foydalanuvchi tajribasini ta’minlaydi." },
      { title: "To‘liq mahsulotlar", text: "Mobil ilova, API, bazalar, real vaqt aloqasi va server infratuzilmasi mahsulot ehtiyojlari asosida birga ishlaydi." },
    ],
    achievements: "Asosiy yutuqlar", achievementsList: ["Kompyuter injiniringi bo‘yicha bakalavr darajasini oldim.", "Pic2PDF ilovasini yaratib, Google Play’da nashr qildim.", "Tarmoqda, MyDoners va MediaGrid kabi mahsulot tizimlarida ishladim.", "Android, API, avtomatlashtirish, veb-ilovalar va infratuzilma bo‘yicha tajriba orttirdim."],
    languages: "Tillar", languageLevels: ["O‘zbek tili · Ona tili", "Ingliz tili · Yuqori daraja", "Rus tili · Boshlang‘ich"], learning: "Hozir o‘rganayotgan yo‘nalishlar",
    projects: "Tanlangan loyihalar", projectsIntro: "Mobil ilovalar va ularning ortidagi tizimlar. Android, ishga yollash va restoran boshqaruvi yo‘nalishidagi ishlarim.",
    contribution: "Mening hissam", features: "Asosiy imkoniyatlar", source: "Manba kodi", demo: "Saytga o‘tish", play: "Google Play’da ko‘rish",
    status: { active: "Faol ishlab chiqilmoqda", published: "Nashr qilingan", wip: "Jarayonda", live: "Ishga tushirilgan", livePublished: "Ishga tushirilgan va nashr qilingan" },
    skills: "Android bo‘yicha tajriba", skillsIntro: "Asosiy yo‘nalishim — nativ Android. Boshqa texnologiyalar bo‘yicha bilimlarim to‘liq mahsulotlarni yaratish va integratsiya qilishga yordam beradi.",
    primary: "Asosiy", strong: "Yaxshi o‘zlashtirilgan", working: "Amaliy bilim", android: "Nativ Android", beyond: "Android’dan tashqari",
    expertise: [
      { title: "Nativ interfeyslar", text: "Android SDK va Material Design asosida Jetpack Compose hamda XML yordamida tushunarli mobil interfeyslar yarataman.", items: ["Kotlin", "Java", "Android SDK", "Jetpack Compose", "XML", "Material Design", "Navigation"] },
      { title: "Holat va arxitektura", text: "Coroutines va zamonaviy Android arxitekturasi orqali ekran holatini boshqarib, mas’uliyatlarni aniq ajrataman.", items: ["Coroutines", "Flow", "Clean Architecture", "MVVM", "MVI", "Hilt", "Koin"] },
      { title: "Ma’lumotlar va fon vazifalari", text: "API, lokal saqlash va oflayn jarayonlarni sahifalash hamda ishonchli fon vazifalari bilan bog‘layman.", items: ["REST APIs", "Room", "Retrofit", "DataStore", "WorkManager", "Paging 3", "Firebase"] },
    ],
    skillCategories: ["Platformalararo dasturlash", "Frontend", "Backend", "Ma’lumotlar", "Vositalar va joylashtirish", "Dasturlash tillari"],
    contact: "Birga foydali mahsulot yarataylik", contactIntro: "Android va dasturiy ta’minot muhandisligi lavozimlari, frilans loyihalar yoki texnik hamkorlik uchun email orqali bog‘laning.",
    email: "Email", phone: "Telefon", locationLabel: "Manzil", preferred: "Afzal aloqa usuli", profiles: "GitHub / Dasturlash profillari",
    coffee: "Qahva bilan qo‘llab-quvvatlash", contactFooter: "O‘zbekistondaman. Xalqaro hamkorlik uchun ochiqman.",
    boot: ["whoisjamie ishga tushmoqda...", "Android vositalari yuklanmoqda...", "Loyihalar yuklanmoqda...", "Tayyor."], enter: "Portfolioga kirish", skipBoot: "Kirishni o‘tkazib yuborish",
  },
  ru: {
    nav: { Home: "Главная", About: "Обо мне", Projects: "Проекты", Skills: "Навыки", Contact: "Контакты" },
    language: "Язык сайта", navigation: "Основная навигация", skip: "Перейти к содержимому",
    title: "Инженер-программист | Android-разработчик",
    intro: "Инженер-программист с фокусом на Android: создаю мобильные приложения и полноценные программные продукты. Основной стек — Kotlin, Jetpack Compose и современная архитектура Android. Также работаю с backend-сервисами, веб-разработкой и развёртыванием систем.",
    location: "Наманган, Узбекистан", role: "Инженер-программист · Tarmoqda LLC",
    education: "Бакалавр компьютерной инженерии", since: "Создаю программы с 2021 года",
    available: "Открыт к предложениям",
    availability: "Рассматриваю полную занятость, удалённую работу, фриланс и международные возможности. Готов к переезду ради подходящей позиции.",
    resume: "Скачать резюме", contactAction: "Связаться", projectsAction: "Посмотреть проекты",
    keyboardHint: "← → Переход между разделами", focus: "Android / Мобильная архитектура", building: "Android + Программные продукты",
    freelanceSince: "Инженер-программист на фрилансе с 2021 года",
    terminalLabels: { location: "город", education: "образование", experience: "опыт", focus: "фокус", building: "создаю" },
    about: "Обо мне",
    aboutParagraphs: [
      "Мой путь в разработке начался в 2021 году во время изучения компьютерной инженерии в университете Dongseo. Практические проекты параллельно с учёбой привели меня к мобильной разработке, прежде всего Android.",
      "Мне нравится создавать программы для реальных задач: Android-приложения с понятным интерфейсом, локальными данными, REST API, общением в реальном времени и аутентификацией. Я также работаю над backend и инфраструктурой, которые превращают приложения в полноценные продукты.",
      "Предпочитаю простую, поддерживаемую архитектуру с чёткими зонами ответственности, предсказуемым состоянием и надёжным потоком данных. Рассматриваю всю систему — от мобильного клиента и backend до развёртывания и бизнес-требований — с вниманием к производительности и удобству использования.",
    ],
    interests: "Вне редактора", interestsText: "Программные продукты и стартапы, футбол и чтение книг.",
    experience: "Опыт работы", present: "Настоящее время", softwareEngineer: "Инженер-программист", freelance: "Инженер-программист на фрилансе",
    tarmoqdaWork: [
      "Разрабатываю и поддерживаю мобильное приложение Tarmoqda на Kotlin Multiplatform с общей бизнес-логикой для поддерживаемых платформ.",
      "Сотрудничаю с backend-инженерами по API-контрактам, интеграции, аутентификации и надёжному обмену данными.",
      "Участвую в разработке frontend и интеграции продукта, координируя изменения между мобильной, frontend- и backend-командами.",
      "Участвую в архитектурных решениях по состоянию приложения, сети, обработке данных и переиспользуемым кроссплатформенным компонентам.",
      "Использую AI-агентов для реализации, анализа кода, рефакторинга и отладки, сохраняя инженерный контроль над архитектурой и итоговым решением.",
    ],
    freelanceWork: [
      "Создавал Android-приложения и full-stack продукты от идеи до реализации и развёртывания, включая нативные приложения на Kotlin и Java.",
      "Интегрировал REST API, серверную бизнес-логику, базы данных, Telegram-ботов и системы автоматизации.",
      "Разрабатывал интерфейсы React/Next.js и сервисы Node.js/Express, применяя Git/GitHub и инструменты разработки с AI.",
    ],
    educationHeading: "Образование", degree: "Бакалавр компьютерной инженерии", university: "Университет Dongseo · Пусан, Южная Корея",
    educationText: "Изучал программную инженерию, алгоритмы, базы данных, мобильную разработку, backend-системы и основы компьютерной инженерии, параллельно создавая практические проекты.",
    architecture: "Архитектура / Мой подход",
    principles: [
      { title: "Чёткие границы", text: "Clean Architecture, репозитории и сценарии использования разделяют интерфейс, предметную логику и работу с данными." },
      { title: "Предсказуемое состояние", text: "MVVM/MVI, единый источник истины и внедрение зависимостей упрощают понимание поведения приложения." },
      { title: "Надёжные данные", text: "Локальное хранение, работа без сети и продуманная синхронизация поддерживают стабильный пользовательский опыт." },
      { title: "Полноценные продукты", text: "Мобильный клиент, API, базы данных, общение в реальном времени и инфраструктура работают вместе под задачи продукта." },
    ],
    achievements: "Основные достижения", achievementsList: ["Получил степень бакалавра компьютерной инженерии.", "Разработал и опубликовал Pic2PDF в Google Play.", "Работал над продуктовыми системами Tarmoqda, MyDoners и MediaGrid.", "Накопил опыт в Android, API, автоматизации, веб-приложениях и инфраструктуре развёртывания."],
    languages: "Языки", languageLevels: ["Узбекский · Родной", "Английский · Продвинутый", "Русский · Начальный"], learning: "Сейчас изучаю",
    projects: "Избранные проекты", projectsIntro: "Мобильные приложения и системы за ними. Избранные работы в Android, найме сотрудников и управлении рестораном.",
    contribution: "Мой вклад", features: "Основные возможности", source: "Исходный код", demo: "Открыть сайт", play: "Открыть в Google Play",
    status: { active: "В активной разработке", published: "Опубликовано", wip: "В разработке", live: "Запущен", livePublished: "Запущен и опубликован" },
    skills: "Экспертиза в Android", skillsIntro: "Нативная Android-разработка — мой основной фокус. Более широкий набор инженерных навыков помогает создавать и интегрировать полноценные продукты.",
    primary: "Основные", strong: "Уверенное владение", working: "Практические знания", android: "Нативный Android", beyond: "Помимо Android",
    expertise: [
      { title: "Нативные интерфейсы", text: "Создаю понятные мобильные интерфейсы с Jetpack Compose и XML на основе Android SDK и Material Design.", items: ["Kotlin", "Java", "Android SDK", "Jetpack Compose", "XML", "Material Design", "Navigation"] },
      { title: "Состояние и архитектура", text: "Управляю состоянием экранов и разделяю ответственность с помощью структурированной конкурентности и современной архитектуры Android.", items: ["Coroutines", "Flow", "Clean Architecture", "MVVM", "MVI", "Hilt", "Koin"] },
      { title: "Данные и фоновые задачи", text: "Объединяю API, локальное хранение и работу без сети с пагинацией и надёжными фоновыми задачами.", items: ["REST APIs", "Room", "Retrofit", "DataStore", "WorkManager", "Paging 3", "Firebase"] },
    ],
    skillCategories: ["Кроссплатформенная разработка", "Frontend", "Backend", "Данные", "Инструменты и развёртывание", "Языки программирования"],
    contact: "Давайте создадим полезный продукт", contactIntro: "По поводу позиций в Android и программной инженерии, фриланс-проектов и технического сотрудничества лучше всего связаться со мной по email.",
    email: "Email", phone: "Телефон", locationLabel: "Город", preferred: "Предпочитаю связь по", profiles: "GitHub / Профили разработчика",
    coffee: "Угостить меня кофе", contactFooter: "Живу в Узбекистане. Открыт к международному сотрудничеству.",
    boot: ["Запускаю whoisjamie...", "Загружаю Android-стек...", "Загружаю проекты...", "Готово."], enter: "Открыть портфолио", skipBoot: "Пропустить вступление",
  },
};
