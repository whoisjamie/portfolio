import type { Lang, Tab } from './translations';

// Short labels prevent mid-word breaks in the fixed five-item mobile navigation.
export const MOBILE_NAV_LABELS: Record<Lang, Record<Tab, string>> = {
  en: { Home: 'Home', About: 'About', Projects: 'Projects', Skills: 'Skills', Contact: 'Contact' },
  uz: { Home: 'Bosh sahifa', About: 'Haqimda', Projects: 'Loyihalar', Skills: 'Ko‘nikma', Contact: 'Aloqa' },
  ru: { Home: 'Главная', About: 'Обо мне', Projects: 'Проекты', Skills: 'Навыки', Contact: 'Связь' },
};

// Keep document language independent of the site locale. Every URL is a real PDF.
export const RESUMES: Record<Lang, { href: string; label: string }> = {
  en: { href: '/jamshidbek-boynazarov-resume-en.pdf', label: 'English' },
  uz: { href: '/jamshidbek-boynazarov-resume-uz.pdf', label: 'O‘zbekcha' },
  ru: { href: '/jamshidbek-boynazarov-resume-ru.pdf', label: 'Русский' },
};

export const INTERACTIONS = {
  en: {
    portrait: 'Show my portrait', flipHint: 'Click me', flipBack: 'Back to J10X',
    resumeLanguage: 'Résumé language', copy: 'Copy email', copied: 'Email copied',
    copyFailed: 'Could not copy automatically. Select the email below to copy it.',
    gallery: 'Inside the product', galleryHint: 'Select a screenshot to enlarge it.',
    enlarge: 'Enlarge screenshot', close: 'Close', original: 'Open full-size image', website: 'Visit website', telegram: 'Open in Telegram',
  },
  uz: {
    portrait: 'Suratimni ko‘rsatish', flipHint: 'Meni bosing', flipBack: 'J10X ga qaytish',
    resumeLanguage: 'Rezyume tili', copy: 'Emailni nusxalash', copied: 'Email nusxalandi',
    copyFailed: 'Avtomatik nusxalab bo‘lmadi. Nusxalash uchun quyidagi emailni belgilang.',
    gallery: 'Mahsulot ichida', galleryHint: 'Kattalashtirish uchun skrinshotni tanlang.',
    enlarge: 'Skrinshotni kattalashtirish', close: 'Yopish', original: 'To‘liq o‘lchamdagi rasmni ochish', website: 'Veb-saytga o‘tish', telegram: 'Telegram’da ochish',
  },
  ru: {
    portrait: 'Показать мой портрет', flipHint: 'Нажмите', flipBack: 'Вернуться к J10X',
    resumeLanguage: 'Язык резюме', copy: 'Скопировать email', copied: 'Email скопирован',
    copyFailed: 'Не удалось скопировать автоматически. Выделите email ниже и скопируйте его.',
    gallery: 'Интерфейсы продукта', galleryHint: 'Выберите скриншот, чтобы увеличить его.',
    enlarge: 'Увеличить скриншот', close: 'Закрыть', original: 'Открыть изображение в полном размере', website: 'Открыть сайт', telegram: 'Открыть в Telegram',
  },
} satisfies Record<Lang, Record<string, string>>;
