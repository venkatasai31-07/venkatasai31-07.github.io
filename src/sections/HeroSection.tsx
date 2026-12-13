import { motion } from 'framer-motion';
import { ArrowUpRight, BarChart3, Bot, Layers } from 'lucide-react';
import { ContactButton } from '../components/ContactButton';
import { FadeIn } from '../components/FadeIn';
import { Magnet } from '../components/Magnet';

interface HeroSectionProps {
  onContact: () => void;
}

const PILLARS = [
  {
    icon: Bot,
    title: 'AI Workflows',
    subtitle: 'Gemini & RAG',
  },
  {
    icon: BarChart3,
    title: 'Data & BI',
    subtitle: 'SQL & Tableau',
  },
  {
    icon: Layers,
    title: 'Full-Stack',
    subtitle: 'React & FastAPI',
  },
];

export function HeroSection({ onContact }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-between bg-[#E5E8CE] text-[#263425]"
      style={{ overflowX: 'clip' }}
    >
      {/* Subtle Radial Warmth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(120, 149, 117, 0.14) 0%, rgba(229, 232, 206, 0) 62%)',
        }}
      />

      {/* Top Editorial Bar */}
      <FadeIn as="header" delay={0} duration={0.7} x={0} y={-16} className="relative z-20">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-4 sm:px-6 md:px-10 pt-5 md:pt-7"
        >
          {/* Minimal 4-Dot Brand Mark */}
          <a
            href="#top"
            className="flex shrink-0 items-center gap-3 group"
            aria-label="Venkata Sai Home"
          >
            <span className="grid grid-cols-2 gap-1 transition-transform duration-300 group-hover:rotate-45">
              <span className="h-2 w-2 rounded-full bg-[#263425]" />
              <span className="h-2 w-2 rounded-full bg-[#789575]" />
              <span className="h-2 w-2 rounded-full bg-[#789575]" />
              <span className="h-2 w-2 rounded-full bg-[#263425]" />
            </span>
            <span className="hidden sm:inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#263425]">
              Venkata Sai
            </span>
          </a>

          {/* Center Nav Links */}
          <div className="flex items-center gap-2.5 sm:gap-7 md:gap-10 text-[9.5px] sm:text-sm font-medium uppercase tracking-[0.08em] sm:tracking-[0.16em] text-[#263425]/85">
            <a href="#about" className="transition-opacity duration-200 hover:opacity-55">
              About
            </a>
            <a href="#services" className="transition-opacity duration-200 hover:opacity-55">
              Skills
            </a>
            <a href="#projects" className="transition-opacity duration-200 hover:opacity-55">
              Projects
            </a>
            <a href="#experience" className="transition-opacity duration-200 hover:opacity-55">
              Experience
            </a>
          </div>

          {/* Right Pill Action */}
          <button
            type="button"
            onClick={onContact}
            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#263425]/35 bg-[#E5E8CE]/70 px-2.5 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-xs font-medium uppercase tracking-[0.1em] sm:tracking-[0.16em] text-[#263425] transition-all duration-200 hover:bg-[#263425] hover:text-[#E5E8CE]"
          >
            <span>Talk</span>
            <span className="hidden sm:inline">Now</span>
            <ArrowUpRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
          </button>
        </nav>
      </FadeIn>

      {/* Main 3-Zone Editorial Stage */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-8 px-6 md:px-10 py-6 lg:grid-cols-12 lg:gap-4">
        {/* Left Zone: Editorial Intro & CTA */}
        <div className="order-2 lg:order-1 lg:col-span-3 flex flex-col items-center text-center lg:items-start lg:text-left">
          <FadeIn delay={0.25} duration={0.75} x={-20} y={0} className="w-full max-w-[300px]">
            <div className="mb-4 flex items-center justify-center lg:justify-start gap-3">
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#5F7C5C]">
                AI &amp; Full-Stack
              </span>
              <span className="h-px flex-1 bg-[#263425]/20 max-w-[90px]" />
            </div>

            <h2
              className="font-medium tracking-tight text-[#263425] leading-[1.08]"
              style={{ fontSize: 'clamp(1.65rem, 2.3vw, 2.3rem)' }}
            >
              Intelligent
              <br />
              Digital Systems
            </h2>

            <p className="mt-3 text-sm font-light leading-relaxed text-[#263425]/75">
              Engineering practical Gemini workflows, automated SQL pipelines, and RAG portals built to ship cleanly.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <ContactButton onClick={onContact} />
            </div>
          </FadeIn>
        </div>

        {/* Center Zone: Stacked Monumental Typography + Animated Magnetic 3D Face */}
        <div className="order-1 lg:order-2 lg:col-span-6 relative flex flex-col items-center justify-center py-2">
          {/* Slow Rotating Dashed Orbital Ring (outer div centers, svg rotates) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[54%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] sm:w-[320px] xl:w-[370px] aspect-square"
          >
            <motion.svg
              viewBox="0 0 360 360"
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
              className="w-full h-full opacity-30"
            >
              <circle
                cx="180"
                cy="180"
                r="168"
                fill="none"
                stroke="#789575"
                strokeWidth="1.25"
                strokeDasharray="6 10"
              />
              <circle cx="180" cy="12" r="4" fill="#263425" />
              <circle cx="180" cy="348" r="3" fill="#789575" />
            </motion.svg>
          </div>

          {/* Monumental Stacked Display Text */}
          <FadeIn delay={0.1} duration={0.85} x={0} y={30}>
            <h1
              className="hero-heading relative z-0 select-none text-center font-black uppercase tracking-[-0.03em] leading-[0.84]"
              style={{ fontSize: 'clamp(2.9rem, 7.6vw, 7.4rem)' }}
            >
              <span className="block text-[0.58em] tracking-[0.04em] leading-[0.95] mb-1">
                Venkata Sai
              </span>
              <span className="block">Software</span>
              <span className="block">Engineer</span>
            </h1>
          </FadeIn>

          {/* Animated Magnetic 3D Creator Head Overlapping Bottom Line */}
          <div className="relative z-10 -mt-12 sm:-mt-14 md:-mt-16 lg:-mt-20 flex flex-col items-center">
            <FadeIn delay={0.45} duration={0.85} x={0} y={24}>
              <Magnet
                padding={150}
                strength={3}
                activeTransition="transform 0.3s ease-out"
                inactiveTransition="transform 0.6s ease-in-out"
              >
                <motion.img
                  src="/sai-3d-avatar.png"
                  alt="Animated 3D portrait of Penumudi Venkata Sai"
                  animate={{
                    y: [0, -10, 0],
                    rotate: [-1.2, 1.4, -1.2],
                    scale: [1, 1.025, 1],
                  }}
                  transition={{
                    duration: 5.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="w-[145px] sm:w-[175px] md:w-[195px] xl:w-[215px] h-auto select-none object-contain drop-shadow-[0_18px_28px_rgba(38,52,37,0.2)]"
                  style={{ willChange: 'transform' }}
                />
              </Magnet>
            </FadeIn>

            {/* Synced Floating Ground Shadow */}
            <motion.div
              aria-hidden="true"
              animate={{
                scaleX: [1, 0.84, 1],
                opacity: [0.22, 0.12, 0.22],
              }}
              transition={{
                duration: 5.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="mt-2 h-3.5 w-32 sm:w-40 rounded-full bg-[#263425] blur-md"
            />
          </div>
        </div>

        {/* Right Zone: 3 Capability Pillars */}
        <div className="order-3 lg:col-span-3 flex flex-col items-center lg:items-end">
          <FadeIn
            delay={0.35}
            duration={0.75}
            x={20}
            y={0}
            className="w-full max-w-[320px] lg:max-w-[235px] divide-y divide-[#263425]/15"
          >
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <a
                  key={pillar.title}
                  href="#services"
                  className="group flex items-center gap-4 py-3.5 first:pt-0 last:pb-0 transition-transform duration-200 hover:translate-x-1"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#263425]/25 bg-[#E5E8CE]/80 text-[#263425] transition-colors duration-200 group-hover:border-[#263425] group-hover:bg-[#263425] group-hover:text-[#E5E8CE]">
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <div className="flex flex-col text-left">
                    <span className="text-sm font-medium tracking-tight text-[#263425]">
                      {pillar.title}
                    </span>
                    <span className="text-[11px] font-light uppercase tracking-[0.14em] text-[#5F7C5C]">
                      {pillar.subtitle}
                    </span>
                  </div>
                </a>
              );
            })}
          </FadeIn>
        </div>
      </div>

      {/* Bottom Telemetry Strip */}
      <FadeIn delay={0.55} duration={0.7} x={0} y={14} className="relative z-20">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t border-[#263425]/12 px-6 md:px-10 py-4 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-[#263425]/65">
          <span>B.Tech CSE &apos;26 &middot; Portfolio</span>
          <a
            href="#projects"
            className="transition-colors duration-200 hover:text-[#263425]"
          >
            Scroll To Explore &darr;
          </a>
          <span className="inline-flex items-center gap-2 text-[#263425]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5F7C5C] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#3F5D3C]" />
            </span>
            Open For 2026 Roles
          </span>
        </div>
      </FadeIn>
    </section>
  );
}
