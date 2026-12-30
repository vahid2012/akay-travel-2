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
  if (p.includes('afghanistan-medical-visa-iran-dari') || p.startsWith('/medical-tourism/afghanistan') || p.endsWith('/afghanistan')) return 'fa';
  if (p.startsWith('/ar/')) return 'ar';
  if (p.startsWith('/ur/')) return 'ur';
  if (p.startsWith('/tr/')) return 'tr';
  if (p.startsWith('/az/')) return 'az';
  if (p.startsWith('/hy/')) return 'hy';
  if (p.startsWith('/ka/')) return 'ka';
  return 'fa';
}

const translations: Record<Exclude<LayoutLocale, 'fa'>, Record<string, string>> = {
  ar: {
    'مجوز رسمی گردشگری':'ترخيص سياحي رسمي','خانه':'الرئيسية','تورهای خارجی':'الجولات الخارجية','همه تورها':'جميع الجولات','ایروان':'يريفان','وان':'وان','استانبول':'إسطنبول','دبی':'دبي','روسیه':'روسيا','ترابزون':'طرابزون','باتومی':'باتومي','تفلیس':'تبليسي','باکو':'باكو','اربیل':'أربيل','عمان':'عُمان','تورهای نوروز و مناسبتی':'جولات نوروز والمناسبات','کریسمس و سال نو':'عيد الميلاد ورأس السنة','هالووین':'الهالوين','ویزا و سلامت':'التأشيرات والسياحة العلاجية','راهنمای ویزا':'دليل التأشيرات','ویزای درمانی ایران':'التأشيرة العلاجية إلى إيران','ویزای درمانی عراق':'التأشيرة العلاجية للعراقيين','ویزای درمانی افغانستان':'التأشيرة العلاجية للأفغان','ویزای درمانی پاکستان':'التأشيرة العلاجية للباكستانيين','ویزای درمانی آذربایجان':'التأشيرة العلاجية للأذربيجانيين','ویزای درمانی ترکیه':'التأشيرة العلاجية للأتراك','ویزای درمانی ارمنستان':'التأشيرة العلاجية للأرمن','ویزای درمانی گرجستان':'التأشيرة العلاجية للجورجيين','مدارک لازم':'الوثائق المطلوبة','هزینه ویزا':'تكلفة التأشيرة','ویزای همراه بیمار':'تأشيرة مرافق المريض','گردشگری سلامت':'السياحة العلاجية','عراق':'العراق','افغانستان':'أفغانستان','پاکستان':'باكستان','آذربایجان':'أذربيجان','ترکیه':'تركيا','ارمنستان':'أرمينيا','گرجستان':'جورجيا','خدمات سفر':'خدمات السفر','رزرو هتل':'حجز الفنادق','هتل وان':'فنادق وان','هتل ارومیه':'فنادق أرومية','هتل استانبول':'فنادق إسطنبول','هتل اربیل':'فنادق أربيل','هتل باکو':'فنادق باكو','رزرو گروهی هتل':'حجز فنادق للمجموعات','بلیط هواپیما':'تذاكر الطيران','وان به استانبول':'وان إلى إسطنبول','استانبول به مقاصد جهان':'إسطنبول إلى وجهات العالم','تاکسی ارومیه به فرودگاه وان':'سيارة أجرة من أرومية إلى مطار وان','مقالات':'المقالات','درباره و پشتیبانی':'عن الشركة والدعم','درباره آکای تراول':'عن آكاي ترافل','مجوز فعالیت':'ترخيص النشاط','سوالات متداول':'الأسئلة الشائعة','تماس با ما':'اتصل بنا','واتساپ':'واتساب','منو':'القائمة','تورهای محبوب':'الجولات الشائعة','هتل‌ها':'الفنادق','شرکت':'الشركة','همکاران ما':'شركاؤنا','تماس':'اتصال','تمامی حقوق محفوظ است.':'جميع الحقوق محفوظة.','درباره ما':'من نحن','مقالات گردشگری':'مقالات سياحية','نوروز':'نوروز','خدمات آکای تراول':'خدمات آكاي ترافل'
  },
  ur: {
    'مجوز رسمی گردشگری':'سرکاری سیاحتی لائسنس','خانه':'ہوم','تورهای خارجی':'بین الاقوامی ٹورز','همه تورها':'تمام ٹورز','ایروان':'یریوان','وان':'وان','استانبول':'استنبول','دبی':'دبئی','روسیه':'روس','ترابزون':'ترابزون','باتومی':'باتومی','تفلیس':'تبلیسی','باکو':'باکو','اربیل':'اربیل','عمان':'عمان','تورهای نوروز و مناسبتی':'نوروز اور خصوصی ٹورز','کریسمس و سال نو':'کرسمس اور نیا سال','هالووین':'ہالووین','ویزا و سلامت':'ویزا اور طبی سیاحت','راهنمای ویزا':'ویزا گائیڈ','ویزای درمانی ایران':'ایران کا میڈیکل ویزا','ویزای درمانی عراق':'عراقی شہریوں کا میڈیکل ویزا','ویزای درمانی افغانستان':'افغان شہریوں کا میڈیکل ویزا','ویزای درمانی پاکستان':'پاکستانی شہریوں کا میڈیکل ویزا','ویزای درمانی آذربایجان':'آذربائیجانی شہریوں کا میڈیکل ویزا','ویزای درمانی ترکیه':'ترک شہریوں کا میڈیکل ویزا','ویزای درمانی ارمنستان':'آرمینیائی شہریوں کا میڈیکل ویزا','ویزای درمانی گرجستان':'جارجیائی شہریوں کا میڈیکل ویزا','مدارک لازم':'ضروری دستاویزات','هزینه ویزا':'ویزا فیس','ویزای همراه بیمار':'مریض کے ساتھی کا ویزا','گردشگری سلامت':'طبی سیاحت','عراق':'عراق','افغانستان':'افغانستان','پاکستان':'پاکستان','آذربایجان':'آذربائیجان','ترکیه':'ترکی','ارمنستان':'آرمینیا','گرجستان':'جارجیا','خدمات سفر':'سفری خدمات','رزرو هتل':'ہوٹل بکنگ','هتل وان':'وان کے ہوٹل','هتل ارومیه':'ارومیہ کے ہوٹل','هتل استانبول':'استنبول کے ہوٹل','هتل اربیل':'اربیل کے ہوٹل','هتل باکو':'باکو کے ہوٹل','رزرو گروهی هتل':'گروپ ہوٹل بکنگ','بلیط هواپیما':'ہوائی ٹکٹ','وان به استانبول':'وان سے استنبول','استانبول به مقاصد جهان':'استنبول سے عالمی مقامات','تاکسی ارومیه به فرودگاه وان':'ارومیہ سے وان ایئرپورٹ ٹیکسی','مقالات':'مضامین','درباره و پشتیبانی':'ہمارے بارے میں اور معاونت','درباره آکای تراول':'آکای ٹریول کے بارے میں','مجوز فعالیت':'کاروباری لائسنس','سوالات متداول':'اکثر پوچھے گئے سوالات','تماس با ما':'رابطہ کریں','واتساپ':'واٹس ایپ','منو':'مینو','تورهای محبوب':'مقبول ٹورز','هتل‌ها':'ہوٹلز','شرکت':'کمپنی','همکاران ما':'ہمارے شراکت دار','تماس':'کال کریں','تمامی حقوق محفوظ است.':'جملہ حقوق محفوظ ہیں۔','درباره ما':'ہمارے بارے میں','مقالات گردشگری':'سیاحتی مضامین','نوروز':'نوروز','خدمات آکای تراول':'آکای ٹریول کی خدمات'
  },
  tr: {
    'مجوز رسمی گردشگری':'Resmî turizm lisansı','خانه':'Ana Sayfa','تورهای خارجی':'Yurt Dışı Turlar','همه تورها':'Tüm Turlar','ایروان':'Erivan','وان':'Van','استانبول':'İstanbul','دبی':'Dubai','روسیه':'Rusya','ترابزون':'Trabzon','باتومی':'Batum','تفلیس':'Tiflis','باکو':'Bakü','اربیل':'Erbil','عمان':'Umman','تورهای نوروز و مناسبتی':'Nevruz ve Özel Turlar','کریسمس و سال نو':'Noel ve Yeni Yıl','هالووین':'Cadılar Bayramı','ویزا و سلامت':'Vize ve Sağlık Turizmi','راهنمای ویزا':'Vize Rehberi','ویزای درمانی ایران':'İran Sağlık Vizesi','ویزای درمانی عراق':'Irak vatandaşları için sağlık vizesi','ویزای درمانی افغانستان':'Afganistan vatandaşları için sağlık vizesi','ویزای درمانی پاکستان':'Pakistan vatandaşları için sağlık vizesi','ویزای درمانی آذربایجان':'Azerbaycan vatandaşları için sağlık vizesi','ویزای درمانی ترکیه':'Türkiye vatandaşları için sağlık vizesi','ویزای درمانی ارمنستان':'Ermenistan vatandaşları için sağlık vizesi','ویزای درمانی گرجستان':'Gürcistan vatandaşları için sağlık vizesi','مدارک لازم':'Gerekli Belgeler','هزینه ویزا':'Vize Ücreti','ویزای همراه بیمار':'Hasta Refakatçi Vizesi','گردشگری سلامت':'Sağlık Turizmi','عراق':'Irak','افغانستان':'Afganistan','پاکستان':'Pakistan','آذربایجان':'Azerbaycan','ترکیه':'Türkiye','ارمنستان':'Ermenistan','گرجستان':'Gürcistan','خدمات سفر':'Seyahat Hizmetleri','رزرو هتل':'Otel Rezervasyonu','هتل وان':'Van Otelleri','هتل ارومیه':'Urumiye Otelleri','هتل استانبول':'İstanbul Otelleri','هتل اربیل':'Erbil Otelleri','هتل باکو':'Bakü Otelleri','رزرو گروهی هتل':'Grup Otel Rezervasyonu','بلیط هواپیما':'Uçak Bileti','وان به استانبول':'Van–İstanbul','استانبول به مقاصد جهان':'İstanbul’dan Dünya Destinasyonlarına','تاکسی ارومیه به فرودگاه وان':'Urumiye–Van Havalimanı Transferi','مقالات':'Makaleler','درباره و پشتیبانی':'Hakkımızda ve Destek','درباره آکای تراول':'Akay Travel Hakkında','مجوز فعالیت':'Faaliyet Lisansı','سوالات متداول':'Sıkça Sorulan Sorular','تماس با ما':'İletişim','واتساپ':'WhatsApp','منو':'Menü','تورهای محبوب':'Popüler Turlar','هتل‌ها':'Oteller','شرکت':'Şirket','همکاران ما':'İş Ortaklarımız','تماس':'Ara','تمامی حقوق محفوظ است.':'Tüm hakları saklıdır.','درباره ما':'Hakkımızda','مقالات گردشگری':'Seyahat Yazıları','نوروز':'Nevruz','خدمات آکای تراول':'Akay Travel hizmetleri'
  },
  az: {
    'مجوز رسمی گردشگری':'Rəsmi turizm lisenziyası','خانه':'Ana səhifə','تورهای خارجی':'Xarici turlar','همه تورها':'Bütün turlar','ایروان':'İrəvan','وان':'Van','استانبول':'İstanbul','دبی':'Dubay','روسیه':'Rusiya','ترابزون':'Trabzon','باتومی':'Batumi','تفلیس':'Tbilisi','باکو':'Bakı','اربیل':'Ərbil','عمان':'Oman','تورهای نوروز و مناسبتی':'Novruz və xüsusi turlar','کریسمس و سال نو':'Milad və Yeni il','هالووین':'Hellouin','ویزا و سلامت':'Viza və sağlamlıq turizmi','راهنمای ویزا':'Viza bələdçisi','ویزای درمانی ایران':'İran tibbi vizası','ویزای درمانی عراق':'İraq vətəndaşları üçün tibbi viza','ویزای درمانی افغانستان':'Əfqanıstan vətəndaşları üçün tibbi viza','ویزای درمانی پاکستان':'Pakistan vətəndaşları üçün tibbi viza','ویزای درمانی آذربایجان':'Azərbaycan vətəndaşları üçün tibbi viza','ویزای درمانی ترکیه':'Türkiyə vətəndaşları üçün tibbi viza','ویزای درمانی ارمنستان':'Ermənistan vətəndaşları üçün tibbi viza','ویزای درمانی گرجستان':'Gürcüstan vətəndaşları üçün tibbi viza','مدارک لازم':'Tələb olunan sənədlər','هزینه ویزا':'Viza xərci','ویزای همراه بیمار':'Xəstə müşayiətçisi vizası','گردشگری سلامت':'Sağlamlıq turizmi','عراق':'İraq','افغانستان':'Əfqanıstan','پاکستان':'Pakistan','آذربایجان':'Azərbaycan','ترکیه':'Türkiyə','ارمنستان':'Ermənistan','گرجستان':'Gürcüstan','خدمات سفر':'Səyahət xidmətləri','رزرو هتل':'Otel rezervasiyası','هتل وان':'Van otelləri','هتل ارومیه':'Urmiya otelləri','هتل استانبول':'İstanbul otelləri','هتل اربیل':'Ərbil otelləri','هتل باکو':'Bakı otelləri','رزرو گروهی هتل':'Qrup otel rezervasiyası','بلیط هواپیما':'Təyyarə bileti','وان به استانبول':'Van–İstanbul','استانبول به مقاصد جهان':'İstanbuldan dünya istiqamətlərinə','تاکسی ارومیه به فرودگاه وان':'Urmiya–Van hava limanı taksisi','مقالات':'Məqalələr','درباره و پشتیبانی':'Haqqımızda və dəstək','درباره آکای تراول':'Akay Travel haqqında','مجوز فعالیت':'Fəaliyyət lisenziyası','سوالات متداول':'Tez-tez verilən suallar','تماس با ما':'Əlaqə','واتساپ':'WhatsApp','منو':'Menyu','تورهای محبوب':'Populyar turlar','هتل‌ها':'Otellər','شرکت':'Şirkət','همکاران ما':'Tərəfdaşlarımız','تماس':'Zəng et','تمامی حقوق محفوظ است.':'Bütün hüquqlar qorunur.','درباره ما':'Haqqımızda','مقالات گردشگری':'Səyahət məqalələri','نوروز':'Novruz','خدمات آکای تراول':'Akay Travel xidmətləri'
  },
  hy: {
    'مجوز رسمی گردشگری':'Պաշտոնական զբոսաշրջային լիցենզիա','خانه':'Գլխավոր','تورهای خارجی':'Արտասահմանյան տուրեր','همه تورها':'Բոլոր տուրերը','ایروان':'Երևան','وان':'Վան','استانبول':'Ստամբուլ','دبی':'Դուբայ','روسیه':'Ռուսաստան','ترابزون':'Տրապիզոն','باتومی':'Բաթումի','تفلیس':'Թբիլիսի','باکو':'Բաքու','اربیل':'Էրբիլ','عمان':'Օման','تورهای نوروز و مناسبتی':'Նովրուզի և հատուկ տուրեր','کریسمس و سال نو':'Սուրբ Ծնունդ և Նոր տարի','هالووین':'Հելոուին','ویزا و سلامت':'Վիզա և առողջապահական տուրիզմ','راهنمای ویزا':'Վիզայի ուղեցույց','ویزای درمانی ایران':'Իրանի բժշկական վիզա','ویزای درمانی عراق':'Բժշկական վիզա Իրաքի քաղաքացիների համար','ویزای درمانی افغانستان':'Բժշկական վիզա Աֆղանստանի քաղաքացիների համար','ویزای درمانی پاکستان':'Բժշկական վիզա Պակիստանի քաղաքացիների համար','ویزای درمانی آذربایجان':'Բժշկական վիզա Ադրբեջանի քաղաքացիների համար','ویزای درمانی ترکیه':'Բժշկական վիզա Թուրքիայի քաղաքացիների համար','ویزای درمانی ارمنستان':'Բժշկական վիզա Հայաստանի քաղաքացիների համար','ویزای درمانی گرجستان':'Բժշկական վիզա Վրաստանի քաղաքացիների համար','مدارک لازم':'Պահանջվող փաստաթղթեր','هزینه ویزا':'Վիզայի արժեքը','ویزای همراه بیمار':'Հիվանդի ուղեկցողի վիզա','گردشگری سلامت':'Առողջապահական տուրիզմ','عراق':'Իրաք','افغانستان':'Աֆղանստան','پاکستان':'Պակիստան','آذربایجان':'Ադրբեջան','ترکیه':'Թուրքիա','ارمنستان':'Հայաստան','گرجستان':'Վրաստան','خدمات سفر':'Ճանապարհորդական ծառայություններ','رزرو هتل':'Հյուրանոցի ամրագրում','هتل وان':'Վանի հյուրանոցներ','هتل ارومیه':'Ուրմիայի հյուրանոցներ','هتل استانبول':'Ստամբուլի հյուրանոցներ','هتل اربیل':'Էրբիլի հյուրանոցներ','هتل باکو':'Բաքվի հյուրանոցներ','رزرو گروهی هتل':'Խմբային ամրագրում','بلیط هواپیما':'Ավիատոմս','وان به استانبول':'Վան–Ստամբուլ','استانبول به مقاصد جهان':'Ստամբուլից դեպի աշխարհի ուղղություններ','تاکسی ارومیه به فرودگاه وان':'Ուրմիա–Վանի օդանավակայան տաքսի','مقالات':'Հոդվածներ','درباره و پشتیبانی':'Մեր մասին և աջակցություն','درباره آکای تراول':'Akay Travel-ի մասին','مجوز فعالیت':'Գործունեության լիցենզիա','سوالات متداول':'Հաճախ տրվող հարցեր','تماس با ما':'Կապ մեզ հետ','واتساپ':'WhatsApp','منو':'Մենյու','تورهای محبوب':'Հանրաճանաչ տուրեր','هتل‌ها':'Հյուրանոցներ','شرکت':'Ընկերություն','همکاران ما':'Մեր գործընկերները','تماس':'Զանգահարել','تمامی حقوق محفوظ است.':'Բոլոր իրավունքները պաշտպանված են։','درباره ما':'Մեր մասին','مقالات گردشگری':'Ճամփորդական հոդվածներ','نوروز':'Նովրուզ','خدمات آکای تراول':'Akay Travel-ի ծառայություններ'
  },
  ka: {
    'مجوز رسمی گردشگری':'ოფიციალური ტურიზმის ლიცენზია','خانه':'მთავარი','تورهای خارجی':'უცხოური ტურები','همه تورها':'ყველა ტური','ایروان':'ერევანი','وان':'ვანი','استانبول':'სტამბოლი','دبی':'დუბაი','روسیه':'რუსეთი','ترابزون':'ტრაპიზონი','باتومی':'ბათუმი','تفلیس':'თბილისი','باکو':'ბაქო','اربیل':'ერბილი','عمان':'ომანი','تورهای نوروز و مناسبتی':'ნოვრუზისა და სპეციალური ტურები','کریسمس و سال نو':'შობა და ახალი წელი','هالووین':'ჰელოუინი','ویزا و سلامت':'ვიზა და სამედიცინო ტურიზმი','راهنمای ویزا':'ვიზის გზამკვლევი','ویزای درمانی ایران':'ირანის სამედიცინო ვიზა','ویزای درمانی عراق':'სამედიცინო ვიზა ერაყის მოქალაქეებისთვის','ویزای درمانی افغانستان':'სამედიცინო ვიზა ავღანეთის მოქალაქეებისთვის','ویزای درمانی پاکستان':'სამედიცინო ვიზა პაკისტანის მოქალაქეებისთვის','ویزای درمانی آذربایجان':'სამედიცინო ვიზა აზერბაიჯანის მოქალაქეებისთვის','ویزای درمانی ترکیه':'სამედიცინო ვიზა თურქეთის მოქალაქეებისთვის','ویزای درمانی ارمنستان':'სამედიცინო ვიზა სომხეთის მოქალაქეებისთვის','ویزای درمانی گرجستان':'სამედიცინო ვიზა საქართველოს მოქალაქეებისთვის','مدارک لازم':'საჭირო დოკუმენტები','هزینه ویزا':'ვიზის ღირებულება','ویزای همراه بیمار':'პაციენტის თანმხლები პირის ვიზა','گردشگری سلامت':'სამედიცინო ტურიზმი','عراق':'ერაყი','افغانستان':'ავღანეთი','پاکستان':'პაკისტანი','آذربایجان':'აზერბაიჯანი','ترکیه':'თურქეთი','ارمنستان':'სომხეთი','گرجستان':'საქართველო','خدمات سفر':'სამოგზაურო მომსახურება','رزرو هتل':'სასტუმროს დაჯავშნა','هتل وان':'ვანის სასტუმროები','هتل ارومیه':'ურმიის სასტუმროები','هتل استانبول':'სტამბოლის სასტუმროები','هتل اربیل':'ერბილის სასტუმროები','هتل باکو':'ბაქოს სასტუმროები','رزرو گروهی هتل':'ჯგუფური დაჯავშნა','بلیط هواپیما':'ავიაბილეთი','وان به استانبول':'ვანი–სტამბოლი','استانبول به مقاصد جهان':'სტამბოლიდან მსოფლიოს მიმართულებით','تاکسی ارومیه به فرودگاه وان':'ურმია–ვანის აეროპორტის ტაქსი','مقالات':'სტატიები','درباره و پشتیبانی':'ჩვენ შესახებ და მხარდაჭერა','درباره آکای تراول':'Akay Travel-ის შესახებ','مجوز فعالیت':'საქმიანობის ლიცენზია','سوالات متداول':'ხშირად დასმული კითხვები','تماس با ما':'კონტაქტი','واتساپ':'WhatsApp','منو':'მენიუ','تورهای محبوب':'პოპულარული ტურები','هتل‌ها':'სასტუმროები','شرکت':'კომპანია','همکاران ما':'ჩვენი პარტნიორები','تماس':'დარეკვა','تمامی حقوق محفوظ است.':'ყველა უფლება დაცულია.','درباره ما':'ჩვენ შესახებ','مقالات گردشگری':'სამოგზაურო სტატიები','نوروز':'ნოვრუზი','خدمات آکای تراول':'Akay Travel-ის მომსახურება'
  }
};
function translateLayout(value: string, locale: LayoutLocale): string {
  if (locale === 'fa') return value;
  return translations[locale][value] || value;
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
                aria-label={t('منو')}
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
                  { title: t('ویزا و سلامت'), items: [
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
      <footer className="relative overflow-hidden bg-slate-950 text-slate-300">
        <div className="pointer-events-none absolute -top-24 end-[-5rem] h-64 w-64 rounded-full bg-primary-700/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 py-5 md:py-6">
          <div className="flex flex-col gap-4 border-b border-white/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <Link to="/" className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white/10 ring-1 ring-white/15">
                <img src="/favicon.svg?v=20261231" alt="Akay Travel" className="h-full w-full object-cover" />
              </Link>
              <div className="min-w-0">
                <Link to="/" className="block text-base font-bold tracking-tight text-white">{site.name}</Link>
                <p className="mt-0.5 text-[11px] text-slate-400">{t(site.slogan)} <span className="mx-1 text-slate-600">·</span>{t(site.license)}</p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <a href={`tel:${site.phone}`} className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-3 py-2 text-xs font-semibold text-white transition hover:border-white/30 hover:bg-white/5">
                <Phone size={14} className="text-primary-300" />{site.phone}
              </a>
              <a href={waLink(t('خدمات آکای تراول'))} target="_blank" rel="nofollow noopener" className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-3 py-2 text-xs font-semibold text-white shadow-lg shadow-green-950/20 transition hover:bg-green-500">
                <MessageCircle size={14} />{t('واتساپ')}
              </a>
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-1 gap-2 py-3 sm:grid-cols-3 sm:gap-3">
            <details className="group rounded-xl border border-white/10 bg-white/[0.035] px-3 py-2">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-xs font-semibold text-white [&::-webkit-details-marker]:hidden">
                <span>{t('تورهای محبوب')}</span><span className="text-slate-500 transition group-open:rotate-180">⌄</span>
              </summary>
              <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1.5 border-t border-white/10 pt-2">
                {site.footerLinks.tours.map((link) => <Link key={link.to} to={link.to} className="text-[11px] text-slate-400 transition hover:text-white">{t(link.label)}</Link>)}
              </div>
            </details>
            <details className="group rounded-xl border border-white/10 bg-white/[0.035] px-3 py-2">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-xs font-semibold text-white [&::-webkit-details-marker]:hidden">
                <span>{t('هتل‌ها')}</span><span className="text-slate-500 transition group-open:rotate-180">⌄</span>
              </summary>
              <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1.5 border-t border-white/10 pt-2">
                {site.footerLinks.hotels.map((link) => <Link key={link.to} to={link.to} className="text-[11px] text-slate-400 transition hover:text-white">{t(link.label)}</Link>)}
              </div>
            </details>
            <details className="group rounded-xl border border-white/10 bg-white/[0.035] px-3 py-2">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-xs font-semibold text-white [&::-webkit-details-marker]:hidden">
                <span>{t('شرکت')} و خدمات</span><span className="text-slate-500 transition group-open:rotate-180">⌄</span>
              </summary>
              <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1.5 border-t border-white/10 pt-2">
                {[...site.footerLinks.company, ...site.footerLinks.services].map((link) => <Link key={link.to} to={link.to} className="text-[11px] text-slate-400 transition hover:text-white">{t(link.label)}</Link>)}
              </div>
            </details>
          </nav>

          {site.sisterSites.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
              <span className="text-[10px] font-semibold text-slate-500">{t('همکاران ما')}</span>
              {site.sisterSites.map((s) => <a key={s.url} href={s.url} target="_blank" rel="noopener" className="text-[10px] text-slate-400 transition hover:text-white">{t(s.name)}</a>)}
            </div>
          )}

          <div className="flex flex-col gap-1 border-t border-white/10 pt-3 text-[10px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} {t(site.fullName)} — {t('تمامی حقوق محفوظ است.')}</span>
            <Link to="/contact" className="font-medium text-slate-400 transition hover:text-white">{t('تماس با ما')} ←</Link>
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
          {t('تماس')}
        </a>
        <a
          href={waLink(t('خدمات آکای تراول'))}
          target="_blank"
          rel="nofollow noopener"
          className="flex-1 flex items-center justify-center gap-2 bg-green-500 text-white font-semibold py-3 rounded-xl shadow-lg"
        >
          <MessageCircle size={18} />
          {t('واتساپ')}
        </a>
      </div>
    </div>
  );
}
