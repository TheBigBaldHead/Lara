import type { Product, Category } from './types';

export const categories: Category[] = [
  { id: 'cat1', name: 'لباس زنانه' },
  { id: 'cat2', name: 'کیف و کفش' },
  { id: 'cat3', name: 'جواهرات' },
  { id: 'cat4', name: 'عطر و ادکلن' },
];

export const products: Product[] = [
  {
    id: 'prod1',
    name: 'پیراهن مجلسی گلدار',
    description:
      'این پیراهن زیبا با پارچه حریر و طرح گل‌های بهاری، انتخابی عالی برای مهمانی‌ها و مجالس است. طراحی منحصر به فرد و دوخت تمیز آن، شما را در هر جمعی متمایز می‌کند.',
    price: 1200000,
    discountPrice: 950000,
    images: ['https://placehold.co/600x800.png', 'https://placehold.co/600x800.png', 'https://placehold.co/600x800.png'],
    isAvailable: true,
    features: ['پارچه حریر درجه یک', 'آستین بلند', 'یقه گرد', 'مناسب فصل بهار و تابستان'],
    categoryId: 'cat1',
  },
  {
    id: 'prod2',
    name: 'کیف دستی چرم طبیعی',
    description:
      'یک کیف دستی شیک و با دوام از چرم طبیعی گاو. این کیف با داشتن فضای داخلی جادار و جیب‌های متعدد، برای استفاده روزمره و محل کار بسیار مناسب است.',
    price: 2500000,
    images: ['https://placehold.co/600x600.png', 'https://placehold.co/600x600.png'],
    isAvailable: true,
    features: ['چرم طبیعی', 'بند قابل تنظیم', 'دارای ۳ جیب داخلی', 'رنگ عسلی'],
    categoryId: 'cat2',
  },
  {
    id: 'prod3',
    name: 'گردنبند نقره طرح قلب',
    description:
      'گردنبند ظریف و زیبای نقره با عیار ۹۲۵ و آویز طرح قلب. هدیه‌ای رمانتیک و به یاد ماندنی برای عزیزانتان.',
    price: 850000,
    images: ['https://placehold.co/600x600.png', 'https://placehold.co/600x600.png'],
    isAvailable: true,
    features: ['نقره عیار ۹۲۵', 'ضد حساسیت', 'طول زنجیر ۴۵ سانتی‌متر', 'همراه با جعبه هدیه'],
    categoryId: 'cat3',
  },
  {
    id: 'prod4',
    name: 'عطر زنانه Chanel No. 5',
    description:
      'یکی از مشهورترین و کلاسیک‌ترین عطرهای زنانه جهان. با رایحه‌ای گرم و گلی که حس لوکس بودن و زنانگی را القا می‌کند.',
    price: 5800000,
    discountPrice: 5500000,
    images: ['https://placehold.co/600x600.png', 'https://placehold.co/600x600.png'],
    isAvailable: true,
    features: ['رایحه گرم و گلی', 'ماندگاری بالا', 'حجم ۱۰۰ میلی‌لیتر', 'ساخت فرانسه'],
    categoryId: 'cat4',
  },
    {
    id: 'prod5',
    name: 'مانتو کتان پاییزه',
    description: 'مانتو کتان با طراحی مدرن و رنگ‌بندی پاییزی. این مانتو برای استفاده روزمره در فصل پاییز ایده‌آل است.',
    price: 1500000,
    images: ['https://placehold.co/600x800.png', 'https://placehold.co/600x800.png'],
    isAvailable: true,
    features: ['پارچه کتان', 'دکمه‌دار', 'دو جیب در طرفین', 'رنگ خردلی'],
    categoryId: 'cat1',
  },
  {
    id: 'prod6',
    name: 'کفش پاشنه بلند مجلسی',
    description: 'کفش پاشنه بلند ورنی با طراحی کلاسیک و رنگ مشکی. مناسب برای ست کردن با انواع لباس‌های مجلسی.',
    price: 1100000,
    discountPrice: 990000,
    images: ['https://placehold.co/600x600.png', 'https://placehold.co/600x600.png'],
    isAvailable: false,
    features: ['جنس ورنی', 'پاشنه ۱۰ سانتی‌متری', 'کفی نرم و راحت', 'رنگ مشکی'],
    categoryId: 'cat2',
  },
  {
    id: 'prod7',
    name: 'دستبند کارتیر طلا',
    description: 'دستبند شیک و مدرن از برند معروف کارتیر، ساخته شده از طلای ۱۸ عیار. نمادی از زیبایی و تجمل.',
    price: 45000000,
    images: ['https://placehold.co/600x600.png', 'https://placehold.co/600x600.png'],
    isAvailable: true,
    features: ['طلای ۱۸ عیار', 'طراحی کلاسیک کارتیر', 'قفل محکم', 'وزن ۸ گرم'],
    categoryId: 'cat3',
  },
  {
    id: 'prod8',
    name: 'شال نخی طرح‌دار',
    description: 'شال نخی سبک و خنک با طرح‌های سنتی ایرانی. انتخابی عالی برای تکمیل استایل روزمره شما.',
    price: 450000,
    images: ['https://placehold.co/600x600.png', 'https://placehold.co/600x600.png'],
    isAvailable: true,
    features: ['جنس نخ پنبه', 'قواره بزرگ', 'رنگ‌بندی متنوع', 'ریشه دار'],
    categoryId: 'cat1',
  },
];
