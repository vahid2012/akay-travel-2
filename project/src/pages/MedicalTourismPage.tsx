import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MessageCircle, Plane, ClipboardList, ShieldCheck, HeartHandshake } from 'lucide-react';
import SeoHead from '@/components/SeoHead';
import { site, waLink } from '@/data/site';
import NotFoundPage from '@/pages/NotFoundPage';
import JourneyProgress from '@/components/JourneyProgress';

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

  const isAz = country === 'azerbaijan';
  const azMarkets = [
    { slug: 'iraq', name: 'İraq', language: 'Ərəb dili' },
    { slug: 'afghanistan', name: 'Əfqanıstan', language: 'Dəri; puştu dili əvvəlcədən razılaşdırılmaqla' },
    { slug: 'azerbaijan', name: 'Azərbaycan', language: 'Azərbaycan dili və rus dili' },
    { slug: 'pakistan', name: 'Pakistan', language: 'Urdu və ingilis dili' },
    { slug: 'turkey', name: 'Türkiyə', language: 'Türkiyə türkcəsi' },
    { slug: 'armenia', name: 'Ermənistan', language: 'Rus dili; erməni dili əvvəlcədən razılaşdırılmaqla' },
    { slug: 'georgia', name: 'Gürcüstan', language: 'Rus dili; gürcü dili əvvəlcədən razılaşdırılmaqla' },
  ];
  const context = isAz
    ? 'Azərbaycandan İrana tibbi səfərin təşkili'
    : market ? 'هماهنگی سفر درمانی از ' + market.name + ' به ایران' : 'گردشگری سلامت و هماهنگی سفر درمانی به ایران';
  const title = context + (isAz ? ' | Akay Travel' : ' | آکای تراول');
  const description = isAz
    ? 'Akay Travel sağlamlıq turizmi lisenziyasına malikdir və rəsmi sağlamlıq turizmi sisteminin üzvüdür. Şirkət tibbi viza müraciətinin təqdim edilməsi və izlənməsi, həmçinin İran səfəri və yerləşmə ilə bağlı koordinasiya xidmətləri göstərir.'
    : market ? `آکای تراول با مجوز گردشگری سلامت و عضویت در سامانه رسمی گردشگری سلامت، درخواست و پیگیری ویزای درمانی متقاضیان ${market.name} و هماهنگی سفر و اقامت به ایران را انجام می‌دهد.` : 'آکای تراول با مجوز گردشگری سلامت و عضویت در سامانه رسمی گردشگری سلامت، امور درخواست و پیگیری ویزای درمانی و هماهنگی سفر و اقامت متقاضیان خارجی را انجام می‌دهد.';

  const az = {
    eyebrow: 'AKAY TRAVEL · SAĞLAMLIQ TURİZMİ',
    heading: 'Azərbaycandan İrana tibbi səfərin təşkili',
    intro: <>Akay Travel sağlamlıq turizmi lisenziyasına malikdir və <a href="https://ht.mcth.ir/" target="_blank" rel="noopener noreferrer" className="underline">rəsmi sağlamlıq turizmi sisteminin</a> üzvüdür. Şirkət müraciətçinin adından tibbi viza müraciətini təqdim edir və onun gedişini izləyir, tibb mərkəzləri ilə əlaqə, səfər, yerləşmə və müşayiət xidmətlərinin koordinasiyasına kömək edir.</>,
    whatsapp: 'WhatsApp-da koordinasiya üçün müraciət edin',
    call: 'Akay Travel ilə əlaqə',
    disclaimer: 'Akay Travel tibbi viza müraciətinin təqdim edilməsi və izlənməsi, eləcə də səfərin koordinasiyası ilə məşğul olur. Diaqnoz, müalicənin təyin edilməsi və tibbi müdaxilə yalnız səlahiyyətli həkim və tibb müəssisəsinin məsuliyyətindədir.',
    allCountries: 'Bütün hədəf ölkələrə baxın',
    servicesTitle: 'Azərbaycanlı müraciətçilər üçün koordinasiya xidmətləri',
    servicesIntro: 'Azərbaycan dilində ünsiyyət və İran səfərinin təşkili üzrə ilkin koordinasiya. Dil dəstəyi hər hansı öhdəlik götürülməzdən əvvəl təsdiqlənməlidir.',
    cards: [
      ['İlkin müraciətin qəbulu', 'Mənşə ölkəsinin, üstünlük verilən dilin və tələb olunan xidmətin qeydiyyatı. Açıq mesajlarda həssas tibbi məlumat göndərməyin.'],
      ['Tibb mərkəzi ilə koordinasiya', 'Mümkün olduqda, rəsmi rəy və məlumat almaq üçün müstəqil tibb müəssisəsi ilə əlaqənin izlənməsi.'],
      ['Səfər və yerləşmənin təşkili', 'Müvafiq xidmət təminatçıları təsdiq etdikdən sonra səfər, yerləşmə, transfer və müşayiət xidmətlərinin koordinasiyası.'],
    ],
    countriesTitle: 'Xidmət göstərilən ölkələr',
    countriesIntro: 'Bu səhifələrin mövcudluğu həmin ölkələrdə yerli nümayəndəliyin və ya tibbi müqavilənin olması demək deyil.',
    language: 'Dil',
    safetyTitle: 'Şəffaflıq və müraciətçinin təhlükəsizliyi',
    safety: [
      'Diaqnoz, müalicə, tibbi xidmətin qiyməti və nəticəsi yalnız səlahiyyətli həkim və tibb müəssisəsinin məsuliyyətindədir.',
      'Müalicə nəticəsinə və ya qəbulun dəqiq müddətinə zəmanət verilmir.',
      'Xərclər yalnız müvafiq xidmət təminatçısının yazılı təsdiqindən sonra bildirilir.',
      'Həssas tibbi sənədləri və məlumatları açıq WhatsApp mesajlarında göndərməyin.',
      'Viza və ölkəyə giriş şərtlərini səfərdən əvvəl rəsmi qurumlardan yoxlayın.',
    ],
    ctaTitle: 'Müraciətinizin koordinasiya imkanını öyrənmək üçün bizimlə əlaqə saxlayın',
    ctaText: 'İlk olaraq müraciətinizin növünü və pasportunuzun ölkəsini bildirin.',
    cta: 'WhatsApp-da söhbətə başlayın',
  };

  const fa = {
    eyebrow: 'AKAY TRAVEL · MEDICAL TOURISM',
    heading: 'گردشگری سلامت؛ هماهنگی سفر درمانی به ایران',
    intro: <>آکای تراول دارای مجوز گردشگری سلامت، عضو <a href="https://ht.mcth.ir/" target="_blank" rel="noopener noreferrer" className="underline">سامانه رسمی گردشگری سلامت</a> است. مجموعه، درخواست و پیگیری ویزای درمانی را از طرف متقاضی انجام می‌دهد و در هماهنگی ارتباط با مراکز درمانی، سفر، اقامت و خدمات همراهی کمک می‌کند.</>,
    whatsapp: 'درخواست هماهنگی در واتساپ',
    call: 'تماس با آکای تراول',
    disclaimer: 'آکای تراول امور درخواست و پیگیری ویزای درمانی و هماهنگی سفر را انجام می‌دهد؛ تشخیص، تجویز و انجام درمان پزشکی بر عهده پزشک و مرکز درمانی دارای صلاحیت است.',
    allCountries: 'مشاهده همه کشورهای هدف',
    servicesTitle: market ? 'خدمات هماهنگی برای متقاضیان ' + market.name : '',
    servicesIntro: market ? market.note + ' زبان ارتباطی قابل برنامه‌ریزی: ' + market.language + '. ارائه خدمات زبانی باید پیش از هر تعهد تأیید شود.' : '',
    cards: [
      ['دریافت درخواست اولیه', 'ثبت کشور مبدأ، زبان ترجیحی و نوع خدمت موردنظر؛ بدون ارسال اطلاعات پزشکی حساس در پیام عمومی.'],
      ['هماهنگی با مرکز درمانی', 'در صورت امکان، پیگیری ارتباط با مرکز درمانی مستقل برای دریافت نظر و اطلاعات رسمی.'],
      ['هماهنگی سفر و اقامت', 'پیگیری سفر، اقامت، ترانسفر و خدمات همراه پس از تأیید طرف‌های ارائه‌دهنده.'],
    ],
    countriesTitle: 'کشورهای تحت پوشش درخواست',
    countriesIntro: 'این صفحات به معنی وجود نمایندگی محلی یا قرارداد درمانی در کشور مقصد نیستند.',
    language: 'زبان',
    safetyTitle: 'شفافیت و ایمنی متقاضی',
    safety: [
      'تشخیص، درمان، هزینه و نتیجه فقط بر عهده پزشک و مرکز درمانی دارای صلاحیت است.',
      'هیچ نتیجه درمانی یا زمان قطعی پذیرش تضمین نمی‌شود.',
      'هزینه‌ها فقط پس از تأیید کتبی ارائه‌دهنده مربوط اعلام خواهند شد.',
      'مدارک و اطلاعات حساس پزشکی را در پیام عمومی واتساپ ارسال نکنید.',
      'شرایط ویزا و ورود باید پیش از سفر از مراجع رسمی بررسی شوند.',
    ],
    ctaTitle: 'برای بررسی امکان هماهنگی درخواست خود تماس بگیرید',
    ctaText: 'ابتدا نوع درخواست و کشور مبدأ را اعلام کنید.',
    cta: 'شروع گفتگو در واتساپ',
  };
  const t = isAz ? az : fa;
  const listedMarkets = isAz ? azMarkets : markets.map((m) => ({ slug: m.slug, name: m.name, language: m.language }));


  const extra = isAz ? {
    processTitle: 'Müraciət prosesi necə işləyir?',
    process: [['İlkin məlumat', 'Pasportunuzun ölkəsini, üstünlük verdiyiniz dili və tələb olunan koordinasiya xidmətini bildirin.'], ['İlkin yoxlama', 'Sorğunuzun əhatə dairəsi, viza ehtiyacı və mümkün addımlar barədə məlumat verilir.'], ['Tibb müəssisəsi ilə əlaqə', 'Mümkün olduqda, müstəqil tibb müəssisəsi ilə əlaqənin koordinasiyası izlənir.'], ['Viza müraciətinin izlənməsi', 'Razılaşdırıldıqda, müraciət sizin adınızdan təqdim edilir və statusu izlənir. Qərarı yalnız səlahiyyətli dövlət orqanı verir.'], ['Səfərin təşkili', 'Təsdiqlənmiş xidmətlər əsasında səfər, yerləşmə və transfer koordinasiya olunur.']],
    includedTitle: 'Hansı məsələlərdə kömək edirik?', included: ['Tibbi səfər sorğusunun ilkin qəbulu', 'Tibbi viza müraciətinin təqdim edilməsi və izlənməsi', 'Müstəqil tibb müəssisələri ilə əlaqənin koordinasiyası', 'Səfər və yaşayış variantları üzrə məlumat və rezervasiya koordinasiyası', 'Mümkün olduqda müşayiət və transfer xidmətləri'],
    excludedTitle: 'Xidmətimizin sərhədləri', excluded: ['Tibbi diaqnoz qoymur, müalicə təyin etmirik və tibbi müdaxilə etmirik.', 'Viza, xəstəxanaya qəbul və müalicə nəticəsinə zəmanət vermirik.', 'Həkim və klinikanın adından tibbi rəy və ya qəbul təsdiqi vermirik.'],
    docsTitle: 'İlk müraciət üçün nə lazımdır?', docs: ['Pasportun verildiyi ölkə', 'Üstünlük verdiyiniz əlaqə dili', 'Əlaqə üçün seçdiyiniz üsul', 'Tələb olunan koordinasiya xidməti barədə qısa məlumat'],
    docsNote: 'İlkin WhatsApp mesajında pasport surəti, analiz, diaqnoz və digər həssas tibbi sənədləri göndərməyin. Zəruri sənədlər yalnız təhlükəsiz kanal razılaşdırıldıqdan sonra istənilə bilər.',
    faqTitle: 'Tez-tez verilən suallar', faq: [['Akay Travel xəstəxana və ya klinikadırmı?', 'Xeyr. Akay Travel tibbi xidmət göstərmir; tibbi səfərin və əlaqələrin koordinasiyasına kömək edən səyahət şirkətidir.'], ['Tibbi viza mütləqdirmi?', 'Bu, vətəndaşlıq, pasport, səfərin məqsədi və qüvvədə olan giriş qaydalarından asılıdır. Hər kəsin T vizasına ehtiyacı olduğunu güman etməyin; rəsmi qaydaları yoxlayın.'], ['Viza mütləq veriləcəkmi?', 'Xeyr. Müraciətin təqdim edilməsi və izlənməsində kömək edirik. Yekun qərarı yalnız səlahiyyətli dövlət orqanı verir.'], ['Müalicənin qiyməti nə qədərdir?', 'Qiyməti tibb müəssisəsi müəyyən edir. Yazılı təsdiq olmadan qiymət və ya nəticə vəd edilmir.'], ['Tibbi sənədləri WhatsApp-a göndərə bilərəmmi?', 'İlkin açıq mesajda həssas məlumat göndərməyin. Lazım gələrsə, təhlükəsiz ötürmə üsulu razılaşdırılacaq.'], ['Ailə üzvüm mənimlə gələ bilərmi?', 'Müşayiətçinin viza və giriş şərtləri ayrıca yoxlanmalıdır. Mümkün koordinasiyanı müraciətdə qeyd edin.']],
    finalTitle: 'İrana tibbi səfər barədə ilkin məlumat alın', finalText: 'Pasportunuzun ölkəsini və üstünlük verdiyiniz dili bildirin. Növbəti addımları izah edəcəyik.'
  } : {
    processTitle: 'درخواست گردشگری سلامت چگونه پیش می‌رود؟',
    process: [['ثبت درخواست اولیه', 'کشور صادرکننده گذرنامه، زبان ترجیحی و نوع هماهنگی موردنیاز را اعلام می‌کنید.'], ['بررسی اولیه شرایط', 'دامنه درخواست، احتمال نیاز به ویزا و گام‌های قابل پیگیری توضیح داده می‌شود.'], ['ارتباط با مرکز درمانی', 'در صورت امکان، هماهنگی ارتباط با مرکز درمانی مستقل برای دریافت اطلاعات رسمی پیگیری می‌شود.'], ['ارائه و پیگیری درخواست ویزا', 'در صورت توافق، درخواست ویزای درمانی از طرف شما ارائه و وضعیت آن پیگیری می‌شود؛ تصمیم نهایی فقط با مرجع رسمی است.'], ['هماهنگی سفر', 'پس از تأیید خدمات از سوی ارائه‌دهندگان مربوط، هماهنگی سفر، اقامت و ترانسفر انجام می‌شود.']],
    includedTitle: 'چه خدماتی را هماهنگ می‌کنیم؟', included: ['دریافت و بررسی اولیه درخواست سفر درمانی', 'ارائه درخواست و پیگیری وضعیت ویزای درمانی از طرف متقاضی', 'هماهنگی ارتباط با مراکز درمانی مستقل', 'اطلاع‌رسانی و هماهنگی گزینه‌های سفر و اقامت', 'هماهنگی خدمات همراهی و ترانسفر در صورت امکان'],
    excludedTitle: 'حدود مسئولیت آکای تراول', excluded: ['ما مرکز درمانی نیستیم و تشخیص، تجویز یا مداخله پزشکی انجام نمی‌دهیم.', 'صدور ویزا، پذیرش بیمارستان یا نتیجه درمان را تضمین نمی‌کنیم.', 'از طرف پزشک یا بیمارستان قیمت، نظر پزشکی یا تأیید پذیرش صادر نمی‌کنیم.'],
    docsTitle: 'برای شروع درخواست چه اطلاعاتی لازم است؟', docs: ['کشور صادرکننده گذرنامه', 'زبان ترجیحی برای ارتباط', 'روش ترجیحی تماس', 'توضیح کوتاه درباره نوع هماهنگی موردنیاز'],
    docsNote: 'در پیام اولیه واتساپ، تصویر گذرنامه، آزمایش‌ها، تشخیص پزشکی یا مدارک حساس را ارسال نکنید. در صورت نیاز، روش امن انتقال مدارک جداگانه هماهنگ خواهد شد.',
    faqTitle: 'پرسش‌های متداول گردشگری سلامت', faq: [['آیا آکای تراول بیمارستان یا مرکز درمانی است؟', 'خیر. آکای تراول ارائه‌دهنده خدمات پزشکی نیست؛ در هماهنگی سفر و ارتباط با ارائه‌دهندگان مستقل خدمات درمانی کمک می‌کند.'], ['آیا همه متقاضیان به ویزای درمانی نوع T نیاز دارند؟', 'خیر، الزام ویزا به تابعیت، گذرنامه، هدف سفر و مقررات جاری ورود بستگی دارد. نباید فرض کرد همه مسافران به ویزای T نیاز دارند؛ شرایط را از مراجع رسمی بررسی کنید.'], ['آیا صدور ویزا تضمین می‌شود؟', 'خیر. آکای تراول درخواست را از طرف متقاضی ارائه و پیگیری می‌کند؛ تصمیم صدور یا رد ویزا فقط با مرجع رسمی ذی‌صلاح است.'], ['هزینه درمان چقدر است؟', 'هزینه را مرکز درمانی تعیین می‌کند. بدون تأیید کتبی، قیمت یا نتیجه درمان اعلام یا تضمین نمی‌شود.'], ['آیا مدارک پزشکی را در واتساپ ارسال کنم؟', 'در پیام عمومی اولیه، مدارک یا اطلاعات حساس پزشکی ارسال نکنید. در صورت نیاز، روش امن انتقال جداگانه هماهنگ می‌شود.'], ['آیا همراه بیمار می‌تواند سفر کند؟', 'شرایط ویزا و ورود همراه باید جداگانه و بر اساس تابعیت و مقررات روز بررسی شود. امکان هماهنگی خدمات همراهی را در درخواست مطرح کنید.']],
    finalTitle: 'برای سفر درمانی به ایران، از کجا شروع کنم؟', finalText: 'کشور صادرکننده گذرنامه و زبان ترجیحی خود را اعلام کنید تا مراحل بعدی درخواست برایتان توضیح داده شود.'
  };
  return <>
    <SeoHead title={title} description={description} canonical={site.url + '/medical-tourism' + (market ? '/' + market.slug : '')} jsonLd={{
      '@context': 'https://schema.org', '@type': 'Service', name: context,
      serviceType: 'Medical travel coordination',
      provider: { '@type': 'TravelAgency', name: site.fullName, url: site.url },
      areaServed: market ? market.en : markets.map((item) => item.en), description,
    }} />
    <section className="bg-primary-800 text-white" lang={isAz ? 'az' : 'fa'} dir={isAz ? 'ltr' : 'rtl'}>
      <div className="max-w-6xl mx-auto px-4 py-14 md:py-20">
        <p className="text-accent-300 text-sm font-semibold mb-3">{t.eyebrow}</p>
        <h1 className="text-3xl md:text-5xl font-extrabold leading-tight max-w-3xl">{isAz ? t.heading : (market ? context : t.heading)}</h1>
        <p className="text-white/80 leading-8 mt-5 max-w-3xl">{t.intro}</p>
        <div className="flex flex-wrap gap-3 mt-8">
          <a href={waLink(context)} target="_blank" rel="nofollow noopener" className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 px-5 py-3 rounded-xl font-bold"><MessageCircle size={19}/>{t.whatsapp}</a>
          <a href={'tel:' + site.phoneIntl} className="inline-flex items-center gap-2 border border-white/40 px-5 py-3 rounded-xl font-semibold">{t.call}</a>
        </div>
        <p className="text-xs text-white/60 mt-4">{t.disclaimer}</p>
      </div>
    </section>
    <JourneyProgress />
    <section className="max-w-6xl mx-auto px-4 py-12 md:py-16" lang={isAz ? 'az' : 'fa'} dir={isAz ? 'ltr' : 'rtl'}>
      {market && <div className="mb-8"><Link to="/medical-tourism" className="inline-flex items-center gap-2 text-primary-700 text-sm font-semibold"><ArrowLeft size={16}/>{t.allCountries}</Link><h2 className="text-2xl font-bold mt-5">{t.servicesTitle}</h2><p className="text-gray-600 leading-8 mt-3">{t.servicesIntro}</p></div>}
      <div className="grid md:grid-cols-3 gap-5">
        {t.cards.map(([heading, body], index) => { const Icon = [ClipboardList, HeartHandshake, Plane][index]; return <article key={heading} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm"><Icon className="text-primary-700 mb-4" size={30}/><h3 className="font-bold text-gray-900 mb-2">{heading}</h3><p className="text-sm text-gray-600 leading-7">{body}</p></article>; })}
      </div>
      <section className="mt-14" aria-labelledby="medical-process"><h2 id="medical-process" className="text-2xl font-bold mb-6">{extra.processTitle}</h2><ol className="grid md:grid-cols-5 gap-4">{extra.process.map(([heading, body], index)=><li key={heading} className="rounded-2xl border border-gray-200 p-5"><span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary-100 text-primary-800 font-bold mb-3">{index+1}</span><h3 className="font-bold mb-2">{heading}</h3><p className="text-sm text-gray-600 leading-7">{body}</p></li>)}</ol></section>
      <section className="mt-14 grid lg:grid-cols-2 gap-6"><div className="rounded-2xl bg-primary-50 p-6"><h2 className="text-xl font-bold mb-4">{extra.includedTitle}</h2><ul className={isAz ? 'list-disc pl-5 space-y-3 text-sm leading-7' : 'list-disc pr-5 space-y-3 text-sm leading-7'}>{extra.included.map((item)=><li key={item}>{item}</li>)}</ul></div><div className="rounded-2xl border border-gray-200 p-6"><h2 className="text-xl font-bold mb-4">{extra.excludedTitle}</h2><ul className={isAz ? 'list-disc pl-5 space-y-3 text-sm leading-7' : 'list-disc pr-5 space-y-3 text-sm leading-7'}>{extra.excluded.map((item)=><li key={item}>{item}</li>)}</ul></div></section>
      <section className="mt-14 rounded-2xl bg-sand-50 p-6 md:p-8"><h2 className="text-2xl font-bold mb-4">{extra.docsTitle}</h2><ul className={isAz ? 'list-disc pl-5 grid sm:grid-cols-2 gap-2 text-sm leading-7' : 'list-disc pr-5 grid sm:grid-cols-2 gap-2 text-sm leading-7'}>{extra.docs.map((item)=><li key={item}>{item}</li>)}</ul><p className="text-sm text-gray-600 leading-7 mt-5">{extra.docsNote}</p></section>
      <section className="mt-14" aria-labelledby="medical-faq"><h2 id="medical-faq" className="text-2xl font-bold mb-6">{extra.faqTitle}</h2><div className="space-y-3">{extra.faq.map(([question, answer])=><details key={question} className="group border border-gray-200 rounded-xl p-5"><summary className="font-bold cursor-pointer list-none flex items-center justify-between gap-4">{question}<span className="text-primary-700 text-xl">+</span></summary><p className="text-sm text-gray-600 leading-8 mt-3">{answer}</p></details>)}</div></section>
      <section className="mt-14 rounded-2xl bg-primary-900 text-white p-7 md:p-10 text-center"><h2 className="text-2xl font-bold">{extra.finalTitle}</h2><p className="text-white/80 leading-8 mt-3">{extra.finalText}</p><a href={waLink(context)} target="_blank" rel="nofollow noopener" className="inline-flex items-center gap-2 mt-6 bg-green-500 hover:bg-green-600 text-white font-bold px-6 py-3 rounded-xl"><MessageCircle size={18}/>{t.cta}</a></section>
      <div className="mt-12"><h2 className="text-2xl font-bold mb-3">{t.countriesTitle}</h2><p className="text-gray-600 leading-7 mb-6">{t.countriesIntro}</p><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">{listedMarkets.map((item)=><Link key={item.slug} to={'/medical-tourism/'+item.slug} className="border border-gray-200 rounded-xl p-4 hover:border-primary-500 hover:bg-primary-50/40"><span className="font-bold text-gray-900">{item.name}</span><span className="block text-xs text-gray-500 mt-1">{t.language}: {item.language}</span></Link>)}</div></div>
      <div className="mt-12 bg-sand-50 rounded-2xl p-6 md:p-8"><div className="flex items-center gap-3 mb-4"><ShieldCheck className="text-primary-700" size={26}/><h2 className="text-xl font-bold">{t.safetyTitle}</h2></div><ul className={isAz ? 'list-disc pl-5 space-y-2 text-sm text-gray-700 leading-7' : 'list-disc pr-5 space-y-2 text-sm text-gray-700 leading-7'}>{t.safety.map((item)=><li key={item}>{item}</li>)}</ul></div>
      <div className="text-center mt-12"><h2 className="text-2xl font-bold">{t.ctaTitle}</h2><p className="text-gray-600 mt-3">{t.ctaText}</p><a href={waLink(context)} target="_blank" rel="nofollow noopener" className="inline-flex items-center gap-2 mt-6 bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-xl"><MessageCircle size={18}/>{t.cta}</a></div>
    </section>
  </>;
}
