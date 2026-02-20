'use client';

import { Select } from '@/components/core/Select';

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
      {/* Desktop: Horizontal Pill Row */}
      <div className="hidden lg:flex lg:flex-row lg:flex-wrap lg:gap-2 lg:justify-center">
        {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`cursor-pointer
                py-2 px-5 rounded-full font-medium transition-all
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

      {/* Mobile/Tablet: Branded Select */}
      <div className="lg:hidden">
        <Select
          value={activeCategory}
          onChange={onCategoryChange}
          options={categories}
          defaultValue="All Projects"
        />
      </div>
    </>
  );
}
