import type { ComparePair, Device } from '@/types';
import { fridge } from './devices/fridge';
import { washer } from './devices/washer';
import { ac } from './devices/ac';

export const devices: Device[] = [fridge, washer, ac];

export const deviceBySlug = (slug: string): Device | undefined => devices.find((d) => d.slug === slug);

export const comparePairs: ComparePair[] = [
  {
    id: 'cmp-1',
    slug: 'no-frost-vs-direct-cool',
    titleAr: 'نوفروست ضد تبريد مباشر',
    subtitleAr: 'نفس الحجم، تقنيتين مختلفتين في إزالة الرطوبة',
    aNameAr: 'نوفروست',
    bNameAr: 'تبريد مباشر',
    deviceSlug: 'fridge',
    rows: [
      { labelAr: 'مكان المبخر', a: 'مخفي في مجرى هوا منفصل', b: 'ملزوق في جدار الكابينة', better: 'none' },
      { labelAr: 'الرطوبة داخل الكابينة', a: 'أقل، الهوا بيدور جاف', b: 'أعلى، الأكل بيفضل طري', better: 'b' },
      { labelAr: 'التلج', a: 'بيذوب أوتوماتيك بسخان', b: 'بيتجمّع ومحتاج تفريغ يدوي', better: 'a' },
      { labelAr: 'استهلاك الكهربا', a: 'أعلى ١٠-١٥٪ بسبب السخان والمروحة', b: 'أقل', better: 'b' },
      { labelAr: 'توزيع الحرارة', a: 'متساوي بفعل المروحة', b: 'أبرد عند الجدار وأدفأ في النص', better: 'a' },
      { labelAr: 'الصوت', a: 'فيه صوت مروحة مستمر', b: 'أهدى', better: 'b' },
    ],
    verdictAr: 'لو بتخزّن خضار وفاكهة كتير، التبريد المباشر بيحافظ على الرطوبة أحسن. لو مش عايز تفريغ تلج ولا توزيع غير متساوي، النوفروست أنسب ولو استهلاكه أعلى شوية.',
  },
  {
    id: 'cmp-2',
    slug: 'inverter-vs-fixed',
    titleAr: 'ضاغط إنفرتر ضد سرعة ثابتة',
    subtitleAr: 'الفرق مش في التبريد، في طريقة الوصول له',
    aNameAr: 'إنفرتر',
    bNameAr: 'سرعة ثابتة',
    deviceSlug: 'fridge',
    rows: [
      { labelAr: 'طريقة التشغيل', a: 'بيلف بسرعة متغيرة حسب الحمل', b: 'بيشتغل بكامل القدرة ويفصل', better: 'none' },
      { labelAr: 'استهلاك الكهربا', a: 'أقل ٢٥-٤٠٪', b: 'أعلى', better: 'a' },
      { labelAr: 'ثبات الحرارة', a: 'تقلب ±٠.٥°', b: 'تقلب ٢-٣°', better: 'a' },
      { labelAr: 'الصوت', a: 'أهدى، مفيش صوت بدء', b: 'صوت كبسة عند كل بدء', better: 'a' },
      { labelAr: 'تكلفة الإصلاح', a: 'البوردة والضاغط أغلى', b: 'أرخص وأسهل', better: 'b' },
      { labelAr: 'العمر مع تقلب الكهربا', a: 'حساس للجهد المنخفض', b: 'أتحمل', better: 'b' },
    ],
    verdictAr: 'الإنفرتر بيوفر كهربا ويحافظ على الأكل أحسن، بس إصلاحه أغلى وحساس لتقلب الجهد. لو الكهربا عندك بتقطع كتير، السرعة الثابتة أبسط وأرخص في الصيانة.',
  },
  {
    id: 'cmp-3',
    slug: 'front-vs-top-load',
    titleAr: 'تحميل أمامي ضد تحميل علوي',
    subtitleAr: 'نفس الوزن، طريقة حركة مختلفة تمامًا',
    aNameAr: 'تحميل أمامي',
    bNameAr: 'تحميل علوي',
    deviceSlug: 'washer',
    rows: [
      { labelAr: 'حركة الهدوم', a: 'بتترفع وتنزل بالريش', b: 'بتلف حوالين عمود في مية', better: 'none' },
      { labelAr: 'استهلاك المية', a: '٤٠-٥٠ لتر', b: '٨٠-١٢٠ لتر', better: 'a' },
      { labelAr: 'استهلاك الكهربا', a: 'أقل، بيسخّن مية أقل', b: 'أعلى', better: 'a' },
      { labelAr: 'أثر الغسيل على القماش', a: 'ألطف', b: 'أشد شوية', better: 'a' },
      { labelAr: 'مساحة التركيب', a: 'محتاج مساحة قدام للباب', b: 'بيتحط في مكان ضيق', better: 'b' },
      { labelAr: 'سرعة الغسلة', a: 'أطول', b: 'أقصر', better: 'b' },
    ],
    verdictAr: 'التحميل الأمامي بيوفر مية وكهربا وبيلطف القماش، بس محتاج مساحة قدامه وغسلة أطول. التحميل العلوي أسرع وأسهل في التركيب، بس بيستهلك مية أكتر بكتير.',
  },
];
