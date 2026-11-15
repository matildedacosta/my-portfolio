'use client';

import { ChevronDown } from 'lucide-react';

interface SelectProps {
  value: string;
  onChange: (value: string) => void;
  options: readonly string[];
  defaultValue?: string;
  className?: string;
  /** Smaller, light-pink variant (used in the home page's modals). */
  compact?: boolean;
  /** Accessible name, for selects without a visible <label>. */
  ariaLabel?: string;
}

export function Select({
  value,
  onChange,
  options,
  defaultValue,
  className,
  compact,
  ariaLabel,
}: SelectProps) {
  const isActive = defaultValue !== undefined && value !== defaultValue;

  return (
    <div className={`relative w-full ${className ?? ''}`}>
      <select
        value={value}
        aria-label={ariaLabel}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full appearance-none font-medium cursor-pointer transition-all border focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent
          ${
            compact
              ? 'rounded-[8px] border-[#F4EFF1] bg-[#F4EFF1] py-1.5 pl-3 pr-8 text-sm'
              : 'bg-surface rounded-xl py-3 px-4 pr-10'
          }
          ${isActive ? 'border-primary text-primary' : compact ? 'text-black' : 'border-surface text-black'}
        `}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <div
        className={`pointer-events-none absolute inset-y-0 right-0 flex items-center ${
          compact ? 'pr-2.5' : 'pr-4'
        }`}
      >
        <ChevronDown
          size={compact ? 16 : 18}
          className={isActive ? 'text-primary' : 'text-black/60'}
        />
      </div>
    </div>
  );
}
