import { useParams, Navigate, Link } from 'react-router-dom';
import { Calendar, ArrowLeft } from 'lucide-react';
import SeoHead from '@/components/SeoHead';
import Hero from '@/components/Hero';
import Breadcrumbs, { buildBreadcrumbJsonLd } from '@/components/Breadcrumbs';
import RelatedLinks from '@/components/RelatedLinks';
import CtaBox from '@/components/CtaBox';
import TourCard from '@/components/TourCard';
import HotelCard from '@/components/HotelCard';
import { getBlogPost } from '@/data/blog';
import { getTour } from '@/data/tours';
import { getHotel } from '@/data/hotels';
import { site } from '@/data/site';

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogPost(slug) : undefined;

  if (!post) return <Navigate to="/blog" replace />;

  const breadcrumbItems = [
    { label: 'خانه', to: '/' },
    { label: 'وبلاگ', to: '/blog' },
    { label: post.title },
  ];

  const relatedTourCards = post.relatedTours
    .map((s) => getTour(s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t))
    .slice(0, 2);

  const relatedHotelCards = post.relatedHotels
    .map((s) => getHotel(s))
    .filter((h): h is NonNullable<typeof h> => Boolean(h))
    .slice(0, 1);

  const relatedLinks = [
    ...post.relatedTours.map((t) => {
      const tour = getTour(t);
      return { label: tour?.title || 'تور', to: `/tours/${t}` };
    }),
    ...post.relatedHotels.map((h) => {
      const hotel = getHotel(h);
      return { label: hotel?.title || 'هتل', to: `/hotels/${h}` };
    }),
  ];

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.metaDescription,
      image: post.heroImage,
      datePublished: post.date,
      author: { '@type': 'Organization', name: site.fullName },
      publisher: { '@type': 'Organization', name: site.fullName },
    },
    buildBreadcrumbJsonLd(breadcrumbItems, site.url),
  ];

  return (
    <>
      <SeoHead
        title={post.metaTitle}
        description={post.metaDescription}
        canonical={`${site.url}/blog/${post.slug}`}
        ogImage={post.heroImage}
        jsonLd={jsonLd}
      />

      <Hero title={post.title} subtitle={post.excerpt} image={post.heroImage} />

      <div className="max-w-3xl mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />

        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Calendar size={16} className="text-primary-600" />
          <span>{post.date}</span>
        </div>

        <article className="prose prose-sm max-w-none mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">{post.title}</h1>
          {post.content.split(/\n\n+/).map((block, index) => {
            if (block.startsWith('## ')) {
              return <h2 key={index} className="mt-8 mb-3 text-xl font-bold text-gray-800">{block.slice(3)}</h2>;
            }
            if (block.startsWith('- ')) {
              return <ul key={index} className="my-4 list-disc space-y-2 pr-6 text-gray-600 leading-8">{block.split('\n').map((item) => <li key={item}>{item.replace(/^- /, '')}</li>)}</ul>;
            }
            return <p key={index} className="my-4 text-gray-600 leading-8 whitespace-pre-line">{block}</p>;
          })}
          {post.slug === 'iran-medical-visa-complete-guide' && (
            <div className="mt-8 rounded-2xl border border-primary-100 bg-primary-50 p-6">
              <h2 className="text-lg font-bold text-primary-900">شروع بررسی اولیه درخواست</h2>
              <p className="mt-2 text-sm leading-7 text-gray-700">برای شروع، کشور مبدأ و زبان ترجیحی را اعلام کنید؛ در پیام نخست نیازی به ارسال مدارک پزشکی یا اطلاعات حساس نیست.</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link to="/visa/iran-medical" className="rounded-xl border border-primary-700 px-4 py-2 text-sm font-semibold text-primary-800">راهنمای ویزای درمانی</Link>
                <a href="https://ht.mcth.ir/" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-primary-700 px-4 py-2 text-sm font-semibold text-primary-800">سامانه گردشگری سلامت</a>
                <a href="https://evisatraveller.mfa.ir/en/request/" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-primary-700 px-4 py-2 text-sm font-semibold text-primary-800">سامانه رسمی ویزا</a>
                <a href={site.whatsapp + '?text=' + encodeURIComponent('سلام، برای بررسی اولیه درخواست ویزای درمانی ایران راهنمایی می‌خواهم.')} target="_blank" rel="nofollow noopener" className="rounded-xl bg-green-600 px-4 py-2 text-sm font-bold text-white">گفتگو در واتساپ</a>
              </div>
            </div>
          )}
        </article>

        {/* Related Links */}
        <div className="mb-8">
          <RelatedLinks title="صفحات مرتبط" items={relatedLinks} />
        </div>

        {/* Related Tours */}
        {relatedTourCards.length > 0 && (
          <div className="mb-8">
            <h2 className="font-bold text-gray-800 mb-4 text-lg">تورهای مرتبط</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedTourCards.map((t) => (
                <TourCard key={t.slug} tour={t} />
              ))}
            </div>
          </div>
        )}

        {/* Related Hotels */}
        {relatedHotelCards.length > 0 && (
          <div className="mb-8">
            <h2 className="font-bold text-gray-800 mb-4 text-lg">هتل‌های مرتبط</h2>
            <div className="grid grid-cols-1 gap-6">
              {relatedHotelCards.map((h) => (
                <HotelCard key={h.slug} hotel={h} />
              ))}
            </div>
          </div>
        )}

        <div className="mb-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-primary-700 font-medium text-sm hover:underline"
          >
            <ArrowLeft size={16} />
            بازگشت به وبلاگ
          </Link>
        </div>

        <CtaBox context={post.title} />
      </div>
    </>
  );
}
