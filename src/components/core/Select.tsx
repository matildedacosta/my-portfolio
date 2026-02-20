'use client';

import { ChevronDown } from 'lucide-react';

interface SelectProps {
  value: string;
  onChange: (value: string) => void;
  options: readonly string[];
  defaultValue?: string;
  className?: string;
}

export function Select({ value, onChange, options, defaultValue, className }: SelectProps) {
  const isActive = defaultValue !== undefined && value !== defaultValue;

  return (
    <div className={`relative w-full ${className ?? ''}`}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full appearance-none bg-surface rounded-xl py-3 px-4 pr-10 font-medium cursor-pointer transition-all border focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent
          ${isActive ? 'border-primary text-primary' : 'border-surface text-black'}
        `}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4">
        <ChevronDown size={18} className={isActive ? 'text-primary' : 'text-black/60'} />
      </div>
    </div>
  );
}
