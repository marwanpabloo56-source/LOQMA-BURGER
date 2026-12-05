/**
 * توحيد الحروف العربية للبحث المرن بدون أخطاء الهمزات أو التاء المربوطة
 */
export function normalizeArabic(text: string): string {
  return text
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[\u064B-\u065F]/g, '')
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
    .trim();
}

export function formatPrice(amount: number): string {
  return `${amount} ج`;
}
