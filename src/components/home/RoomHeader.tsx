import { ChevronLeft, ChevronRight } from 'lucide-react';

type RoomHeaderProps = {
  rootLabel: string;
  currentLabel: string;
  backLabel: string;
  onBack: () => void;
};

// Breadcrumb ("Office > Frontend") on the left, back link on the far right
// (md+ only — on mobile the clickable root of the breadcrumb does the job).
export function RoomHeader({ rootLabel, currentLabel, backLabel, onBack }: RoomHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm font-medium">
        <button
          type="button"
          onClick={onBack}
          className="text-black/60 transition-colors hover:text-black/70"
        >
          {rootLabel}
        </button>
        <ChevronRight size={14} className="shrink-0 text-black/60" aria-hidden="true" />
        <span className="text-[#855866]" aria-current="page">
          {currentLabel}
        </span>
      </nav>
      <button
        type="button"
        onClick={onBack}
        className="ml-auto hidden items-center gap-1 text-sm font-medium text-[#855866] transition-opacity hover:opacity-70 md:flex"
      >
        <ChevronLeft size={16} className="shrink-0" />
        <span>{backLabel}</span>
      </button>
    </div>
  );
}
