import { ShoppingBag } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurant';
import { useCart } from '../context/CartContext';

interface NavbarProps {
  onNavigateSection: (sectionId: string) => void;
}

export function Navbar({ onNavigateSection }: NavbarProps) {
  const { totalPiecesCount, subtotal, setIsCartOpen } = useCart();

  return (
    <header className="bg-[#120907] border-b border-white/10 text-[#FAF6EE]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line Brand Title */}
        <a
          href="#/"
          className="font-display text-lg sm:text-xl font-black tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded"
        >
          {RESTAURANT_CONFIG.nameAr}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#E7DEC8]">
          <button
            type="button"
            onClick={() => onNavigateSection('offers')}
            className="hover:text-[#F59E0B] transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
          >
            عروض لقمة
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('menu')}
            className="hover:text-[#F59E0B] transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
          >
            المنيو
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('contact')}
            className="hover:text-[#F59E0B] transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
          >
            العنوان والتواصل
          </button>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="inline-flex items-center gap-2 bg-[#C81E1E] hover:bg-[#A81818] text-white text-xs sm:text-sm font-bold px-3.5 sm:px-4 min-h-[40px] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
          aria-label="افتح سلة الطلبات"
        >
          <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="tabular-nums">
            {totalPiecesCount > 0 ? `السلة (${totalPiecesCount}) · ${subtotal} ج` : 'السلة'}
          </span>
        </button>
      </div>
    </header>
  );
}
