import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, MessageCircle, Menu, X } from 'lucide-react';
import { site, waLink } from '@/data/site';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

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
    <div className="min-h-screen flex flex-col">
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
                <p className="text-[10px] text-gray-500 leading-tight">مجوز رسمی گردشگری</p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              <Link to="/" className={`px-3 py-2 rounded-lg text-sm font-medium ${location.pathname === '/' ? 'text-primary-700 bg-primary-50' : 'text-gray-600 hover:text-primary-700 hover:bg-sand-50'}`}>خانه</Link>
              {[
                { label: 'تورهای خارجی', active: location.pathname.startsWith('/tours'), items: [
                  { label: 'همه تورها', to: '/tours' },
                  { label: 'ایروان', to: '/tours/yerevan' }, { label: 'وان', to: '/tours/van' },
                  { label: 'استانبول', to: '/tours/istanbul' }, { label: 'دبی', to: '/tours/dubai' },
                  { label: 'روسیه', to: '/tours/russia' }, { label: 'ترابزون', to: '/tours/trabzon' },
                  { label: 'باتومی', to: '/tours/batumi' }, { label: 'تفلیس', to: '/tours/tbilisi' },
                  { label: 'باکو', to: '/tours/baku' }, { label: 'اربیل', to: '/tours/erbil' },
                  { label: 'عمان', to: '/tours/oman' }, { label: 'تورهای نوروز و مناسبتی', to: '/tours/nowruz' },
                  { label: 'کریسمس و سال نو', to: '/tours/christmas-newyear' }, { label: 'هالووین', to: '/tours/halloween' },
                ]},
                { label: 'ویزا و سلامت', active: location.pathname.startsWith('/visa') || location.pathname.startsWith('/medical-tourism'), items: [
                  { label: 'راهنمای ویزا', to: '/visa' }, { label: 'ویزای درمانی ایران', to: '/visa/iran-medical' },
                  { label: 'ویزای درمانی عراق', to: '/visa/iran-medical/iraq' }, { label: 'ویزای درمانی افغانستان', to: '/visa/iran-medical/afghanistan' },
                  { label: 'ویزای درمانی پاکستان', to: '/visa/iran-medical/pakistan' }, { label: 'ویزای درمانی آذربایجان', to: '/visa/iran-medical/azerbaijan' },
                  { label: 'ویزای درمانی ترکیه', to: '/visa/iran-medical/turkey' }, { label: 'ویزای درمانی ارمنستان', to: '/visa/iran-medical/armenia' },
                  { label: 'ویزای درمانی گرجستان', to: '/visa/iran-medical/georgia' }, { label: 'مدارک لازم', to: '/visa/iran-medical/documents' },
                  { label: 'هزینه ویزا', to: '/visa/iran-medical/cost' }, { label: 'ویزای همراه بیمار', to: '/visa/iran-medical/companion' },
                  { label: 'گردشگری سلامت', to: '/medical-tourism' }, { label: 'عراق', to: '/medical-tourism/iraq' },
                  { label: 'افغانستان', to: '/medical-tourism/afghanistan' }, { label: 'پاکستان', to: '/medical-tourism/pakistan' },
                  { label: 'آذربایجان', to: '/medical-tourism/azerbaijan' }, { label: 'ترکیه', to: '/medical-tourism/turkey' },
                  { label: 'ارمنستان', to: '/medical-tourism/armenia' }, { label: 'گرجستان', to: '/medical-tourism/georgia' },
                ]},
                { label: 'خدمات سفر', active: location.pathname.startsWith('/hotels') || location.pathname.startsWith('/flights') || location.pathname.startsWith('/taxi'), items: [
                  { label: 'رزرو هتل', to: '/hotels' }, { label: 'هتل وان', to: '/hotels/van' },
                  { label: 'هتل ارومیه', to: '/hotels/urmia' }, { label: 'هتل استانبول', to: '/hotels/istanbul' },
                  { label: 'هتل اربیل', to: '/hotels/erbil' }, { label: 'هتل باکو', to: '/hotels/baku' },
                  { label: 'رزرو گروهی هتل', to: '/hotels/groups' }, { label: 'بلیط هواپیما', to: '/flights' },
                  { label: 'وان به استانبول', to: '/flights/van-istanbul' }, { label: 'استانبول به مقاصد جهان', to: '/flights/istanbul-worldwide' },
                  { label: 'تاکسی ارومیه به فرودگاه وان', to: '/taxi/urmia-van-airport' },
                ]},
              ].map((group) => (
                <div key={group.label} className="relative group">
                  <button type="button" aria-haspopup="true" className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${group.active ? 'text-primary-700 bg-primary-50' : 'text-gray-600 hover:text-primary-700 hover:bg-sand-50'}`}>
                    {group.label} ▾
                  </button>
                  <div className="absolute right-0 top-full hidden group-hover:block group-focus-within:block w-64 max-h-[75vh] overflow-y-auto rounded-xl bg-white shadow-xl border border-sand-100 p-2">
                    {group.items.map((item) => (
                      <Link key={item.to} to={item.to} className={`block rounded-lg px-3 py-2 text-sm ${location.pathname === item.to ? 'text-primary-700 bg-primary-50' : 'text-gray-600 hover:bg-primary-50 hover:text-primary-700'}`}>
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
              <Link to="/blog" className={`px-3 py-2 rounded-lg text-sm font-medium ${location.pathname.startsWith('/blog') ? 'text-primary-700 bg-primary-50' : 'text-gray-600 hover:text-primary-700 hover:bg-sand-50'}`}>مقالات</Link>
              <div className="relative group">
                <button type="button" aria-haspopup="true" className={`px-3 py-2 rounded-lg text-sm font-medium ${['/about','/license','/faq','/contact'].includes(location.pathname) ? 'text-primary-700 bg-primary-50' : 'text-gray-600 hover:text-primary-700 hover:bg-sand-50'}`}>درباره و پشتیبانی ▾</button>
                <div className="absolute left-0 top-full hidden group-hover:block group-focus-within:block w-52 rounded-xl bg-white shadow-xl border border-sand-100 p-2">
                  {[{label:'درباره آکای تراول',to:'/about'},{label:'مجوز فعالیت',to:'/license'},{label:'سوالات متداول',to:'/faq'},{label:'تماس با ما',to:'/contact'}].map(item => <Link key={item.to} to={item.to} className="block rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-primary-50 hover:text-primary-700">{item.label}</Link>)}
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
                href={waLink('خدمات آکای تراول')}
                target="_blank"
                rel="nofollow noopener"
                className="inline-flex items-center gap-1 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold px-3 py-2 rounded-lg transition-colors"
              >
                <MessageCircle size={16} />
                <span className="hidden sm:inline">واتساپ</span>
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
                <Link to="/" className="px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-sand-50">خانه</Link>
                {[
                  { title: 'تورهای خارجی', items: [
                    {label:'همه تورها',to:'/tours'},{label:'ایروان',to:'/tours/yerevan'},{label:'وان',to:'/tours/van'},{label:'استانبول',to:'/tours/istanbul'},{label:'دبی',to:'/tours/dubai'},{label:'روسیه',to:'/tours/russia'},{label:'ترابزون',to:'/tours/trabzon'},{label:'باتومی',to:'/tours/batumi'},{label:'تفلیس',to:'/tours/tbilisi'},{label:'باکو',to:'/tours/baku'},{label:'اربیل',to:'/tours/erbil'},{label:'عمان',to:'/tours/oman'},{label:'نوروز',to:'/tours/nowruz'},{label:'کریسمس و سال نو',to:'/tours/christmas-newyear'},{label:'هالووین',to:'/tours/halloween'}
                  ]},
                  { title: 'ویزا و گردشگری سلامت', items: [
                    {label:'راهنمای ویزا',to:'/visa'},{label:'ویزای درمانی ایران',to:'/visa/iran-medical'},{label:'ویزای درمانی عراق',to:'/visa/iran-medical/iraq'},{label:'ویزای درمانی افغانستان',to:'/visa/iran-medical/afghanistan'},{label:'ویزای درمانی پاکستان',to:'/visa/iran-medical/pakistan'},{label:'ویزای درمانی آذربایجان',to:'/visa/iran-medical/azerbaijan'},{label:'ویزای درمانی ترکیه',to:'/visa/iran-medical/turkey'},{label:'ویزای درمانی ارمنستان',to:'/visa/iran-medical/armenia'},{label:'ویزای درمانی گرجستان',to:'/visa/iran-medical/georgia'},{label:'مدارک لازم',to:'/visa/iran-medical/documents'},{label:'هزینه ویزا',to:'/visa/iran-medical/cost'},{label:'ویزای همراه بیمار',to:'/visa/iran-medical/companion'},{label:'گردشگری سلامت',to:'/medical-tourism'},{label:'عراق',to:'/medical-tourism/iraq'},{label:'افغانستان',to:'/medical-tourism/afghanistan'},{label:'پاکستان',to:'/medical-tourism/pakistan'},{label:'آذربایجان',to:'/medical-tourism/azerbaijan'},{label:'ترکیه',to:'/medical-tourism/turkey'},{label:'ارمنستان',to:'/medical-tourism/armenia'},{label:'گرجستان',to:'/medical-tourism/georgia'}
                  ]},
                  { title: 'خدمات سفر', items: [
                    {label:'رزرو هتل',to:'/hotels'},{label:'هتل وان',to:'/hotels/van'},{label:'هتل ارومیه',to:'/hotels/urmia'},{label:'هتل استانبول',to:'/hotels/istanbul'},{label:'هتل اربیل',to:'/hotels/erbil'},{label:'هتل باکو',to:'/hotels/baku'},{label:'رزرو گروهی هتل',to:'/hotels/groups'},{label:'بلیط هواپیما',to:'/flights'},{label:'وان به استانبول',to:'/flights/van-istanbul'},{label:'استانبول به مقاصد جهان',to:'/flights/istanbul-worldwide'},{label:'تاکسی ارومیه به فرودگاه وان',to:'/taxi/urmia-van-airport'}
                  ]},
                  { title: 'درباره و پشتیبانی', items: [
                    {label:'درباره ما',to:'/about'},{label:'مجوز فعالیت',to:'/license'},{label:'مقالات گردشگری',to:'/blog'},{label:'سوالات متداول',to:'/faq'},{label:'تماس با ما',to:'/contact'}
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
              <p className="text-sm text-gray-400 mb-3">{site.slogan}</p>
              <p className="text-xs text-gray-500 mb-4">{site.license}</p>
              <div className="flex flex-col gap-2 text-sm">
                <a href={`tel:${site.phone}`} className="flex items-center gap-2 hover:text-white">
                  <Phone size={16} className="text-accent-400" />
                  {site.phone}
                </a>
                <a
                  href={waLink('خدمات آکای تراول')}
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
              <h4 className="font-bold text-white mb-3 text-sm">تورهای محبوب</h4>
              <ul className="space-y-2">
                {site.footerLinks.tours.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="text-sm text-gray-400 hover:text-accent-400 transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hotels */}
            <div>
              <h4 className="font-bold text-white mb-3 text-sm">هتل‌ها</h4>
              <ul className="space-y-2">
                {site.footerLinks.hotels.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="text-sm text-gray-400 hover:text-accent-400 transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-bold text-white mb-3 text-sm">شرکت</h4>
              <ul className="space-y-2">
                {site.footerLinks.company.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="text-sm text-gray-400 hover:text-accent-400 transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
                {site.footerLinks.services.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="text-sm text-gray-400 hover:text-accent-400 transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sister Sites */}
          <div className="mt-8 pt-8 border-t border-gray-800">
            <h4 className="font-bold text-white mb-3 text-sm">همکاران ما</h4>
            <div className="flex flex-wrap gap-3">
              {site.sisterSites.map((s) => (
                <a
                  key={s.url}
                  href={s.url}
                  target="_blank"
                  rel="noopener"
                  className="text-xs bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-1.5 rounded-lg transition-colors"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>

          {/* Bottom */}
          <div className="mt-8 pt-6 border-t border-gray-800 text-center text-xs text-gray-500">
            <p>© ۱۴۰۴ {site.fullName} — تمامی حقوق محفوظ است.</p>
            <p className="mt-1">{site.license}</p>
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
          href={waLink('خدمات آکای تراول')}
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
