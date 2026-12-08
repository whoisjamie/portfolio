import type { Lang } from './translations';

/** Official titles and issue dates stay faithful to the source documents.
 * Course certificates belong to the Meta program, not separate professional qualifications. */
export type Certificate = {
  id: string; title: string; issuer: string; date: string;
  group: 'professional' | 'courses' | 'learning'; verify?: string; badge?: string;
};
export const CERTIFICATES: Certificate[] = [
  { id: 'meta-android-developer', title: 'Meta Android Developer', issuer: 'Meta · Coursera', date: '2024-07-14', group: 'professional', verify: 'https://coursera.org/verify/professional-cert/X4DWL7VYR8J8', badge: 'https://www.credly.com/go/td1kS86V' },
  { id: 'intro-android', title: 'Introduction to Android Mobile Application Development', issuer: 'Meta · Coursera', date: '2023-03-09', group: 'courses', verify: 'https://coursera.org/verify/FFW5RPPYHLZD' },
  { id: 'version-control', title: 'Version Control', issuer: 'Meta · Coursera', date: '2023-04-04', group: 'courses', verify: 'https://coursera.org/verify/6WETJQGEQXEX' },
  { id: 'kotlin-fundamentals', title: 'Programming Fundamentals in Kotlin', issuer: 'Meta · Coursera', date: '2023-08-23', group: 'courses', verify: 'https://coursera.org/verify/6B6XVVEMGFKJ' },
  { id: 'ux-ui-design', title: 'Principles of UX/UI Design', issuer: 'Meta · Coursera', date: '2023-08-30', group: 'courses', verify: 'https://coursera.org/verify/BNDYH4VCMPXE' },
  { id: 'android-studio-ui', title: 'Create the User Interface in Android Studio', issuer: 'Meta · Coursera', date: '2023-12-02', group: 'courses', verify: 'https://coursera.org/verify/EG256UGCGHMN' },
  { id: 'advanced-kotlin', title: 'Advanced Programming in Kotlin', issuer: 'Meta · Coursera', date: '2024-02-13', group: 'courses', verify: 'https://coursera.org/verify/LT77BAYE8Z7L' },
  { id: 'android-data', title: 'Working with Data in Android', issuer: 'Meta · Coursera', date: '2024-07-14', group: 'courses', verify: 'https://coursera.org/verify/WZPNMP9N23FM' },
  { id: 'mobile-javascript', title: 'Mobile Development and JavaScript', issuer: 'Meta · Coursera', date: '2024-07-12', group: 'courses', verify: 'https://coursera.org/verify/7GSRJHWNJ3PZ' },
  { id: 'react-basics', title: 'React Basics', issuer: 'Meta · Coursera', date: '2024-07-12', group: 'courses', verify: 'https://coursera.org/verify/WGRRHWE3D5GL' },
  { id: 'react-native', title: 'React Native', issuer: 'Meta · Coursera', date: '2024-07-12', group: 'courses', verify: 'https://coursera.org/verify/G7B73M4WN3YS' },
  { id: 'android-capstone', title: 'Android App Capstone', issuer: 'Meta · Coursera', date: '2024-07-12', group: 'courses', verify: 'https://coursera.org/verify/WCWT4LVM8YHW' },
  { id: 'coding-interview', title: 'Coding Interview Preparation', issuer: 'Meta · Coursera', date: '2024-07-12', group: 'courses', verify: 'https://coursera.org/verify/L25UGG48DFZH' },
  { id: 'ai-for-everyone', title: 'AI For Everyone', issuer: 'DeepLearning.AI · Coursera', date: '2021-10-06', group: 'learning', verify: 'https://coursera.org/verify/K4ZBHFQ48WQN' },
  { id: 'cloud-computing', title: 'Understanding Cloud Computing', issuer: 'DataCamp', date: '2025-03-01', group: 'learning' },
  { id: 'microsoft-azure', title: 'Understanding Microsoft Azure', issuer: 'DataCamp', date: '2025-03-07', group: 'learning' },
];
export const certificateFile = (id: string, kind: 'pdf' | 'preview' | 'thumb') => `/certificates/${id}${kind === 'pdf' ? '.pdf' : kind === 'thumb' ? '-thumb.jpg' : '.jpg'}`;
export function certificateDate(date: string, lang: Lang) {
  return new Intl.DateTimeFormat({ en: 'en-GB', uz: 'uz-UZ', ru: 'ru-RU' }[lang], { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`));
}
export const CERTIFICATE_UI = {
  en: { title: 'Certificates', intro: 'Professional training and continued learning that support my Android and software engineering work.', professional: 'Professional certificate', courses: 'Meta Android Developer · course certificates', learning: 'Additional learning', course: 'Course completion', program: 'Completed the 12-course Meta Android Developer Professional Certificate.', courseNote: 'These 12 courses are components of the program above, not separate professional certifications.', learningNote: 'Foundational courses in AI and cloud computing; not professional AI or Microsoft certifications.', preview: 'Preview', download: 'Download PDF', verify: 'Verify credential', badge: 'View digital badge', all: 'View all certificates', related: 'Related certificates', back: 'Back to About', close: 'Close', zoom: 'Zoom in', fit: 'Fit to screen', original: 'Open original PDF' },
  uz: { title: 'Sertifikatlar', intro: 'Android va dasturiy ta’minot muhandisligi faoliyatimni qo‘llab-quvvatlovchi kasbiy ta’lim va qo‘shimcha bilimlar.', professional: 'Kasbiy sertifikat', courses: 'Meta Android Developer · kurs sertifikatlari', learning: 'Qo‘shimcha ta’lim', course: 'Kursni tamomlash', program: '12 ta kursdan iborat Meta Android Developer kasbiy sertifikat dasturini tamomlaganman.', courseNote: 'Ushbu 12 ta kurs yuqoridagi dasturning tarkibiy qismlari bo‘lib, alohida kasbiy sertifikatlar emas.', learningNote: 'AI va bulutli hisoblash bo‘yicha boshlang‘ich kurslar; kasbiy AI yoki Microsoft sertifikatlari emas.', preview: 'Ko‘rish', download: 'PDF yuklab olish', verify: 'Sertifikatni tekshirish', badge: 'Raqamli nishonni ko‘rish', all: 'Barcha sertifikatlar', related: 'Tegishli sertifikatlar', back: 'Haqimda sahifasiga qaytish', close: 'Yopish', zoom: 'Kattalashtirish', fit: 'Ekranga moslash', original: 'Asl PDF faylni ochish' },
  ru: { title: 'Сертификаты', intro: 'Профессиональное обучение и дополнительные знания, поддерживающие мою работу в Android-разработке и программной инженерии.', professional: 'Профессиональный сертификат', courses: 'Meta Android Developer · сертификаты курсов', learning: 'Дополнительное обучение', course: 'Завершение курса', program: 'Завершил программу профессиональной подготовки Meta Android Developer, состоящую из 12 курсов.', courseNote: 'Эти 12 курсов входят в программу выше и не являются отдельными профессиональными сертификациями.', learningNote: 'Вводные курсы по ИИ и облачным вычислениям, а не профессиональные сертификации по ИИ или Microsoft.', preview: 'Просмотр', download: 'Скачать PDF', verify: 'Проверить сертификат', badge: 'Цифровой значок', all: 'Все сертификаты', related: 'Сертификаты по теме', back: 'Назад к разделу «Обо мне»', close: 'Закрыть', zoom: 'Увеличить', fit: 'По размеру экрана', original: 'Открыть оригинал PDF' },
} as const;
