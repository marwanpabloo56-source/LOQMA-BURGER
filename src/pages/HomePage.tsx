import { Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { CartBar } from '../components/CartBar';
import { CartDrawer } from '../components/CartDrawer';
import { CategoryStrip } from '../components/CategoryStrip';
import { Footer } from '../components/Footer';
import { Hero } from '../components/Hero';
import { ItemSheet } from '../components/ItemSheet';
import { MenuItemCard } from '../components/MenuItemCard';
import { Navbar } from '../components/Navbar';
import { OffersSection } from '../components/OffersSection';
import { TwoForMiniModal } from '../components/TwoForMiniModal';
import { useCart } from '../context/CartContext';
import { CATEGORIES, CategoryId, MENU_ITEMS, MenuItem } from '../data/menu';
import { normalizeArabic } from '../utils/arabic';

export function HomePage() {
  const { totalPiecesCount, toastMessage } = useCart();
  const [activeCategory, setActiveCategory] = useState<CategoryId>('offers_poster');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [twoForMiniOpen, setTwoForMiniOpen] = useState(false);

  const isProgrammaticScroll = useRef(false);

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    isProgrammaticScroll.current = true;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      isProgrammaticScroll.current = false;
    }, 650);
  };

  const handleSelectCategory = (id: CategoryId) => {
    setActiveCategory(id);
    if (searchQuery) setSearchQuery('');
    const targetId = id === 'offers_poster' ? 'offers' : `cat-${id}`;
    window.requestAnimationFrame(() => scrollToElement(targetId));
  };

  const handleNavigateSection = (sectionId: string) => {
    if (sectionId === 'menu') {
      scrollToElement('menu');
    } else if (sectionId === 'offers') {
      setActiveCategory('offers_poster');
      scrollToElement('offers');
    } else {
      scrollToElement(sectionId);
    }
  };

  // Scroll-spy for category strip synchronization
  useEffect(() => {
    if (searchQuery.trim()) return;

    const handleScroll = () => {
      if (isProgrammaticScroll.current) return;
      const offset = 120;
      let current: CategoryId = 'offers_poster';

      for (const cat of CATEGORIES) {
        const elId = cat.id === 'offers_poster' ? 'offers' : `cat-${cat.id}`;
        const el = document.getElementById(elId);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= offset) {
          current = cat.id;
        }
      }
      setActiveCategory(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [searchQuery]);

  const normalizedQuery = useMemo(() => normalizeArabic(searchQuery), [searchQuery]);

  const filteredItems = useMemo(() => {
    if (!normalizedQuery) return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => {
      const target = normalizeArabic(`${item.name} ${item.ingredients}`);
      return target.includes(normalizedQuery);
    });
  }, [normalizedQuery]);

  const posterOffers = useMemo(
    () => MENU_ITEMS.filter((m) => m.categoryId === 'offers_poster'),
    []
  );

  const regularCategories = useMemo(
    () => CATEGORIES.filter((c) => c.id !== 'offers_poster'),
    []
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE] text-[#1C1917]">
      <Navbar onNavigateSection={handleNavigateSection} />

      <Hero
        onGoToMenu={() => handleNavigateSection('menu')}
        onGoToOffers={() => handleNavigateSection('offers')}
      />

      {/* Sticky horizontal category bar visible from top of menu */}
      <CategoryStrip
        categories={CATEGORIES}
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
      />

      <main id="menu" className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pb-16">
        {/* Search Input */}
        <div className="pt-4 pb-2">
          <div className="relative max-w-xl">
            <Search
              className="w-4 h-4 text-[#78716C] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن برجر، تشكن، باستا، كفتة..."
              aria-label="ابحث في منيو لقمة برجر"
              className="w-full bg-white border border-[#E6DCCB] rounded-xl pr-10 pl-10 min-h-[44px] text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#C81E1E] focus:ring-1 focus:ring-[#C81E1E]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="مسح البحث"
                className="absolute left-1 top-1/2 -translate-y-1/2 min-h-[40px] min-w-[40px] flex items-center justify-center text-[#78716C] hover:text-[#1C1917] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {normalizedQuery ? (
          <section className="pt-4 pb-8" aria-label="نتائج البحث">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl font-black text-[#1C1917]">
                نتائج البحث ({filteredItems.length})
              </h2>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-sm font-bold text-[#C81E1E] hover:underline cursor-pointer"
              >
                عرض المنيو بالكامل
              </button>
            </div>

            {filteredItems.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#E6DCCB] p-8 text-center space-y-2">
                <p className="font-display text-lg font-bold text-[#1C1917]">
                  مفيش أصناف مطابقة لـ «{searchQuery}»
                </p>
                <p className="text-sm text-[#57534E]">
                  جرّب تبحث بكلمة تانية زي برجر، كرسبي، حواوشي، أو باستا.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredItems.map((item) => (
                  <MenuItemCard
                    key={item.id}
                    item={item}
                    onSelect={setSelectedItem}
                  />
                ))}
              </div>
            )}
          </section>
        ) : (
          <>
            <OffersSection
              posterOffers={posterOffers}
              onOpenTwoForMini={() => setTwoForMiniOpen(true)}
              onInspectItem={setSelectedItem}
            />

            <div className="space-y-10 pt-4">
              {regularCategories.map((cat) => {
                const items = MENU_ITEMS.filter((m) => m.categoryId === cat.id);
                return (
                  <section
                    key={cat.id}
                    id={`cat-${cat.id}`}
                    aria-labelledby={`heading-${cat.id}`}
                    className="scroll-mt-16 pt-4 border-t border-[#E6DCCB]"
                  >
                    <div className="mb-4">
                      <h2
                        id={`heading-${cat.id}`}
                        className="font-display text-xl sm:text-2xl font-black text-[#1C1917]"
                      >
                        {cat.title}
                      </h2>
                      {cat.subtitle && (
                        <p className="text-xs sm:text-sm text-[#57534E] mt-1">
                          {cat.subtitle}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {items.map((item) => (
                        <MenuItemCard
                          key={item.id}
                          item={item}
                          onSelect={setSelectedItem}
                        />
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          </>
        )}
      </main>

      <Footer />

      {/* Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed left-1/2 -translate-x-1/2 z-50 bg-[#1A0D0A] text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl shadow-xl border border-[#F59E0B]/40 whitespace-nowrap transition-all ${
            totalPiecesCount > 0 ? 'bottom-20' : 'bottom-5'
          }`}
        >
          {toastMessage}
        </div>
      )}

      <CartBar />

      <ItemSheet item={selectedItem} onClose={() => setSelectedItem(null)} />
      <TwoForMiniModal
        open={twoForMiniOpen}
        onClose={() => setTwoForMiniOpen(false)}
      />
      <CartDrawer />
    </div>
  );
}
