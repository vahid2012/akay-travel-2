import { Link } from 'react-router-dom';
import { ArrowLeft, BadgeCheck, ClipboardList, Globe2, MessageCircle, Plane, ShieldCheck } from 'lucide-react';
import SeoHead from '@/components/SeoHead';
import { site, waLink } from '@/data/site';

const steps = [
  { title: 'بررسی اولیه درخواست', text: 'کشور و نوع گذرنامه، هدف سفر، محل اقدام و بازه زمانی بررسی می‌شود. شرایط هر متقاضی ممکن است متفاوت باشد.' },
  { title: 'بررسی و پذیرش پزشکی', text: 'پرونده فقط با رضایت متقاضی و از مسیر امن به مرکز درمانی مجاز ارسال می‌شود. مرکز درمانی درباره امکان پذیرش و درمان تصمیم می‌گیرد.' },
  { title: 'دریافت نامه مرکز درمانی', text: 'برای درخواست ویزای درمانی نوع T، سامانه وزارت امور خارجه ایران نامه تأیید یکی از مراکز درمانی مجاز را پیش‌نیاز اعلام کرده است.' },
  { title: 'ثبت درخواست ویزا', text: 'فرم در سامانه رسمی وزارت امور خارجه تکمیل می‌شود. مدارک و اطلاعات باید دقیق و مطابق گذرنامه باشند.' },
  { title: 'پیگیری تصمیم و برنامه سفر', text: 'تصمیم صدور ویزا با مراجع رسمی است. پس از روشن شدن وضعیت ورود، درباره زمان سفر، اقامت و ترانسفر برنامه‌ریزی می‌کنیم.' },
];

const documents = [
  'گذرنامه معتبر و اطلاعات هویتی مطابق گذرنامه',
  'تصویر صفحه مشخصات گذرنامه و عکس پرسنلی، مطابق ضوابط سامانه',
  'نامه پذیرش یا تأیید از مرکز درمانی مجاز در ایران',
  'مدارک پزشکی مرتبط، فقط از مسیر امن و در صورت درخواست مرکز درمانی',
  'اطلاعات همراه بیمار، در صورت نیاز و پس از بررسی شرایط ویزای همراه',
];

export default function IranMedicalVisaPage() {
  const title = 'ویزای درمانی ایران (T Visa)؛ شرایط و مراحل درخواست | آکای تراول';
  const description = 'راهنمای ویزای درمانی ایران نوع T برای بیماران خارجی؛ پیش‌نیاز نامه مرکز درمانی مجاز، مراحل درخواست، مدارک اولیه و هماهنگی سفر با آکای تراول.';
  return <>
    <SeoHead title={title} description={description} canonical={site.url + '/visa/iran-medical'} jsonLd={{
      '@context': 'https://schema.org', '@type': 'Service', name: 'هماهنگی سفر و راهنمای درخواست ویزای درمانی ایران',
      serviceType: 'Medical visa and travel coordination', provider: { '@type': 'TravelAgency', name: site.fullName, url: site.url },
      areaServed: ['Iraq', 'Afghanistan', 'Azerbaijan', 'Pakistan', 'Turkey', 'Armenia', 'Georgia'], description,
    }} />
    <section className="bg-primary-800 text-white">
      <div className="max-w-6xl mx-auto px-4 py-14 md:py-20">
        <p className="text-accent-300 font-semibold text-sm mb-3">AKAY TRAVEL · IRAN MEDICAL VISA</p>
        <h1 className="text-3xl md:text-5xl font-extrabold leading-tight max-w-4xl">ویزای درمانی ایران؛ راهنمای ویزای نوع T برای بیماران خارجی</h1>
        <p className="mt-5 max-w-3xl text-white/80 leading-8">اگر برای دریافت خدمات درمانی قصد سفر به ایران را دارید، پیش از خرید بلیت باید مسیر پذیرش مرکز درمانی و شرایط ورود متناسب با گذرنامه خود را بررسی کنید. آکای تراول با مجوز گردشگری سلامت و عضویت در <a href="https://ht.mcth.ir/" target="_blank" rel="noopener noreferrer" className="underline">سامانه رسمی گردشگری سلامت</a>، امور مربوط به درخواست و پیگیری ویزای درمانی را از طرف متقاضی انجام می‌دهد و هماهنگی سفر و اقامت را نیز پیگیری می‌کند.</p>
        <div className="flex flex-wrap gap-3 mt-8">
          <a href={waLink('راهنمای ویزای درمانی ایران نوع T')} target="_blank" rel="nofollow noopener" className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 px-5 py-3 rounded-xl font-bold"><MessageCircle size={19}/> بررسی اولیه درخواست</a>
          <a href="https://evisatraveller.mfa.ir/en/request/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-white/40 px-5 py-3 rounded-xl font-semibold">سامانه رسمی درخواست ویزا <ArrowLeft size={16}/></a>
        </div>
        <p className="text-xs text-white/60 mt-4">آکای تراول درخواست ویزای درمانی را از طرف متقاضی ثبت و پیگیری می‌کند؛ تصمیم نهایی صدور ویزا با مراجع رسمی وزارت امور خارجه است و صدور ویزا یا پذیرش پزشکی تضمین نمی‌شود.</p>
      </div>
    </section>
    <section className="max-w-6xl mx-auto px-4 py-12 md:py-16">
      <div className="grid lg:grid-cols-[1.3fr_.7fr] gap-8 items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold">ویزای درمانی ایران چیست؟</h2>
          <p className="text-gray-600 leading-8 mt-4">در دسته‌بندی سامانه الکترونیکی وزارت امور خارجه ایران، ویزای درمانی با کد <strong>T – Medical</strong> معرفی شده است. توضیح رسمی این دسته می‌گوید این مسیر برای اتباع خارجی است که با هدف درمان به ایران سفر می‌کنند و از یکی از مراکز درمانی مجاز، نامه تأیید دریافت کرده‌اند. بنابراین نامه مرکز درمانی، پیش‌نیاز مهم این مسیر است؛ اما به‌تنهایی به معنی صدور ویزا نیست.</p>
          <p className="text-gray-600 leading-8 mt-3">پذیرش پزشکی را مرکز درمانی بررسی می‌کند و تصمیم نهایی درباره صدور ویزا و اجازه ورود در اختیار مراجع رسمی جمهوری اسلامی ایران است.</p>
        </div>
        <aside className="rounded-2xl border border-primary-100 bg-primary-50 p-6">
          <BadgeCheck className="text-primary-700 mb-3" size={28}/>
          <h3 className="font-bold text-lg">مرجع رسمی درخواست</h3>
          <p className="text-sm text-gray-600 leading-7 mt-2">اطلاعات و فرم درخواست را در سامانه الکترونیکی وزارت امور خارجه بررسی کنید. شرایط ممکن است بر اساس ملیت، نوع گذرنامه و محل مراجعه متفاوت باشد.</p>
          <a className="text-primary-700 font-semibold text-sm inline-block mt-4 underline" href="https://evisatraveller.mfa.ir/en/request/" target="_blank" rel="noopener noreferrer">ورود به سامانه eVisa وزارت امور خارجه</a>
        </aside>
      </div>
      <div className="mt-14">
        <h2 className="text-2xl font-bold mb-6">مراحل معمول هماهنگی و درخواست</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">{steps.map((step, i) => <article key={step.title} className="rounded-2xl border border-gray-100 p-5 shadow-sm"><span className="text-primary-700 font-extrabold text-sm">مرحله {i+1}</span><h3 className="font-bold mt-2 mb-2">{step.title}</h3><p className="text-sm text-gray-600 leading-7">{step.text}</p></article>)}</div>
      </div>
      <div className="grid lg:grid-cols-2 gap-8 mt-14">
        <div className="rounded-2xl bg-sand-50 p-6 md:p-8">
          <div className="flex items-center gap-3 mb-4"><ClipboardList className="text-primary-700" size={26}/><h2 className="text-xl font-bold">مدارک اولیه‌ای که ممکن است نیاز شود</h2></div>
          <ul className="list-disc pr-5 space-y-3 text-sm text-gray-700 leading-7">{documents.map((item)=><li key={item}>{item}</li>)}</ul>
          <p className="text-xs text-gray-500 leading-6 mt-4">فهرست نهایی را سامانه، نمایندگی کنسولی و مرکز درمانی متناسب با پرونده تعیین می‌کنند؛ این فهرست جایگزین چک‌لیست رسمی نیست.</p>
        </div>
        <div className="rounded-2xl border border-gray-100 p-6 md:p-8">
          <div className="flex items-center gap-3 mb-4"><Globe2 className="text-primary-700" size={26}/><h2 className="text-xl font-bold">تفاوت شرایط بر اساس کشور مبدأ</h2></div>
          <p className="text-sm text-gray-600 leading-7">قواعد ورود با توجه به تابعیت و نوع گذرنامه فرق می‌کند. برخی کشورها در فهرست مقررات معافیت ویزا قرار دارند؛ اما معافیت ورود را نباید بدون استعلام، معادل تأیید سفر درمانی یا اقامت کافی برای دوره درمان دانست.</p>
          <ul className="mt-4 space-y-3 text-sm text-gray-700 leading-7">
            <li><strong>عراق، آذربایجان، ترکیه، ارمنستان و گرجستان:</strong> در اطلاعات سامانه وزارت امور خارجه در گروه مشمول مقررات معافیت ویزا ذکر شده‌اند. مدت مجاز و تناسب آن با برنامه درمان باید پیش از سفر استعلام شود.</li>
            <li><strong>افغانستان و پاکستان:</strong> مسیر درخواست، محل مراجعه و مدارک باید بر اساس گذرنامه و شرایط روز از سامانه رسمی یا نمایندگی ایران بررسی شود.</li>
          </ul>
          <p className="text-xs text-gray-500 mt-4">این توضیحات راهنمای عمومی است و جایگزین پاسخ کتبی مرجع کنسولی نیست.</p>
        </div>
      </div>
      <div className="mt-14">
        <h2 className="text-2xl font-bold mb-5">پرسش‌های مهم درباره ویزای درمانی ایران</h2>
        <div className="space-y-4">
          <article className="border-b border-gray-100 pb-4"><h3 className="font-bold">آیا نامه بیمارستان به معنی دریافت ویزاست؟</h3><p className="text-sm text-gray-600 leading-7 mt-2">خیر. نامه مرکز درمانی یکی از پیش‌نیازهای اعلام‌شده برای دسته T است؛ تصمیم صدور ویزا با مرجع رسمی است.</p></article>
          <article className="border-b border-gray-100 pb-4"><h3 className="font-bold">اگر کشور من معاف از ویزا باشد، باز هم باید ویزای درمانی بگیرم؟</h3><p className="text-sm text-gray-600 leading-7 mt-2">این موضوع به تابعیت، مدت اقامت، هدف سفر و شرایط پرونده بستگی دارد. پیش از سفر از مرکز درمانی و نمایندگی کنسولی درباره مسیر درست و مدت مجاز اقامت استعلام کنید.</p></article>
          <article className="border-b border-gray-100 pb-4"><h3 className="font-bold">ویزای همراه بیمار چگونه صادر می‌شود؟</h3><p className="text-sm text-gray-600 leading-7 mt-2">شرایط همراه ممکن است با نوع درخواست بیمار و مقررات کنسولی متفاوت باشد. برای همراه، صدور ویزا را قطعی فرض نکنید و جداگانه استعلام بگیرید.</p></article>
          <article className="border-b border-gray-100 pb-4"><h3 className="font-bold">مدت صدور ویزا چقدر است؟</h3><p className="text-sm text-gray-600 leading-7 mt-2">زمان بررسی ثابت و تضمین‌شده‌ای برای همه ملیت‌ها وجود ندارد. زمان دریافت نامه مرکز درمانی، بررسی کنسولی و احتمال درخواست مصاحبه را نیز در برنامه لحاظ کنید.</p></article>
        </div>
      </div>
      <div className="mt-14 rounded-2xl bg-primary-800 text-white p-7 md:p-10">
        <div className="flex items-center gap-3"><ShieldCheck size={28}/><h2 className="text-2xl font-bold">حریم خصوصی و ایمنی مدارک پزشکی</h2></div>
        <p className="text-white/80 leading-8 mt-4">برای پرسش اولیه، نام، کشور مبدأ و راه تماس کافی است. لطفاً مدارک پزشکی، گذرنامه یا اطلاعات حساس را در پیام عمومی یا کانال ناامن ارسال نکنید. ارسال این مدارک باید فقط پس از توضیح هدف، رضایت شما و فراهم شدن مسیر امن انجام شود.</p>
        <p className="text-white/70 text-sm leading-7 mt-3">آکای تراول دارای مجوز گردشگری سلامت و عضو <a href="https://ht.mcth.ir/" target="_blank" rel="noopener noreferrer" className="underline">سامانه رسمی گردشگری سلامت</a> است و امور درخواست و پیگیری ویزای درمانی را انجام می‌دهد. تشخیص، انتخاب روش درمان، هزینه درمان و نتیجه پزشکی بر عهده پزشک و مرکز درمانی مستقل است.</p>
        <a href={waLink('هماهنگی سفر و راهنمای ویزای درمانی ایران')} target="_blank" rel="nofollow noopener" className="inline-flex items-center gap-2 mt-6 bg-green-500 hover:bg-green-600 px-5 py-3 rounded-xl font-bold"><MessageCircle size={18}/> گفتگو با هماهنگ‌کننده سفر</a>
      </div>
      <div className="mt-10 flex flex-wrap gap-4 text-sm"><Link to="/visa" className="text-primary-700 font-semibold underline">مرور راهنمای خدمات ویزا</Link><Link to="/medical-tourism" className="text-primary-700 font-semibold underline">گردشگری سلامت آکای تراول</Link></div>
    </section>
  </>;
}
