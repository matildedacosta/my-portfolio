const VARIANT_CLASSES = {
  default: 'bg-[#FDFDFD]/75',
  inverted: 'bg-[#855866] text-[#FDFDFD]',
};

export function NavPill({
  label,
  className = '',
  variant = 'default',
  onClick,
  type = 'button',
  disabled = false,
}: {
  label: string;
  className?: string;
  variant?: keyof typeof VARIANT_CLASSES;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`whitespace-nowrap rounded-none px-2 py-1.5 text-[11px] font-medium uppercase tracking-wide shadow-[2px_1px_0_0_#E1D2D6] transition-opacity hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-50 md:px-2.5 md:py-1.5 md:text-xs md:shadow-[3px_1.5px_0_0_#E1D2D6] lg:px-3 lg:py-2 lg:text-sm lg:shadow-[4px_2px_0_0_#E1D2D6] ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {label}
    </button>
  );
}
