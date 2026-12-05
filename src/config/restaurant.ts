export interface PromoRulesConfig {
  enabled: boolean;
  title: string;
  description: string;
  giftItemId: string;
  giftItemName: string;
  giftImage: string;
  /** هل تتكرر الهدية مع كل ٢ ساندوتش (مثل ٤ ساندوتشات = ٢ ميني) أم هدية واحدة فقط للطلب؟ */
  repeatGiftPerPair: boolean;
  /** هل يجوز دمج العروض المجمعة (مثل عرض الـ ١٨٠ ج) مع حساب عرض الساندوتشين؟ */
  allowCombineWithBundleOffers: boolean;
}

export interface RestaurantConfig {
  nameAr: string;
  nameEn: string;
  tagline: string;
  address: string;
  /** رقم الواتساب بصيغة دولية بدون + — ظاهر بجانب أيقونة واتساب في المنيو (٠١٢٨٠٥٠٨٤٩٧) */
  whatsappOrdersNumber: string;
  whatsappDisplay: string;
  /**
   * اضبطه على true بعد تأكيد صاحب المطعم أن الرقم مخصص لاستقبال طلبات الواتساب.
   * طول ما هو false سيظهر "واتساب الطلبات غير متاح حاليًا" مع تفعيل نسخ ملخص الطلب.
   */
  whatsappOrdersConfirmed: boolean;
  secondaryPhone: {
    display: string;
    tel: string;
    needsConfirmation: boolean;
    note: string;
  };
  complaintsPhone: {
    display: string;
    tel: string;
  };
  workingHours: string | null;
  workingHoursNote: string;
  deliveryFeeLabel: string;
  subtotalLabel: string;
  promo: PromoRulesConfig;
}

export function assetUrl(path: string): string {
  if (path.startsWith('data:')) return path;
  const base = import.meta.env.BASE_URL || './';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${cleanBase}${cleanPath}`;
}

export const RESTAURANT_CONFIG: RestaurantConfig = {
  nameAr: 'لقمة برجر',
  nameEn: 'LOQMA BURGER',
  tagline: 'ع الفحم · طعم يشبعك من أول لقمة',
  address: '٩٧ ش أحمد عصمت بجوار مدرسة مودرن سكول',
  whatsappOrdersNumber: '201280508497',
  whatsappDisplay: '٠١٢٨٠٥٠٨٤٩٧',
  whatsappOrdersConfirmed: false,
  secondaryPhone: {
    display: '٠١٠٩٠٢٦٧٢٢٩',
    tel: '01090267229',
    needsConfirmation: true,
    note: 'مكتوب بجانب أيقونة اتصال في المنيو — يُرجى تأكيد الرقمين الأخيرين قبل الأخير (٢٢ أم ٣٣).',
  },
  complaintsPhone: {
    display: '٠١١١٠٠٣٥٥٦٦',
    tel: '01110035566',
  },
  workingHours: null,
  workingHoursNote: 'مواعيد العمل غير مذكورة في المنيو أو البوستر — تحتاج تأكيد من صاحب المطعم.',
  deliveryFeeLabel: 'رسوم التوصيل يحددها المطعم',
  subtotalLabel: 'إجمالي الأصناف',
  promo: {
    enabled: true,
    title: 'عرض لقمة برجر الرهيب',
    description: 'اطلب أي ٢ ساندوتش من لقمة برجر واحصل على واحد برجر ميني مجانًا',
    giftItemId: 'promo-mini-burger-gift',
    giftItemName: 'برجر ميني هدية',
    giftImage: 'assets/loqma/mini_gift.jpg',
    repeatGiftPerPair: true,
    allowCombineWithBundleOffers: false,
  },
};
