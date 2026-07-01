import { ArrowRight, SlidersHorizontal, Search } from 'lucide-react';
import { ATELIER_CATEGORIES } from '../../../config/constants.ts';
import type { AtelierCategory } from '../../../config/constants.ts';

interface ProductFilterBarProps {
  activeCategory: AtelierCategory;
  onCategoryChange: (category: AtelierCategory) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSearchSubmit: () => void;
}

export default function ProductFilterBar({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  onSearchSubmit
}: ProductFilterBarProps) {
  return (
    <div className="border-b border-[#EAE4D5] pb-6 mb-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
      
      {/* Category Nav Matrix */}
      <div className="flex items-center space-x-2 overflow-x-auto scrollbar-none pb-2 lg:pb-0">
        <SlidersHorizontal size={12} className="text-[#4A4A4A] mr-2 flex-shrink-0" />
        {ATELIER_CATEGORIES.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`text-[11px] tracking-widest uppercase py-1.5 px-3 transition-luxury flex-shrink-0 rounded-none border ${
              activeCategory === category.id
                ? 'bg-[#1E1E1E] text-[#FFFFFF] border-[#1E1E1E] font-medium'
                : 'text-[#4A4A4A]/70 border-transparent hover:text-[#1E1E1E] hover:border-[#EAE4D5]'
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* Real-time Filter Input Box */}
      <div className="relative w-full lg:w-96">
        <div className="rounded-full border border-[#EAE4D5] bg-white px-4 py-3 shadow-sm flex items-center gap-3">
          <span className="text-[#4A4A4A]/50">
            <Search size={16} strokeWidth={1.5} />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                onSearchSubmit();
              }
            }}
            placeholder="SEARCH COLLECTIONS..."
            className="w-full bg-transparent text-sm tracking-wider text-[#1E1E1E] placeholder-[#4A4A4A]/30 font-light outline-none uppercase"
          />
          <button
            type="button"
            onClick={onSearchSubmit}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F4F4F1] text-[#1E1E1E] transition hover:bg-[#E9E9E4]"
            aria-label="Search"
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
      
    </div>
  );
}