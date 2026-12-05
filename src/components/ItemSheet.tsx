import { AlertCircle, Minus, Plus, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { assetUrl } from '../config/restaurant';
import { useCart } from '../context/CartContext';
import { CONFIRMED_ADDONS, ItemVariant, MenuItem } from '../data/menu';

interface ItemSheetProps {
  item: MenuItem | null;
  onClose: () => void;
}

export function ItemSheet({ item, onClose }: ItemSheetProps) {
  const { addToCart } = useCart();

  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null);
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!item) return;
    const firstOrderable = item.variants?.find((v) => v.orderable);
    setSelectedVariantId(firstOrderable ? firstOrderable.id : null);
    setSelectedAddonIds([]);
    setNotes('');
    setQuantity(1);
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  const selectedVariant: ItemVariant | undefined = useMemo(() => {
    if (!item?.variants?.length) return undefined;
    return item.variants.find((v) => v.id === selectedVariantId);
  }, [item, selectedVariantId]);

  if (!item) return null;

  const hasVariants = Boolean(item.variants && item.variants.length > 0);
  const selectedAddons = CONFIRMED_ADDONS.filter((a) =>
    selectedAddonIds.includes(a.id)
  );
  const addonsUnitPrice = selectedAddons.reduce((s, a) => s + a.price, 0);

  const unitPrice = hasVariants
    ? selectedVariant?.price ?? null
    : item.price;

  const canOrder = hasVariants
    ? Boolean(selectedVariant && selectedVariant.orderable && selectedVariant.price !== null)
    : Boolean(item.orderable && item.price !== null);

  const totalPrice = unitPrice !== null ? (unitPrice + addonsUnitPrice) * quantity : 0;

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleConfirm = () => {
    if (!canOrder || unitPrice === null) return;
    addToCart({
      itemId: item.id,
      name: item.name,
      variantId: selectedVariant?.id,
      variantLabel: selectedVariant?.label,
      unitPrice,
      quantity,
      addons: selectedAddons,
      notes,
      isOfferBundle: Boolean(item.isOfferBundle),
      eligibleForTwoSandwichPromo: Boolean(item.eligibleForTwoSandwichPromo),
      image: item.image,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="item-sheet-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg bg-[#FAF6EE] rounded-t-3xl sm:rounded-2xl shadow-2xl max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile drag handle */}
        <div className="sm:hidden flex justify-center pt-2.5 pb-1">
          <div className="w-10 h-1.5 rounded-full bg-[#D6CBB8]" />
        </div>

        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-5 pt-3 pb-3 border-b border-[#E6DCCB]">
          <div>
            <h2
              id="item-sheet-title"
              className="font-display text-xl font-black text-[#1C1917]"
            >
              {item.name}
            </h2>
            {!hasVariants && item.price !== null && (
              <p className="text-sm font-extrabold text-[#C81E1E] tabular-nums mt-0.5">
                {item.price} ج
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center text-[#57534E] hover:bg-[#EDE4D3] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-5 py-4 space-y-5">
          {item.image && (
            <div className="w-full h-44 bg-[#1B0D09] rounded-2xl flex items-center justify-center p-3 overflow-hidden">
              <img
                src={assetUrl(item.image)}
                alt={item.name}
                referrerPolicy="no-referrer"
                className="max-h-full max-w-full object-contain"
              />
            </div>
          )}

          {/* Full Ingredients */}
          <div className="space-y-1">
            <h3 className="text-xs font-bold text-[#78716C]">المكونات والتفاصيل</h3>
            <p className="text-sm text-[#1C1917] leading-relaxed">
              {item.ingredients}
            </p>
          </div>

          {/* Variants / Sizes */}
          {hasVariants && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#1C1917]">اختار المقاس</h3>
                {item.needsReview && (
                  <span className="text-xs font-medium text-[#92400E]">
                    بانتظار تأكيد التسمية
                  </span>
                )}
              </div>

              <div className="space-y-2">
                {item.variants!.map((variant) => {
                  const isSelected = selectedVariantId === variant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      disabled={!variant.orderable}
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`w-full flex items-center justify-between gap-3 px-4 min-h-[48px] rounded-xl border text-right transition-all ${
                        !variant.orderable
                          ? 'bg-[#F3ECE0] border-[#E6DCCB] text-[#78716C] opacity-80 cursor-not-allowed'
                          : isSelected
                          ? 'bg-[#FFF5F5] border-[#C81E1E] text-[#1C1917] ring-1 ring-[#C81E1E] cursor-pointer'
                          : 'bg-white border-[#E6DCCB] text-[#1C1917] hover:border-[#C81E1E]/50 cursor-pointer'
                      }`}
                    >
                      <span className="text-sm font-bold">{variant.label}</span>
                      <span className="font-display text-base font-black tabular-nums text-[#C81E1E]">
                        {variant.price !== null ? `${variant.price} ج` : 'غير مقروء'}
                      </span>
                    </button>
                  );
                })}
              </div>

              {item.reviewReason && (
                <div className="flex items-start gap-2 rounded-xl bg-[#FEF3C7] border border-[#F59E0B]/40 p-3 text-xs text-[#92400E] leading-relaxed">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item.reviewReason}</span>
                </div>
              )}
            </div>
          )}

          {/* Confirmed Addons Only */}
          {CONFIRMED_ADDONS.length > 0 ? (
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-[#1C1917]">إضافات مؤكدة</h3>
              <div className="space-y-2">
                {CONFIRMED_ADDONS.map((addon) => {
                  const checked = selectedAddonIds.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`w-full flex items-center justify-between px-4 min-h-[44px] rounded-xl border text-sm transition-colors cursor-pointer ${
                        checked
                          ? 'bg-[#FFF5F5] border-[#C81E1E] font-bold'
                          : 'bg-white border-[#E6DCCB]'
                      }`}
                    >
                      <span>{addon.name}</span>
                      <span className="tabular-nums text-[#C81E1E] font-bold">
                        +{addon.price} ج
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}

          {/* Notes */}
          <div className="space-y-1.5">
            <label
              htmlFor="item-notes"
              className="block text-sm font-bold text-[#1C1917]"
            >
              ملاحظاتك للمطعم
            </label>
            <textarea
              id="item-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="مثال: بدون بصل، صوص زيادة على جنب..."
              className="w-full rounded-xl bg-white border border-[#E6DCCB] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#C81E1E] focus:ring-1 focus:ring-[#C81E1E]"
            />
          </div>
        </div>

        {/* Sticky Footer Action */}
        <div className="border-t border-[#E6DCCB] bg-white px-5 py-3.5 flex items-center gap-3">
          {canOrder ? (
            <>
              {/* Quantity Stepper */}
              <div className="inline-flex items-center border border-[#E6DCCB] rounded-xl bg-[#FAF6EE] shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="تقليل الكمية"
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#1C1917] hover:text-[#C81E1E] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center font-display font-black text-base tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="زيادة الكمية"
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#1C1917] hover:text-[#C81E1E] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleConfirm}
                className="flex-1 bg-[#C81E1E] hover:bg-[#A81818] active:scale-[0.98] text-white font-bold text-sm sm:text-base min-h-[48px] px-4 rounded-xl transition-all tabular-nums cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
              >
                أضف للسلة · {totalPrice} ج
              </button>
            </>
          ) : (
            <button
              type="button"
              disabled
              className="w-full bg-[#E7DEC8] text-[#57534E] font-bold text-sm min-h-[48px] px-4 rounded-xl cursor-not-allowed"
            >
              غير متاح للطلب لحين تأكيد تسمية المقاس
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
