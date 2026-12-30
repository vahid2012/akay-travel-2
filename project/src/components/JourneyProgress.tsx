import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowLeft, Car, Compass, Hotel, Plane, Stethoscope, Ticket } from 'lucide-react';

type Journey = { title: string; caption: string; stages: string[]; icon: typeof Compass };

function getJourney(path: string): Journey {
  if (path.startsWith('/visa') || path.startsWith('/medical-tourism') || path.startsWith('/blog/')) {
    return {
      title: 'مسیر گردشگری سلامت و ویزای درمانی',
      caption: 'از آشنایی با شرایط تا هماهنگی سفر درمانی',
      icon: Stethoscope,
      stages: ['آشنایی', 'بررسی شرایط', 'مدارک', 'پیگیری ویزا', 'هماهنگی سفر'],
    };
  }
  if (path.startsWith('/tours')) {
    return { title: 'مسیر برنامه‌ریزی تور', caption: 'از انتخاب مقصد تا شروع تجربه سفر', icon: Plane, stages: ['انتخاب مقصد', 'برنامه سفر', 'بررسی ظرفیت', 'رزرو تور', 'آماده حرکت'] };
  }
  if (path.startsWith('/hotels')) {
    return { title: 'مسیر انتخاب و رزرو هتل', caption: 'قدم‌به‌قدم تا انتخاب اقامتگاه', icon: Hotel, stages: ['انتخاب شهر', 'تاریخ اقامت', 'مقایسه هتل‌ها', 'رزرو', 'آماده اقامت'] };
  }
  if (path.startsWith('/flights')) {
    return { title: 'مسیر سفر هوایی', caption: 'از جست‌وجوی پرواز تا آماده‌شدن برای پرواز', icon: Ticket, stages: ['مبدأ و مقصد', 'تاریخ سفر', 'انتخاب پرواز', 'تهیه بلیت', 'آماده پرواز'] };
  }
  if (path.startsWith('/taxi')) {
    return { title: 'مسیر هماهنگی ترانسفر', caption: 'از تعیین مسیر تا استقبال و جابه‌جایی', icon: Car, stages: ['تعیین مسیر', 'زمان حرکت', 'جزئیات مسافر', 'هماهنگی خودرو', 'حرکت'] };
  }
  return { title: 'مسیر سفر با آکای تراول', caption: 'هر قدم، یک قدم نزدیک‌تر به سفر', icon: Compass, stages: ['شناخت نیاز', 'انتخاب خدمات', 'بررسی جزئیات', 'هماهنگی', 'شروع سفر'] };
}

export default function JourneyProgress() {
  const { pathname } = useLocation();
  const journey = useMemo(() => getJourney(pathname), [pathname]);
  const [progress, setProgress] = useState(0);
  const Icon = journey.icon;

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

  return (
    <section dir="rtl" aria-label={journey.title} className="relative isolate overflow-hidden border-b border-slate-200/70 bg-gradient-to-l from-slate-950 via-slate-900 to-slate-800 text-white shadow-sm">
      <div className="pointer-events-none absolute -left-16 -top-24 h-48 w-48 rounded-full bg-teal-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-12 -bottom-28 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 py-4 sm:py-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-teal-300/25 bg-teal-300/10 text-teal-200 shadow-[0_0_24px_rgba(45,212,191,0.12)]">
              <Icon size={20} strokeWidth={1.8} />
            </div>
            <div className="min-w-0">
              <h2 className="truncate text-sm font-bold tracking-tight text-white sm:text-base">{journey.title}</h2>
              <p className="mt-0.5 text-[11px] text-slate-300 sm:text-xs">{journey.caption}</p>
            </div>
          </div>
          <div className="shrink-0 text-left">
            <span className="block text-lg font-extrabold tabular-nums text-teal-200">{progress}%</span>
            <span className="text-[9px] text-slate-400">پیشرفت مطالعه</span>
          </div>
        </div>

        <div className="relative px-1 pb-1">
          <div className="absolute right-[5%] left-[5%] top-[13px] h-[3px] overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-gradient-to-l from-teal-300 via-cyan-300 to-sky-400 transition-[width] duration-300 ease-out" style={{ width: progress + '%' }} />
            <div className="absolute inset-y-0 right-0 w-1/3 animate-[journey-shimmer_2.4s_linear_infinite] bg-gradient-to-l from-transparent via-white/50 to-transparent" />
          </div>
          <div className="relative grid grid-cols-5">
            {journey.stages.map((stage, index) => {
              const reached = progress > markerPosition(index) || (index === 0 && progress >= 0);
              const active = index === activeStage;
              return (
                <div key={stage} className="flex min-w-0 flex-col items-center gap-2 text-center">
                  <span className={`relative z-10 flex h-7 w-7 items-center justify-center rounded-full border text-[10px] font-bold transition-all duration-500 ${active ? 'scale-110 border-teal-200 bg-teal-300 text-slate-950 shadow-[0_0_0_5px_rgba(45,212,191,0.12),0_0_22px_rgba(45,212,191,0.45)]' : reached ? 'border-teal-300/70 bg-teal-400/20 text-teal-100' : 'border-white/20 bg-slate-800 text-slate-400'}`}>
                    {active ? <span className="absolute inset-[-5px] animate-ping rounded-full border border-teal-300/30" /> : null}
                    <span className="relative">{index + 1}</span>
                  </span>
                  <span className={`max-w-full truncate text-[9px] font-medium sm:text-[11px] ${active ? 'text-teal-200' : reached ? 'text-slate-200' : 'text-slate-500'}`}>{stage}</span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="mt-2 flex items-center justify-between text-[9px] text-slate-400">
          <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal-300" /> مرحله فعلی: {journey.stages[activeStage]}</span>
          <span className="flex items-center gap-1">با حرکت در صفحه به‌روزرسانی می‌شود <ArrowLeft size={11} /></span>
        </div>
      </div>
      <style>{`@keyframes journey-shimmer { 0% { transform: translateX(120%); } 100% { transform: translateX(-350%); } }`}</style>
    </section>
  );
}
