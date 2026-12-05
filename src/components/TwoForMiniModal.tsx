import { Check, Gift, Minus, Plus, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { assetUrl, RESTAURANT_CONFIG } from '../config/restaurant';
import { useCart } from '../context/CartContext';
import { MENU_ITEMS, MenuItem } from '../data/menu';

interface TwoForMiniModalProps {
  open: boolean;
  onClose: () => void;
}

export function TwoForMiniModal({ open, onClose }: TwoForMiniModalProps) {
  const { addToCart, showToast } = useCart();

  const eligibleSandwiches = useMemo(
    () =>
      MENU_ITEMS.filter(
        (m) => m.eligibleForTwoSandwichPromo && m.orderable && m.price !== null
      ),
    []
  );

  const [counts, setCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    if (open) setCounts({});
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const selectedList = eligibleSandwiches
    .map((item) => ({ item, qty: counts[item.id] ?? 0 }))
    .filter((entry) => entry.qty > 0);

  const totalSelectedUnits = selectedList.reduce((s, e) => s + e.qty, 0);
  const totalSelectedPrice = selectedList.reduce(
    (s, e) => s + (e.item.price ?? 0) * e.qty,
    0
  );

  const giftsEarned =
    totalSelectedUnits >= 2
      ? RESTAURANT_CONFIG.promo.repeatGiftPerPair
        ? Math.floor(totalSelectedUnits / 2)
        : 1
      : 0;

  const adjust = (id: string, delta: number) => {
    setCounts((prev) => {
      const next = Math.max(0, (prev[id] ?? 0) + delta);
      if (next === 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  };

  const handleConfirm = () => {
    if (totalSelectedUnits < 2) return;
    selectedList.forEach(({ item, qty }) => {
      addToCart({
        itemId: item.id,
        name: item.name,
        unitPrice: item.price!,
        quantity: qty,
        isOfferBundle: false,
        eligibleForTwoSandwichPromo: true,
        image: item.image,
      });
    });
    showToast(
      `تمت إضافة الساندوتشات + ${giftsEarned} ${RESTAURANT_CONFIG.promo.giftItemName} مجانًا`
    );
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="two-for-mini-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-xl bg-[#FAF6EE] rounded-t-3xl sm:rounded-2xl shadow-2xl max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sm:hidden flex justify-center pt-2.5 pb-1">
          <div className="w-10 h-1.5 rounded-full bg-[#D6CBB8]" />
        </div>

        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-5 pt-3 pb-3 border-b border-[#E6DCCB]">
          <div>
            <h2
              id="two-for-mini-title"
              className="font-display text-lg sm:text-xl font-black text-[#1C1917]"
            >
              اختار الساندوتشين للعرض
            </h2>
            <p className="text-xs sm:text-sm text-[#57534E] mt-0.5">
              {RESTAURANT_CONFIG.promo.description}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center text-[#57534E] hover:bg-[#EDE4D3] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sandwich Selector List */}
        <div className="overflow-y-auto px-5 py-4 space-y-3">
          {/* Progress & Gift Preview */}
          <div className="rounded-2xl bg-[#1A0D0A] text-white p-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <img
                src={assetUrl(RESTAURANT_CONFIG.promo.giftImage)}
                alt={RESTAURANT_CONFIG.promo.giftItemName}
                referrerPolicy="no-referrer"
                className="w-14 h-12 object-contain rounded-lg bg-[#120907] shrink-0"
              />
              <div>
                <div className="flex items-center gap-1.5 text-sm font-bold text-[#FCD34D]">
                  <Gift className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{RESTAURANT_CONFIG.promo.giftItemName}</span>
                </div>
                <p className="text-xs text-[#E7DEC8] mt-0.5 tabular-nums">
                  {totalSelectedUnits < 2
                    ? `اخترت ${totalSelectedUnits} من ٢ — باقي ${2 - totalSelectedUnits} لتفعيل الهدية`
                    : `مكتمل (${totalSelectedUnits} ساندوتش) · تحصل على ${giftsEarned} هدية بسعر ٠ ج`}
                </p>
              </div>
            </div>
            <div className="font-display text-base font-black text-[#FCD34D] tabular-nums shrink-0">
              {giftsEarned > 0 ? `${giftsEarned} × 0 ج` : '0 ج'}
            </div>
          </div>

          {/* Eligible Sandwiches */}
          <div className="space-y-2">
            {eligibleSandwiches.map((sandwich: MenuItem) => {
              const qty = counts[sandwich.id] ?? 0;
              return (
                <div
                  key={sandwich.id}
                  className={`flex items-center justify-between gap-3 p-3 rounded-xl border transition-colors ${
                    qty > 0
                      ? 'bg-[#FFF5F5] border-[#C81E1E]'
                      : 'bg-white border-[#E6DCCB]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="font-display font-bold text-sm sm:text-base text-[#1C1917] flex items-center gap-1.5">
                      <span>{sandwich.name}</span>
                      {qty > 0 && (
                        <Check
                          className="w-4 h-4 text-[#C81E1E] shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <div className="text-xs text-[#57534E] line-clamp-1">
                      {sandwich.ingredients}
                    </div>
                    <div className="font-display text-sm font-black text-[#C81E1E] tabular-nums mt-0.5">
                      {sandwich.price} ج
                    </div>
                  </div>

                  <div className="inline-flex items-center border border-[#E6DCCB] rounded-xl bg-white shrink-0">
                    <button
                      type="button"
                      onClick={() => adjust(sandwich.id, -1)}
                      disabled={qty === 0}
                      aria-label={`تقليل ${sandwich.name}`}
                      className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#1C1917] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-7 text-center font-display font-bold text-sm tabular-nums">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => adjust(sandwich.id, 1)}
                      aria-label={`إضافة ${sandwich.name}`}
                      className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#C81E1E] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-xs text-[#78716C] leading-relaxed">
            ملاحظة: ساندوتشات البرجر ذات السعرين غير المسماة المقاس في المنيو معطلة حاليًا لحين تأكيد المطعم.
          </p>
        </div>

        {/* Footer CTA */}
        <div className="border-t border-[#E6DCCB] bg-white px-5 py-3.5">
          <button
            type="button"
            disabled={totalSelectedUnits < 2}
            onClick={handleConfirm}
            className="w-full bg-[#C81E1E] hover:bg-[#A81818] disabled:bg-[#E7DEC8] disabled:text-[#78716C] text-white font-bold text-sm sm:text-base min-h-[48px] px-4 rounded-xl transition-all tabular-nums cursor-pointer disabled:cursor-not-allowed"
          >
            {totalSelectedUnits < 2
              ? `اختار ${2 - totalSelectedUnits} ساندوتش على الأقل`
              : `أضف للسلة (${totalSelectedUnits} ساندوتش + ${giftsEarned} ميني هدية) · ${totalSelectedPrice} ج`}
          </button>
        </div>
      </div>
    </div>
  );
}
