import { Gift, Plus } from 'lucide-react';
import { assetUrl, RESTAURANT_CONFIG } from '../config/restaurant';
import { useCart } from '../context/CartContext';
import { MenuItem } from '../data/menu';

interface OffersSectionProps {
  posterOffers: MenuItem[];
  onOpenTwoForMini: () => void;
  onInspectItem: (item: MenuItem) => void;
}

export function OffersSection({
  posterOffers,
  onOpenTwoForMini,
  onInspectItem,
}: OffersSectionProps) {
  const { addToCart } = useCart();

  const handleQuickAddOffer = (offer: MenuItem) => {
    if (offer.price === null) return;
    addToCart({
      itemId: offer.id,
      name: offer.name,
      unitPrice: offer.price,
      quantity: 1,
      isOfferBundle: true,
      eligibleForTwoSandwichPromo: false,
      image: offer.image,
    });
  };

  return (
    <section id="offers" aria-labelledby="offers-heading" className="scroll-mt-16 pt-6 pb-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
        <div>
          <h2 id="offers-heading" className="font-display text-2xl sm:text-3xl font-black text-[#1C1917]">
            عروض لقمة
          </h2>
          <p className="text-sm text-[#57534E] mt-1">
            عروض البوستر بأسعارها النهائية — أضف العرض للسلة بضغطة واحدة
          </p>
        </div>
      </div>

      {/* Main Poster Promo: Buy 2 Sandwiches -> Get 1 Mini Burger Free */}
      {RESTAURANT_CONFIG.promo.enabled && (
        <div className="mb-6 rounded-2xl bg-[#1A0D0A] text-white overflow-hidden border border-[#3E241C] shadow-md">
          <div className="grid grid-cols-1 md:grid-cols-12 items-center">
            <div className="md:col-span-8 p-5 sm:p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#FCD34D]">
                <Gift className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{RESTAURANT_CONFIG.promo.title}</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-black text-white leading-snug [text-wrap:balance]">
                {RESTAURANT_CONFIG.promo.description}
              </h3>
              <p className="text-xs sm:text-sm text-[#D6CBB8] leading-relaxed">
                {RESTAURANT_CONFIG.promo.repeatGiftPerPair
                  ? 'الهدية: ١ برجر ميني بسعر ٠ ج مع كل ساندوتشين مؤهلين في طلبك.'
                  : 'الهدية: ١ برجر ميني بسعر ٠ ج للطلب عند اختيار ساندوتشين مؤهلين.'}
                {!RESTAURANT_CONFIG.promo.allowCombineWithBundleOffers &&
                  ' لا يُدمج مع العروض المجمعة.'}
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={onOpenTwoForMini}
                  className="bg-[#C81E1E] hover:bg-[#DC2626] active:scale-[0.98] text-white font-bold text-sm px-5 min-h-[44px] rounded-xl transition-all inline-flex items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                >
                  <span>اختار الساندوتشين</span>
                </button>
              </div>
            </div>
            <div className="md:col-span-4 bg-[#120907] h-44 sm:h-52 md:h-full flex items-center justify-center p-4">
              <img
                src={assetUrl(RESTAURANT_CONFIG.promo.giftImage)}
                alt="برجر ميني مجانًا هدية العرض"
                referrerPolicy="no-referrer"
                className="max-h-40 md:max-h-48 w-auto object-contain rounded-xl"
              />
            </div>
          </div>
        </div>
      )}

      {/* 7 Poster Offers Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {posterOffers.map((offer) => (
          <article
            key={offer.id}
            className="bg-white rounded-2xl border border-[#E7DEC8] overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-md"
          >
            {offer.image ? (
              <button
                type="button"
                onClick={() => onInspectItem(offer)}
                className="w-full h-40 bg-[#1B0D09] flex items-center justify-center overflow-hidden p-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E1E]"
              >
                <img
                  src={assetUrl(offer.image)}
                  alt={offer.name}
                  referrerPolicy="no-referrer"
                  className="max-h-full max-w-full object-contain"
                />
              </button>
            ) : null}

            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <button
                type="button"
                onClick={() => onInspectItem(offer)}
                className="text-right space-y-1 cursor-pointer focus-visible:outline-none"
              >
                <h3 className="font-display text-lg font-extrabold text-[#1C1917] leading-snug">
                  {offer.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                  {offer.ingredients}
                </p>
              </button>

              <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#F2ECE0]">
                <div className="font-display text-xl font-black text-[#C81E1E] tabular-nums">
                  {offer.price} ج
                </div>
                <button
                  type="button"
                  onClick={() => handleQuickAddOffer(offer)}
                  className="inline-flex items-center justify-center gap-1.5 bg-[#C81E1E] hover:bg-[#A81818] active:scale-[0.98] text-white font-bold text-sm px-4 min-h-[44px] rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                >
                  <span>أضف</span>
                  <Plus className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
