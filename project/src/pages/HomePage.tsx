import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpLeft, BadgeCheck, BookOpen, Car, CheckCircle2, ClipboardList, Globe2, HeartHandshake, Hotel, MessageCircle, Plane, ShieldCheck, Sparkles, Stethoscope, Ticket, Users } from 'lucide-react';
import SeoHead from '@/components/SeoHead';
import TrustBar from '@/components/TrustBar';
import SectionTitle from '@/components/SectionTitle';
import TourCard from '@/components/TourCard';
import BlogCard from '@/components/BlogCard';
import FaqAccordion from '@/components/FaqAccordion';
import JourneyProgress from '@/components/JourneyProgress';
import { site, waLink } from '@/data/site';
import { tours } from '@/data/tours';
import { seasonalTours } from '@/data/seasonal';
import { blogPosts } from '@/data/blog';

const medicalMarkets = [
  { slug: 'iraq', flag: '🇮🇶', name: 'عراق', native: 'العراق', language: 'العربية', note: 'راهنمای متقاضیان عراقی', article: '/blog/iraq-medical-visa-iran-arabic' },
  { slug: 'afghanistan', flag: '🇦🇫', name: 'افغانستان', native: 'افغانستان', language: 'دری و پشتو', note: 'اطلاعات سفر درمانی', article: '/medical-tourism/afghanistan' },
  { slug: 'azerbaijan', flag: '🇦🇿', name: 'آذربایجان', native: 'Azərbaycan', language: 'ترکی آذربایجانی و روسی', note: 'اطلاعات متناسب با کشور مبدأ', article: '/medical-tourism/azerbaijan' },
  { slug: 'pakistan', flag: '🇵🇰', name: 'پاکستان', native: 'پاکستان', language: 'اردو', note: 'رہنمائے طبی سفر', article: '/blog/pakistan-medical-visa-iran-urdu' },
  { slug: 'turkey', flag: '🇹🇷', name: 'ترکیه', native: 'Türkiye', language: 'Türkçe', note: 'İran sağlık turizmi rehberi', article: '/blog/turkiye-medical-visa-iran-turkish' },
  { slug: 'armenia', flag: '🇦🇲', name: 'ارمنستان', native: 'Հայաստան', language: 'روسی و ارمنی', note: 'راهنمای هماهنگی سفر', article: '/medical-tourism/armenia' },
  { slug: 'georgia', flag: '🇬🇪', name: 'گرجستان', native: 'საქართველო', language: 'روسی و گرجی', note: 'راهنمای هماهنگی سفر', article: '/medical-tourism/georgia' },
];

const services = [
  { icon: Plane, title: 'تورهای خارجی', text: 'مقاصد متنوع و برنامه‌ریزی سفر', to: '/tours' },
  { icon: Hotel, title: 'رزرو هتل', text: 'اقامت در شهرهای منتخب', to: '/hotels' },
  { icon: Ticket, title: 'بلیط هواپیما', text: 'جست‌وجوی مسیرهای پروازی', to: '/flights' },
  { icon: Car, title: 'ترانسفر و تاکسی', text: 'هماهنگی رفت‌وآمد بین‌شهری', to: '/taxi/urmia-van-airport' },
];

const homeFaqs = [
  { q: 'آیا آکای تراول مجوز گردشگری سلامت دارد؟', a: 'بله، آکای تراول دارای مجوز گردشگری سلامت و عضو سامانه رسمی گردشگری سلامت است. برای مشاهده سامانه رسمی به ht.mcth.ir مراجعه کنید.' },
  { q: 'آیا آکای تراول درخواست ویزای درمانی را پیگیری می‌کند؟', a: 'بله، آکای تراول می‌تواند درخواست ویزای درمانی را از طرف متقاضی ثبت و پیگیری کند؛ تصمیم نهایی صدور ویزا با مرجع رسمی است.' },
  { q: 'آیا صدور ویزا یا نتیجه درمان تضمین می‌شود؟', a: 'خیر. صدور ویزا در اختیار مرجع رسمی و تشخیص و درمان در مسئولیت پزشک و مرکز درمانی دارای صلاحیت است.' },
  { q: 'برای شروع هماهنگی چه اطلاعاتی لازم است؟', a: 'برای شروع، کشور گذرنامه، زبان ترجیحی و روش تماس را اعلام کنید. اطلاعات حساس پزشکی را در پیام عمومی ارسال نکنید.' },
];

export default function HomePage() {
  const rootJsonLd = [
    { '@context': 'https://schema.org', '@type': 'TravelAgency', name: site.fullName, telephone: site.phoneIntl, address: { '@type': 'PostalAddress', addressLocality: site.location, addressCountry: 'IR' }, areaServed: tours.map((t) => ({ '@type': 'City', name: t.city })), sameAs: site.sameAs, url: site.url },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: homeFaqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ];

  return <>
    <SeoHead title="آکای تراول | گردشگری سلامت، ویزای درمانی و سفر بین‌المللی" description="آکای تراول؛ هماهنگ‌کننده سفر درمانی به ایران با مجوز گردشگری سلامت، ثبت و پیگیری درخواست ویزای درمانی، تور، هتل و خدمات سفر." canonical={site.url} jsonLd={rootJsonLd} />

    <section className="relative isolate overflow-hidden bg-[#071b2b] text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,_rgba(30,120,130,0.45),_transparent_55%),linear-gradient(125deg,#071b2b_0%,#123b4b_55%,#0c2738_100%)]" />
      <div className="absolute -left-28 top-8 h-80 w-80 rounded-full border border-white/10" />
      <div className="absolute -left-12 top-24 h-48 w-48 rounded-full border border-white/10" />
      <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 lg:py-28">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-200/25 bg-white/10 px-4 py-2 text-xs md:text-sm text-teal-100"><Sparkles size={15}/> AKAY TRAVEL <span className="text-white/40">/</span> همراه مطمئن سفر شما</div>
          <h1 className="mt-7 text-4xl md:text-6xl font-black leading-[1.35] tracking-tight">مسیر سفر شما،<br/><span className="text-teal-300">با برنامه‌ریزی حرفه‌ای</span></h1>
          <p className="mt-6 max-w-2xl text-base md:text-lg leading-9 text-slate-200">از هماهنگی سفر درمانی به ایران تا تور، اقامت و خدمات مسافرتی؛ آکای تراول در مسیر برنامه‌ریزی و پیگیری درخواست، همراه شماست.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={waLink('درخواست مشاوره و هماهنگی سفر')} target="_blank" rel="nofollow noopener" className="inline-flex items-center gap-2 rounded-xl bg-teal-400 px-6 py-3.5 font-extrabold text-slate-950 shadow-lg shadow-teal-950/20 transition hover:bg-teal-300"><MessageCircle size={19}/> مشاوره و شروع درخواست</a>
            <Link to="/tours" className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-6 py-3.5 font-bold text-white transition hover:bg-white/10">دیدن تورها <ArrowLeft size={17}/></Link>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-300">
            <span className="inline-flex items-center gap-2"><BadgeCheck size={17} className="text-teal-300"/> دارای مجوز گردشگری سلامت</span>
            <span className="inline-flex items-center gap-2"><Globe2 size={17} className="text-teal-300"/> ارتباط با متقاضیان چندزبانه</span>
            <span className="inline-flex items-center gap-2"><ShieldCheck size={17} className="text-teal-300"/> شفافیت در فرایند و مسئولیت‌ها</span>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white/5 to-transparent"/>
    </section>
    <JourneyProgress />

    <TrustBar />

    <section className="max-w-7xl mx-auto px-4 py-16 md:py-20">
      <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 items-start">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-800"><Stethoscope size={15}/> AKAY MEDICAL TOURISM</div>
          <h2 className="mt-4 text-3xl md:text-4xl font-black leading-[1.5] text-slate-900">گردشگری سلامت؛<br/>از کشور شما تا ایران</h2>
          <p className="mt-4 leading-8 text-slate-600">آکای تراول با مجوز گردشگری سلامت و عضویت در <a className="font-bold text-teal-800 underline underline-offset-4" href="https://ht.mcth.ir/" target="_blank" rel="noopener noreferrer">سامانه رسمی گردشگری سلامت</a>، درخواست و پیگیری ویزای درمانی را از طرف متقاضی انجام می‌دهد و در هماهنگی سفر و اقامت همراهی می‌کند.</p>
          <ul className="mt-6 space-y-3 text-sm text-slate-700">
            <li className="flex gap-3"><CheckCircle2 className="mt-0.5 shrink-0 text-teal-600" size={18}/> ثبت و پیگیری اداری درخواست ویزای درمانی</li>
            <li className="flex gap-3"><CheckCircle2 className="mt-0.5 shrink-0 text-teal-600" size={18}/> هماهنگی ارتباط با مراکز درمانی مستقل</li>
            <li className="flex gap-3"><CheckCircle2 className="mt-0.5 shrink-0 text-teal-600" size={18}/> برنامه‌ریزی سفر، اقامت و خدمات همراهی</li>
          </ul>
          <Link to="/medical-tourism" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-bold text-white transition hover:bg-teal-800">آشنایی با خدمات گردشگری سلامت <ArrowLeft size={17}/></Link>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-gradient-to-br from-[#f5fbfa] via-white to-[#edf5f7] p-5 md:p-7 shadow-[0_24px_70px_-35px_rgba(15,50,65,0.35)]">
          <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-teal-100/70 blur-2xl"/>
          <div className="relative">
            <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
              <div><p className="text-xs font-extrabold tracking-[0.18em] text-teal-700">OUR INTERNATIONAL MARKETS</p><h3 className="mt-2 text-2xl font-black text-slate-900">کشور خود را انتخاب کنید</h3><p className="mt-1 text-sm text-slate-500">صفحه راهنمای هر کشور و زبان ارتباطی مربوط</p></div>
              <span className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-slate-600 shadow-sm">۷ کشور</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {medicalMarkets.map((country) => <Link key={country.slug} to={country.article} className="group flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-slate-50 text-[2rem] shadow-inner" aria-label={'پرچم ' + country.name}>{country.flag}</span>
                <span className="min-w-0 flex-1"><span className="block font-extrabold text-slate-900">{country.name} <span className="font-medium text-slate-400">· {country.native}</span></span><span className="mt-1 block text-xs text-teal-800">{country.language}</span><span className="mt-1 block text-[11px] text-slate-500">{country.note}</span></span>
                <ArrowUpLeft size={18} className="shrink-0 text-slate-400 transition group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:text-teal-700"/>
              </Link>)}
            </div>
            <p className="mt-5 text-[11px] leading-6 text-slate-500">زبان پاسخ‌گویی و محتوای اختصاصی هر مسیر را پیش از اقدام تأیید کنید. شرایط ویزا بر اساس تابعیت، نوع گذرنامه و مقررات روز متفاوت است.</p>
          </div>
        </div>
      </div>
    </section>

    <section className="bg-slate-50 py-14 md:py-18">
      <div className="max-w-7xl mx-auto px-4">
        <SectionTitle title="خدمات سفر آکای تراول" subtitle="خدمات موردنیاز سفر را یک‌جا بررسی کنید" center/>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service) => <Link key={service.to} to={service.to} className="group rounded-2xl border border-slate-100 bg-white p-5 md:p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"><span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-800 transition group-hover:bg-teal-700 group-hover:text-white"><service.icon size={23}/></span><h3 className="font-extrabold text-slate-900">{service.title}</h3><p className="mt-2 text-xs leading-6 text-slate-500">{service.text}</p><span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-teal-800">مشاهده خدمت <ArrowLeft size={14}/></span></Link>)}
        </div>
      </div>
    </section>

    <section className="max-w-7xl mx-auto px-4 py-16 md:py-20">
      <SectionTitle title="مقاصد محبوب گردشگری" subtitle="برای سفر بعدی خود مقصدی تازه پیدا کنید" center/>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">{tours.slice(0, 8).map((tour) => <TourCard key={tour.slug} tour={tour}/>)}</div>
      <div className="text-center mt-9"><Link to="/tours" className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 font-bold text-white hover:bg-teal-800">مشاهده همه تورها <ArrowLeft size={17}/></Link></div>
    </section>

    <section className="bg-[#0d2d3c] py-14 md:py-18 text-white">
      <div className="max-w-7xl mx-auto px-4">
        <SectionTitle title="چرا آکای تراول؟" subtitle="همراهی روشن، مرحله‌به‌مرحله و متناسب با نیاز سفر" center/>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[{icon:ShieldCheck,title:'مجوز و شفافیت',text:'فعالیت گردشگری سلامت با عضویت در سامانه رسمی مربوط.'},{icon:ClipboardList,title:'پیگیری درخواست',text:'ثبت و پیگیری اداری درخواست ویزای درمانی از طرف متقاضی.'},{icon:HeartHandshake,title:'هماهنگی سفر',text:'کمک به هماهنگی سفر، اقامت و ارتباط با ارائه‌دهندگان مستقل.'},{icon:Users,title:'ارتباط چندزبانه',text:'هماهنگی زبان ارتباطی با توجه به کشور و ترجیح متقاضی.'}].map((item)=><article key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-6"><item.icon className="mb-5 text-teal-300" size={29}/><h3 className="font-extrabold">{item.title}</h3><p className="mt-2 text-sm leading-7 text-slate-300">{item.text}</p></article>)}
        </div>
      </div>
    </section>

    <section className="max-w-7xl mx-auto px-4 py-16 md:py-20">
      <SectionTitle title="پیشنهادهای فصلی سفر" subtitle="برای مناسبت‌ها و فصل‌های پیش رو برنامه‌ریزی کنید" center/>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">{seasonalTours.map((s)=><Link key={s.slug} to={'/tours/'+s.slug} className="group relative block h-60 overflow-hidden rounded-2xl bg-slate-200"><img src={s.heroImage} alt={s.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/10 to-transparent"/><div className="absolute bottom-0 right-0 left-0 p-5"><h3 className="font-extrabold text-white">{s.title}</h3><p className="mt-1 text-xs text-white/75">{s.dateRange}</p><span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-teal-200">جزئیات بیشتر <ArrowLeft size={15}/></span></div></Link>)}</div>
    </section>

    <section className="bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <SectionTitle title="تازه‌ترین راهنماها و مقالات" subtitle="اطلاعات کاربردی برای تصمیم‌گیری بهتر پیش از سفر" center/>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{blogPosts.slice(0, 3).map((post)=><BlogCard key={post.slug} post={post}/>)}</div>
        <div className="text-center mt-8"><Link to="/blog" className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 font-bold text-slate-700 hover:border-teal-500 hover:text-teal-800"><BookOpen size={17}/> همه مقالات</Link></div>
      </div>
    </section>

    <section className="max-w-3xl mx-auto px-4 py-16">
      <SectionTitle title="پرسش‌های متداول" subtitle="پاسخ کوتاه به پرسش‌های پرتکرار" center/>
      <FaqAccordion faqs={homeFaqs}/>
      <div className="mt-7 text-center"><Link to="/faq" className="text-sm font-bold text-teal-800 hover:underline">مشاهده همه پرسش‌ها</Link></div>
    </section>

    <section className="px-4 pb-16">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-l from-[#0b3443] to-[#125b62] px-6 py-10 text-center text-white md:px-12 md:py-14">
        <p className="text-xs font-bold tracking-[0.2em] text-teal-200">LET'S PLAN YOUR JOURNEY</p>
        <h2 className="mt-3 text-2xl font-black md:text-3xl">برای شروع، با ما در ارتباط باشید</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-white/75">کشور گذرنامه، زبان ترجیحی و روش تماس را اعلام کنید تا مسیر مناسب بررسی شود.</p>
        <a href={waLink('سلام، برای هماهنگی سفر راهنمایی می‌خواهم.')} target="_blank" rel="nofollow noopener" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-extrabold text-teal-900 transition hover:bg-teal-50"><MessageCircle size={18}/> گفتگو در واتساپ</a>
      </div>
    </section>
  </>;
}
