import { ChevronLeft, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function CartBar() {
  const { totalPiecesCount, subtotal, setIsCartOpen } = useCart();

  if (totalPiecesCount === 0) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 px-3 pb-2.5 pt-1 pointer-events-none">
      <div className="max-w-2xl mx-auto pointer-events-auto">
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="w-full h-14 bg-[#1A0D0A] hover:bg-[#271410] text-white rounded-2xl px-4 shadow-[0_10px_30px_rgba(0,0,0,0.35)] border border-[#3E241C] flex items-center justify-between gap-3 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#C81E1E] flex items-center justify-center shrink-0">
              <ShoppingBag className="w-4 h-4 text-white" aria-hidden="true" />
            </div>
            <div className="text-right min-w-0">
              <div className="text-xs text-[#D6CBB8] tabular-nums">
                {totalPiecesCount} {totalPiecesCount === 1 ? 'قطعة' : 'قطع'} في السلة
              </div>
              <div className="font-display text-base font-black text-white tabular-nums truncate">
                إجمالي الأصناف: {subtotal} ج
              </div>
            </div>
          </div>

          <span className="inline-flex items-center gap-1 bg-[#C81E1E] text-white font-bold text-xs sm:text-sm px-3.5 py-2 rounded-xl whitespace-nowrap shrink-0">
            <span>راجع طلبك</span>
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </span>
        </button>
      </div>
    </div>
  );
}
