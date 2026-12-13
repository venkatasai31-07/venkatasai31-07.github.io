import { useEffect } from 'react';
import { ArrowUpRight, Github, Linkedin, Mail, Phone, X } from 'lucide-react';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Contact Penumudi Venkata Sai"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-50 grid place-items-center bg-[#182117]/75 p-5 backdrop-blur-md"
    >
      <div className="relative w-full max-w-lg rounded-[32px] border-2 border-[#789575] bg-[#E5E8CE] p-7 sm:p-9 text-[#1F2B1E] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 grid size-9 place-items-center rounded-full border border-[#789575]/50 text-[#1F2B1E] hover:bg-[#789575]/15"
        >
          <X className="size-4" />
        </button>

        <p className="text-xs font-medium uppercase tracking-widest text-[#4D644B]">Penumudi Venkata Sai</p>
        <h3 className="mt-1 text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#1F2B1E]">Let&apos;s Connect</h3>
        <p className="mt-2 text-sm font-normal text-[#384B36]">
          B.Tech CSE 2026 &bull; Bengaluru / Hyderabad Ready (Immediate) &bull; Founder at FlexSprint.
        </p>

        <div className="mt-6 flex flex-col gap-3">
          <a
            href="mailto:penumudivenkatasai3107@gmail.com"
            className="flex items-center justify-between rounded-2xl border border-[#789575]/35 bg-[#DCE0C4] px-4 py-3 text-sm font-medium hover:border-[#2C3C2B]"
          >
            <span className="flex items-center gap-3">
              <Mail className="size-4 text-[#3E593B]" />
              penumudivenkatasai3107@gmail.com
            </span>
            <ArrowUpRight className="size-4 opacity-70" />
          </a>

          <a
            href="tel:+917993989966"
            className="flex items-center justify-between rounded-2xl border border-[#789575]/35 bg-[#DCE0C4] px-4 py-3 text-sm font-medium hover:border-[#2C3C2B]"
          >
            <span className="flex items-center gap-3">
              <Phone className="size-4 text-[#3E593B]" />
              +91 7993989966 (Call / WhatsApp)
            </span>
            <ArrowUpRight className="size-4 opacity-70" />
          </a>

          <a
            href="https://github.com/venkatasai31-07"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-2xl border border-[#789575]/35 bg-[#DCE0C4] px-4 py-3 text-sm font-medium hover:border-[#2C3C2B]"
          >
            <span className="flex items-center gap-3">
              <Github className="size-4 text-[#3E593B]" />
              github.com/venkatasai31-07 (24 Repos)
            </span>
            <ArrowUpRight className="size-4 opacity-70" />
          </a>

          <a
            href="https://www.linkedin.com/in/venkata-sai-penumudi/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-2xl border border-[#789575]/35 bg-[#DCE0C4] px-4 py-3 text-sm font-medium hover:border-[#2C3C2B]"
          >
            <span className="flex items-center gap-3">
              <Linkedin className="size-4 text-[#3E593B]" />
              linkedin.com/in/venkata-sai-penumudi
            </span>
            <ArrowUpRight className="size-4 opacity-70" />
          </a>

          <a
            href="https://flexsprint-agency.onrender.com"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-2xl bg-[#2C3C2B] px-4 py-3 text-sm font-medium text-[#E5E8CE] hover:bg-[#3A4F38]"
          >
            <span>Agency Studio: FlexSprint (Services &amp; Pricing)</span>
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
