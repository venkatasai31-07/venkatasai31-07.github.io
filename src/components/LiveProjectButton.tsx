interface LiveProjectButtonProps {
  href: string;
  label?: string;
}

export function LiveProjectButton({ href, label = 'Live Project' }: LiveProjectButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center justify-center rounded-full border-2 border-[#2C3C2B] px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base font-medium uppercase tracking-widest text-[#2C3C2B] transition-colors duration-200 hover:bg-[#789575]/20"
    >
      {label}
    </a>
  );
}
