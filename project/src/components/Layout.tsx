import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, MessageCircle, Menu, X } from 'lucide-react';
import { site, waLink } from '@/data/site';


type LayoutLocale = 'fa' | 'ar' | 'ur' | 'tr' | 'az' | 'hy' | 'ka';
function getLayoutLocale(path: string): LayoutLocale {
  const p = path.toLowerCase();
  if (p.includes('iraq-medical-visa-iran-arabic') || p.startsWith('/medical-tourism/iraq') || p.endsWith('/iraq')) return 'ar';
  if (p.includes('pakistan-medical-visa-iran-urdu') || p.startsWith('/medical-tourism/pakistan') || p.endsWith('/pakistan')) return 'ur';
  if (p.includes('turkiye-medical-visa-iran-turkish') || p.startsWith('/medical-tourism/turkey') || p.startsWith('/medical-tourism/turkiye') || p.endsWith('/turkey')) return 'tr';
  if (p.includes('azerbaijan-medical-visa-iran-azeri') || p.startsWith('/medical-tourism/azerbaijan') || p.endsWith('/azerbaijan')) return 'az';
  if (p.includes('armenia-medical-visa-iran-armenian') || p.startsWith('/medical-tourism/armenia') || p.endsWith('/armenia')) return 'hy';
  if (p.includes('georgia-medical-visa-iran-georgian') || p.startsWith('/medical-tourism/georgia') || p.endsWith('/georgia')) return 'ka';
  if (p.startsWith('/ar/')) return 'ar';
  if (p.startsWith('/ur/')) return 'ur';
  if (p.startsWith('/tr/')) return 'tr';
  if (p.startsWith('/az/')) return 'az';
  if (p.startsWith('/hy/')) return 'hy';
  if (p.startsWith('/ka/')) return 'ka';
  return 'fa';
}
const layoutTranslations: Record<LayoutLocale, Record<string, string>> = {
 fa: {},
 ar: {
 t('مجوز رسمی گردشگری'):'مرخّص للسياحة',t('خانه'):'الرئيسية',t('تورهای خارجی'):'الجولات الخارجية',t('همه تورها'):'جميع الجولات',t('ایروان'):'يريفان',t('وان'):t('وان'),t('استانبول'):'إسطنبول',t('دبی'):'دبي',t('روسیه'):'روسيا',t('ترابزون'):'طرابزون',t('باتومی'):'باتومي',t('تفلیس'):'تبليسي',t('باکو'):'باكو',t('اربیل'):'أربيل',t('عمان'):'عُمان',t('تورهای نوروز و مناسبتی'):'جولات نوروز والمناسبات',t('کریسمس و سال نو'):'عيد الميلاد ورأس السنة',t('هالووین'):'الهالوين',t('ویزا و سلامت'):'التأشيرات والسياحة العلاجية',t('راهنمای ویزا'):'دليل التأشيرات',t('ویزای درمانی ایران'):'التأشيرة العلاجية إلى إيران',t('ویزای درمانی عراق'):'التأشيرة العلاجية للعراقيين',t('ویزای درمانی افغانستان'):'التأشيرة العلاجية للأفغان',t('ویزای درمانی پاکستان'):'التأشيرة العلاجية للباكستانيين',t('ویزای درمانی آذربایجان'):'التأشيرة العلاجية للأذربيجانيين',t('ویزای درمانی ترکیه'):'التأشيرة العلاجية للأتراك',t('ویزای درمانی ارمنستان'):'التأشيرة العلاجية للأرمن',t('ویزای درمانی گرجستان'):'التأشيرة العلاجية للجورجيين',t('مدارک لازم'):'الوثائق المطلوبة',t('هزینه ویزا'):'تكلفة التأشيرة',t('ویزای همراه بیمار'):'تأشيرة مرافق المريض',t('گردشگری سلامت'):'السياحة العلاجية',t('عراق'):'العراق',t('افغانستان'):'أفغانستان',t('پاکستان'):'باكستان',t('آذربایجان'):'أذربيجان',t('ترکیه'):'تركيا',t('ارمنستان'):'أرمينيا',t('گرجستان'):'جورجيا',t('خدمات سفر'):'خدمات السفر',t('رزرو هتل'):'حجز الفنادق',t('هتل وان'):'فنادق وان',t('هتل ارومیه'):'فنادق أرومية',t('هتل استانبول'):'فنادق إسطنبول',t('هتل اربیل'):'فنادق أربيل',t('هتل باکو'):'فنادق باكو',t('رزرو گروهی هتل'):'حجز فنادق للمجموعات',t('بلیط هواپیما'):'تذاكر الطيران',t('وان به استانبول'):'وان إلى إسطنبول',t('استانبول به مقاصد جهان'):'إسطنبول إلى وجهات العالم',t('تاکسی ارومیه به فرودگاه وان'):'سيارة أجرة من أرومية إلى مطار وان',t('مقالات'):'المقالات',t('درباره و پشتیبانی'):'عن الشركة والدعم',t('درباره آکای تراول'):'عن آكاي ترافل',t('مجوز فعالیت'):'ترخيص النشاط',t('سوالات متداول'):'الأسئلة الشائعة',t('تماس با ما'):'اتصل بنا',t('واتساپ'):'واتساب',t('منو'):'القائمة',t('تورهای محبوب'):'الجولات الشائعة',t('هتل‌ها'):'الفنادق',t('شرکت'):'الشركة',t('همکاران ما'):'شركاؤنا',t('تماس'):'اتصال','تمامی حقوق محفوظ است.':'جميع الحقوق محفوظة.',t('درباره ما'):'من نحن',t('مقالات گردشگری'):'مقالات سياحية',t('نوروز'):t('نوروز'),'خدمات آکای تراول':'خدمات آكاي ترافل'
 },
 ur: {
 t('مجوز رسمی گردشگری'):'سرکاری سیاحتی لائسنس',t('خانه'):'ہوم',t('تورهای خارجی'):'بین الاقوامی ٹورز',t('همه تورها'):'تمام ٹورز',t('ایروان'):'یریوان',t('وان'):t('وان'),t('استانبول'):'استنبول',t('دبی'):'دبئی',t('روسیه'):'روس',t('ترابزون'):t('ترابزون'),t('باتومی'):t('باتومی'),t('تفلیس'):'تبلیسی',t('باکو'):t('باکو'),t('اربیل'):t('اربیل'),t('عمان'):t('عمان'),t('تورهای نوروز و مناسبتی'):'نوروز اور خصوصی ٹورز',t('کریسمس و سال نو'):'کرسمس اور نیا سال',t('هالووین'):'ہالووین',t('ویزا و سلامت'):'ویزا اور طبی سیاحت',t('راهنمای ویزا'):'ویزا گائیڈ',t('ویزای درمانی ایران'):'ایران کا میڈیکل ویزا',t('ویزای درمانی عراق'):'عراقی شہریوں کا میڈیکل ویزا',t('ویزای درمانی افغانستان'):'افغان شہریوں کا میڈیکل ویزا',t('ویزای درمانی پاکستان'):'پاکستانی شہریوں کا میڈیکل ویزا',t('ویزای درمانی آذربایجان'):'آذربائیجانی شہریوں کا میڈیکل ویزا',t('ویزای درمانی ترکیه'):'ترک شہریوں کا میڈیکل ویزا',t('ویزای درمانی ارمنستان'):'آرمینیائی شہریوں کا میڈیکل ویزا',t('ویزای درمانی گرجستان'):'جارجیائی شہریوں کا میڈیکل ویزا',t('مدارک لازم'):'ضروری دستاویزات',t('هزینه ویزا'):'ویزا فیس',t('ویزای همراه بیمار'):'مریض کے ساتھی کا ویزا',t('گردشگری سلامت'):'طبی سیاحت',t('عراق'):t('عراق'),t('افغانستان'):t('افغانستان'),t('پاکستان'):t('پاکستان'),t('آذربایجان'):'آذربائیجان',t('ترکیه'):'ترکی',t('ارمنستان'):'آرمینیا',t('گرجستان'):'جارجیا',t('خدمات سفر'):'سفری خدمات',t('رزرو هتل'):'ہوٹل بکنگ',t('هتل وان'):'وان کے ہوٹل',t('هتل ارومیه'):'ارومیہ کے ہوٹل',t('هتل استانبول'):'استنبول کے ہوٹل',t('هتل اربیل'):'اربیل کے ہوٹل',t('هتل باکو'):'باکو کے ہوٹل',t('رزرو گروهی هتل'):'گروپ ہوٹل بکنگ',t('بلیط هواپیما'):'ہوائی ٹکٹ',t('وان به استانبول'):'وان سے استنبول',t('استانبول به مقاصد جهان'):'استنبول سے عالمی مقامات',t('تاکسی ارومیه به فرودگاه وان'):'ارومیہ سے وان ایئرپورٹ ٹیکسی',t('مقالات'):'مضامین',t('درباره و پشتیبانی'):'ہمارے بارے میں اور معاونت',t('درباره آکای تراول'):'آکای ٹریول کے بارے میں',t('مجوز فعالیت'):'کاروباری لائسنس',t('سوالات متداول'):'اکثر پوچھے گئے سوالات',t('تماس با ما'):'رابطہ کریں',t('واتساپ'):'واٹس ایپ',t('منو'):'مینو',t('تورهای محبوب'):'مقبول ٹورز',t('هتل‌ها'):'ہوٹلز',t('شرکت'):'کمپنی',t('همکاران ما'):'ہمارے شراکت دار',t('تماس'):'کال کریں','تمامی حقوق محفوظ است.':'جملہ حقوق محفوظ ہیں۔',t('درباره ما'):'ہمارے بارے میں',t('مقالات گردشگری'):'سیاحتی مضامین',t('نوروز'):t('نوروز'),'خدمات آکای تراول':'آکای ٹریول کی خدمات'
 },
 tr: {
 t('مجوز رسمی گردشگری'):'Resmî turizm lisanslı',t('خانه'):'Ana Sayfa',t('تورهای خارجی'):'Yurt Dışı Turlar',t('همه تورها'):'Tüm Turlar',t('ایروان'):'Erivan',t('وان'):'Van',t('استانبول'):'İstanbul',t('دبی'):'Dubai',t('روسیه'):'Rusya',t('ترابزون'):'Trabzon',t('باتومی'):'Batum',t('تفلیس'):'Tiflis',t('باکو'):'Bakü',t('اربیل'):'Erbil',t('عمان'):'Umman',t('تورهای نوروز و مناسبتی'):'Nevruz ve Özel Turlar',t('کریسمس و سال نو'):'Noel ve Yeni Yıl',t('هالووین'):'Cadılar Bayramı',t('ویزا و سلامت'):'Vize ve Sağlık Turizmi',t('راهنمای ویزا'):'Vize Rehberi',t('ویزای درمانی ایران'):'İran Sağlık Vizesi',t('ویزای درمانی عراق'):'Irak vatandaşları için sağlık vizesi',t('ویزای درمانی افغانستان'):'Afganistan vatandaşları için sağlık vizesi',t('ویزای درمانی پاکستان'):'Pakistan vatandaşları için sağlık vizesi',t('ویزای درمانی آذربایجان'):'Azerbaycan vatandaşları için sağlık vizesi',t('ویزای درمانی ترکیه'):'Türkiye vatandaşları için sağlık vizesi',t('ویزای درمانی ارمنستان'):'Ermenistan vatandaşları için sağlık vizesi',t('ویزای درمانی گرجستان'):'Gürcistan vatandaşları için sağlık vizesi',t('مدارک لازم'):'Gerekli Belgeler',t('هزینه ویزا'):'Vize Ücreti',t('ویزای همراه بیمار'):'Hasta Refakatçi Vizesi',t('گردشگری سلامت'):'Sağlık Turizmi',t('عراق'):'Irak',t('افغانستان'):'Afganistan',t('پاکستان'):'Pakistan',t('آذربایجان'):'Azerbaycan',t('ترکیه'):'Türkiye',t('ارمنستان'):'Ermenistan',t('گرجستان'):'Gürcistan',t('خدمات سفر'):'Seyahat Hizmetleri',t('رزرو هتل'):'Otel Rezervasyonu',t('هتل وان'):'Van Otelleri',t('هتل ارومیه'):'Urumiye Otelleri',t('هتل استانبول'):'İstanbul Otelleri',t('هتل اربیل'):'Erbil Otelleri',t('هتل باکو'):'Bakü Otelleri',t('رزرو گروهی هتل'):'Grup Otel Rezervasyonu',t('بلیط هواپیما'):'Uçak Bileti',t('وان به استانبول'):'Van–İstanbul',t('استانبول به مقاصد جهان'):'İstanbul’dan Dünya Destinasyonlarına',t('تاکسی ارومیه به فرودگاه وان'):'Urumiye–Van Havalimanı Transferi',t('مقالات'):'Makaleler',t('درباره و پشتیبانی'):'Hakkımızda ve Destek',t('درباره آکای تراول'):'Akay Travel Hakkında',t('مجوز فعالیت'):'Faaliyet Lisansı',t('سوالات متداول'):'Sıkça Sorulan Sorular',t('تماس با ما'):'İletişim',t('واتساپ'):'WhatsApp',t('منو'):'Menü',t('تورهای محبوب'):'Popüler Turlar',t('هتل‌ها'):'Oteller',t('شرکت'):'Şirket',t('همکاران ما'):'İş Ortaklarımız',t('تماس'):'Ara','تمامی حقوق محفوظ است.':'Tüm hakları saklıdır.',t('درباره ما'):'Hakkımızda',t('مقالات گردشگری'):'Seyahat Yazıları',t('نوروز'):'Nevruz','خدمات آکای تراول':'Akay Travel hizmetleri'
 },
 az: {
 t('مجوز رسمی گردشگری'):'Rəsmi turizm lisenziyası',t('خانه'):'Ana səhifə',t('تورهای خارجی'):'Xarici turlar',t('همه تورها'):'Bütün turlar',t('ایروان'):'İrəvan',t('وان'):'Van',t('استانبول'):'İstanbul',t('دبی'):'Dubay',t('روسیه'):'Rusiya',t('ترابزون'):'Trabzon',t('باتومی'):'Batumi',t('تفلیس'):'Tbilisi',t('باکو'):'Bakı',t('اربیل'):'Ərbil',t('عمان'):'Oman',t('تورهای نوروز و مناسبتی'):'Novruz və xüsusi turlar',t('کریسمس و سال نو'):'Milad və Yeni il',t('هالووین'):'Hellouin',t('ویزا و سلامت'):'Viza və sağlamlıq turizmi',t('راهنمای ویزا'):'Viza bələdçisi',t('ویزای درمانی ایران'):'İran tibbi vizası',t('ویزای درمانی عراق'):'İraq vətəndaşları üçün tibbi viza',t('ویزای درمانی افغانستان'):'Əfqanıstan vətəndaşları üçün tibbi viza',t('ویزای درمانی پاکستان'):'Pakistan vətəndaşları üçün tibbi viza',t('ویزای درمانی آذربایجان'):'Azərbaycan vətəndaşları üçün tibbi viza',t('ویزای درمانی ترکیه'):'Türkiyə vətəndaşları üçün tibbi viza',t('ویزای درمانی ارمنستان'):'Ermənistan vətəndaşları üçün tibbi viza',t('ویزای درمانی گرجستان'):'Gürcüstan vətəndaşları üçün tibbi viza',t('مدارک لازم'):'Tələb olunan sənədlər',t('هزینه ویزا'):'Viza xərci',t('ویزای همراه بیمار'):'Xəstə müşayiətçisi vizası',t('گردشگری سلامت'):'Sağlamlıq turizmi',t('عراق'):'İraq',t('افغانستان'):'Əfqanıstan',t('پاکستان'):'Pakistan',t('آذربایجان'):'Azərbaycan',t('ترکیه'):'Türkiyə',t('ارمنستان'):'Ermənistan',t('گرجستان'):'Gürcüstan',t('خدمات سفر'):'Səyahət xidmətləri',t('رزرو هتل'):'Otel rezervasiyası',t('هتل وان'):'Van otelləri',t('هتل ارومیه'):'Urmiya otelləri',t('هتل استانبول'):'İstanbul otelləri',t('هتل اربیل'):'Ərbil otelləri',t('هتل باکو'):'Bakı otelləri',t('رزرو گروهی هتل'):'Qrup otel rezervasiyası',t('بلیط هواپیما'):'Təyyarə bileti',t('وان به استانبول'):'Van–İstanbul',t('استانبول به مقاصد جهان'):'İstanbuldan dünya istiqamətlərinə',t('تاکسی ارومیه به فرودگاه وان'):'Urmiya–Van hava limanı taksisi',t('مقالات'):'Məqalələr',t('درباره و پشتیبانی'):'Haqqımızda və dəstək',t('درباره آکای تراول'):'Akay Travel haqqında',t('مجوز فعالیت'):'Fəaliyyət lisenziyası',t('سوالات متداول'):'Tez-tez verilən suallar',t('تماس با ما'):'Əlaqə',t('واتساپ'):'WhatsApp',t('منو'):'Menyu',t('تورهای محبوب'):'Populyar turlar',t('هتل‌ها'):'Otellər',t('شرکت'):'Şirkət',t('همکاران ما'):'Tərəfdaşlarımız',t('تماس'):'Zəng et','تمامی حقوق محفوظ است.':'Bütün hüquqlar qorunur.',t('درباره ما'):'Haqqımızda',t('مقالات گردشگری'):'Səyahət məqalələri',t('نوروز'):'Novruz','خدمات آکای تراول':'Akay Travel xidmətləri'
 },
 hy: {
 t('مجوز رسمی گردشگری'):'Պաշտոնական զբոսաշրջային լիցենզիա',t('خانه'):'Գլխավոր',t('تورهای خارجی'):'Արտասահմանյան տուրեր',t('همه تورها'):'Բոլոր տուրերը',t('ایروان'):'Երևան',t('وان'):'Վան',t('استانبول'):'Ստամբուլ',t('دبی'):'Դուբայ',t('روسیه'):'Ռուսաստան',t('ترابزون'):'Տրապիզոն',t('باتومی'):'Բաթումի',t('تفلیس'):'Թբիլիսի',t('باکو'):'Բաքու',t('اربیل'):'Էրբիլ',t('عمان'):'Օման',t('تورهای نوروز و مناسبتی'):'Նովրուզի և հատուկ տուրեր',t('کریسمس و سال نو'):'Սուրբ Ծնունդ և Նոր տարի',t('هالووین'):'Հելոուին',t('ویزا و سلامت'):'Վիզա և առողջապահական տուրիզմ',t('راهنمای ویزا'):'Վիզայի ուղեցույց',t('ویزای درمانی ایران'):'Իրանի բժշկական վիզա',t('ویزای درمانی عراق'):'Բժշկական վիզա Իրաքի քաղաքացիների համար',t('ویزای درمانی افغانستان'):'Բժշկական վիզա Աֆղանստանի քաղաքացիների համար',t('ویزای درمانی پاکستان'):'Բժշկական վիզա Պակիստանի քաղաքացիների համար',t('ویزای درمانی آذربایجان'):'Բժշկական վիզա Ադրբեջանի քաղաքացիների համար',t('ویزای درمانی ترکیه'):'Բժշկական վիզա Թուրքիայի քաղաքացիների համար',t('ویزای درمانی ارمنستان'):'Բժշկական վիզա Հայաստանի քաղաքացիների համար',t('ویزای درمانی گرجستان'):'Բժշկական վիզա Վրաստանի քաղաքացիների համար',t('مدارک لازم'):'Պահանջվող փաստաթղթեր',t('هزینه ویزا'):'Վիզայի արժեքը',t('ویزای همراه بیمار'):'Հիվանդի ուղեկցողի վիզա',t('گردشگری سلامت'):'Առողջապահական տուրիզմ',t('عراق'):'Իրաք',t('افغانستان'):'Աֆղանստան',t('پاکستان'):'Պակիստան',t('آذربایجان'):'Ադրբեջան',t('ترکیه'):'Թուրքիա',t('ارمنستان'):'Հայաստան',t('گرجستان'):'Վրաստան',t('خدمات سفر'):'Ճանապարհորդական ծառայություններ',t('رزرو هتل'):'Հյուրանոցի ամրագրում',t('هتل وان'):'Վանի հյուրանոցներ',t('هتل ارومیه'):'Ուրմիայի հյուրանոցներ',t('هتل استانبول'):'Ստամբուլի հյուրանոցներ',t('هتل اربیل'):'Էրբիլի հյուրանոցներ',t('هتل باکو'):'Բաքվի հյուրանոցներ',t('رزرو گروهی هتل'):'Խմբային ամրագրում',t('بلیط هواپیما'):'Ավիատոմս',t('وان به استانبول'):'Վան–Ստամբուլ',t('استانبول به مقاصد جهان'):'Ստամբուլից դեպի աշխարհի ուղղություններ',t('تاکسی ارومیه به فرودگاه وان'):'Ուրմիա–Վանի օդանավակայան տաքսի',t('مقالات'):'Հոդվածներ',t('درباره و پشتیبانی'):'Մեր մասին և աջակցություն',t('درباره آکای تراول'):'Akay Travel-ի մասին',t('مجوز فعالیت'):'Գործունեության լիցենզիա',t('سوالات متداول'):'Հաճախ տրվող հարցեր',t('تماس با ما'):'Կապ մեզ հետ',t('واتساپ'):'WhatsApp',t('منو'):'Մենյու',t('تورهای محبوب'):'Հանրաճանաչ տուրեր',t('هتل‌ها'):'Հյուրանոցներ',t('شرکت'):'Ընկերություն',t('همکاران ما'):'Մեր գործընկերները',t('تماس'):'Զանգահարել','تمامی حقوق محفوظ است.':'Բոլոր իրավունքները պաշտպանված են։',t('درباره ما'):'Մեր մասին',t('مقالات گردشگری'):'Ճամփորդական հոդվածներ',t('نوروز'):'Նովրուզ','خدمات آکای تراول':'Akay Travel-ի ծառայություններ'
 },
 ka: {
 t('مجوز رسمی گردشگری'):'ოფიციალური ტურიზმის ლიცენზია',t('خانه'):'მთავარი',t('تورهای خارجی'):'უცხოური ტურები',t('همه تورها'):'ყველა ტური',t('ایروان'):'ერევანი',t('وان'):'ვანი',t('استانبول'):'სტამბოლი',t('دبی'):'დუბაი',t('روسیه'):'რუსეთი',t('ترابزون'):'ტრაპიზონი',t('باتومی'):'ბათუმი',t('تفلیس'):'თბილისი',t('باکو'):'ბაქო',t('اربیل'):'ერბილი',t('عمان'):'ომანი',t('تورهای نوروز و مناسبتی'):'ნოვრუზისა და სპეციალური ტურები',t('کریسمس و سال نو'):'შობა და ახალი წელი',t('هالووین'):'ჰელოუინი',t('ویزا و سلامت'):'ვიზა და სამედიცინო ტურიზმი',t('راهنمای ویزا'):'ვიზის გზამკვლევი',t('ویزای درمانی ایران'):'ირანის სამედიცინო ვიზა',t('ویزای درمانی عراق'):'სამედიცინო ვიზა ერაყის მოქალაქეებისთვის',t('ویزای درمانی افغانستان'):'სამედიცინო ვიზა ავღანეთის მოქალაქეებისთვის',t('ویزای درمانی پاکستان'):'სამედიცინო ვიზა პაკისტანის მოქალაქეებისთვის',t('ویزای درمانی آذربایجان'):'სამედიცინო ვიზა აზერბაიჯანის მოქალაქეებისთვის',t('ویزای درمانی ترکیه'):'სამედიცინო ვიზა თურქეთის მოქალაქეებისთვის',t('ویزای درمانی ارمنستان'):'სამედიცინო ვიზა სომხეთის მოქალაქეებისთვის',t('ویزای درمانی گرجستان'):'სამედიცინო ვიზა საქართველოს მოქალაქეებისთვის',t('مدارک لازم'):'საჭირო დოკუმენტები',t('هزینه ویزا'):'ვიზის ღირებულება',t('ویزای همراه بیمار'):'პაციენტის თანმხლები პირის ვიზა',t('گردشگری سلامت'):'სამედიცინო ტურიზმი',t('عراق'):'ერაყი',t('افغانستان'):'ავღანეთი',t('پاکستان'):'პაკისტანი',t('آذربایجان'):'აზერბაიჯანი',t('ترکیه'):'თურქეთი',t('ارمنستان'):'სომხეთი',t('گرجستان'):'საქართველო',t('خدمات سفر'):'სამოგზაურო მომსახურება',t('رزرو هتل'):'სასტუმროს დაჯავშნა',t('هتل وان'):'ვანის სასტუმროები',t('هتل ارومیه'):'ურმიის სასტუმროები',t('هتل استانبول'):'სტამბოლის სასტუმროები',t('هتل اربیل'):'ერბილის სასტუმროები',t('هتل باکو'):'ბაქოს სასტუმროები',t('رزرو گروهی هتل'):'ჯგუფური დაჯავშნა',t('بلیط هواپیما'):'ავიაბილეთი',t('وان به استانبول'):'ვანი–სტამბოლი',t('استانبول به مقاصد جهان'):'სტამბოლიდან მსოფლიოს მიმართულებით',t('تاکسی ارومیه به فرودگاه وان'):'ურმია–ვანის აეროპორტის ტაქსი',t('مقالات'):'სტატიები',t('درباره و پشتیبانی'):'ჩვენ შესახებ და მხარდაჭერა',t('درباره آکای تراول'):'Akay Travel-ის შესახებ',t('مجوز فعالیت'):'საქმიანობის ლიცენზია',t('سوالات متداول'):'ხშირად დასმული კითხვები',t('تماس با ما'):'კონტაქტი',t('واتساپ'):'WhatsApp',t('منو'):'მენიუ',t('تورهای محبوب'):'პოპულარული ტურები',t('هتل‌ها'):'სასტუმროები',t('شرکت'):'კომპანია',t('همکاران ما'):'ჩვენი პარტნიორები',t('تماس'):'დარეკვა','تمامی حقوق محفوظ است.':'ყველა უფლება დაცულია.',t('درباره ما'):'ჩვენ შესახებ',t('مقالات گردشگری'):'სამოგზაურო სტატიები',t('نوروز'):'ნოვრუზი','خدمات آکای تراول':'Akay Travel-ის მომსახურება'
 }
};
function translateLayout(value: string, locale: LayoutLocale): string {
 return layoutTranslations[locale][value] || value;
}

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const locale = getLayoutLocale(location.pathname);
  const rtl = locale === 'fa' || locale === 'ar' || locale === 'ur';
  const t = (value: string) => translateLayout(value, locale);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div dir={rtl ? "rtl" : "ltr"} lang={locale} className="min-h-screen flex flex-col">
      {/* Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 flex-shrink-0">
              <div className="w-11 h-11 rounded-xl overflow-hidden bg-primary-700 ring-1 ring-primary-200/60 shadow-sm flex-shrink-0">
                  <img src="/favicon.svg?v=20261231" alt="Akay Travel" className="w-full h-full object-cover" />
                </div>
              <div>
                <p className="font-bold text-primary-800 text-lg leading-tight">{site.name}</p>
                <p className="text-[10px] text-gray-500 leading-tight">{t('مجوز رسمی گردشگری')}</p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              <Link to="/" className={`px-3 py-2 rounded-lg text-sm font-medium ${location.pathname === '/' ? 'text-primary-700 bg-primary-50' : 'text-gray-600 hover:text-primary-700 hover:bg-sand-50'}`}>{t('خانه')}</Link>
              {[
                { label: t('تورهای خارجی'), active: location.pathname.startsWith('/tours'), items: [
                  { label: t('همه تورها'), to: '/tours' },
                  { label: t('ایروان'), to: '/tours/yerevan' }, { label: t('وان'), to: '/tours/van' },
                  { label: t('استانبول'), to: '/tours/istanbul' }, { label: t('دبی'), to: '/tours/dubai' },
                  { label: t('روسیه'), to: '/tours/russia' }, { label: t('ترابزون'), to: '/tours/trabzon' },
                  { label: t('باتومی'), to: '/tours/batumi' }, { label: t('تفلیس'), to: '/tours/tbilisi' },
                  { label: t('باکو'), to: '/tours/baku' }, { label: t('اربیل'), to: '/tours/erbil' },
                  { label: t('عمان'), to: '/tours/oman' }, { label: t('تورهای نوروز و مناسبتی'), to: '/tours/nowruz' },
                  { label: t('کریسمس و سال نو'), to: '/tours/christmas-newyear' }, { label: t('هالووین'), to: '/tours/halloween' },
                ]},
                { label: t('ویزا و سلامت'), active: location.pathname.startsWith('/visa') || location.pathname.startsWith('/medical-tourism'), items: [
                  { label: t('راهنمای ویزا'), to: '/visa' }, { label: t('ویزای درمانی ایران'), to: '/visa/iran-medical' },
                  { label: t('ویزای درمانی عراق'), to: '/visa/iran-medical/iraq' }, { label: t('ویزای درمانی افغانستان'), to: '/visa/iran-medical/afghanistan' },
                  { label: t('ویزای درمانی پاکستان'), to: '/visa/iran-medical/pakistan' }, { label: t('ویزای درمانی آذربایجان'), to: '/visa/iran-medical/azerbaijan' },
                  { label: t('ویزای درمانی ترکیه'), to: '/visa/iran-medical/turkey' }, { label: t('ویزای درمانی ارمنستان'), to: '/visa/iran-medical/armenia' },
                  { label: t('ویزای درمانی گرجستان'), to: '/visa/iran-medical/georgia' }, { label: t('مدارک لازم'), to: '/visa/iran-medical/documents' },
                  { label: t('هزینه ویزا'), to: '/visa/iran-medical/cost' }, { label: t('ویزای همراه بیمار'), to: '/visa/iran-medical/companion' },
                  { label: t('گردشگری سلامت'), to: '/medical-tourism' }, { label: t('عراق'), to: '/medical-tourism/iraq' },
                  { label: t('افغانستان'), to: '/medical-tourism/afghanistan' }, { label: t('پاکستان'), to: '/medical-tourism/pakistan' },
                  { label: t('آذربایجان'), to: '/medical-tourism/azerbaijan' }, { label: t('ترکیه'), to: '/medical-tourism/turkey' },
                  { label: t('ارمنستان'), to: '/medical-tourism/armenia' }, { label: t('گرجستان'), to: '/medical-tourism/georgia' },
                ]},
                { label: t('خدمات سفر'), active: location.pathname.startsWith('/hotels') || location.pathname.startsWith('/flights') || location.pathname.startsWith('/taxi'), items: [
                  { label: t('رزرو هتل'), to: '/hotels' }, { label: t('هتل وان'), to: '/hotels/van' },
                  { label: t('هتل ارومیه'), to: '/hotels/urmia' }, { label: t('هتل استانبول'), to: '/hotels/istanbul' },
                  { label: t('هتل اربیل'), to: '/hotels/erbil' }, { label: t('هتل باکو'), to: '/hotels/baku' },
                  { label: t('رزرو گروهی هتل'), to: '/hotels/groups' }, { label: t('بلیط هواپیما'), to: '/flights' },
                  { label: t('وان به استانبول'), to: '/flights/van-istanbul' }, { label: t('استانبول به مقاصد جهان'), to: '/flights/istanbul-worldwide' },
                  { label: t('تاکسی ارومیه به فرودگاه وان'), to: '/taxi/urmia-van-airport' },
                ]},
              ].map((group) => (
                <div key={group.label} className="relative group">
                  <button type="button" aria-haspopup="true" className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${group.active ? 'text-primary-700 bg-primary-50' : 'text-gray-600 hover:text-primary-700 hover:bg-sand-50'}`}>
                    {group.label} ▾
                  </button>
                  <div className={`absolute ${rtl ? "right-0" : "left-0"} top-full hidden group-hover:block group-focus-within:block w-64 max-h-[75vh] overflow-y-auto rounded-xl bg-white shadow-xl border border-sand-100 p-2`}>
                    {group.items.map((item) => (
                      <Link key={item.to} to={item.to} className={`block rounded-lg px-3 py-2 text-sm ${location.pathname === item.to ? 'text-primary-700 bg-primary-50' : 'text-gray-600 hover:bg-primary-50 hover:text-primary-700'}`}>
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
              <Link to="/blog" className={`px-3 py-2 rounded-lg text-sm font-medium ${location.pathname.startsWith('/blog') ? 'text-primary-700 bg-primary-50' : 'text-gray-600 hover:text-primary-700 hover:bg-sand-50'}`}>{t('مقالات')}</Link>
              <div className="relative group">
                <button type="button" aria-haspopup="true" className={`px-3 py-2 rounded-lg text-sm font-medium ${['/about','/license','/faq','/contact'].includes(location.pathname) ? 'text-primary-700 bg-primary-50' : 'text-gray-600 hover:text-primary-700 hover:bg-sand-50'}`}>درباره و پشتیبانی ▾</button>
                <div className={`absolute ${rtl ? "left-0" : "right-0"} top-full hidden group-hover:block group-focus-within:block w-52 rounded-xl bg-white shadow-xl border border-sand-100 p-2`}>
                  {[{label:t('درباره آکای تراول'),to:'/about'},{label:t('مجوز فعالیت'),to:'/license'},{label:t('سوالات متداول'),to:'/faq'},{label:t('تماس با ما'),to:'/contact'}].map(item => <Link key={item.to} to={item.to} className="block rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-primary-50 hover:text-primary-700">{item.label}</Link>)}
                </div>
              </div>
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              <a
                href={`tel:${site.phone}`}
                className="hidden sm:inline-flex items-center gap-1 text-primary-700 font-semibold text-sm"
              >
                <Phone size={16} />
                {site.phone}
              </a>
              <a
                href={waLink(t('خدمات آکای تراول'))}
                target="_blank"
                rel="nofollow noopener"
                className="inline-flex items-center gap-1 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold px-3 py-2 rounded-lg transition-colors"
              >
                <MessageCircle size={16} />
                <span className="hidden sm:inline">{t('واتساپ')}</span>
              </a>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-sand-50"
                aria-label="منو"
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>

          {/* Mobile Nav */}
          {menuOpen && (
            <nav className="lg:hidden border-t border-sand-100 py-3 max-h-[75vh] overflow-y-auto">
              <div className="flex flex-col gap-1">
                <Link to="/" className="px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-sand-50">{t('خانه')}</Link>
                {[
                  { title: t('تورهای خارجی'), items: [
                    {label:t('همه تورها'),to:'/tours'},{label:t('ایروان'),to:'/tours/yerevan'},{label:t('وان'),to:'/tours/van'},{label:t('استانبول'),to:'/tours/istanbul'},{label:t('دبی'),to:'/tours/dubai'},{label:t('روسیه'),to:'/tours/russia'},{label:t('ترابزون'),to:'/tours/trabzon'},{label:t('باتومی'),to:'/tours/batumi'},{label:t('تفلیس'),to:'/tours/tbilisi'},{label:t('باکو'),to:'/tours/baku'},{label:t('اربیل'),to:'/tours/erbil'},{label:t('عمان'),to:'/tours/oman'},{label:t('نوروز'),to:'/tours/nowruz'},{label:t('کریسمس و سال نو'),to:'/tours/christmas-newyear'},{label:t('هالووین'),to:'/tours/halloween'}
                  ]},
                  { title: 'ویزا و گردشگری سلامت', items: [
                    {label:t('راهنمای ویزا'),to:'/visa'},{label:t('ویزای درمانی ایران'),to:'/visa/iran-medical'},{label:t('ویزای درمانی عراق'),to:'/visa/iran-medical/iraq'},{label:t('ویزای درمانی افغانستان'),to:'/visa/iran-medical/afghanistan'},{label:t('ویزای درمانی پاکستان'),to:'/visa/iran-medical/pakistan'},{label:t('ویزای درمانی آذربایجان'),to:'/visa/iran-medical/azerbaijan'},{label:t('ویزای درمانی ترکیه'),to:'/visa/iran-medical/turkey'},{label:t('ویزای درمانی ارمنستان'),to:'/visa/iran-medical/armenia'},{label:t('ویزای درمانی گرجستان'),to:'/visa/iran-medical/georgia'},{label:t('مدارک لازم'),to:'/visa/iran-medical/documents'},{label:t('هزینه ویزا'),to:'/visa/iran-medical/cost'},{label:t('ویزای همراه بیمار'),to:'/visa/iran-medical/companion'},{label:t('گردشگری سلامت'),to:'/medical-tourism'},{label:t('عراق'),to:'/medical-tourism/iraq'},{label:t('افغانستان'),to:'/medical-tourism/afghanistan'},{label:t('پاکستان'),to:'/medical-tourism/pakistan'},{label:t('آذربایجان'),to:'/medical-tourism/azerbaijan'},{label:t('ترکیه'),to:'/medical-tourism/turkey'},{label:t('ارمنستان'),to:'/medical-tourism/armenia'},{label:t('گرجستان'),to:'/medical-tourism/georgia'}
                  ]},
                  { title: t('خدمات سفر'), items: [
                    {label:t('رزرو هتل'),to:'/hotels'},{label:t('هتل وان'),to:'/hotels/van'},{label:t('هتل ارومیه'),to:'/hotels/urmia'},{label:t('هتل استانبول'),to:'/hotels/istanbul'},{label:t('هتل اربیل'),to:'/hotels/erbil'},{label:t('هتل باکو'),to:'/hotels/baku'},{label:t('رزرو گروهی هتل'),to:'/hotels/groups'},{label:t('بلیط هواپیما'),to:'/flights'},{label:t('وان به استانبول'),to:'/flights/van-istanbul'},{label:t('استانبول به مقاصد جهان'),to:'/flights/istanbul-worldwide'},{label:t('تاکسی ارومیه به فرودگاه وان'),to:'/taxi/urmia-van-airport'}
                  ]},
                  { title: t('درباره و پشتیبانی'), items: [
                    {label:t('درباره ما'),to:'/about'},{label:t('مجوز فعالیت'),to:'/license'},{label:t('مقالات گردشگری'),to:'/blog'},{label:t('سوالات متداول'),to:'/faq'},{label:t('تماس با ما'),to:'/contact'}
                  ]}
                ].map(group => (
                  <section key={group.title} className="border-t border-sand-100 pt-2 mt-1">
                    <h3 className="px-3 py-2 text-xs font-bold text-primary-700">{group.title}</h3>
                    <div className="grid grid-cols-2 gap-1">
                      {group.items.map(item => (
                        <Link key={item.to} to={item.to} className={`px-3 py-2 rounded-lg text-sm ${location.pathname === item.to ? 'text-primary-700 bg-primary-50 font-semibold' : 'text-gray-600 hover:bg-sand-50'}`}>{item.label}</Link>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Main */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-11 h-11 rounded-xl overflow-hidden bg-primary-700 ring-1 ring-primary-200/60 shadow-sm flex-shrink-0">
                  <img src="/favicon.svg?v=20261231" alt="Akay Travel" className="w-full h-full object-cover" />
                </div>
                <p className="font-bold text-white text-lg">{site.name}</p>
              </div>
              <p className="text-sm text-gray-400 mb-3">{t(site.slogan)}</p>
              <p className="text-xs text-gray-500 mb-4">{t(site.license)}</p>
              <div className="flex flex-col gap-2 text-sm">
                <a href={`tel:${site.phone}`} className="flex items-center gap-2 hover:text-white">
                  <Phone size={16} className="text-accent-400" />
                  {site.phone}
                </a>
                <a
                  href={waLink(t('خدمات آکای تراول'))}
                  target="_blank"
                  rel="nofollow noopener"
                  className="flex items-center gap-2 hover:text-white"
                >
                  <MessageCircle size={16} className="text-green-400" />
                  واتساپ
                </a>
              </div>
            </div>

            {/* Tours */}
            <div>
              <h4 className="font-bold text-white mb-3 text-sm">{t('تورهای محبوب')}</h4>
              <ul className="space-y-2">
                {site.footerLinks.tours.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="text-sm text-gray-400 hover:text-accent-400 transition-colors">
                      {t(link.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hotels */}
            <div>
              <h4 className="font-bold text-white mb-3 text-sm">{t('هتل‌ها')}</h4>
              <ul className="space-y-2">
                {site.footerLinks.hotels.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="text-sm text-gray-400 hover:text-accent-400 transition-colors">
                      {t(link.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-bold text-white mb-3 text-sm">{t('شرکت')}</h4>
              <ul className="space-y-2">
                {site.footerLinks.company.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="text-sm text-gray-400 hover:text-accent-400 transition-colors">
                      {t(link.label)}
                    </Link>
                  </li>
                ))}
                {site.footerLinks.services.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="text-sm text-gray-400 hover:text-accent-400 transition-colors">
                      {t(link.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sister Sites */}
          <div className="mt-8 pt-8 border-t border-gray-800">
            <h4 className="font-bold text-white mb-3 text-sm">{t('همکاران ما')}</h4>
            <div className="flex flex-wrap gap-3">
              {site.sisterSites.map((s) => (
                <a
                  key={s.url}
                  href={s.url}
                  target="_blank"
                  rel="noopener"
                  className="text-xs bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-1.5 rounded-lg transition-colors"
                >
                  {t(s.name)}
                </a>
              ))}
            </div>
          </div>

          {/* Bottom */}
          <div className="mt-8 pt-6 border-t border-gray-800 text-center text-xs text-gray-500">
            <p>© {new Date().getFullYear()} {t(site.fullName)} — {t('تمامی حقوق محفوظ است.')}</p>
            <p className="mt-1">{t(site.license)}</p>
          </div>
        </div>
      </footer>

      {/* Floating Mobile Buttons */}
      <div className="fixed bottom-4 left-4 right-4 z-40 flex gap-3 lg:hidden">
        <a
          href={`tel:${site.phone}`}
          className="flex-1 flex items-center justify-center gap-2 bg-primary-700 text-white font-semibold py-3 rounded-xl shadow-lg"
        >
          <Phone size={18} />
          تماس
        </a>
        <a
          href={waLink(t('خدمات آکای تراول'))}
          target="_blank"
          rel="nofollow noopener"
          className="flex-1 flex items-center justify-center gap-2 bg-green-500 text-white font-semibold py-3 rounded-xl shadow-lg"
        >
          <MessageCircle size={18} />
          واتساپ
        </a>
      </div>
    </div>
  );
}
