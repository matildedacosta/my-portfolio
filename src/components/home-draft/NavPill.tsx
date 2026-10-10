const VARIANT_CLASSES = {
  default: 'bg-[#FDFDFD]/75',
  inverted: 'bg-[#855866] text-[#FDFDFD]',
};

const SIZE_CLASSES = {
  // The standard nav-link size: bigger, uppercase, wider tracking.
  default:
    'px-2 py-1.5 text-[11px] uppercase tracking-wide shadow-[2px_1px_0_0_#E1D2D6] md:px-2.5 md:py-1.5 md:text-xs md:shadow-[3px_1.5px_0_0_#E1D2D6] lg:px-3 lg:py-2 lg:text-sm lg:shadow-[4px_2px_0_0_#E1D2D6]',
  // Smaller/tighter, normal case — used for the Skills tabs.
  sm: 'px-1.5 py-1 text-[10px] tracking-normal shadow-[1.5px_1px_0_0_#E1D2D6] md:px-2 md:py-1 md:text-[11px] md:shadow-[2px_1px_0_0_#E1D2D6] lg:px-2.5 lg:py-1.5 lg:text-xs lg:shadow-[3px_1.5px_0_0_#E1D2D6]',
};

export function NavPill({
  label,
  icon,
  className = '',
  variant = 'default',
  size = 'default',
  onClick,
  type = 'button',
  disabled = false,
}: {
  label: string;
  /** Optional icon shown before the label (e.g. for the Skills tabs). */
  icon?: React.ReactNode;
  className?: string;
  variant?: keyof typeof VARIANT_CLASSES;
  size?: keyof typeof SIZE_CLASSES;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`whitespace-nowrap rounded-none font-medium transition-opacity hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-50 ${SIZE_CLASSES[size]} ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {icon ? (
        <span className="flex items-center justify-center gap-1.5">
          {icon}
          {label}
        </span>
      ) : (
        label
      )}
    </button>
  );
}
