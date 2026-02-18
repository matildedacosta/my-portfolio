'use client';

interface CategoryFilterProps {
  categories: readonly string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export function CategoryFilter({
  categories,
  activeCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  return (
    <>
      {/* Desktop: Vertical Sidebar */}
      <div className="hidden lg:flex lg:flex-col lg:gap-2">
        {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`cursor-pointer 
                w-full text-left py-3 px-4 rounded-lg font-medium transition-all
                ${
                  isActive
                    ? 'bg-primary text-off-white'
                    : 'text-black hover:bg-secondary hover:text-off-white'
                }
              `}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Mobile/Tablet: Horizontal Scrollable */}
      <div className="lg:hidden overflow-x-auto scrollbar-hide">
        <div className="flex gap-3 pb-2">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => onCategoryChange(category)}
                className={`
                  shrink-0 py-2 px-4 rounded-lg font-medium transition-all whitespace-nowrap
                  ${
                    isActive
                      ? 'bg-primary text-off-white'
                      : 'bg-off-white text-black border border-surface hover:border-primary hover:text-primary'
                  }
                `}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
