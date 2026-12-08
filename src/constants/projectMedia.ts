import type { Lang } from './translations';

export interface ProjectScreenshot {
  src: string;
  landscape?: boolean;
  caption: Record<Lang, string>;
}

// Reviewed owner captures or local app captures. See docs/asset-review.md before adding
// screenshots: customer records and precise map locations must not be published.
export const PROJECT_MEDIA: Record<string, ProjectScreenshot[]> = {
  'mediasniffer-pro': [
    { src: '/screenshots/mediasniffer/desktop.png', landscape: true, caption: { en: 'Desktop download manager · source inspection and empty queue', uz: 'Desktop yuklamalar boshqaruvi · manbani tekshirish va bo‘sh navbat', ru: 'Desktop-менеджер загрузок · анализ источника и пустая очередь' } },
  ],
  // Captured from the local Android build with a fictional contact, not customer data.
  cardlens: [
    { src: '/screenshots/cardlens/home.png', caption: { en: 'Home · demo contact and reminder', uz: 'Bosh sahifa · namuna kontakt va eslatma', ru: 'Главная · демонстрационный контакт и напоминание' } },
    { src: '/screenshots/cardlens/review.png', caption: { en: 'Review on-device OCR · fictional business card', uz: 'Qurilmada tanilgan matnni tekshirish · namuna vizitka', ru: 'Проверка распознанного текста · вымышленная визитка' } },
    { src: '/screenshots/cardlens/contacts.png', caption: { en: 'Contact search and status filters · demo data', uz: 'Kontaktlarni qidirish va holat filtrlari · namuna ma’lumotlar', ru: 'Поиск контактов и фильтры статусов · демоданные' } },
    { src: '/screenshots/cardlens/profile.png', caption: { en: 'Contact profile · fictional contact', uz: 'Kontakt profili · namuna kontakt', ru: 'Профиль · вымышленный контакт' } },
    { src: '/screenshots/cardlens/followups.png', caption: { en: 'Scheduled follow-up · demo reminder', uz: 'Qayta bog‘lanishni rejalashtirish · namuna eslatma', ru: 'Запланированная повторная связь · демо-напоминание' } },
    { src: '/screenshots/cardlens/settings.png', caption: { en: 'CSV export and language settings', uz: 'CSV eksporti va til sozlamalari', ru: 'Экспорт CSV и настройки языка' } },
  ],
  // Selection/reordering/output captures containing medical records are omitted.
  // The remaining screens follow the product workflow, then library/settings.
  pic2pdf: [
    { src: '/screenshots/pic2pdf/home.jpg', caption: { en: 'Home · start a new PDF', uz: 'Bosh sahifa · yangi PDF yaratish', ru: 'Главная · создание PDF' } },
    { src: '/screenshots/pic2pdf/layout.jpg', caption: { en: 'Page size, orientation and layout', uz: 'Sahifa o‘lchami, yo‘nalishi va joylashuvi', ru: 'Размер, ориентация и макет страницы' } },
    { src: '/screenshots/pic2pdf/quality.jpg', caption: { en: 'Export quality and page numbering', uz: 'Eksport sifati va sahifalarni raqamlash', ru: 'Качество экспорта и нумерация страниц' } },
    { src: '/screenshots/pic2pdf/generation.jpg', caption: { en: 'PDF generation progress', uz: 'PDF yaratish jarayoni', ru: 'Процесс создания PDF' } },
    { src: '/screenshots/pic2pdf/library.jpg', caption: { en: 'Saved PDFs and file search', uz: 'Saqlangan PDF’lar va fayl qidirish', ru: 'Сохранённые PDF и поиск файлов' } },
    { src: '/screenshots/pic2pdf/settings.jpg', caption: { en: 'Appearance and language settings', uz: 'Ko‘rinish va til sozlamalari', ru: 'Настройки темы и языка' } },
  ],
  tarmoqda: [
    { src: '/screenshots/tarmoqda/language.png', caption: { en: 'Language selection', uz: 'Tilni tanlash', ru: 'Выбор языка' } },
    { src: '/screenshots/tarmoqda/onboarding.png', caption: { en: 'Job-seeker onboarding', uz: 'Ish izlovchilar uchun tanishtiruv', ru: 'Знакомство с приложением' } },
    { src: '/screenshots/tarmoqda/login.png', caption: { en: 'Sign-in flow', uz: 'Tizimga kirish', ru: 'Вход в приложение' } },
    { src: '/screenshots/tarmoqda/filters.png', caption: { en: 'Job search filters', uz: 'Ish qidirish filtrlari', ru: 'Фильтры поиска работы' } },
    { src: '/screenshots/tarmoqda/settings.png', caption: { en: 'Language and notification settings', uz: 'Til va bildirishnoma sozlamalari', ru: 'Настройки языка и уведомлений' } },
  ],
  mydoners: [
    { src: '/screenshots/mydoners/menu.jpg', caption: { en: 'Customer menu · Telegram Mini App', uz: 'Mijoz menyusi · Telegram Mini App', ru: 'Меню клиента · Telegram Mini App' } },
    { src: '/screenshots/mydoners/cart.jpg', caption: { en: 'Cart and order total', uz: 'Savat va buyurtma summasi', ru: 'Корзина и сумма заказа' } },
    { src: '/screenshots/mydoners/order.jpg', caption: { en: 'Order status tracking', uz: 'Buyurtma holatini kuzatish', ru: 'Отслеживание статуса заказа' } },
    { src: '/screenshots/mydoners/kitchen.jpg', landscape: true, caption: { en: 'Android kitchen display · order queue', uz: 'Android oshxona ekrani · buyurtmalar navbati', ru: 'Android-экран кухни · очередь заказов' } },
    { src: '/screenshots/mydoners/catalog.png', landscape: true, caption: { en: 'Admin product catalog', uz: 'Administrator mahsulotlar katalogi', ru: 'Каталог товаров администратора' } },
  ],
};
