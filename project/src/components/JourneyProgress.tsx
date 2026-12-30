import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowLeft, Car, Compass, Hotel, Plane, Stethoscope, Ticket, ArrowRight } from 'lucide-react';

type Locale = 'fa' | 'ar' | 'ur' | 'tr' | 'az' | 'hy' | 'ka';
type Journey = { title: string; caption: string; stages: string[]; progressLabel: string; currentLabel: string; updateHint: string; icon: typeof Compass };

const copy: Record<Locale, Record<string, string[]>> = {
  fa: {
    medical: ['مسیر گردشگری سلامت و ویزای درمانی', 'از آشنایی با شرایط تا هماهنگی سفر درمانی', 'آشنایی|بررسی شرایط|مدارک|پیگیری ویزا|هماهنگی سفر', 'پیشرفت مطالعه|مرحله فعلی|با حرکت در صفحه به‌روزرسانی می‌شود'],
    tours: ['مسیر برنامه‌ریزی تور', 'از انتخاب مقصد تا شروع تجربه سفر', 'انتخاب مقصد|برنامه سفر|بررسی ظرفیت|رزرو تور|آماده حرکت', 'پیشرفت مطالعه|مرحله فعلی|با حرکت در صفحه به‌روزرسانی می‌شود'],
    hotels: ['مسیر انتخاب و رزرو هتل', 'قدم‌به‌قدم تا انتخاب اقامتگاه', 'انتخاب شهر|تاریخ اقامت|مقایسه هتل‌ها|رزرو|آماده اقامت', 'پیشرفت مطالعه|مرحله فعلی|با حرکت در صفحه به‌روزرسانی می‌شود'],
    flights: ['مسیر سفر هوایی', 'از جست‌وجوی پرواز تا آماده‌شدن برای پرواز', 'مبدأ و مقصد|تاریخ سفر|انتخاب پرواز|تهیه بلیت|آماده پرواز', 'پیشرفت مطالعه|مرحله فعلی|با حرکت در صفحه به‌روزرسانی می‌شود'],
    taxi: ['مسیر هماهنگی ترانسفر', 'از تعیین مسیر تا استقبال و جابه‌جایی', 'تعیین مسیر|زمان حرکت|جزئیات مسافر|هماهنگی خودرو|حرکت', 'پیشرفت مطالعه|مرحله فعلی|با حرکت در صفحه به‌روزرسانی می‌شود'],
    general: ['مسیر سفر با آکای تراول', 'هر قدم، یک قدم نزدیک‌تر به سفر', 'شناخت نیاز|انتخاب خدمات|بررسی جزئیات|هماهنگی|شروع سفر', 'پیشرفت مطالعه|مرحله فعلی|با حرکت در صفحه به‌روزرسانی می‌شود'],
  },
  ar: {
    medical: ['رحلة السياحة العلاجية والتأشيرة الطبية', 'من معرفة المتطلبات إلى تنسيق رحلة العلاج', 'التعرّف|مراجعة الشروط|الوثائق|متابعة التأشيرة|تنسيق السفر', 'تقدّم القراءة|المرحلة الحالية|يتحدّث التقدّم أثناء التمرير'],
    tours: ['خطوات التخطيط للجولة', 'من اختيار الوجهة إلى بدء الرحلة', 'اختيار الوجهة|خطة الرحلة|التحقق من التوفر|حجز الجولة|الاستعداد للانطلاق', 'تقدّم القراءة|المرحلة الحالية|يتحدّث التقدّم أثناء التمرير'],
    hotels: ['خطوات اختيار الفندق وحجزه', 'خطوة بخطوة لاختيار مكان الإقامة', 'اختيار المدينة|تواريخ الإقامة|مقارنة الفنادق|الحجز|الاستعداد للإقامة', 'تقدّم القراءة|المرحلة الحالية|يتحدّث التقدّم أثناء التمرير'],
    flights: ['خطوات السفر الجوي', 'من البحث عن الرحلة إلى الاستعداد للطيران', 'المغادرة والوصول|تاريخ السفر|اختيار الرحلة|إصدار التذكرة|الاستعداد للطيران', 'تقدّم القراءة|المرحلة الحالية|يتحدّث التقدّم أثناء التمرير'],
    taxi: ['خطوات تنسيق النقل', 'من تحديد المسار إلى الاستقبال والتنقّل', 'تحديد المسار|موعد الانطلاق|بيانات المسافر|تنسيق السيارة|الانطلاق', 'تقدّم القراءة|المرحلة الحالية|يتحدّث التقدّم أثناء التمرير'],
    general: ['رحلتك مع آكاي ترافل', 'كل خطوة تقرّبك من رحلتك', 'تحديد الاحتياج|اختيار الخدمات|مراجعة التفاصيل|التنسيق|بدء الرحلة', 'تقدّم القراءة|المرحلة الحالية|يتحدّث التقدّم أثناء التمرير'],
  },
  ur: {
    medical: ['طبی سیاحت اور میڈیکل ویزا کا سفر', 'شرائط جاننے سے علاج کے سفر کی منصوبہ بندی تک', 'ابتدائی معلومات|شرائط کا جائزہ|دستاویزات|ویزا کی پیروی|سفر کی ترتیب', 'مطالعے کی پیش رفت|موجودہ مرحلہ|صفحہ اسکرول کرنے سے پیش رفت بدلتی ہے'],
    tours: ['ٹور کی منصوبہ بندی کے مراحل', 'منزل کے انتخاب سے سفر کے آغاز تک', 'منزل کا انتخاب|سفر کا منصوبہ|دستیابی کی جانچ|ٹور بکنگ|روانگی کی تیاری', 'مطالعے کی پیش رفت|موجودہ مرحلہ|صفحہ اسکرول کرنے سے پیش رفت بدلتی ہے'],
    hotels: ['ہوٹل کے انتخاب اور بکنگ کے مراحل', 'رہائش کے انتخاب تک قدم بہ قدم', 'شہر کا انتخاب|قیام کی تاریخیں|ہوٹلوں کا موازنہ|بکنگ|قیام کی تیاری', 'مطالعے کی پیش رفت|موجودہ مرحلہ|صفحہ اسکرول کرنے سے پیش رفت بدلتی ہے'],
    flights: ['فضائی سفر کے مراحل', 'پرواز کی تلاش سے روانگی کی تیاری تک', 'روانگی اور منزل|سفر کی تاریخ|پرواز کا انتخاب|ٹکٹ|پرواز کی تیاری', 'مطالعے کی پیش رفت|موجودہ مرحلہ|صفحہ اسکرول کرنے سے پیش رفت بدلتی ہے'],
    taxi: ['ٹرانسفر کے انتظام کے مراحل', 'راستہ طے کرنے سے استقبال اور منتقلی تک', 'راستے کا تعین|روانگی کا وقت|مسافر کی تفصیل|گاڑی کا انتظام|روانگی', 'مطالعے کی پیش رفت|موجودہ مرحلہ|صفحہ اسکرول کرنے سے پیش رفت بدلتی ہے'],
    general: ['آکای ٹریول کے ساتھ سفر', 'ہر قدم آپ کو سفر کے قریب لاتا ہے', 'ضرورت کی شناخت|خدمات کا انتخاب|تفصیلات کا جائزہ|انتظام|سفر کا آغاز', 'مطالعے کی پیش رفت|موجودہ مرحلہ|صفحہ اسکرول کرنے سے پیش رفت بدلتی ہے'],
  },
  tr: {
    medical: ['Sağlık turizmi ve sağlık vizesi yolculuğu', 'Koşulları öğrenmekten tedavi seyahatini planlamaya', 'Bilgi edinme|Koşulları inceleme|Belgeler|Vize takibi|Seyahat koordinasyonu', 'Okuma ilerlemesi|Mevcut aşama|Sayfayı kaydırdıkça güncellenir'],
    tours: ['Tur planlama adımları', 'Destinasyon seçiminden yolculuğa', 'Destinasyon seçimi|Seyahat planı|Uygunluk kontrolü|Tur rezervasyonu|Yola hazır', 'Okuma ilerlemesi|Mevcut aşama|Sayfayı kaydırdıkça güncellenir'],
    hotels: ['Otel seçimi ve rezervasyon adımları', 'Konaklama seçimine adım adım', 'Şehir seçimi|Konaklama tarihleri|Otelleri karşılaştırma|Rezervasyon|Konaklamaya hazır', 'Okuma ilerlemesi|Mevcut aşama|Sayfayı kaydırdıkça güncellenir'],
    flights: ['Uçak yolculuğu adımları', 'Uçuş aramadan uçuşa hazırlanmaya', 'Kalkış ve varış|Seyahat tarihi|Uçuş seçimi|Bilet alma|Uçuşa hazır', 'Okuma ilerlemesi|Mevcut aşama|Sayfayı kaydırdıkça güncellenir'],
    taxi: ['Transfer koordinasyon adımları', 'Güzergâh belirlemeden karşılamaya', 'Güzergâh|Hareket saati|Yolcu bilgileri|Araç ayarlama|Hareket', 'Okuma ilerlemesi|Mevcut aşama|Sayfayı kaydırdıkça güncellenir'],
    general: ['Akay Travel ile seyahat', 'Her adım sizi yolculuğunuza yaklaştırır', 'İhtiyacı belirleme|Hizmet seçimi|Ayrıntıları inceleme|Koordinasyon|Yolculuğa başlama', 'Okuma ilerlemesi|Mevcut aşama|Sayfayı kaydırdıkça güncellenir'],
  },
  az: {
    medical: ['Sağlamlıq turizmi və tibbi viza yolu', 'Şərtləri öyrənməkdən müalicə səfərinin təşkilinə', 'Məlumat|Şərtlərin yoxlanması|Sənədlər|Viza müraciətinin izlənməsi|Səfərin təşkili', 'Oxu irəliləyişi|Cari mərhələ|Səhifəni sürüşdürdükcə yenilənir'],
    tours: ['Tur planlaşdırma mərhələləri', 'İstiqamət seçimindən səfərin başlanmasına', 'İstiqamət seçimi|Səfər planı|Mövcudluğun yoxlanması|Tur rezervasiyası|Yola hazır', 'Oxu irəliləyişi|Cari mərhələ|Səhifəni sürüşdürdükcə yenilənir'],
    hotels: ['Otel seçimi və rezervasiya mərhələləri', 'Yerləşmə seçiminə addım-addım', 'Şəhər seçimi|Qalma tarixləri|Otellərin müqayisəsi|Rezervasiya|Qalmağa hazır', 'Oxu irəliləyişi|Cari mərhələ|Səhifəni sürüşdürdükcə yenilənir'],
    flights: ['Hava səyahəti mərhələləri', 'Uçuş axtarışından uçuşa hazırlığa', 'Gediş və təyinat|Səfər tarixi|Uçuş seçimi|Biletin alınması|Uçuşa hazır', 'Oxu irəliləyişi|Cari mərhələ|Səhifəni sürüşdürdükcə yenilənir'],
    taxi: ['Transferin təşkili mərhələləri', 'Marşrutun müəyyən edilməsindən qarşılanmaya', 'Marşrut|Yola düşmə vaxtı|Sərnişin məlumatları|Avtomobilin təşkili|Yola düşmə', 'Oxu irəliləyişi|Cari mərhələ|Səhifəni sürüşdürdükcə yenilənir'],
    general: ['Akay Travel ilə səyahət', 'Hər addım sizi səfərə yaxınlaşdırır', 'Ehtiyacın müəyyən edilməsi|Xidmət seçimi|Detalların yoxlanması|Təşkilat|Səfərin başlanması', 'Oxu irəliləyişi|Cari mərhələ|Səhifəni sürüşdürdükcə yenilənir'],
  },
  hy: {
    medical: ['Բժշկական տուրիզմի և բուժման վիզայի ուղին', 'Պայմանների ծանոթացումից մինչև բուժական ուղևորության կազմակերպում', 'Ծանոթացում|Պայմանների ստուգում|Փաստաթղթեր|Վիզայի ընթացքի հետևում|Ուղևորության կազմակերպում', 'Ընթերցման առաջընթաց|Ընթացիկ փուլ|Թարմացվում է էջը ոլորելիս'],
    tours: ['Շրջագայության պլանավորման փուլերը', 'Ուղղության ընտրությունից մինչև ուղևորության սկիզբ', 'Ուղղության ընտրություն|Ուղևորության պլան|Հասանելիության ստուգում|Ամրագրում|Մեկնման պատրաստ', 'Ընթերցման առաջընթաց|Ընթացիկ փուլ|Թարմացվում է էջը ոլորելիս'],
    hotels: ['Հյուրանոցի ընտրության և ամրագրման փուլերը', 'Քայլ առ քայլ դեպի կացարանի ընտրություն', 'Քաղաքի ընտրություն|Կեցության ամսաթվեր|Հյուրանոցների համեմատում|Ամրագրում|Կեցության պատրաստ', 'Ընթերցման առաջընթաց|Ընթացիկ փուլ|Թարմացվում է էջը ոլորելիս'],
    flights: ['Օդային ճանապարհորդության փուլերը', 'Թռիչքի որոնումից մինչև մեկնում', 'Մեկնում և ժամանում|Ուղևորության ամսաթիվ|Թռիչքի ընտրություն|Տոմսի գնում|Թռիչքի պատրաստ', 'Ընթերցման առաջընթաց|Ընթացիկ փուլ|Թարմացվում է էջը ոլորելիս'],
    taxi: ['Տրանսֆերի կազմակերպման փուլերը', 'Երթուղու որոշումից մինչև դիմավորում', 'Երթուղի|Մեկնելու ժամ|Ուղևորի տվյալներ|Մեքենայի կազմակերպում|Մեկնում', 'Ընթերցման առաջընթաց|Ընթացիկ փուլ|Թարմացվում է էջը ոլորելիս'],
    general: ['Ճանապարհորդություն Akay Travel-ի հետ', 'Յուրաքանչյուր քայլ ձեզ մոտեցնում է ուղևորությանը', 'Կարիքի որոշում|Ծառայության ընտրություն|Մանրամասների ստուգում|Կազմակերպում|Ուղևորության սկիզբ', 'Ընթերցման առաջընթաց|Ընթացիկ փուլ|Թարմացվում է էջը ոլորելիս'],
  },
  ka: {
    medical: ['სამედიცინო ტურიზმისა და სამედიცინო ვიზის გზა', 'პირობების გაცნობიდან სამკურნალო მოგზაურობის ორგანიზებამდე', 'გაცნობა|პირობების შემოწმება|დოკუმენტები|ვიზის განხილვის თვალყურის დევნება|მოგზაურობის ორგანიზება', 'კითხვის პროგრესი|მიმდინარე ეტაპი|ახლდება გვერდის ჩამოსქროლვისას'],
    tours: ['ტურის დაგეგმვის ეტაპები', 'მიმართულების არჩევიდან მოგზაურობის დაწყებამდე', 'მიმართულების არჩევა|მოგზაურობის გეგმა|ხელმისაწვდომობის შემოწმება|ტურის დაჯავშნა|გამგზავრებისთვის მზად', 'კითხვის პროგრესი|მიმდინარე ეტაპი|ახლდება გვერდის ჩამოსქროლვისას'],
    hotels: ['სასტუმროს არჩევისა და დაჯავშნის ეტაპები', 'ნაბიჯ-ნაბიჯ საცხოვრებლის არჩევამდე', 'ქალაქის არჩევა|თარიღები|სასტუმროების შედარება|დაჯავშნა|დაბინავებისთვის მზად', 'კითხვის პროგრესი|მიმდინარე ეტაპი|ახლდება გვერდის ჩამოსქროლვისას'],
    flights: ['საჰაერო მოგზაურობის ეტაპები', 'ფრენის ძიებიდან გამგზავრებისთვის მზადებამდე', 'გამგზავრება და დანიშნულება|მოგზაურობის თარიღი|ფრენის არჩევა|ბილეთის შეძენა|ფრენისთვის მზად', 'კითხვის პროგრესი|მიმდინარე ეტაპი|ახლდება გვერდის ჩამოსქროლვისას'],
    taxi: ['ტრანსფერის ორგანიზების ეტაპები', 'მარშრუტის განსაზღვრიდან დახვედრამდე', 'მარშრუტი|გამგზავრების დრო|მგზავრის მონაცემები|მანქანის ორგანიზება|გამგზავრება', 'კითხვის პროგრესი|მიმდინარე ეტაპი|ახლდება გვერდის ჩამოსქროლვისას'],
    general: ['მოგზაურობა Akay Travel-თან ერთად', 'ყოველი ნაბიჯი მოგზაურობასთან გაახლოებთ', 'საჭიროების განსაზღვრა|სერვისის არჩევა|დეტალების შემოწმება|ორგანიზება|მოგზაურობის დაწყება', 'კითხვის პროგრესი|მიმდინარე ეტაპი|ახლდება გვერდის ჩამოსქროლვისას'],
  },
};

function getLocale(path: string): Locale {
  const normalized = path.toLowerCase();
  // Localized article routes
  if (normalized.includes('iraq-medical-visa-iran-arabic')) return 'ar';
  if (normalized.includes('pakistan-medical-visa-iran-urdu')) return 'ur';
  if (normalized.includes('turkiye-medical-visa-iran-turkish')) return 'tr';
  if (normalized.includes('afghanistan-medical-visa-iran-dari')) return 'fa';
  if (normalized.includes('azerbaijan-medical-visa-iran-azeri')) return 'az';
  if (normalized.includes('armenia-medical-visa-iran-armenian')) return 'hy';
  if (normalized.includes('georgia-medical-visa-iran-georgian')) return 'ka';

  // Country landing pages must use the same language as their localized market.
  if (normalized.startsWith('/medical-tourism/iraq')) return 'ar';
  if (normalized.startsWith('/medical-tourism/pakistan')) return 'ur';
  if (normalized.startsWith('/medical-tourism/turkey') || normalized.startsWith('/medical-tourism/turkiye')) return 'tr';
  if (normalized.startsWith('/medical-tourism/azerbaijan')) return 'az';
  if (normalized.startsWith('/medical-tourism/armenia')) return 'hy';
  if (normalized.startsWith('/medical-tourism/georgia')) return 'ka';
  if (normalized.startsWith('/medical-tourism/afghanistan')) return 'fa';

  // Other language-specific route families.
  if (normalized.startsWith('/ar/')) return 'ar';
  if (normalized.startsWith('/ur/')) return 'ur';
  if (normalized.startsWith('/tr/')) return 'tr';
  if (normalized.startsWith('/az/')) return 'az';
  if (normalized.startsWith('/hy/')) return 'hy';
  if (normalized.startsWith('/ka/')) return 'ka';
  return 'fa';
}

function getJourney(path: string, locale: Locale): Journey {
  const key = path.startsWith('/tours') ? 'tours' : path.startsWith('/hotels') ? 'hotels' : path.startsWith('/flights') ? 'flights' : path.startsWith('/taxi') ? 'taxi' : path.startsWith('/visa') || path.startsWith('/medical-tourism') || path.includes('medical-visa') ? 'medical' : 'general';
  const strings = copy[locale][key];
  const labels = strings[2].split('|');
  const meta = strings[3].split('|');
  const icon = key === 'medical' ? Stethoscope : key === 'tours' ? Plane : key === 'hotels' ? Hotel : key === 'flights' ? Ticket : key === 'taxi' ? Car : Compass;
  return { title: strings[0], caption: strings[1], stages: labels, progressLabel: meta[0], currentLabel: meta[1], updateHint: meta[2], icon };
}

export default function JourneyProgress() {
  const { pathname } = useLocation();
  const locale = getLocale(pathname);
  const journey = useMemo(() => getJourney(pathname, locale), [pathname, locale]);
  const [progress, setProgress] = useState(0);
  const Icon = journey.icon;
  const rtl = locale === 'fa' || locale === 'ar' || locale === 'ur';

  useEffect(() => {
    const update = () => {
      const root = document.documentElement;
      const available = root.scrollHeight - window.innerHeight;
      const next = available <= 0 ? 0 : Math.min(100, Math.max(0, (window.scrollY / available) * 100));
      setProgress(Math.round(next));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [pathname]);

  const activeStage = Math.min(journey.stages.length - 1, Math.floor(progress / 100 * journey.stages.length));
  const markerPosition = (index: number) => (index / (journey.stages.length - 1)) * 100;
  const DirectionArrow = rtl ? ArrowLeft : ArrowRight;

  return (
    <section dir={rtl ? 'rtl' : 'ltr'} aria-label={journey.title} className="sticky top-16 md:top-20 z-40 isolate mx-2 my-3 overflow-hidden rounded-2xl border border-teal-200/20 bg-gradient-to-l from-slate-950 via-slate-900 to-slate-800 text-white shadow-[0_14px_40px_rgba(2,6,23,0.28)] md:mx-auto md:max-w-7xl">
      <div className="pointer-events-none absolute -left-16 -top-24 h-48 w-48 rounded-full bg-teal-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-12 -bottom-28 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 py-3 sm:py-4">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-teal-300/25 bg-teal-300/10 text-teal-200 shadow-[0_0_24px_rgba(45,212,191,0.12)]">
              <Icon size={23} strokeWidth={1.8} />
            </div>
            <div className="min-w-0">
              <h2 className="truncate text-base font-bold tracking-tight text-white sm:text-lg">{journey.title}</h2>
              <p className="mt-0.5 text-xs text-slate-300 sm:text-sm">{journey.caption}</p>
            </div>
          </div>
          <div className="shrink-0 text-start">
            <span className="block text-xl font-extrabold tabular-nums text-teal-200">{progress}%</span>
            <span className="text-[9px] text-slate-400">{journey.progressLabel}</span>
          </div>
        </div>

        <div className="relative px-1 pb-1">
          <div className="absolute left-[5%] right-[5%] top-[17px] h-[4px] overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-gradient-to-r from-teal-300 via-cyan-300 to-sky-400 transition-[width] duration-300 ease-out" style={{ width: progress + '%' }} />
            <div className="absolute inset-y-0 left-0 w-1/3 animate-[journey-shimmer_2.4s_linear_infinite] bg-gradient-to-r from-transparent via-white/50 to-transparent" />
          </div>
          <div className="relative grid grid-cols-5">
            {journey.stages.map((stage, index) => {
              const reached = progress > markerPosition(index) || (index === 0 && progress >= 0);
              const active = index === activeStage;
              return (
                <div key={stage} className="flex min-w-0 flex-col items-center gap-2 text-center">
                  <span className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full border text-xs font-bold transition-all duration-500 ${active ? 'scale-110 border-teal-200 bg-teal-300 text-slate-950 shadow-[0_0_0_5px_rgba(45,212,191,0.12),0_0_22px_rgba(45,212,191,0.45)]' : reached ? 'border-teal-300/70 bg-teal-400/20 text-teal-100' : 'border-white/20 bg-slate-800 text-slate-400'}`}>
                    {active ? <span className="absolute inset-[-5px] animate-ping rounded-full border border-teal-300/30" /> : null}
                    <span className="relative">{index + 1}</span>
                  </span>
                  <span className={`max-w-full truncate text-[10px] font-semibold sm:text-xs ${active ? 'text-teal-200' : reached ? 'text-slate-200' : 'text-slate-500'}`}>{stage}</span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between gap-2 text-[10px] sm:text-xs text-slate-400">
          <span className="flex min-w-0 items-center gap-1"><span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-teal-300" />{journey.currentLabel}: {journey.stages[activeStage]}</span>
          <span className="flex shrink-0 items-center gap-1">{journey.updateHint} <DirectionArrow size={11} /></span>
        </div>
      </div>
      <style>{`@keyframes journey-shimmer { 0% { transform: translateX(120%); } 100% { transform: translateX(-350%); } }`}</style>
    </section>
  );
}
