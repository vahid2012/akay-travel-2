import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Check, ChevronDown, Compass, Plane, Stethoscope, Hotel, Ticket, Car, BookOpen, Headphones } from 'lucide-react';

type Journey = { title: string; subtitle: string; steps: string[]; icon: typeof Compass };

function getJourney(path: string): Journey {
  if (path.startsWith('/visa') || path.startsWith('/medical-tourism') || path.startsWith('/blog/')) {
    return { title: 'مسیر همراهی ویزا و گردشگری سلامت', subtitle: 'مراحل را دنبال کنید و موارد انجام‌شده را علامت بزنید.', icon: Stethoscope, steps: ['انتخاب کشور و زبان ارتباطی', 'بررسی اولیه شرایط و نوع درخواست', 'آماده‌سازی مدارک موردنیاز طبق راهنمایی', 'ثبت و پیگیری درخواست از مسیر رسمی', 'هماهنگی سفر و خدمات موردنیاز'] };
  }
  if (path.startsWith('/tours')) {
    return { title: 'مسیر برنامه‌ریزی تور', subtitle: 'از انتخاب مقصد تا آماده‌شدن برای سفر.', icon: Plane, steps: ['انتخاب مقصد و بازه سفر', 'بررسی برنامه تور و خدمات', 'استعلام ظرفیت و هزینه نهایی', 'تأیید جزئیات و ثبت رزرو', 'آماده‌سازی مدارک و حرکت'] };
  }
  if (path.startsWith('/hotels')) {
    return { title: 'مسیر رزرو اقامت', subtitle: 'قدم‌به‌قدم تا نهایی‌شدن محل اقامت.', icon: Hotel, steps: ['انتخاب شهر و تاریخ اقامت', 'تعیین تعداد اتاق و مسافران', 'بررسی گزینه‌ها و شرایط اقامت', 'استعلام نرخ و ظرفیت نهایی', 'تأیید و دریافت جزئیات رزرو'] };
  }
  if (path.startsWith('/flights')) {
    return { title: 'مسیر تهیه بلیت هواپیما', subtitle: 'اطلاعات سفر را بررسی و رزرو را پیگیری کنید.', icon: Ticket, steps: ['تعیین مبدأ، مقصد و تاریخ', 'ثبت مشخصات مسافران', 'بررسی پروازها و قوانین بار', 'استعلام نرخ و ظرفیت', 'تأیید و دریافت اطلاعات بلیت'] };
  }
  if (path.startsWith('/taxi')) {
    return { title: 'مسیر هماهنگی ترانسفر', subtitle: 'برای جابه‌جایی مطمئن، جزئیات را مرحله‌ای تکمیل کنید.', icon: Car, steps: ['تعیین مسیر و تاریخ حرکت', 'اعلام ساعت و محل سوارشدن', 'تعیین تعداد مسافران و بار', 'استعلام هزینه و تأیید خودرو', 'دریافت اطلاعات هماهنگی راننده'] };
  }
  if (path.startsWith('/blog')) {
    return { title: 'مسیر مطالعه و برنامه‌ریزی سفر', subtitle: 'نکات مهم را بخوانید و برای قدم بعدی آماده شوید.', icon: BookOpen, steps: ['مطالعه راهنمای مرتبط', 'بررسی شرایط و نکات مهم', 'مشاهده صفحات و خدمات مرتبط', 'آماده‌کردن پرسش‌های خود', 'دریافت راهنمایی برای قدم بعدی'] };
  }
  return { title: 'مسیر برنامه‌ریزی سفر با آکای تراول', subtitle: 'از شناخت نیاز تا دریافت راهنمایی و هماهنگی خدمات.', icon: Headphones, steps: ['مشخص‌کردن هدف و نیاز سفر', 'انتخاب خدمت یا مقصد مناسب', 'بررسی شرایط و اطلاعات لازم', 'گفت‌وگو با تیم پشتیبانی', 'هماهنگی قدم بعدی'] };
}

export default function JourneyProgress() {
  const { pathname } = useLocation();
  const journey = useMemo(() => getJourney(pathname), [pathname]);
  const storageKey = 'akay-journey:' + pathname;
  const [done, setDone] = useState<number[]>([]);
  const [expanded, setExpanded] = useState(false);
  const Icon = journey.icon;

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
      setDone(Array.isArray(saved) ? saved.filter((n) => Number.isInteger(n) && n >= 0 && n < journey.steps.length) : []);
    } catch {
      setDone([]);
    }
    setExpanded(false);
  }, [storageKey, journey.steps.length]);

  const toggle = (index: number) => {
    setDone((current) => {
      const next = current.includes(index) ? current.filter((n) => n !== index) : [...current, index];
      try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch { /* storage may be unavailable */ }
      return next;
    });
  };
  const percent = Math.round((done.length / journey.steps.length) * 100);

  return (
    <section className="border-b border-primary-100 bg-gradient-to-l from-primary-50 via-white to-teal-50" aria-label="مراحل مرتبط با این صفحه">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <button type="button" onClick={() => setExpanded((value) => !value)} aria-expanded={expanded} className="w-full text-right">
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-700 text-white shadow-sm"><Icon size={20} /></div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-bold text-primary-900">{journey.title}</span>
                <span className="shrink-0 text-xs font-bold text-primary-700 tabular-nums">{done.length} از {journey.steps.length} مرحله</span>
              </div>
              <p className="mt-0.5 text-xs text-gray-500">{journey.subtitle}</p>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-primary-100">
                <div className="h-full rounded-full bg-gradient-to-l from-teal-500 to-primary-700 transition-all duration-500" style={{ width: percent + '%' }} />
              </div>
            </div>
            <ChevronDown size={18} className={`shrink-0 text-primary-700 transition-transform ${expanded ? 'rotate-180' : ''}`} />
          </div>
        </button>
        {expanded && (
          <div className="mt-4 grid gap-2 border-t border-primary-100 pt-3 sm:grid-cols-2 lg:grid-cols-5">
            {journey.steps.map((step, index) => {
              const checked = done.includes(index);
              return (
                <button key={step} type="button" onClick={() => toggle(index)} aria-pressed={checked} className={`flex items-start gap-2 rounded-xl border p-3 text-right transition-all ${checked ? 'border-teal-200 bg-teal-50 text-teal-800' : 'border-gray-100 bg-white text-gray-700 hover:border-primary-200 hover:shadow-sm'}`}>
                  <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${checked ? 'bg-teal-600 text-white' : 'bg-primary-50 text-primary-700'}`}>{checked ? <Check size={14} /> : index + 1}</span>
                  <span className="text-xs font-medium leading-6">{step}</span>
                </button>
              );
            })}
          </div>
        )}
        <p className="mt-1 text-[10px] text-gray-400">این نوار، چک‌لیست راهنمای شخصی شماست؛ علامت‌زدن مراحل به‌معنای ثبت درخواست یا تأیید رسمی نیست.</p>
      </div>
    </section>
  );
}
