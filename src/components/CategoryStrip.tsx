import { useEffect, useRef } from 'react';
import { MenuCategory, CategoryId } from '../data/menu';

interface CategoryStripProps {
  categories: MenuCategory[];
  activeCategory: CategoryId;
  onSelectCategory: (id: CategoryId) => void;
}

export function CategoryStrip({
  categories,
  activeCategory,
  onSelectCategory,
}: CategoryStripProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Partial<Record<CategoryId, HTMLButtonElement | null>>>({});

  useEffect(() => {
    const activeBtn = btnRefs.current[activeCategory];
    if (activeBtn && containerRef.current) {
      activeBtn.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  }, [activeCategory]);

  return (
    <div
      id="menu-nav"
      className="sticky top-0 z-30 bg-[#FAF6EE]/95 backdrop-blur-md border-b border-[#E6DCCB]"
    >
      <div className="max-w-6xl mx-auto px-3 sm:px-6">
        <div
          ref={containerRef}
          role="tablist"
          aria-label="أقسام المنيو"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar py-2"
        >
          {categories.map((cat) => {
            const isActive = cat.id === activeCategory;
            return (
              <button
                key={cat.id}
                ref={(el) => {
                  btnRefs.current[cat.id] = el;
                }}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`px-3.5 min-h-[40px] rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E1E] ${
                  isActive
                    ? 'bg-[#C81E1E] text-white shadow-sm'
                    : 'bg-white text-[#1C1917] border border-[#E6DCCB] hover:border-[#C81E1E]/40 hover:text-[#C81E1E]'
                }`}
              >
                {cat.title}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
