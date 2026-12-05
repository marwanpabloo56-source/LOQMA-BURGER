import { AlertCircle, Plus } from 'lucide-react';
import { assetUrl } from '../config/restaurant';
import { useCart } from '../context/CartContext';
import { MenuItem } from '../data/menu';

interface MenuItemCardProps {
  item: MenuItem;
  onSelect: (item: MenuItem) => void;
}

export function MenuItemCard({ item, onSelect }: MenuItemCardProps) {
  const { addToCart } = useCart();

  const hasVariants = Boolean(item.variants && item.variants.length > 0);
  const allVariantsUnconfirmed =
    hasVariants && item.variants!.every((v) => !v.orderable);

  const priceDisplay = (() => {
    if (item.price !== null) return `${item.price} ج`;
    if (item.variants && item.variants.length > 0) {
      const prices = item.variants
        .map((v) => v.price)
        .filter((p): p is number => p !== null);
      if (prices.length === 2) return `${prices[0]} / ${prices[1]} ج`;
      if (prices.length > 0) return `${Math.min(...prices)} ج`;
    }
    return 'السعر غير مؤكد';
  })();

  const handlePrimaryAction = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!item.orderable || hasVariants) {
      onSelect(item);
      return;
    }
    if (item.price !== null) {
      addToCart({
        itemId: item.id,
        name: item.name,
        unitPrice: item.price,
        quantity: 1,
        isOfferBundle: Boolean(item.isOfferBundle),
        eligibleForTwoSandwichPromo: Boolean(item.eligibleForTwoSandwichPromo),
        image: item.image,
      });
    }
  };

  return (
    <article
      onClick={() => onSelect(item)}
      className="bg-white rounded-2xl border border-[#E7DEC8] overflow-hidden flex flex-col justify-between transition-all hover:border-[#D4C3A3] hover:shadow-sm cursor-pointer"
    >
      {item.image ? (
        <div className="w-full h-36 bg-[#1B0D09] flex items-center justify-center p-2 overflow-hidden">
          <img
            src={assetUrl(item.image)}
            alt={item.name}
            referrerPolicy="no-referrer"
            className="max-h-full max-w-full object-contain"
          />
        </div>
      ) : null}

      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-1.5">
          <h3 className="font-display text-base sm:text-lg font-extrabold text-[#1C1917] leading-snug">
            {item.name}
          </h3>
          <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed line-clamp-2">
            {item.ingredients}
          </p>
          {allVariantsUnconfirmed && (
            <p className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-[#92400E] pt-0.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>تسمية المقاس تحتاج تأكيد المطعم</span>
            </p>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#F2ECE0]">
          <span className="font-display text-lg font-black text-[#C81E1E] tabular-nums">
            {priceDisplay}
          </span>

          {allVariantsUnconfirmed ? (
            <button
              type="button"
              onClick={handlePrimaryAction}
              className="inline-flex items-center justify-center bg-[#F3ECE0] hover:bg-[#E7DEC8] text-[#57534E] font-bold text-xs px-3.5 min-h-[44px] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              التفاصيل
            </button>
          ) : hasVariants ? (
            <button
              type="button"
              onClick={handlePrimaryAction}
              className="inline-flex items-center justify-center gap-1 bg-[#C81E1E] hover:bg-[#A81818] active:scale-[0.98] text-white font-bold text-xs sm:text-sm px-3.5 min-h-[44px] rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
            >
              <span>اختار المقاس</span>
              <Plus className="w-4 h-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handlePrimaryAction}
              className="inline-flex items-center justify-center gap-1 bg-[#C81E1E] hover:bg-[#A81818] active:scale-[0.98] text-white font-bold text-xs sm:text-sm px-4 min-h-[44px] rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
            >
              <span>أضف</span>
              <Plus className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
