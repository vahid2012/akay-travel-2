
interface SisterSite {
  name: string;
  url: string;
}

export const site = {
  name: 'آکای تراول',
  fullName: 'آژانس مسافرتی آکای تراول',
  license: 'دارای مجوز رسمی گردشگری',

  phone: '09143403431',
  phoneIntl: '+989143403431',

  officePhone: '04433465524',
  officePhoneIntl: '+984433465524',

  whatsapp: 'https://wa.me/989143403431',

  location: 'ارومیه، ایران',
  slogan: 'برنامه‌ریزی و خدمات سفر از ارومیه',
  url: 'https://turmur.ir',
  email: 'info@akaytravel.ir',

  description:
    'آکای تراول، آژانس مسافرتی در ارومیه؛ ارائه خدمات تورهای خارجی، رزرو هتل، تهیه بلیط هواپیما و ترانسفر ارومیه به فرودگاه وان. مشاوره و رزرو تلفنی و واتساپ.',

  sameAs: [
    'https://instagram.com/akaytravel',
    'https://t.me/akaytravel',
  ],

  sisterSites: [] as SisterSite[],

  navigation: [
    { label: 'خانه', to: '/' },
    { label: 'تورهای خارجی', to: '/tours' },
    { label: 'ویزا و ویزای درمانی ایران', to: '/visa' },
    { label: 'گردشگری سلامت', to: '/medical-tourism' },
    { label: 'رزرو هتل', to: '/hotels' },
    { label: 'بلیط هواپیما', to: '/flights' },
    { label: 'تاکسی ارومیه به وان', to: '/taxi/urmia-van-airport' },
    { label: 'درباره ما', to: '/about' },
    { label: 'مجوز', to: '/license' },
    { label: 'وبلاگ', to: '/blog' },
    { label: 'سوالات متداول', to: '/faq' },
    { label: 'تماس با ما', to: '/contact' },
  ],

  footerLinks: {
    tours: [
      { label: 'تور ایروان', to: '/tours/yerevan' },
      { label: 'تور وان', to: '/tours/van' },
      { label: 'تور استانبول', to: '/tours/istanbul' },
      { label: 'تور دبی', to: '/tours/dubai' },
      { label: 'تور روسیه', to: '/tours/russia' },
      { label: 'تور ترابزون', to: '/tours/trabzon' },
    ],

    hotels: [
      { label: 'رزرو هتل وان', to: '/hotels/van' },
      { label: 'رزرو هتل ارومیه', to: '/hotels/urmia' },
      { label: 'رزرو هتل استانبول', to: '/hotels/istanbul' },
      { label: 'رزرو هتل اربیل', to: '/hotels/erbil' },
      { label: 'رزرو هتل باکو', to: '/hotels/baku' },
      { label: 'رزرو گروهی هتل', to: '/hotels/groups' },
    ],

    services: [
      { label: 'بلیط وان به استانبول', to: '/flights/van-istanbul' },
      {
        label: 'بلیط استانبول به مقاصد بین‌المللی',
        to: '/flights/istanbul-worldwide',
      },
      {
        label: 'تاکسی ارومیه به فرودگاه وان',
        to: '/taxi/urmia-van-airport',
      },
    ],

    company: [
      { label: 'درباره آکای تراول', to: '/about' },
      { label: 'مجوز فعالیت', to: '/license' },
      { label: 'مقالات گردشگری', to: '/blog' },
      { label: 'گردشگری سلامت', to: '/medical-tourism' },
      { label: 'راهنمای ویزا و ویزای درمانی ایران', to: '/visa' },
      { label: 'ویزای درمانی ایران (نوع T)', to: '/visa/iran-medical' },
      { label: 'ویزای درمانی عراق', to: '/visa/iran-medical/iraq' },
      { label: 'ویزای درمانی افغانستان', to: '/visa/iran-medical/afghanistan' },
      { label: 'ویزای درمانی پاکستان', to: '/visa/iran-medical/pakistan' },
      { label: 'ویزای درمانی آذربایجان', to: '/visa/iran-medical/azerbaijan' },
      { label: 'ویزای درمانی ترکیه', to: '/visa/iran-medical/turkey' },
      { label: 'ویزای درمانی ارمنستان', to: '/visa/iran-medical/armenia' },
      { label: 'ویزای درمانی گرجستان', to: '/visa/iran-medical/georgia' },
      { label: 'مدارک ویزای درمانی', to: '/visa/iran-medical/documents' },
      { label: 'هزینه ویزای درمانی', to: '/visa/iran-medical/cost' },
      { label: 'ویزای همراه بیمار', to: '/visa/iran-medical/companion' },
      { label: 'سوالات متداول', to: '/faq' },
      { label: 'تماس با ما', to: '/contact' },
    ],
  },
};

export const sisterSitesByRoute: Record<
  string,
  { name: string; url: string } | undefined
> = {
  '/tours/yerevan': {
    name: 'خدمات تخصصی سفر به ایروان',
    url: 'https://yerevantours.ir',
  },
  '/tours/istanbul': {
    name: 'خدمات سفر استانبول',
    url: 'https://istanbulservice.ir',
  },
  '/tours/van': {
    name: 'اقامت در وان',
    url: 'https://hoteltural.ir',
  },
  '/hotels/erbil': {
    name: 'هتل اربیل',
    url: 'https://hotelerbil.ir',
  },
  '/hotels/van': {
    name: 'هتل تورال',
    url: 'https://hoteltural.ir',
  },
  '/hotels/urmia': {
    name: 'هتل ارومیه',
    url: 'https://hotelurmia.ir',
  },
};

export function waLink(context: string): string {
  return `${site.whatsapp}?text=${encodeURIComponent(
    `سلام، درباره ${context} از آکای تراول سوال دارم.`
  )}`;
}
