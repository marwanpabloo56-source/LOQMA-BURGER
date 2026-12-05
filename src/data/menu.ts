export type CategoryId =
  | 'offers_poster'
  | 'menu_offers'
  | 'new_loqma'
  | 'beef_burgers'
  | 'chicken_burgers'
  | 'sandwiches'
  | 'fries'
  | 'pasta'
  | 'meals';

export interface MenuCategory {
  id: CategoryId;
  title: string;
  subtitle?: string;
}

export interface ItemVariant {
  id: string;
  label: string;
  price: number | null;
  orderable: boolean;
  needsReview?: boolean;
  reviewReason?: string;
}

export interface AddonOption {
  id: string;
  name: string;
  price: number;
}

export interface MenuItem {
  id: string;
  categoryId: CategoryId;
  name: string;
  ingredients: string;
  /** السعر الثابت في حالة وجود سعر واحد مؤكد */
  price: number | null;
  /** اختيارات الأحجام أو القطع في حالة تعدد الأسعار */
  variants?: ItemVariant[];
  /** مسار الصورة المحلية إن توفرت بجودة واضحة من المصدر */
  image?: string;
  /** هل هو عرض مجمع من البوستر أو المنيو */
  isOfferBundle?: boolean;
  /** هل يدخل الساندوتش ضمن عرض اختيار الساندوتشين + ميني هدية */
  eligibleForTwoSandwichPromo?: boolean;
  /** ملاحظات مراجعة للبيانات غير المؤكدة من المصدر */
  needsReview?: boolean;
  reviewReason?: string;
  /** هل الصنف قابل للطلب حاليًا (بعض المقاسات غير مسماة في المنيو معطلة لحين التأكيد) */
  orderable: boolean;
}

export const CATEGORIES: MenuCategory[] = [
  { id: 'offers_poster', title: 'عروض لقمة', subtitle: 'عروض البوستر المجمعة بأسعارها النهائية' },
  { id: 'menu_offers', title: 'عروض التوفير', subtitle: 'باكدجات الكومبو والتوفير من المنيو' },
  { id: 'new_loqma', title: 'نيو لقمة برجر', subtitle: 'إصدارات دبل ميكس الجديدة' },
  { id: 'beef_burgers', title: 'برجر اللحم', subtitle: 'ساندوتشات البرجر اللحم الصافي' },
  { id: 'chicken_burgers', title: 'برجر التشكن', subtitle: 'ساندوتشات صدور الدجاج المقرمش' },
  { id: 'sandwiches', title: 'سندوتشات لقمة', subtitle: 'شيش طاووق، كفتة وحواوشي' },
  { id: 'fries', title: 'البطاطس', subtitle: 'باكت بطاطس وصوص الشيدر' },
  { id: 'pasta', title: 'باستا وريد صوص', subtitle: 'طواجن الباستا، الإسباجتي والأرز' },
  { id: 'meals', title: 'وجبات لقمة', subtitle: 'جميع الوجبات تحتوي على: أرز - بطاطس - تومية - كلوسلو - خبز - طحينة' },
];

/**
 * الإضافات المؤكدة فقط من الصور المرفقة.
 * لا توجد إضافات مدفوعة مستقلة مذكورة في المنيو المرفق، لذا القائمة فارغة بدون تخمين.
 */
export const CONFIRMED_ADDONS: AddonOption[] = [];

const UNCONFIRMED_SIZE_REASON =
  'السعران مقروءان من المنيو ولكن تسمية المقاس (مثل سنجل/دبل أو وسط/كبير) غير مكتوبة في المصدر — معطّل لحين تأكيد المطعم.';

const BASE_MENU_ITEMS: MenuItem[] = [
  // 1. عروض لقمة (من البوستر)
  {
    id: 'offer-3-classic',
    categoryId: 'offers_poster',
    name: '٣ ساندوتش كلاسيك',
    ingredients: '٣ ساندوتش برجر كلاسيك — السعر شامل العرض كامل',
    price: 180,
    isOfferBundle: true,
    orderable: true,
  },
  {
    id: 'offer-3-cheese-burger',
    categoryId: 'offers_poster',
    name: '٣ ساندوتش برجر جبنة',
    ingredients: '٣ ساندوتش برجر جبنة — السعر شامل العرض كامل',
    price: 240,
    image: 'assets/loqma/hero_burger.jpg',
    isOfferBundle: true,
    orderable: true,
  },
  {
    id: 'offer-3-crispy',
    categoryId: 'offers_poster',
    name: '٣ ساندوتش كرسبي مقرمش',
    ingredients: '٣ ساندوتش تشكن كرسبي مقرمش — السعر شامل العرض كامل',
    price: 230,
    image: 'assets/loqma/crispy_burger.jpg',
    isOfferBundle: true,
    orderable: true,
  },
  {
    id: 'offer-3-kofta',
    categoryId: 'offers_poster',
    name: '٣ صاروخ كفتة',
    ingredients: '٣ ساندوتش صاروخ كفتة — السعر شامل العرض كامل',
    price: 120,
    isOfferBundle: true,
    orderable: true,
  },
  {
    id: 'offer-3-hawawshi',
    categoryId: 'offers_poster',
    name: '٣ حواوشي جبنة',
    ingredients: '٣ حواوشي بالجبنة — السعر شامل العرض كامل',
    price: 120,
    isOfferBundle: true,
    orderable: true,
  },
  {
    id: 'offer-3-shish',
    categoryId: 'offers_poster',
    name: '٣ شيش طاووق',
    ingredients: '٣ ساندوتش شيش طاووق — السعر شامل العرض كامل',
    price: 150,
    isOfferBundle: true,
    orderable: true,
  },
  {
    id: 'offer-4-syrian-fries',
    categoryId: 'offers_poster',
    name: '٤ بطاطس سوري',
    ingredients: '٤ علب بطاطس سوري — السعر شامل العرض كامل',
    price: 100,
    image: 'assets/loqma/fries_box.jpg',
    isOfferBundle: true,
    orderable: true,
  },

  // 2. عروض التوفير (من صفحة المنيو الأولى - العمود الأيمن)
  {
    id: 'menu-offer-tawfeer',
    categoryId: 'menu_offers',
    name: 'عرض التوفير',
    ingredients: '٣ برجر جبنة + ١ برجر ميني + بطاطس',
    price: 300,
    isOfferBundle: true,
    orderable: true,
  },
  {
    id: 'menu-offer-sahab',
    categoryId: 'menu_offers',
    name: 'عرض الصحاب',
    ingredients: '٢ برجر كلاسيك + ٢ تشكن كرسبي + ٤ بيج كولا + بطاطس',
    price: 350,
    isOfferBundle: true,
    orderable: true,
  },
  {
    id: 'menu-offer-moallem',
    categoryId: 'menu_offers',
    name: 'عرض المعلم',
    ingredients: '١ برجر كلاسيك + ١ تشكن كرسبي + برجر ميني + بطاطس',
    price: 230,
    isOfferBundle: true,
    orderable: true,
  },
  {
    id: 'menu-offer-combo',
    categoryId: 'menu_offers',
    name: 'عرض الكومبو',
    ingredients: 'برجر محشي جبنة وبسطرمة + بيج كولا + بطاطس',
    price: 135,
    isOfferBundle: true,
    orderable: true,
  },
  {
    id: 'menu-offer-wahsh',
    categoryId: 'menu_offers',
    name: 'عرض الوحش',
    ingredients: 'برجر نيو دبل + تشكن برجر دبل + بيج كولا + بطاطس',
    price: 295,
    isOfferBundle: true,
    orderable: true,
  },

  // 3. نيو لقمة برجر
  {
    id: 'new-mix-cheese-double',
    categoryId: 'new_loqma',
    name: 'ميكس جبنة دبل',
    ingredients: 'برجر محشي جبنة + كرسبي + بطاطس + بيج كولا',
    price: 180,
    isOfferBundle: true,
    orderable: true,
  },
  {
    id: 'new-mix-classic-double',
    categoryId: 'new_loqma',
    name: 'ميكس كلاسيك دبل',
    ingredients: 'برجر كلاسيك + كرسبي + بطاطس + بيج كولا',
    price: 160,
    isOfferBundle: true,
    orderable: true,
  },

  // 4. برجر اللحم (صفحة المنيو الثانية - النصف الأيمن من اليمين لليسار)
  {
    id: 'beef-loqma-burger',
    categoryId: 'beef_burgers',
    name: 'لقمة برجر',
    ingredients: 'لحم صافي محشي جبنة - كابوتشا - طماطم - بصل - خيار - صوص VIP',
    price: null,
    variants: [
      { id: 'v1', label: 'اختيار ١ (تسمية المقاس غير مؤكدة)', price: 95, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
      { id: 'v2', label: 'اختيار ٢ (تسمية المقاس غير مؤكدة)', price: 160, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
    ],
    needsReview: true,
    reviewReason: UNCONFIRMED_SIZE_REASON,
    orderable: false,
  },
  {
    id: 'beef-bacon',
    categoryId: 'beef_burgers',
    name: 'لقمة برجر بيكون',
    ingredients: 'لحم صافي محشي جبنة - كابوتشا - طماطم - بصل - خيار - شريحة بيف بيكون',
    price: null,
    variants: [
      { id: 'v1', label: 'اختيار ١ (تسمية المقاس غير مؤكدة)', price: 110, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
      { id: 'v2', label: 'اختيار ٢ (تسمية المقاس غير مؤكدة)', price: 170, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
    ],
    needsReview: true,
    reviewReason: UNCONFIRMED_SIZE_REASON,
    orderable: false,
  },
  {
    id: 'beef-mozzarella-sticks',
    categoryId: 'beef_burgers',
    name: 'لقمة برجر موتزاريلا إستيكس',
    ingredients: 'لحم صافي محشي جبنة - كابوتشا - طماطم - بصل - خيار - موتزاريلا إستيكس - صوص شيدر',
    price: null,
    variants: [
      { id: 'v1', label: 'اختيار ١ (تسمية المقاس غير مؤكدة)', price: 110, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
      { id: 'v2', label: 'اختيار ٢ (تسمية المقاس غير مؤكدة)', price: 170, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
    ],
    needsReview: true,
    reviewReason: UNCONFIRMED_SIZE_REASON,
    orderable: false,
  },
  {
    id: 'beef-akeela',
    categoryId: 'beef_burgers',
    name: 'لقمة برجر الأكيلة',
    ingredients: '(دبل برجر) لحم صافي - كابوتشا - طماطم - خيار - بصل - صوص البيج تيستي',
    price: 140,
    eligibleForTwoSandwichPromo: true,
    orderable: true,
  },
  {
    id: 'beef-mini',
    categoryId: 'beef_burgers',
    name: 'لقمة ميني برجر',
    ingredients: 'برجر لحم صافي - كابوتشا - طماطم - خيار مخلل - بصل - كاتشب',
    price: 60,
    eligibleForTwoSandwichPromo: true,
    orderable: true,
  },
  {
    id: 'beef-mushroom',
    categoryId: 'beef_burgers',
    name: 'لقمة برجر صوص المشروم',
    ingredients: 'برجر لحم صافي - كابوتشا - طماطم - بصل - صوص الشيدر - خيار - صوص المشروم',
    price: null,
    variants: [
      { id: 'v1', label: 'اختيار ١ (تسمية المقاس غير مؤكدة)', price: 85, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
      { id: 'v2', label: 'اختيار ٢ (تسمية المقاس غير مؤكدة)', price: 150, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
    ],
    needsReview: true,
    reviewReason: UNCONFIRMED_SIZE_REASON,
    orderable: false,
  },
  {
    id: 'beef-onion',
    categoryId: 'beef_burgers',
    name: 'لقمة برجر صوص انيون',
    ingredients: 'برجر لحم صافي - كابوتشا - طماطم - خيار مخلل - صوص بصل مكرمل',
    price: null,
    variants: [
      { id: 'v1', label: 'اختيار ١ (تسمية المقاس غير مؤكدة)', price: 85, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
      { id: 'v2', label: 'اختيار ٢ (تسمية المقاس غير مؤكدة)', price: 150, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
    ],
    needsReview: true,
    reviewReason: UNCONFIRMED_SIZE_REASON,
    orderable: false,
  },
  {
    id: 'beef-new',
    categoryId: 'beef_burgers',
    name: 'لقمة برجر نيو',
    ingredients: 'لحم صافي محشي جبنة وبسطرمة - كابوتشا - طماطم - خيار مخلل - بصل - صوص الشيدر - صوص بيج ماك',
    price: null,
    variants: [
      { id: 'v1', label: 'اختيار ١ (تسمية المقاس غير مؤكدة)', price: 110, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
      { id: 'v2', label: 'اختيار ٢ (تسمية المقاس غير مؤكدة)', price: 170, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
    ],
    needsReview: true,
    reviewReason: UNCONFIRMED_SIZE_REASON,
    orderable: false,
  },
  {
    id: 'beef-hot',
    categoryId: 'beef_burgers',
    name: 'لقمة هوت برجر',
    ingredients: 'برجر لحم صافي - كابوتشا - طماطم - خيار مخلل - بصل - هالبينو - صوص سويت تشيلي',
    price: null,
    variants: [
      { id: 'v1', label: 'اختيار ١ (تسمية المقاس غير مؤكدة)', price: 85, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
      { id: 'v2', label: 'اختيار ٢ (تسمية المقاس غير مؤكدة)', price: 150, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
    ],
    needsReview: true,
    reviewReason: UNCONFIRMED_SIZE_REASON,
    orderable: false,
  },
  {
    id: 'beef-bbq',
    categoryId: 'beef_burgers',
    name: 'لقمة برجر باربيكيو',
    ingredients: 'برجر لحم صافي - كابوتشا - طماطم - خيار مخلل - بصل - صوص الباربيكيو',
    price: null,
    variants: [
      { id: 'v1', label: 'اختيار ١ (تسمية المقاس غير مؤكدة)', price: 85, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
      { id: 'v2', label: 'اختيار ٢ (تسمية المقاس غير مؤكدة)', price: 160, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
    ],
    needsReview: true,
    reviewReason: UNCONFIRMED_SIZE_REASON,
    orderable: false,
  },

  // 5. برجر التشكن (صفحة المنيو الثانية - النصف الأيسر من اليمين لليسار)
  {
    id: 'chicken-bacon',
    categoryId: 'chicken_burgers',
    name: 'لقمة تشكن بيكون',
    ingredients: 'صدور الدجاج المقرمش - كابوتشا - طماطم - خيار مخلل - شريحة بيف بيكون',
    price: null,
    variants: [
      { id: 'v1', label: 'اختيار ١ (تسمية المقاس غير مؤكدة)', price: 105, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
      { id: 'v2', label: 'اختيار ٢ (تسمية المقاس غير مؤكدة)', price: 160, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
    ],
    needsReview: true,
    reviewReason: UNCONFIRMED_SIZE_REASON,
    orderable: false,
  },
  {
    id: 'chicken-ranch',
    categoryId: 'chicken_burgers',
    name: 'لقمة تشكن رانش',
    ingredients: 'صدور الدجاج المقرمش - كابوتشا - خيار مخلل - طماطم - صوص الرانش - أصابع الموتزاريلا ستكس',
    price: null,
    variants: [
      { id: 'v1', label: 'اختيار ١ (تسمية المقاس غير مؤكدة)', price: 105, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
      { id: 'v2', label: 'اختيار ٢ (تسمية المقاس غير مؤكدة)', price: 160, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
    ],
    needsReview: true,
    reviewReason: UNCONFIRMED_SIZE_REASON,
    orderable: false,
  },
  {
    id: 'chicken-double',
    categoryId: 'chicken_burgers',
    name: 'لقمة تشكن دبل',
    ingredients: 'صدور الدجاج المقرمش - كابوتشا - خيار مخلل - طماطم - صوص لقمة المميز',
    price: 150,
    image: 'assets/loqma/crispy_burger.jpg',
    eligibleForTwoSandwichPromo: true,
    orderable: true,
  },
  {
    id: 'chicken-jalapeno',
    categoryId: 'chicken_burgers',
    name: 'لقمة تشكن هالبينو',
    ingredients: 'صدور الدجاج المقرمش - كابوتشا - طماطم - هالبينو - صوص شيلي - باربيكيو صوص',
    price: null,
    variants: [
      { id: 'v1', label: 'اختيار ١ (تسمية المقاس غير مؤكدة)', price: 95, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
      { id: 'v2', label: 'اختيار ٢ (تسمية المقاس غير مؤكدة)', price: 150, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
    ],
    needsReview: true,
    reviewReason: UNCONFIRMED_SIZE_REASON,
    orderable: false,
  },
  {
    id: 'chicken-burger',
    categoryId: 'chicken_burgers',
    name: 'لقمة تشكن برجر',
    ingredients: 'لحم الدجاج الصافي بالكورن فليكس - كابوتشا - طماطم - خيار مخلل - صوص الرانش',
    price: null,
    variants: [
      { id: 'v1', label: 'اختيار ١ (تسمية المقاس غير مؤكدة)', price: 85, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
      { id: 'v2', label: 'اختيار ٢ (تسمية المقاس غير مؤكدة)', price: 140, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
    ],
    needsReview: true,
    reviewReason: UNCONFIRMED_SIZE_REASON,
    orderable: false,
  },
  {
    id: 'chicken-crispy-supreme',
    categoryId: 'chicken_burgers',
    name: 'لقمة كرسبي (سوبر سوبريم)',
    ingredients: 'صدور الدجاج المقرمش - كابوتشا - طماطم - خيار مخلل - شريحة تركي مدخن - صوص كوكتيل',
    price: null,
    variants: [
      { id: 'v1', label: 'اختيار ١ (تسمية المقاس غير مؤكدة)', price: 100, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
      { id: 'v2', label: 'اختيار ٢ (تسمية المقاس غير مؤكدة)', price: 155, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
    ],
    needsReview: true,
    reviewReason: UNCONFIRMED_SIZE_REASON,
    orderable: false,
  },
  {
    id: 'chicken-zinger-fire',
    categoryId: 'chicken_burgers',
    name: 'لقمة زنجر فاير',
    ingredients: 'صدور الدجاج المقرمش الحار - كابوتشا - طماطم - خيار مخلل - شريحة تركي مدخن - صوص كوكتيل',
    price: null,
    variants: [
      { id: 'v1', label: 'اختيار ١ (تسمية المقاس غير مؤكدة)', price: 100, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
      { id: 'v2', label: 'اختيار ٢ (تسمية المقاس غير مؤكدة)', price: 155, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
    ],
    needsReview: true,
    reviewReason: UNCONFIRMED_SIZE_REASON,
    orderable: false,
  },
  {
    id: 'chicken-regular',
    categoryId: 'chicken_burgers',
    name: 'لقمة تشكن عادي',
    ingredients: 'صدور الدجاج المقرمش - كابوتشا - طماطم - خيار مخلل - صوص لقمة المميز',
    price: null,
    variants: [
      { id: 'v1', label: 'اختيار ١ (تسمية المقاس غير مؤكدة)', price: 95, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
      { id: 'v2', label: 'اختيار ٢ (تسمية المقاس غير مؤكدة)', price: 150, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
    ],
    needsReview: true,
    reviewReason: UNCONFIRMED_SIZE_REASON,
    orderable: false,
  },
  {
    id: 'chicken-vip',
    categoryId: 'chicken_burgers',
    name: 'لقمة VIP',
    ingredients: 'شريحة ورك دجاج بالتتبيلة المميزة - كابوتشا - طماطم - خيار مخلل - صوص الشيدر - صوص VIP',
    price: null,
    variants: [
      { id: 'v1', label: 'اختيار ١ (تسمية المقاس غير مؤكدة)', price: 105, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
      { id: 'v2', label: 'اختيار ٢ (تسمية المقاس غير مؤكدة)', price: 160, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
    ],
    needsReview: true,
    reviewReason: UNCONFIRMED_SIZE_REASON,
    orderable: false,
  },
  {
    id: 'chicken-mini',
    categoryId: 'chicken_burgers',
    name: 'لقمة ميني تشكن',
    ingredients: 'قطعة استربس - كابوتشا - طماطم - خيار مخلل - كاتشب - مايونيز',
    price: 70,
    eligibleForTwoSandwichPromo: true,
    orderable: true,
  },

  // 6. سندوتشات لقمة برجر
  {
    id: 'sw-shish-tawook',
    categoryId: 'sandwiches',
    name: 'سندوتش شيش طاووق',
    ingredients: 'شيش طاووق مشوي على طريقة لقمة',
    price: 80,
    eligibleForTwoSandwichPromo: true,
    orderable: true,
  },
  {
    id: 'sw-kofta',
    categoryId: 'sandwiches',
    name: 'سندوتش كفتة',
    ingredients: 'كفتة مشوية على الفحم',
    price: 60,
    eligibleForTwoSandwichPromo: true,
    orderable: true,
  },
  {
    id: 'sw-hawawshi-plain',
    categoryId: 'sandwiches',
    name: 'حواوشي سادة',
    ingredients: 'حواوشي لحم مفروم متبل',
    price: 50,
    eligibleForTwoSandwichPromo: true,
    orderable: true,
  },
  {
    id: 'sw-hawawshi-cheese',
    categoryId: 'sandwiches',
    name: 'حواوشي جبنة',
    ingredients: 'حواوشي لحم مفروم بالجبنة السايحة',
    price: 50,
    eligibleForTwoSandwichPromo: true,
    orderable: true,
  },
  {
    id: 'sw-hawawshi-sausage',
    categoryId: 'sandwiches',
    name: 'حواوشي سجق',
    ingredients: 'حواوشي سجق بالتتبيلة الخاصة',
    price: 60,
    eligibleForTwoSandwichPromo: true,
    orderable: true,
  },

  // 7. بطاطس لقمة برجر
  {
    id: 'fries-packet',
    categoryId: 'fries',
    name: 'باكت بطاطس',
    ingredients: 'باكت بطاطس مقرمشة',
    price: 25,
    image: 'assets/loqma/fries_box.jpg',
    orderable: true,
  },
  {
    id: 'fries-cheddar',
    categoryId: 'fries',
    name: 'باكت بطاطس بصوص الشيدر',
    ingredients: 'باكت بطاطس مغطاة بصوص الشيدر الدافئ',
    price: 35,
    orderable: true,
  },

  // 8. باستا وريد صوص
  {
    id: 'pasta-negresco',
    categoryId: 'pasta',
    name: 'باستا نجرسكو',
    ingredients: 'طاجن باستا نجرسكو بالفرن',
    price: 85,
    orderable: true,
  },
  {
    id: 'pasta-bechamel-meat',
    categoryId: 'pasta',
    name: 'بشاميل لحمة مفرومة',
    ingredients: 'طاجن مكرونة بشاميل باللحمة المفرومة',
    price: null,
    variants: [
      { id: 'v1', label: 'اختيار ١ (تسمية المقاس غير مؤكدة)', price: 40, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
      { id: 'v2', label: 'اختيار ٢ (تسمية المقاس غير مؤكدة)', price: 70, orderable: false, needsReview: true, reviewReason: UNCONFIRMED_SIZE_REASON },
    ],
    needsReview: true,
    reviewReason: UNCONFIRMED_SIZE_REASON,
    orderable: false,
  },
  {
    id: 'pasta-cherry',
    categoryId: 'pasta',
    name: 'تشيري باستا',
    ingredients: 'باستا تشيري بالصوص المميز',
    price: 80,
    orderable: true,
  },
  {
    id: 'pasta-alfredo',
    categoryId: 'pasta',
    name: 'الفريدو',
    ingredients: 'باستا بصوص الفريدو الكريمي',
    price: 90,
    orderable: true,
  },
  {
    id: 'pasta-chicken-alfredo',
    categoryId: 'pasta',
    name: 'تشكن الفريدو',
    ingredients: 'باستا بصوص الفريدو الكريمي مع قطع الدجاج',
    price: 120,
    orderable: true,
  },
  {
    id: 'red-spaghetti-bolognese',
    categoryId: 'pasta',
    name: 'سباجتي بولونيز (ريد صوص)',
    ingredients: 'سباجتي بالصوص الأحمر واللحم المفروم',
    price: 70,
    orderable: true,
  },
  {
    id: 'red-spaghetti-veg',
    categoryId: 'pasta',
    name: 'سباجتي خضروات (ريد صوص)',
    ingredients: 'سباجتي بالصوص الأحمر والخضروات',
    price: 55,
    orderable: true,
  },
  {
    id: 'red-penne-strips-pane',
    categoryId: 'pasta',
    name: 'بنا ستريس أو بانية (ريد صوص)',
    ingredients: 'مكرونة بنا بالصوص الأحمر مع ستريس أو بانية',
    price: 120,
    orderable: true,
  },
  {
    id: 'red-penne-shish',
    categoryId: 'pasta',
    name: 'بنا شيش طاووق (ريد صوص)',
    ingredients: 'مكرونة بنا بالصوص الأحمر مع قطع الشيش طاووق',
    price: 130,
    orderable: true,
  },
  {
    id: 'red-spaghetti-pane',
    categoryId: 'pasta',
    name: 'سباجتي بانية (ريد صوص)',
    ingredients: 'سباجتي بالصوص الأحمر مع دجاج بانية',
    price: 140,
    orderable: true,
  },
  {
    id: 'red-spaghetti-plain',
    categoryId: 'pasta',
    name: 'اسباجتي سادة (ريد صوص)',
    ingredients: 'اسباجتي بالصوص الأحمر السادة',
    price: 35,
    orderable: true,
  },
  {
    id: 'rice-basmati-strips',
    categoryId: 'pasta',
    name: 'أرز بسمتي بقطع الإستربس',
    ingredients: 'أرز بسمتي مبهر مع قطع الاستربس المقرمشة',
    price: 75,
    needsReview: true,
    reviewReason: 'الرقم ٧٥ ج متداخل قليلًا مع السهم الدائري في صورة المنيو — يُرجى التأكيد من صاحب المطعم.',
    orderable: true,
  },

  // 9. وجبات لقمة برجر
  {
    id: 'meal-crispy',
    categoryId: 'meals',
    name: 'وجبة كرسبي',
    ingredients: 'قطع دجاج كرسبي مقرمش · تحتوي الوجبة على: أرز - بطاطس - تومية - كلوسلو - خبز - طحينة',
    price: null,
    variants: [
      { id: '3pcs', label: '٣ قطع', price: 115, orderable: true },
      { id: '5pcs', label: '٥ قطع', price: 145, orderable: true },
    ],
    orderable: true,
  },
  {
    id: 'meal-zinger',
    categoryId: 'meals',
    name: 'وجبة زنجر',
    ingredients: 'قطع دجاج زنجر حار · تحتوي الوجبة على: أرز - بطاطس - تومية - كلوسلو - خبز - طحينة',
    price: null,
    variants: [
      { id: '3pcs', label: '٣ قطع', price: 115, orderable: true },
      { id: '5pcs', label: '٥ قطع', price: 145, orderable: true },
    ],
    orderable: true,
  },
  {
    id: 'meal-kofta',
    categoryId: 'meals',
    name: 'وجبة كفتة',
    ingredients: 'وجبة كفتة مشوية · تحتوي على: أرز - بطاطس - تومية - كلوسلو - خبز - طحينة',
    price: 105,
    orderable: true,
  },
  {
    id: 'meal-mix-kofta-shish',
    categoryId: 'meals',
    name: 'وجبة ميكس كفتة + شيش',
    ingredients: 'كفتة مشوية + شيش طاووق · تحتوي على: أرز - بطاطس - تومية - كلوسلو - خبز - طحينة',
    price: 120,
    orderable: true,
  },
  {
    id: 'meal-pane',
    categoryId: 'meals',
    name: 'وجبة بانيه',
    ingredients: 'دجاج بانيه مقرمش · تحتوي على: أرز - بطاطس - تومية - كلوسلو - خبز - طحينة',
    price: 120,
    orderable: true,
  },
  {
    id: 'meal-mix-strips-kofta',
    categoryId: 'meals',
    name: 'وجبة ميكس استربس + كفتة',
    ingredients: 'قطع استربس + كفتة مشوية · تحتوي على: أرز - بطاطس - تومية - كلوسلو - خبز - طحينة',
    price: 135,
    orderable: true,
  },
];

export interface ReviewChecklistItem {
  area: string;
  label: string;
  sourceValue: string;
  reason: string;
}

export const OWNER_REVIEW_CHECKLIST: ReviewChecklistItem[] = [
  {
    area: 'أحجام برجر اللحم والتشكن (١٦ صنف)',
    label: 'تسميات المقاسات غير مكتوبة في المنيو',
    sourceValue: 'مثل: ٩٥ / ١٦٠ ج، ١١٠ / ١٧٠ ج، ٨٥ / ١٥٠ ج، ١٠٥ / ١٦٠ ج، ١٠٠ / ١٥٥ ج',
    reason: 'كل كارت يطبع سعرين بدون كتابة اسم المقاس (مثل سنجل / دبل أو وسط / كبير) — تم تعطيل الطلب لهذه الاختيارات لحين التأكيد.',
  },
  {
    area: 'باستا: بشاميل لحمة مفرومة',
    label: 'تسمية الحجم غير مكتوبة بجانب السعرين',
    sourceValue: '٤٠ ج / ٧٠ ج',
    reason: 'السعران واضحان ولكن اسم المقاس (صغير/كبير أو وسط/كبير) غير مكتوب — تم تعطيل الطلب لحين التأكيد.',
  },
  {
    area: 'أرز بسمتي بقطع الإستربس',
    label: 'تأكيد السعر المطبوع داخل السهم',
    sourceValue: '٧٥ ج',
    reason: 'السهم الدائري يلامس أعلى الرقم ٧٥ قليلًا — يُرجى التأكيد أن السعر ٧٥ ج.',
  },
  {
    area: 'التواصل والواتساب',
    label: 'تأكيد رقم طلبات الواتساب وتاريخ المنيو',
    sourceValue: '٠١٢٨٠٥٠٨٤٩٧ (عليه أيقونة واتساب)',
    reason: 'مؤكد كرقم واتساب على المنيو ولكن بدون نص صريح "لطلبات الأونلاين"، لذا تم تفعيل النسخ المباشر وتعطيل الإرسال التلقائي لحين التأكيد في الإعدادات.',
  },
  {
    area: 'الهاتف الثانوي',
    label: 'مراجعة رقم الاتصال المطبوع',
    sourceValue: '٠١٠٩٠٢٦٧٢٢٩',
    reason: 'الرقمان قبل الأخير في الصورة (٢٢ أم ٣٣) يحتاجان تأكيدًا من صاحب المطعم.',
  },
  {
    area: 'مواعيد العمل ورسوم التوصيل',
    label: 'بيانات غير موجودة في الصور الثلاث',
    sourceValue: 'غير مذكورة',
    reason: 'يُرجى إضافة ساعات العمل ورسوم التوصيل حسب المنطقة في ملف الإعدادات.',
  },
];

import { PHOTOS } from './photos';

const PHOTO_FOR_ITEM: Record<string, string> = {"offer-3-classic": "beef_classic", "beef-loqma-burger": "beef_classic", "beef-onion": "beef_classic", "beef-new": "beef_classic", "beef-hot": "beef_classic", "beef-akeela": "beef_classic", "beef-bacon": "beef_bacon", "beef-mozzarella-sticks": "beef_mozz", "beef-mushroom": "beef_mushroom", "beef-bbq": "beef_bbq", "beef-mini": "mini_burgers", "chicken-mini": "mini_burgers", "chicken-bacon": "chicken_crispy", "chicken-ranch": "chicken_crispy", "chicken-burger": "chicken_crispy", "chicken-crispy-supreme": "chicken_crispy", "chicken-regular": "chicken_crispy", "chicken-vip": "chicken_crispy", "chicken-zinger-fire": "chicken_zinger", "chicken-jalapeno": "chicken_zinger", "offer-3-shish": "shish", "sw-shish-tawook": "shish", "offer-3-kofta": "kofta", "sw-kofta": "kofta", "offer-3-hawawshi": "hawawshi", "sw-hawawshi-plain": "hawawshi", "sw-hawawshi-cheese": "hawawshi", "sw-hawawshi-sausage": "hawawshi", "fries-cheddar": "cheddar_fries", "menu-offer-tawfeer": "combo", "menu-offer-sahab": "combo", "menu-offer-moallem": "combo", "menu-offer-combo": "combo", "menu-offer-wahsh": "combo", "new-mix-cheese-double": "combo", "new-mix-classic-double": "combo", "pasta-negresco": "pasta_white", "pasta-bechamel-meat": "pasta_white", "pasta-cherry": "pasta_white", "pasta-alfredo": "pasta_white", "pasta-chicken-alfredo": "pasta_white", "red-spaghetti-bolognese": "pasta_red", "red-spaghetti-veg": "pasta_red", "red-spaghetti-pane": "pasta_red", "red-spaghetti-plain": "pasta_red", "red-penne-strips-pane": "penne_red", "red-penne-shish": "penne_red", "rice-basmati-strips": "rice_strips", "meal-crispy": "meal_crispy", "meal-zinger": "meal_crispy", "meal-pane": "meal_crispy", "meal-mix-strips-kofta": "meal_crispy", "meal-kofta": "meal_kofta", "meal-mix-kofta-shish": "meal_kofta"};

export const MENU_ITEMS: MenuItem[] = BASE_MENU_ITEMS.map((item) => {
  if (item.image) return item;
  const key = PHOTO_FOR_ITEM[item.id] || 'combo';
  return { ...item, image: PHOTOS[key] };
});
