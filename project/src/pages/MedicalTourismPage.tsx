import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MessageCircle, Plane, ClipboardList, ShieldCheck, HeartHandshake } from 'lucide-react';
import SeoHead from '@/components/SeoHead';
import { site, waLink } from '@/data/site';
import NotFoundPage from '@/pages/NotFoundPage';

const markets = [
  { slug: 'iraq', name: 'عراق', en: 'Iraq', language: 'عربی', note: 'هماهنگی ارتباط به زبان عربی و پیگیری درخواست سفر درمانی به ایران.' },
  { slug: 'afghanistan', name: 'افغانستان', en: 'Afghanistan', language: 'دری؛ پشتو با هماهنگی', note: 'پشتیبانی ارتباطی برای متقاضیان و همراهان از افغانستان.' },
  { slug: 'azerbaijan', name: 'جمهوری آذربایجان', en: 'Azerbaijan', language: 'ترکی آذربایجانی و روسی', note: 'هماهنگی ارتباط و سفر با توجه به زبان ترجیحی متقاضی.' },
  { slug: 'pakistan', name: 'پاکستان', en: 'Pakistan', language: 'اردو و انگلیسی', note: 'دریافت درخواست اولیه به زبان اردو یا انگلیسی.' },
  { slug: 'turkey', name: 'ترکیه', en: 'Turkey', language: 'ترکی استانبولی', note: 'اطلاعات اولیه و هماهنگی درخواست متقاضیان ترکیه.' },
  { slug: 'armenia', name: 'ارمنستان', en: 'Armenia', language: 'روسی؛ ارمنی با هماهنگی', note: 'هماهنگی ارتباط اولیه و بررسی امکان پشتیبانی زبانی.' },
  { slug: 'georgia', name: 'گرجستان', en: 'Georgia', language: 'روسی؛ گرجی با هماهنگی', note: 'ثبت درخواست و هماهنگی اولیه سفر درمانی.' },
];

export default function MedicalTourismPage() {
  const { country } = useParams<{ country?: string }>();
  const market = markets.find((item) => item.slug === country);
  if (country && !market) return <NotFoundPage />;
  const context = market ? 'هماهنگی سفر درمانی از ' + market.name + ' به ایران' : 'گردشگری سلامت و هماهنگی سفر درمانی به ایران';
  const title = context + ' | آکای تراول';
  const description = market ? `آکای تراول با مجوز گردشگری سلامت و عضویت در سامانه رسمی گردشگری سلامت، درخواست و پیگیری ویزای درمانی متقاضیان ${market.name} و هماهنگی سفر و اقامت به ایران را انجام می‌دهد.` : 'آکای تراول با مجوز گردشگری سلامت و عضویت در سامانه رسمی گردشگری سلامت، امور درخواست و پیگیری ویزای درمانی و هماهنگی سفر و اقامت متقاضیان خارجی را انجام می‌دهد.';

  return <>
    <SeoHead title={title} description={description} canonical={site.url + '/medical-tourism' + (market ? '/' + market.slug : '')} jsonLd={{
      '@context': 'https://schema.org', '@type': 'Service', name: context,
      serviceType: 'Medical travel coordination',
      provider: { '@type': 'TravelAgency', name: site.fullName, url: site.url },
      areaServed: market ? market.en : markets.map((item) => item.en), description,
    }} />
    <section className="bg-primary-800 text-white">
      <div className="max-w-6xl mx-auto px-4 py-14 md:py-20">
        <p className="text-accent-300 text-sm font-semibold mb-3">AKAY TRAVEL · MEDICAL TOURISM</p>
        <h1 className="text-3xl md:text-5xl font-extrabold leading-tight max-w-3xl">{market ? context : 'گردشگری سلامت؛ هماهنگی سفر درمانی به ایران'}</h1>
        <p className="text-white/80 leading-8 mt-5 max-w-3xl">آکای تراول دارای مجوز گردشگری سلامت، عضو <a href="https://ht.mcth.ir/" target="_blank" rel="noopener noreferrer" className="underline">سامانه رسمی گردشگری سلامت</a> است. مجموعه، درخواست و پیگیری ویزای درمانی را از طرف متقاضی انجام می‌دهد و در هماهنگی ارتباط با مراکز درمانی، سفر، اقامت و خدمات همراهی کمک می‌کند.</p>
        <div className="flex flex-wrap gap-3 mt-8">
          <a href={waLink(context)} target="_blank" rel="nofollow noopener" className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 px-5 py-3 rounded-xl font-bold"><MessageCircle size={19}/> درخواست هماهنگی در واتساپ</a>
          <a href={'tel:' + site.phoneIntl} className="inline-flex items-center gap-2 border border-white/40 px-5 py-3 rounded-xl font-semibold">تماس با آکای تراول</a>
        </div>
        <p className="text-xs text-white/60 mt-4">آکای تراول امور درخواست و پیگیری ویزای درمانی و هماهنگی سفر را انجام می‌دهد؛ تشخیص، تجویز و انجام درمان پزشکی بر عهده پزشک و مرکز درمانی دارای صلاحیت است.</p>
      </div>
    </section>
    <section className="max-w-6xl mx-auto px-4 py-12 md:py-16">
      {market && <div className="mb-8"><Link to="/medical-tourism" className="inline-flex items-center gap-2 text-primary-700 text-sm font-semibold"><ArrowLeft size={16}/> مشاهده همه کشورهای هدف</Link><h2 className="text-2xl font-bold mt-5">خدمات هماهنگی برای متقاضیان {market.name}</h2><p className="text-gray-600 leading-8 mt-3">{market.note} زبان ارتباطی قابل برنامه‌ریزی: {market.language}. ارائه خدمات زبانی باید پیش از هر تعهد تأیید شود.</p></div>}
      <div className="grid md:grid-cols-3 gap-5">
        {[{icon:ClipboardList,title:'دریافت درخواست اولیه',text:'ثبت کشور مبدأ، زبان ترجیحی و نوع خدمت موردنظر؛ بدون ارسال اطلاعات پزشکی حساس در پیام عمومی.'},{icon:HeartHandshake,title:'هماهنگی با مرکز درمانی',text:'در صورت امکان، پیگیری ارتباط با مرکز درمانی مستقل برای دریافت نظر و اطلاعات رسمی.'},{icon:Plane,title:'هماهنگی سفر و اقامت',text:'پیگیری سفر، اقامت، ترانسفر و خدمات همراه پس از تأیید طرف‌های ارائه‌دهنده.'}].map((item)=><article key={item.title} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm"><item.icon className="text-primary-700 mb-4" size={30}/><h3 className="font-bold text-gray-900 mb-2">{item.title}</h3><p className="text-sm text-gray-600 leading-7">{item.text}</p></article>)}
      </div>
      <div className="mt-12"><h2 className="text-2xl font-bold mb-3">کشورهای تحت پوشش درخواست</h2><p className="text-gray-600 leading-7 mb-6">این صفحات به معنی وجود نمایندگی محلی یا قرارداد درمانی در کشور مقصد نیستند.</p><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">{markets.map((item)=><Link key={item.slug} to={'/medical-tourism/'+item.slug} className="border border-gray-200 rounded-xl p-4 hover:border-primary-500 hover:bg-primary-50/40"><span className="font-bold text-gray-900">{item.name}</span><span className="block text-xs text-gray-500 mt-1">زبان: {item.language}</span></Link>)}</div></div>
      <div className="mt-12 bg-sand-50 rounded-2xl p-6 md:p-8"><div className="flex items-center gap-3 mb-4"><ShieldCheck className="text-primary-700" size={26}/><h2 className="text-xl font-bold">شفافیت و ایمنی متقاضی</h2></div><ul className="list-disc pr-5 space-y-2 text-sm text-gray-700 leading-7"><li>تشخیص، درمان، هزینه و نتیجه فقط بر عهده پزشک و مرکز درمانی دارای صلاحیت است.</li><li>هیچ نتیجه درمانی یا زمان قطعی پذیرش تضمین نمی‌شود.</li><li>هزینه‌ها فقط پس از تأیید کتبی ارائه‌دهنده مربوط اعلام خواهند شد.</li><li>مدارک و اطلاعات حساس پزشکی را در پیام عمومی واتساپ ارسال نکنید.</li><li>شرایط ویزا و ورود باید پیش از سفر از مراجع رسمی بررسی شوند.</li></ul></div>
      <div className="text-center mt-12"><h2 className="text-2xl font-bold">برای بررسی امکان هماهنگی درخواست خود تماس بگیرید</h2><p className="text-gray-600 mt-3">ابتدا نوع درخواست و کشور مبدأ را اعلام کنید.</p><a href={waLink(context)} target="_blank" rel="nofollow noopener" className="inline-flex items-center gap-2 mt-6 bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-xl"><MessageCircle size={18}/> شروع گفتگو در واتساپ</a></div>
    </section>
  </>;
}
