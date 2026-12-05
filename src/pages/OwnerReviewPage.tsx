import { AlertTriangle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { RESTAURANT_CONFIG } from '../config/restaurant';
import { OWNER_REVIEW_CHECKLIST } from '../data/menu';

export function OwnerReviewPage() {
  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#1C1917] px-4 sm:px-6 py-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between gap-4 border-b border-[#E6DCCB] pb-4">
          <div>
            <h1 className="font-display text-2xl font-black text-[#1C1917]">
              قائمة مراجعة البيانات لصاحب المطعم
            </h1>
            <p className="text-sm text-[#57534E] mt-1">
              {RESTAURANT_CONFIG.nameAr} — حقول من الصور تحتاج تأكيدًا قبل التفعيل الكامل
            </p>
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 bg-[#C81E1E] text-white text-sm font-bold px-4 min-h-[44px] rounded-xl shrink-0"
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
            <span>العودة للمنيو</span>
          </Link>
        </div>

        <div className="space-y-3">
          {OWNER_REVIEW_CHECKLIST.map((row, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-[#E6DCCB] p-4 sm:p-5 space-y-1.5"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-[#92400E]">
                <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{row.area}</span>
              </div>
              <h2 className="font-display text-base font-extrabold text-[#1C1917]">
                {row.label}
              </h2>
              <p className="text-xs sm:text-sm font-bold text-[#C81E1E]">
                القيمة الظاهرة في المصدر: {row.sourceValue}
              </p>
              <p className="text-sm text-[#57534E] leading-relaxed">
                {row.reason}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-[#1A0D0A] text-[#E7DEC8] rounded-2xl p-5 text-sm space-y-2">
          <div className="font-display font-bold text-white">
            ملفات التعديل السريع:
          </div>
          <p>
            يمكن تعديل رقم واتساب الطلبات وتفعيله (whatsappOrdersConfirmed) والعنوان ومواعيد العمل وقواعد العرض من ملف{' '}
            <code className="text-[#FCD34D]">src/config/restaurant.ts</code>، وتعديل تسميات المقاسات من{' '}
            <code className="text-[#FCD34D]">src/data/menu.ts</code>.
          </p>
        </div>
      </div>
    </div>
  );
}
