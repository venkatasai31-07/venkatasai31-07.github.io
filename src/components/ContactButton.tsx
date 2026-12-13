interface ContactButtonProps {
  onClick?: () => void;
  label?: string;
}

export function ContactButton({ onClick, label = 'Contact Me' }: ContactButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-full px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base font-medium uppercase tracking-widest text-[#E5E8CE] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
      style={{
        background: 'linear-gradient(135deg, #243323 0%, #3E593B 55%, #5A7957 100%)',
        boxShadow: '0px 8px 20px -6px rgba(36, 51, 35, 0.45)',
        outline: '2px solid #E5E8CE',
        outlineOffset: '-4px',
      }}
    >
      {label}
    </button>
  );
}
