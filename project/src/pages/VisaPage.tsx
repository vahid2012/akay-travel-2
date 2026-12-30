import { Link } from 'react-router-dom';
import { ArrowLeft, FileCheck2, Globe2, MessageCircle, Plane } from 'lucide-react';
import SeoHead from '@/components/SeoHead';
import { site, waLink } from '@/data/site';

export default function VisaPage() {
  const title = 'راهنمای ویزا و خدمات هماهنگی سفر | آکای تراول';
  const description = 'راهنمای اولیه ویزا، بررسی شرایط ورود بر اساس کشور و گذرنامه و خدمات هماهنگی سفر آکای تراول؛ با تمرکز ویژه بر ویزای درمانی ایران نوع T.';
  return <>
    <SeoHead title={title} description={description} canonical={site.url + '/visa'} jsonLd={{
      '@context': 'https://schema.org', '@type': 'Service', name: 'راهنمای ویزا و هماهنگی سفر',
      provider: { '@type': 'TravelAgency', name: site.fullName, url: site.url }, areaServed: ['Iraq','Afghanistan','Azerbaijan','Pakistan','Turkey','Armenia','Georgia'], description,
    }} />
    <section className="bg-primary-800 text-white"><div className="max-w-6xl mx-auto px-4 py-14 md:py-20">
      <p className="text-accent-300 font-semibold text-sm mb-3">AKAY TRAVEL · VISA GUIDE</p>
      <h1 className="text-3xl md:text-5xl font-extrabold leading-tight max-w-4xl">راهنمای ویزا و شرایط ورود؛ با تمرکز بر ویزای درمانی ایران</h1>
      <p className="mt-5 max-w-3xl text-white/80 leading-8">پیش از برنامه‌ریزی سفر، نوع گذرنامه، هدف سفر، مدت اقامت و مقررات روز مقصد را بررسی کنید. آکای تراول اطلاعات اولیه و هماهنگی سفر را ارائه می‌کند؛ تصمیم صدور ویزا فقط با مرجع رسمی است.</p>
      <a href={waLink('راهنمای ویزا و شرایط سفر')} target="_blank" rel="nofollow noopener" className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 px-5 py-3 rounded-xl font-bold mt-8"><MessageCircle size={19}/> پرسش درباره شرایط ویزا</a>
    </div></section>
    <section className="max-w-6xl mx-auto px-4 py-12 md:py-16">
      <Link to="/visa/iran-medical" className="block rounded-2xl border-2 border-primary-200 bg-primary-50 p-6 md:p-8 hover:border-primary-500">
        <div className="flex flex-wrap items-center justify-between gap-4"><div><span className="text-primary-700 text-sm font-bold">راهنمای تخصصی</span><h2 className="text-2xl md:text-3xl font-extrabold mt-2">ویزای درمانی ایران (T Visa)</h2><p className="text-gray-600 leading-7 mt-3 max-w-3xl">شرایط اولیه، نامه مرکز درمانی مجاز، مدارک، مراحل ثبت درخواست، تفاوت شرایط کشورها و نکات مربوط به همراه بیمار.</p></div><ArrowLeft className="text-primary-700" size={28}/></div>
      </Link>
      <div className="grid md:grid-cols-3 gap-5 mt-8">
        {[{icon:Globe2,title:'بررسی کشور و گذرنامه',text:'شرایط ورود را بر اساس تابعیت، نوع گذرنامه، محل اقدام و هدف سفر بررسی کنید.'},{icon:FileCheck2,title:'آماده‌سازی مدارک',text:'چک‌لیست رسمی را از سامانه یا نمایندگی مربوط دریافت کنید و اطلاعات را دقیق وارد کنید.'},{icon:Plane,title:'برنامه‌ریزی سفر',text:'پس از روشن شدن وضعیت ورود، برای بلیت، اقامت و ترانسفر برنامه‌ریزی کنید.'}].map((item)=><article key={item.title} className="rounded-2xl border border-gray-100 p-6 shadow-sm"><item.icon className="text-primary-700 mb-4" size={28}/><h3 className="font-bold mb-2">{item.title}</h3><p className="text-sm text-gray-600 leading-7">{item.text}</p></article>)}
      </div>
      <div className="mt-10 rounded-2xl bg-sand-50 p-6"><h2 className="font-bold text-lg">توجه</h2><p className="text-sm text-gray-600 leading-7 mt-2">قوانین ویزا ممکن است تغییر کنند. اطلاعات این صفحه راهنمای عمومی است و تضمین صدور ویزا، اجازه ورود یا مدت اقامت محسوب نمی‌شود. برای تصمیم نهایی به سامانه رسمی و نمایندگی کنسولی مراجعه کنید.</p></div>
    </section>
  </>;
}
